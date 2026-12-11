import { MASTERY_ORDER, percent } from "@/lib/domain";
import { db } from "@/lib/mock";
import type {
  ItemResult,
  MisconceptionGroup,
  StandardDetail,
  StandardMasteryRow,
  StandardsMastery,
  StudentStandardScore,
} from "@/lib/types";
import {
  LATEST_WINDOW_ID,
  freshnessFor,
  itemsFor,
  levelFor,
  misconceptionLabel,
  optionKey,
  rosterStudents,
  standardByCode,
  standardScore,
  toRef,
} from "./internal";

/** Minimum number of a standard's items on which a student chose the same misconception answer. */
const MISCONCEPTION_MIN_ITEMS = 3;

function studentScores(code: string): StudentStandardScore[] {
  return rosterStudents().flatMap((s) => {
    const score = standardScore(s.id, LATEST_WINDOW_ID, code);
    return score ? [{ student: toRef(s), ...score, level: levelFor(score) }] : [];
  });
}

function masteryRow(code: string): StandardMasteryRow {
  const standard = standardByCode(code)!;
  const scores = studentScores(code);
  const count = (level: string) => scores.filter((s) => s.level === level).length;
  const totalCorrect = scores.reduce((a, s) => a + s.correct, 0);
  const totalPossible = scores.reduce((a, s) => a + s.total, 0);
  return {
    standard,
    itemCount: itemsFor(LATEST_WINDOW_ID, code).length,
    studentCount: scores.length,
    masteredCount: count("mastered"),
    developingCount: count("developing"),
    notYetCount: count("not-yet"),
    percentMastered: percent(count("mastered"), scores.length),
    percentCorrect: percent(totalCorrect, totalPossible),
  };
}

export async function getStandardsMastery(classId: string): Promise<StandardsMastery> {
  void classId;
  const rows = db.standards
    .map((s) => masteryRow(s.code))
    .sort((a, b) => a.percentMastered - b.percentMastered || a.percentCorrect - b.percentCorrect);
  return { freshness: freshnessFor(), rows };
}

function itemResults(code: string): ItemResult[] {
  return itemsFor(LATEST_WINDOW_ID, code).map((item) => {
    const rs = db.responses.filter((r) => r.itemId === item.id);
    const correctCount = rs.filter((r) => r.correct).length;
    const wrongCounts = new Map<number, number>();
    for (const r of rs) {
      if (!r.correct && r.chosenIndex !== null) wrongCounts.set(r.chosenIndex, (wrongCounts.get(r.chosenIndex) ?? 0) + 1);
    }
    const top = [...wrongCounts.entries()].sort((a, b) => b[1] - a[1] || a[0] - b[0])[0];
    return {
      itemId: item.id,
      number: item.number,
      prompt: item.prompt ?? `Item ${item.number}`,
      correctKey: optionKey(item.correctIndex ?? 0),
      correctAnswer: item.options?.[item.correctIndex ?? 0] ?? "",
      responseCount: rs.length,
      correctCount,
      percentCorrect: percent(correctCount, rs.length),
      mostCommonWrong: top
        ? {
            key: optionKey(top[0]),
            text: item.options?.[top[0]] ?? "",
            count: top[1],
            misconception: misconceptionLabel(item.misconceptions[top[0]]),
          }
        : null,
    };
  });
}

function misconceptionGroups(code: string, scores: StudentStandardScore[]): MisconceptionGroup[] {
  const items = itemsFor(LATEST_WINDOW_ID, code);
  const ids = new Set(items.flatMap((it) => Object.values(it.misconceptions)));
  const groups: MisconceptionGroup[] = [];

  for (const id of ids) {
    const optionByItem = new Map(
      items.flatMap((it) => {
        const entry = Object.entries(it.misconceptions).find(([, m]) => m === id);
        return entry ? [[it.id, Number(entry[0])] as const] : [];
      }),
    );
    const chooserCounts = new Map<string, number>();
    const itemCounts = new Map<string, number>();
    for (const r of db.responses) {
      const idx = optionByItem.get(r.itemId);
      if (idx === undefined || r.chosenIndex !== idx) continue;
      chooserCounts.set(r.studentId, (chooserCounts.get(r.studentId) ?? 0) + 1);
      itemCounts.set(r.itemId, (itemCounts.get(r.itemId) ?? 0) + 1);
    }
    const members = scores.filter(
      (s) => s.level !== "mastered" && (chooserCounts.get(s.student.id) ?? 0) >= MISCONCEPTION_MIN_ITEMS,
    );
    if (members.length < 2) continue;

    const [topItemId] = [...itemCounts.entries()].sort((a, b) => b[1] - a[1])[0];
    const topItem = items.find((it) => it.id === topItemId)!;
    groups.push({
      misconception: misconceptionLabel(id)!,
      example: `${topItem.options![optionByItem.get(topItemId)!]} on item ${topItem.number}`,
      minItems: MISCONCEPTION_MIN_ITEMS,
      students: members,
    });
  }
  return groups;
}

export async function getStandardDetail(classId: string, code: string): Promise<StandardDetail | null> {
  void classId;
  if (!standardByCode(code)) return null;
  const scores = studentScores(code);
  const byLevel = (level: string) =>
    scores.filter((s) => s.level === level).sort((a, b) => a.percent - b.percent || a.student.displayName.localeCompare(b.student.displayName));
  return {
    freshness: freshnessFor(),
    mastery: masteryRow(code),
    items: itemResults(code),
    misconceptionGroups: misconceptionGroups(code, scores),
    notYet: byLevel(MASTERY_ORDER[0]),
    developing: byLevel(MASTERY_ORDER[1]),
  };
}
