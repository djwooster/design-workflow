import { BAND_LABEL, BAND_ORDER, MASTERY_ORDER } from "@/lib/domain";
import { formatPercent, formatSigned } from "@/lib/format";
import { db } from "@/lib/mock";
import { studentSummaryText, type StudentSummaryFacts } from "@/lib/mock/summaries";
import type {
  DomainCode,
  EvidenceItem,
  ResultWithWindow,
  StudentDetail,
  StudentNeighbors,
  StudentStandardMastery,
} from "@/lib/types";
import {
  LATEST_WINDOW_ID,
  PRIOR_WINDOW_ID,
  MIN_DOMAIN_ITEMS,
  domainPercent,
  itemCountForDomain,
  findStudent,
  freshnessFor,
  growthFor,
  itemsFor,
  levelFor,
  misconceptionLabel,
  resultFor,
  rosterStudents,
  standardScore,
  toRef,
  windowById,
} from "./internal";

const DOMAIN_DROP_POINTS = 25;

export async function getStudentIds(classId: string): Promise<string[]> {
  void classId;
  return rosterStudents().map((s) => s.id);
}

export async function getStudentNeighbors(classId: string, id: string): Promise<StudentNeighbors | null> {
  void classId;
  const roster = rosterStudents();
  const i = roster.findIndex((s) => s.id === id);
  if (i === -1) return null;
  return {
    previous: i > 0 ? toRef(roster[i - 1]) : null,
    next: i < roster.length - 1 ? toRef(roster[i + 1]) : null,
    position: i + 1,
    total: roster.length,
  };
}

export async function getStudent(id: string): Promise<StudentDetail | null> {
  const s = findStudent(id);
  if (!s) return null;
  const ref = toRef(s);
  const latestWindow = windowById(LATEST_WINDOW_ID);
  const priorWindow = windowById(PRIOR_WINDOW_ID);

  const results: ResultWithWindow[] = db.windows.flatMap((w) => {
    const r = resultFor(s.id, w.id);
    return r ? [{ ...r, window: w }] : [];
  });
  const missingWindows = db.windows.filter((w) => !results.some((r) => r.windowId === w.id));
  const latest = resultFor(s.id, LATEST_WINDOW_ID);
  if (!latest) return null;
  const growth = growthFor(s.id);

  const mastery: StudentStandardMastery[] = db.standards.flatMap((standard) => {
    const latestScore = standardScore(s.id, LATEST_WINDOW_ID, standard.code);
    if (!latestScore) return [];
    return [
      {
        standard,
        prior: standardScore(s.id, PRIOR_WINDOW_ID, standard.code),
        latest: latestScore,
        level: levelFor(latestScore),
      },
    ];
  });

  // Facts for the written summary.
  const allGrowth = db.students.flatMap((x) => growthFor(x.id) ?? []);
  const isLargestGrowth = !!growth && allGrowth.every((g) => g.percentOfProjected <= growth.percentOfProjected);

  const nextBand = BAND_ORDER[BAND_ORDER.indexOf(latest.band) + 1];
  const pointsToNextBand = nextBand
    ? { points: latestWindow.cuts[nextBand as "approaching" | "meets" | "exceeds"] - latest.scaleScore, band: BAND_LABEL[nextBand] }
    : null;

  const domainChanges = db.domains.flatMap((d) => {
    if (itemCountForDomain(d.code as DomainCode) < MIN_DOMAIN_ITEMS) return [];
    const prior = domainPercent(s.id, PRIOR_WINDOW_ID, d.code as DomainCode);
    const now = domainPercent(s.id, LATEST_WINDOW_ID, d.code as DomainCode);
    return prior === null || now === null ? [] : [{ domain: d, prior, latest: now }];
  });
  const biggestDrop = [...domainChanges].sort((a, b) => b.prior - b.latest - (a.prior - a.latest))[0];
  const domainDrop =
    biggestDrop && biggestDrop.prior - biggestDrop.latest >= DOMAIN_DROP_POINTS
      ? {
          domain: biggestDrop.domain.shortName,
          prior: biggestDrop.prior,
          latest: biggestDrop.latest,
          othersSteady: domainChanges
            .filter((c) => c.domain.code !== biggestDrop.domain.code)
            .every((c) => c.latest >= c.prior),
        }
      : null;

  let misconception: StudentSummaryFacts["misconception"] = null;
  for (const standard of db.standards) {
    const items = itemsFor(LATEST_WINDOW_ID, standard.code);
    const counts = new Map<string, number>();
    for (const item of items) {
      const r = db.responses.find((x) => x.studentId === s.id && x.itemId === item.id);
      const m = r && r.chosenIndex !== null ? item.misconceptions[r.chosenIndex] : undefined;
      if (m) counts.set(m, (counts.get(m) ?? 0) + 1);
    }
    const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
    if (top && top[1] >= 3 && (!misconception || top[1] > misconception.count)) {
      misconception = { label: misconceptionLabel(top[0])!, count: top[1], total: items.length, code: standard.code };
    }
  }

  const strengths = mastery
    .filter((m) => m.level === "mastered")
    .sort((a, b) => b.latest.percent - a.latest.percent)
    .slice(0, 2)
    .map((m) => ({ shortName: m.standard.shortName, code: m.standard.code, percent: m.latest.percent }));

  const gaps = mastery
    .filter((m) => m.level === MASTERY_ORDER[0])
    .sort((a, b) => a.latest.percent - b.latest.percent)
    .slice(0, 2)
    .map((m) => ({ shortName: m.standard.shortName, code: m.standard.code, correct: m.latest.correct, total: m.latest.total }));

  const text = studentSummaryText({
    firstName: s.firstName,
    latestScore: latest.scaleScore,
    latestBand: BAND_LABEL[latest.band],
    growth: growth && { actual: growth.actual, projected: growth.projected, percentOfProjected: growth.percentOfProjected },
    isLargestGrowth,
    pointsToNextBand,
    domainDrop,
    misconception,
    strengths,
    gaps,
  });

  const evidence: EvidenceItem[] = results.map((r) => ({
    label: `${r.window.name} scale score`,
    value: `${r.scaleScore} (${BAND_LABEL[r.band]})`,
  }));
  if (growth) {
    evidence.push({
      label: "Growth, Fall to Winter",
      value: `${formatSigned(growth.actual)} vs. ${formatSigned(growth.projected)} projected (${formatPercent(growth.percentOfProjected)})`,
    });
  }
  for (const c of domainChanges) {
    evidence.push({
      label: `${c.domain.shortName} items correct`,
      value: `${formatPercent(c.prior)} in Fall → ${formatPercent(c.latest)} in Winter`,
    });
  }
  if (misconception) {
    evidence.push({
      label: `${misconception.code} answer pattern`,
      value: `${misconception.label}: ${misconception.count} of ${misconception.total} items`,
      href: `/standards?code=${misconception.code}`,
    });
  }

  return {
    student: ref,
    joinedWindowId: s.joinedWindowId,
    results,
    missingWindows,
    growth,
    summary: { text, freshness: freshnessFor(), evidence },
    mastery,
    latestWindow,
    priorWindow,
  };
}
