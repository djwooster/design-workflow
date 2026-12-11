import { BAND_LABEL, BAND_ORDER, bandRank, isProficient, mean, median, percent } from "@/lib/domain";
import { formatPercent, formatPoints, formatSigned } from "@/lib/format";
import { db } from "@/lib/mock";
import { classSummaryText } from "@/lib/mock/summaries";
import type {
  AttentionItem,
  ClassInfo,
  ClassMetrics,
  DomainCode,
  EvidenceItem,
  NeedsAttention,
  ProficiencyDistribution,
  RosterRow,
  WrittenSummary,
} from "@/lib/types";
import {
  LATEST_WINDOW_ID,
  PRIOR_WINDOW_ID,
  MIN_DOMAIN_ITEMS,
  domainPercent,
  itemCountForDomain,
  freshnessFor,
  growthFor,
  historyFor,
  resultFor,
  rosterStudents,
  toRef,
  windowById,
} from "./internal";
import { getStandardDetail, getStandardsMastery } from "./standards";

export async function getClass(classId: string): Promise<ClassInfo> {
  void classId;
  return db.classInfo;
}

export async function getRoster(classId: string): Promise<RosterRow[]> {
  void classId;
  return rosterStudents().flatMap((s) => {
    const latest = resultFor(s.id, LATEST_WINDOW_ID);
    if (!latest) return [];
    return [{ student: toRef(s), latest, growth: growthFor(s.id), history: historyFor(s.id) }];
  });
}

export async function getClassMetrics(classId: string): Promise<ClassMetrics> {
  const roster = await getRoster(classId);
  const prior = roster.flatMap((r) => resultFor(r.student.id, PRIOR_WINDOW_ID) ?? []);
  const growth = roster.flatMap((r) => r.growth ?? []);
  const proficientCount = roster.filter((r) => isProficient(r.latest.band)).length;
  return {
    freshness: freshnessFor(),
    studentCount: roster.length,
    averageScore: mean(roster.map((r) => r.latest.scaleScore)),
    averageScorePrior: mean(prior.map((r) => r.scaleScore)),
    proficientCount,
    percentProficient: percent(proficientCount, roster.length),
    percentProficientPrior: percent(prior.filter((r) => isProficient(r.band)).length, prior.length),
    growthStudentCount: growth.length,
    medianPercentOfProjected: median(growth.map((g) => g.percentOfProjected)),
    medianGrowth: median(growth.map((g) => g.actual)),
    medianProjected: median(growth.map((g) => g.projected)),
    aboveProjectedCount: growth.filter((g) => g.status === "above").length,
  };
}

export async function getProficiencyDistribution(classId: string): Promise<ProficiencyDistribution> {
  const roster = await getRoster(classId);
  const priorBands = roster.flatMap((r) => resultFor(r.student.id, PRIOR_WINDOW_ID)?.band ?? []);
  return {
    freshness: freshnessFor(),
    priorWindowName: windowById(PRIOR_WINDOW_ID).shortName,
    total: roster.length,
    bands: BAND_ORDER.map((band) => {
      const count = roster.filter((r) => r.latest.band === band).length;
      return {
        band,
        count,
        percent: percent(count, roster.length),
        priorCount: priorBands.filter((b) => b === band).length,
      };
    }),
  };
}

export async function getClassSummary(classId: string): Promise<WrittenSummary> {
  const [metrics, mastery] = await Promise.all([getClassMetrics(classId), getStandardsMastery(classId)]);
  const weakestRow = mastery.rows[0];
  const weakestDetail = weakestRow ? await getStandardDetail(classId, weakestRow.standard.code) : null;
  const topWrongItem = weakestDetail?.items
    .filter((i) => i.mostCommonWrong?.misconception)
    .sort((a, b) => (b.mostCommonWrong?.count ?? 0) - (a.mostCommonWrong?.count ?? 0))[0];

  const priorProficient = Math.round((metrics.percentProficientPrior / 100) * metrics.studentCount);

  const text = classSummaryText({
    studentCount: metrics.studentCount,
    averagePrior: metrics.averageScorePrior,
    averageLatest: metrics.averageScore,
    proficientPrior: priorProficient,
    proficientLatest: metrics.proficientCount,
    percentProficientLatest: metrics.percentProficient,
    medianPercentOfProjected: metrics.medianPercentOfProjected,
    aboveProjectedCount: metrics.aboveProjectedCount,
    weakest: weakestRow
      ? {
          code: weakestRow.standard.code,
          shortName: weakestRow.standard.shortName,
          masteredCount: weakestRow.masteredCount,
          percentMastered: weakestRow.percentMastered,
          wrongAnswer: topWrongItem?.mostCommonWrong?.text ?? null,
          itemNumber: topWrongItem?.number ?? null,
          misconception: topWrongItem?.mostCommonWrong?.misconception ?? null,
        }
      : null,
  });

  const evidence: EvidenceItem[] = [
    {
      label: "Average scale score",
      value: `${Math.round(metrics.averageScorePrior)} in Fall → ${Math.round(metrics.averageScore)} in Winter`,
    },
    {
      label: "At Meets or Exceeds",
      value: `${priorProficient} → ${metrics.proficientCount} of ${metrics.studentCount} students`,
    },
    {
      label: "Median growth",
      value: `${formatSigned(metrics.medianGrowth)} points vs. ${formatSigned(metrics.medianProjected)} projected (${formatPercent(metrics.medianPercentOfProjected)})`,
    },
    {
      label: "Grew more than projected",
      value: `${metrics.aboveProjectedCount} of ${metrics.growthStudentCount} students`,
    },
  ];
  if (weakestRow) {
    evidence.push({
      label: `${weakestRow.standard.code} mastery`,
      value: `${weakestRow.masteredCount} of ${weakestRow.studentCount} students (${formatPercent(weakestRow.percentMastered)})`,
      href: `/standards?code=${weakestRow.standard.code}`,
    });
  }
  if (topWrongItem?.mostCommonWrong) {
    evidence.push({
      label: `Item ${topWrongItem.number} most common wrong answer`,
      value: `${topWrongItem.mostCommonWrong.text}, chosen by ${topWrongItem.mostCommonWrong.count} of ${topWrongItem.responseCount}`,
      href: `/standards?code=${weakestRow.standard.code}`,
    });
  }

  return { text, freshness: freshnessFor(), evidence };
}

/* ---------- Needs attention ---------- */

/** Rules for who appears in "Needs attention". */
const ATTENTION_RULES = {
  maxSupport: 4,
  domainDropPoints: 25, // percentage points, Fall → Winter
  belowProjectedPercent: 50,
  challengePercentOfProjected: 150,
  challengeWithinPoints: 5,
};

interface Candidate {
  item: AttentionItem;
  severity: number;
}

export async function getNeedsAttention(classId: string): Promise<NeedsAttention> {
  void classId;
  const latestWindow = windowById(LATEST_WINDOW_ID);
  const support: Candidate[] = [];
  const challenge: Candidate[] = [];

  for (const s of rosterStudents()) {
    const ref = toRef(s);
    const prior = resultFor(s.id, PRIOR_WINDOW_ID);
    const latest = resultFor(s.id, LATEST_WINDOW_ID);
    const growth = growthFor(s.id);
    if (!prior || !latest || !growth) continue;

    const candidates: Candidate[] = [];

    for (const d of db.domains) {
      if (itemCountForDomain(d.code as DomainCode) < MIN_DOMAIN_ITEMS) continue;
      const before = domainPercent(s.id, PRIOR_WINDOW_ID, d.code as DomainCode);
      const after = domainPercent(s.id, LATEST_WINDOW_ID, d.code as DomainCode);
      if (before === null || after === null) continue;
      const drop = before - after;
      if (drop >= ATTENTION_RULES.domainDropPoints) {
        candidates.push({
          severity: 3 + drop / 100,
          item: {
            student: ref,
            kind: "support",
            reason: "domain-dropped",
            reasonLabel: `${d.shortName} score dropped`,
            detail: `${d.shortName} items: ${formatPercent(before)} correct in Fall, ${formatPercent(after)} in Winter.`,
          },
        });
      }
    }

    if (bandRank(latest.band) < bandRank(prior.band)) {
      candidates.push({
        severity: 3.5,
        item: {
          student: ref,
          kind: "support",
          reason: "band-down",
          reasonLabel: "Moved down a band",
          detail: `${BAND_LABEL[prior.band]} in Fall (${prior.scaleScore}), ${BAND_LABEL[latest.band]} in Winter (${latest.scaleScore}).`,
        },
      });
    }

    // Students already in Exceeds are not flagged for low growth: they are near the top of the scale.
    if (latest.band !== "exceeds" && growth.percentOfProjected < ATTENTION_RULES.belowProjectedPercent) {
      candidates.push({
        severity: 2 + (ATTENTION_RULES.belowProjectedPercent - growth.percentOfProjected) / 100,
        item: {
          student: ref,
          kind: "support",
          reason: "below-projected",
          reasonLabel: "Below projected growth",
          detail: `${formatPoints(growth.actual)} since Fall; projected ${formatSigned(growth.projected)}.`,
        },
      });
    }

    if (growth.actual < 0 && !candidates.some((c) => c.item.reason === "band-down")) {
      candidates.push({
        severity: 1.5,
        item: {
          student: ref,
          kind: "support",
          reason: "score-dropped",
          reasonLabel: "Score dropped",
          detail: `${prior.scaleScore} in Fall, ${latest.scaleScore} in Winter.`,
        },
      });
    }

    const top = candidates.sort((a, b) => b.severity - a.severity)[0];
    if (top) support.push(top);

    const toExceeds = latestWindow.cuts.exceeds - latest.scaleScore;
    if (
      growth.percentOfProjected >= ATTENTION_RULES.challengePercentOfProjected &&
      toExceeds <= ATTENTION_RULES.challengeWithinPoints
    ) {
      challenge.push({
        severity: growth.percentOfProjected,
        item: {
          student: ref,
          kind: "challenge",
          reason: "ready-for-challenge",
          reasonLabel: "Ready for challenge",
          detail:
            toExceeds > 0
              ? `${formatPoints(growth.actual)} since Fall, ${formatPercent(growth.percentOfProjected)} of projected. ${toExceeds} ${toExceeds === 1 ? "point" : "points"} from Exceeds.`
              : `${formatPoints(growth.actual)} since Fall, ${formatPercent(growth.percentOfProjected)} of projected. Now in Exceeds.`,
        },
      });
    }
  }

  const items = [
    ...support.sort((a, b) => b.severity - a.severity).slice(0, ATTENTION_RULES.maxSupport),
    ...challenge.sort((a, b) => b.severity - a.severity).slice(0, 1),
  ].map((c) => c.item);

  return { freshness: freshnessFor(), items };
}
