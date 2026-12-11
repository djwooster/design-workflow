/**
 * Domain types shared by the data layer and the UI.
 * Hierarchy: Teacher → Class → Student. Results are per student per assessment window.
 */

export type WindowId = "spring-2026" | "fall-2026" | "winter-2026";
export type Band = "below" | "approaching" | "meets" | "exceeds";
export type MasteryLevel = "mastered" | "developing" | "not-yet";
export type GrowthStatus = "above" | "met" | "below";
export type DomainCode = "NBT" | "NF" | "MD" | "G";

export interface Teacher {
  id: string;
  displayName: string;
}

export interface ClassInfo {
  id: string;
  name: string;
  gradeLevel: number;
  subject: string;
  schoolYear: string;
  teacher: Teacher;
  studentCount: number;
}

/** Minimum scale score for each band. Anything below `approaching` is Below. */
export interface BandCuts {
  approaching: number;
  meets: number;
  exceeds: number;
}

export interface AssessmentWindow {
  id: WindowId;
  name: string; // "Winter 2026"
  shortName: string; // "Winter"
  benchmarkLabel: string; // "Winter benchmark"
  administeredOn: string; // ISO date, YYYY-MM-DD
  gradeTested: number;
  isPriorGrade: boolean;
  hasItemData: boolean;
  itemCount: number | null;
  cuts: BandCuts;
}

/** Where a written summary or metric comes from. */
export interface Freshness {
  windowId: WindowId;
  label: string; // "Winter benchmark"
  date: string; // ISO date
}

export interface StudentRef {
  id: string;
  firstName: string;
  displayName: string; // "Maya L."
}

export interface Result {
  windowId: WindowId;
  scaleScore: number;
  band: Band;
  rawScore: number | null;
  maxRawScore: number | null;
  percentCorrect: number | null;
}

export interface ResultWithWindow extends Result {
  window: AssessmentWindow;
}

export interface Growth {
  fromWindowId: WindowId;
  toWindowId: WindowId;
  actual: number;
  projected: number;
  percentOfProjected: number;
  status: GrowthStatus;
}

export interface Domain {
  code: DomainCode;
  name: string;
  shortName: string;
}

export interface Standard {
  code: string; // e.g. 5.NF.A.1
  domain: DomainCode;
  shortName: string;
  description: string;
}

export interface EvidenceItem {
  label: string;
  value: string;
  href?: string;
}

/** Pre-written summary text with the facts behind it. */
export interface WrittenSummary {
  text: string;
  freshness: Freshness;
  evidence: EvidenceItem[];
}

/* ---------- Class overview ---------- */

export interface ScorePoint {
  windowId: WindowId;
  shortName: string;
  scaleScore: number;
}

export interface RosterRow {
  student: StudentRef;
  latest: Result;
  growth: Growth | null;
  history: ScorePoint[];
}

export interface ClassMetrics {
  freshness: Freshness;
  studentCount: number;
  averageScore: number;
  averageScorePrior: number;
  proficientCount: number;
  percentProficient: number;
  percentProficientPrior: number;
  growthStudentCount: number;
  medianPercentOfProjected: number;
  medianGrowth: number;
  medianProjected: number;
  aboveProjectedCount: number;
}

export interface BandCount {
  band: Band;
  count: number;
  percent: number;
  priorCount: number;
}

export interface ProficiencyDistribution {
  freshness: Freshness;
  priorWindowName: string;
  total: number;
  bands: BandCount[];
}

export type AttentionReason =
  | "domain-dropped"
  | "band-down"
  | "below-projected"
  | "score-dropped"
  | "ready-for-challenge";

export interface AttentionItem {
  student: StudentRef;
  kind: "support" | "challenge";
  reason: AttentionReason;
  reasonLabel: string;
  detail: string;
}

export interface NeedsAttention {
  freshness: Freshness;
  items: AttentionItem[];
}

/* ---------- Standards ---------- */

export interface StandardMasteryRow {
  standard: Standard;
  itemCount: number;
  studentCount: number;
  masteredCount: number;
  developingCount: number;
  notYetCount: number;
  percentMastered: number;
  percentCorrect: number;
}

export interface StandardsMastery {
  freshness: Freshness;
  rows: StandardMasteryRow[]; // weakest first
}

export interface WrongAnswer {
  key: string;
  text: string;
  count: number;
  misconception: string | null;
}

export interface ItemResult {
  itemId: string;
  number: number;
  prompt: string;
  correctKey: string;
  correctAnswer: string;
  responseCount: number;
  correctCount: number;
  percentCorrect: number;
  mostCommonWrong: WrongAnswer | null;
}

export interface StudentStandardScore {
  student: StudentRef;
  correct: number;
  total: number;
  percent: number;
  level: MasteryLevel;
}

export interface MisconceptionGroup {
  misconception: string;
  /** Example answer, e.g. "3/7 on item 16" */
  example: string;
  /** Each student chose this kind of answer on at least this many items. */
  minItems: number;
  students: StudentStandardScore[];
}

export interface StandardDetail {
  freshness: Freshness;
  mastery: StandardMasteryRow;
  items: ItemResult[];
  misconceptionGroups: MisconceptionGroup[];
  notYet: StudentStandardScore[];
  developing: StudentStandardScore[];
}

/* ---------- Student detail ---------- */

export interface StandardScore {
  correct: number;
  total: number;
  percent: number;
}

export interface StudentStandardMastery {
  standard: Standard;
  prior: StandardScore | null;
  latest: StandardScore;
  level: MasteryLevel;
}

export interface StudentDetail {
  student: StudentRef;
  joinedWindowId: WindowId;
  results: ResultWithWindow[]; // chronological; windows without a result are omitted
  missingWindows: AssessmentWindow[];
  growth: Growth | null;
  summary: WrittenSummary;
  mastery: StudentStandardMastery[];
  latestWindow: AssessmentWindow;
  priorWindow: AssessmentWindow;
}

export interface StudentNeighbors {
  previous: StudentRef | null;
  next: StudentRef | null;
  position: number; // 1-based
  total: number;
}
