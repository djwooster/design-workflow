/**
 * Pure product rules: bands, mastery, growth, and small stats helpers.
 * No data access here, so these work the same with mock data or a real API.
 */
import type { Band, BandCuts, GrowthStatus, MasteryLevel } from "@/lib/types";

export const BAND_ORDER: Band[] = ["below", "approaching", "meets", "exceeds"];

export const BAND_LABEL: Record<Band, string> = {
  below: "Below",
  approaching: "Approaching",
  meets: "Meets",
  exceeds: "Exceeds",
};

export function bandFor(score: number, cuts: BandCuts): Band {
  if (score >= cuts.exceeds) return "exceeds";
  if (score >= cuts.meets) return "meets";
  if (score >= cuts.approaching) return "approaching";
  return "below";
}

export function bandRank(band: Band): number {
  return BAND_ORDER.indexOf(band);
}

export function isProficient(band: Band): boolean {
  return band === "meets" || band === "exceeds";
}

/** Share of points needed for each mastery level. */
export const MASTERY_THRESHOLDS = { mastered: 0.8, developing: 0.5 } as const;

export const MASTERY_ORDER: MasteryLevel[] = ["not-yet", "developing", "mastered"];

export const MASTERY_LABEL: Record<MasteryLevel, string> = {
  mastered: "Mastered",
  developing: "Developing",
  "not-yet": "Not yet",
};

export function masteryFor(correct: number, total: number): MasteryLevel {
  const share = total === 0 ? 0 : correct / total;
  if (share >= MASTERY_THRESHOLDS.mastered) return "mastered";
  if (share >= MASTERY_THRESHOLDS.developing) return "developing";
  return "not-yet";
}

export function growthStatus(actual: number, projected: number): GrowthStatus {
  if (actual > projected) return "above";
  if (actual === projected) return "met";
  return "below";
}

export const GROWTH_STATUS_LABEL: Record<GrowthStatus, string> = {
  above: "Above projected",
  met: "Met projected",
  below: "Below projected",
};

export function percent(part: number, whole: number): number {
  return whole === 0 ? 0 : (part / whole) * 100;
}

export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

export function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
