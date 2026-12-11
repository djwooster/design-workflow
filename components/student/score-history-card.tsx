import { ScoreHistoryChart, type ScoreHistoryPoint } from "@/components/charts/score-history-chart";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import type { AssessmentWindow, StudentDetail } from "@/lib/types";

export function ScoreHistoryCard({ student, windows }: { student: StudentDetail; windows: AssessmentWindow[] }) {
  const { results, growth, missingWindows } = student;
  const priorScore = results.find((r) => r.windowId === growth?.fromWindowId)?.scaleScore ?? null;

  const data: ScoreHistoryPoint[] = windows.map((w) => {
    const r = results.find((x) => x.windowId === w.id);
    let projected: number | null = null;
    if (growth && priorScore !== null) {
      if (w.id === growth.fromWindowId) projected = priorScore;
      if (w.id === growth.toWindowId) projected = priorScore + growth.projected;
    }
    return { window: w.shortName, score: r?.scaleScore ?? null, band: r?.band ?? null, meetsCut: w.cuts.meets, projected };
  });

  const joinedName = windows.find((w) => w.id === student.joinedWindowId)?.name ?? "a later window";
  const label = `${student.student.displayName} scale scores: ${results.map((r) => `${r.window.shortName} ${r.scaleScore}`).join(", ")}`;

  return (
    <Card className="h-full">
      <CardHeader title="Score history" description="Scale score by assessment window. Spring is the grade 4 benchmark." />
      <CardBody className="flex flex-col gap-3">
        {results.length === 0 ? (
          <EmptyState title="No scores yet" description="Scores appear here after this student's first benchmark." />
        ) : (
          <ScoreHistoryChart data={data} label={label} />
        )}
        {missingWindows.map((w) => (
          <p key={w.id} className="text-body-sm text-text-muted">
            No {w.name} score: {student.student.firstName} joined this class in {joinedName}.
          </p>
        ))}
      </CardBody>
    </Card>
  );
}
