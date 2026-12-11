/**
 * Derivations over the mock database, shared by the public data functions.
 * Not imported by pages or components. Swap this file's internals for API calls later.
 */
import { bandFor, growthStatus, masteryFor, percent } from "@/lib/domain";
import { db, type MockStudent } from "@/lib/mock";
import type {
  AssessmentWindow,
  DomainCode,
  Freshness,
  Growth,
  Result,
  ScorePoint,
  Standard,
  StandardScore,
  StudentRef,
  WindowId,
} from "@/lib/types";

export const LATEST_WINDOW_ID: WindowId = "winter-2026";
export const PRIOR_WINDOW_ID: WindowId = "fall-2026";

export function windowById(id: WindowId): AssessmentWindow {
  const w = db.windows.find((x) => x.id === id);
  if (!w) throw new Error(`Unknown window ${id}`);
  return w;
}

export function freshnessFor(windowId: WindowId = LATEST_WINDOW_ID): Freshness {
  const w = windowById(windowId);
  return { windowId, label: w.benchmarkLabel, date: w.administeredOn };
}

export function toRef(s: MockStudent): StudentRef {
  return { id: s.id, firstName: s.firstName, displayName: `${s.firstName} ${s.lastInitial}.` };
}

/** Roster in default order (by display name). */
export function rosterStudents(): MockStudent[] {
  return [...db.students].sort((a, b) => toRef(a).displayName.localeCompare(toRef(b).displayName));
}

export function findStudent(id: string): MockStudent | undefined {
  return db.students.find((s) => s.id === id);
}

export function resultFor(studentId: string, windowId: WindowId): Result | null {
  const r = db.results.find((x) => x.studentId === studentId && x.windowId === windowId);
  if (!r) return null;
  const w = windowById(windowId);
  return {
    windowId,
    scaleScore: r.scaleScore,
    band: bandFor(r.scaleScore, w.cuts),
    rawScore: r.rawScore,
    maxRawScore: w.itemCount,
    percentCorrect: r.rawScore !== null && w.itemCount ? percent(r.rawScore, w.itemCount) : null,
  };
}

export function historyFor(studentId: string): ScorePoint[] {
  return db.windows.flatMap((w) => {
    const r = resultFor(studentId, w.id);
    return r ? [{ windowId: w.id, shortName: w.shortName, scaleScore: r.scaleScore }] : [];
  });
}

export function growthFor(studentId: string): Growth | null {
  const from = resultFor(studentId, PRIOR_WINDOW_ID);
  const to = resultFor(studentId, LATEST_WINDOW_ID);
  const proj = db.projections.find(
    (p) => p.studentId === studentId && p.fromWindowId === PRIOR_WINDOW_ID && p.toWindowId === LATEST_WINDOW_ID,
  );
  if (!from || !to || !proj) return null;
  const actual = to.scaleScore - from.scaleScore;
  return {
    fromWindowId: PRIOR_WINDOW_ID,
    toWindowId: LATEST_WINDOW_ID,
    actual,
    projected: proj.projectedGrowth,
    percentOfProjected: percent(actual, proj.projectedGrowth),
    status: growthStatus(actual, proj.projectedGrowth),
  };
}

export function itemsFor(windowId: WindowId, standardCode?: string) {
  return db.items.filter((it) => it.windowId === windowId && (!standardCode || it.standardCode === standardCode));
}

export function responsesFor(studentId: string, itemIds: Set<string>) {
  return db.responses.filter((r) => r.studentId === studentId && itemIds.has(r.itemId));
}

export function standardScore(studentId: string, windowId: WindowId, standardCode: string): StandardScore | null {
  const items = itemsFor(windowId, standardCode);
  if (items.length === 0) return null;
  const rs = responsesFor(studentId, new Set(items.map((i) => i.id)));
  if (rs.length === 0) return null;
  const correct = rs.filter((r) => r.correct).length;
  return { correct, total: items.length, percent: percent(correct, items.length) };
}

export function levelFor(score: StandardScore) {
  return masteryFor(score.correct, score.total);
}

export function domainPercent(studentId: string, windowId: WindowId, domain: DomainCode): number | null {
  const codes = new Set(db.standards.filter((s) => s.domain === domain).map((s) => s.code));
  const items = db.items.filter((it) => it.windowId === windowId && codes.has(it.standardCode));
  const rs = responsesFor(studentId, new Set(items.map((i) => i.id)));
  if (rs.length === 0) return null;
  return percent(rs.filter((r) => r.correct).length, rs.length);
}

/** Domains with fewer items than this are too small to report a change in percent correct. */
export const MIN_DOMAIN_ITEMS = 6;

export function itemCountForDomain(domain: DomainCode, windowId: WindowId = LATEST_WINDOW_ID): number {
  const codes = new Set(db.standards.filter((s) => s.domain === domain).map((s) => s.code));
  return db.items.filter((it) => it.windowId === windowId && codes.has(it.standardCode)).length;
}

export function standardByCode(code: string): Standard | undefined {
  return db.standards.find((s) => s.code === code);
}

export function optionKey(index: number): string {
  return db.optionKeys[index];
}

export function misconceptionLabel(id: string | undefined): string | null {
  if (!id) return null;
  return db.misconceptions[id as keyof typeof db.misconceptions] ?? null;
}
