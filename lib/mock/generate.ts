/**
 * Builds the mock dataset deterministically (no Math.random): item responses first,
 * then raw scores, scale scores, and projections derived from them.
 */
import type { WindowId } from "@/lib/types";
import { BLUEPRINT, ITEMS, type MockItem } from "./items";
import { STANDARD_SHIFT, STUDENTS, type MockStudent } from "./roster";

export interface MockResponse {
  studentId: string;
  itemId: string;
  windowId: WindowId;
  correct: boolean;
  chosenIndex: number | null;
}

export interface MockResult {
  studentId: string;
  windowId: WindowId;
  scaleScore: number;
  rawScore: number | null;
}

export interface MockProjection {
  studentId: string;
  fromWindowId: WindowId;
  toWindowId: WindowId;
  projectedGrowth: number;
}

/** Deterministic hash → [0, 1). */
function noise(...parts: number[]): number {
  let h = 2166136261;
  for (const p of parts) {
    h ^= p + 0x9e3779b9;
    h = Math.imul(h, 16777619);
    h ^= h >>> 13;
  }
  h = Math.imul(h ^ (h >>> 16), 2246822507);
  h ^= h >>> 13;
  return (h >>> 0) / 4294967296;
}

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Raw-to-scale conversion per form. The Winter form is harder, so the same raw score converts higher. */
const CONVERSION: Record<"fall-2026" | "winter-2026", { base: number; perItem: number }> = {
  "fall-2026": { base: 139, perItem: 2.7 },
  "winter-2026": { base: 146, perItem: 2.7 },
};

/** Items near the top of the form separate high scorers more, so they are worth extra scale points. */
const TOP_OF_FORM = { fromRaw: 24, extraPerItem: 2 };

function toScale(windowId: "fall-2026" | "winter-2026", raw: number): number {
  const { base, perItem } = CONVERSION[windowId];
  const extra = Math.max(0, raw - TOP_OF_FORM.fromRaw) * TOP_OF_FORM.extraPerItem;
  return Math.round(base + raw * perItem + extra);
}

function respond(student: MockStudent, si: number, season: "fall" | "winter", items: MockItem[]): MockResponse[] {
  const wi = season === "fall" ? 1 : 2;
  const responses: MockResponse[] = [];

  BLUEPRINT.forEach(([code], sj) => {
    const standardItems = items.filter((it) => it.standardCode === code);
    const n = standardItems.length;
    const p = clamp(
      student.ability[season] +
        STANDARD_SHIFT[season][code] +
        (student.adjust?.[season]?.[code] ?? 0) +
        (noise(si, sj, wi) - 0.5) * 0.2,
      0,
      1,
    );
    let k = Math.round(n * p);

    const misconception =
      season === "winter"
        ? student.misconceptions?.find((m) => standardItems.some((it) => Object.values(it.misconceptions).includes(m)))
        : undefined;
    // Students holding a misconception get at most one item right on the standard it affects.
    if (misconception && code === "5.NF.A.1") k = Math.min(k, 1);

    const ranked = [...standardItems].sort(
      (a, b) =>
        a.difficulty + (noise(si, a.number, wi + 7) - 0.5) * 0.3 -
        (b.difficulty + (noise(si, b.number, wi + 7) - 0.5) * 0.3),
    );
    const correctIds = new Set(ranked.slice(0, k).map((it) => it.id));

    for (const item of standardItems) {
      const correct = correctIds.has(item.id);
      let chosenIndex: number | null = null;
      if (item.options && item.correctIndex !== null) {
        if (correct) {
          chosenIndex = item.correctIndex;
        } else {
          chosenIndex = chooseWrong(item, student, si);
        }
      }
      responses.push({ studentId: student.id, itemId: item.id, windowId: item.windowId, correct, chosenIndex });
    }
  });

  return responses;
}

function chooseWrong(item: MockItem, student: MockStudent, si: number): number {
  const entries = Object.entries(item.misconceptions) as [string, string][];
  const held = entries.find(([, m]) => student.misconceptions?.includes(m as never));
  if (held) return Number(held[0]);

  // A misconception answer is less likely from students who don't hold that misconception.
  const r = noise(si, item.number, 31);
  const commonRate = item.commonIndex !== null && item.misconceptions[item.commonIndex] ? 0.3 : 0.45;
  if (item.commonIndex !== null && r < commonRate) return item.commonIndex;
  const others = item.options!.map((_, i) => i).filter((i) => i !== item.correctIndex && i !== item.commonIndex);
  return others[Math.floor(noise(si, item.number, 47) * others.length)];
}

function projectedGrowth(fallScore: number): number {
  return clamp(Math.round(16 - (fallScore - 195) * 0.2), 6, 22);
}

function build() {
  const fallItems = ITEMS.filter((it) => it.windowId === "fall-2026");
  const winterItems = ITEMS.filter((it) => it.windowId === "winter-2026");

  const responses: MockResponse[] = [];
  const results: MockResult[] = [];
  const projections: MockProjection[] = [];

  STUDENTS.forEach((student, si) => {
    const fall = respond(student, si, "fall", fallItems);
    const winter = respond(student, si, "winter", winterItems);
    responses.push(...fall, ...winter);

    const fallRaw = fall.filter((r) => r.correct).length;
    const winterRaw = winter.filter((r) => r.correct).length;
    const fallScore = toScale("fall-2026", fallRaw);
    const winterScore = toScale("winter-2026", winterRaw);

    if (student.joinedWindowId === "spring-2026") {
      // Prior-grade score: a little higher than Fall, reflecting typical summer loss.
      const springScore = fallScore + 1 + Math.floor(noise(si, 99) * 6);
      results.push({ studentId: student.id, windowId: "spring-2026", scaleScore: springScore, rawScore: null });
    }
    results.push({ studentId: student.id, windowId: "fall-2026", scaleScore: fallScore, rawScore: fallRaw });
    results.push({ studentId: student.id, windowId: "winter-2026", scaleScore: winterScore, rawScore: winterRaw });
    projections.push({
      studentId: student.id,
      fromWindowId: "fall-2026",
      toWindowId: "winter-2026",
      projectedGrowth: projectedGrowth(fallScore),
    });
  });

  return { responses, results, projections };
}

export const DATASET = build();
