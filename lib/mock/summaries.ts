/**
 * Mock "AI" summaries: pre-written sentence templates filled with computed facts, so
 * every number in the text matches the numbers elsewhere in the app.
 *
 * Voice: plain, specific, and respectful. Describe what the results show; never label
 * the student or the class. No recommendations.
 */
import { formatPercent, formatPoints, formatSigned, pluralize } from "@/lib/format";

export interface ClassSummaryFacts {
  studentCount: number;
  averagePrior: number;
  averageLatest: number;
  proficientPrior: number;
  proficientLatest: number;
  percentProficientLatest: number;
  medianPercentOfProjected: number;
  aboveProjectedCount: number;
  weakest: {
    code: string;
    shortName: string;
    masteredCount: number;
    percentMastered: number;
    wrongAnswer: string | null;
    itemNumber: number | null;
    misconception: string | null;
  } | null;
}

export function classSummaryText(f: ClassSummaryFacts): string {
  const sentences: string[] = [];
  const direction = f.averageLatest >= f.averagePrior ? "rose" : "fell";
  sentences.push(
    `The class average ${direction} from ${Math.round(f.averagePrior)} in Fall to ${Math.round(f.averageLatest)} in Winter, and ${f.proficientLatest} of ${f.studentCount} students (${formatPercent(f.percentProficientLatest)}) now score at Meets or Exceeds, up from ${f.proficientPrior} in Fall.`,
  );
  sentences.push(
    `Median growth is ${formatPercent(f.medianPercentOfProjected)} of projected, with ${f.aboveProjectedCount} students growing more than projected.`,
  );
  if (f.weakest) {
    const w = f.weakest;
    let s = `The weakest standard is ${w.shortName.toLowerCase()} (${w.code}), mastered by ${pluralize(w.masteredCount, "student")} (${formatPercent(w.percentMastered)})`;
    if (w.wrongAnswer && w.itemNumber && w.misconception) {
      s += `; the most common wrong answer on item ${w.itemNumber}, ${w.wrongAnswer}, comes from a pattern of ${gerund(w.misconception)}`;
    }
    sentences.push(`${s}.`);
  }
  return sentences.join(" ");
}

export interface StudentSummaryFacts {
  firstName: string;
  latestScore: number;
  latestBand: string;
  growth: { actual: number; projected: number; percentOfProjected: number } | null;
  isLargestGrowth: boolean;
  pointsToNextBand: { points: number; band: string } | null;
  domainDrop: { domain: string; prior: number; latest: number; othersSteady: boolean } | null;
  misconception: { label: string; count: number; total: number; code: string } | null;
  strengths: { shortName: string; code: string; percent: number }[];
  gaps: { shortName: string; code: string; correct: number; total: number }[];
}

export function studentSummaryText(f: StudentSummaryFacts): string {
  const name = f.firstName;
  const out: string[] = [];

  if (f.growth) {
    out.push(
      `${name} scored ${f.latestScore} (${f.latestBand}) on the Winter benchmark, ${formatPoints(f.growth.actual)} since Fall against a projected ${formatSigned(f.growth.projected)}.`,
    );
  } else {
    out.push(`${name} scored ${f.latestScore} (${f.latestBand}) on the Winter benchmark.`);
  }

  if (f.growth && f.growth.percentOfProjected >= 150) {
    let s = `That is ${formatPercent(f.growth.percentOfProjected)} of projected growth${f.isLargestGrowth ? ", the largest gain in the class" : ""}`;
    if (f.pointsToNextBand && f.pointsToNextBand.points <= 5) {
      s += `, and ${pluralize(f.pointsToNextBand.points, "point")} from ${f.pointsToNextBand.band}`;
    }
    out.push(`${s}.`);
  }

  if (f.domainDrop) {
    const d = f.domainDrop;
    out.push(
      `${name} answered ${formatPercent(d.latest)} of ${d.domain.toLowerCase()} items correctly in Winter, down from ${formatPercent(d.prior)} in Fall${d.othersSteady ? ", while other domains held steady or improved" : ""}.`,
    );
  }

  if (f.misconception) {
    const m = f.misconception;
    out.push(
      `On ${m.code}, ${name} chose the answer that ${lowerFirst(m.label)} on ${m.count} of ${m.total} items.`,
    );
  }

  if (f.strengths.length > 0) {
    const allPerfect = f.strengths.every((s) => s.percent === 100);
    const names = f.strengths.map((s) => `${s.shortName.toLowerCase()} (${s.code})`);
    out.push(
      `Strongest on ${joinAnd(names)}${allPerfect ? `, with every item correct` : ""}.`,
    );
  }

  if (f.gaps.length > 0) {
    const parts = f.gaps.map((g) => `${g.shortName.toLowerCase()} (${g.correct} of ${g.total} correct)`);
    out.push(`Not yet mastered: ${joinAnd(parts)}.`);
  } else {
    out.push(`Every standard is mastered or developing.`);
  }

  return out.join(" ");
}

function lowerFirst(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1);
}

/** "Adds numerators and denominators" → "adding numerators and denominators" */
function gerund(label: string): string {
  const [verb, ...rest] = label.split(" ");
  const base = verb.toLowerCase().replace(/s$/, "");
  const ing = base.endsWith("e") ? `${base.slice(0, -1)}ing` : `${base}ing`;
  return [ing, ...rest].join(" ");
}

function joinAnd(parts: string[]): string {
  if (parts.length <= 1) return parts.join("");
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}
