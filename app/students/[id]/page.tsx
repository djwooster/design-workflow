import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { GrowthCard } from "@/components/student/growth-card";
import { MasteryTable } from "@/components/student/mastery-table";
import { ResultsTable } from "@/components/student/results-table";
import { ScoreHistoryCard } from "@/components/student/score-history-card";
import { StudentNav } from "@/components/student/student-nav";
import { BandBadge } from "@/components/ui/badge";
import { TextLink } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/motion";
import { SummaryPanel } from "@/components/ui/summary-panel";
import { CURRENT_CLASS_ID } from "@/lib/config";
import { getAssessmentWindows, getStudent, getStudentIds, getStudentNeighbors } from "@/lib/data";

export async function generateStaticParams() {
  const ids = await getStudentIds(CURRENT_CLASS_ID);
  return ids.map((id) => ({ id }));
}

export async function generateMetadata({ params }: PageProps<"/students/[id]">): Promise<Metadata> {
  const { id } = await params;
  const student = await getStudent(id);
  return { title: student ? student.student.displayName : "Student not found" };
}

export default async function StudentPage({ params }: PageProps<"/students/[id]">) {
  const { id } = await params;
  const [student, neighbors, windows] = await Promise.all([
    getStudent(id),
    getStudentNeighbors(CURRENT_CLASS_ID, id),
    getAssessmentWindows(),
  ]);
  if (!student || !neighbors) notFound();

  const latest = student.results.find((r) => r.windowId === student.latestWindow.id);
  const joinedWindowName = windows.find((w) => w.id === student.joinedWindowId)?.name ?? "a later window";

  return (
    <PageContainer>
      <PageHeader
        eyebrow={
          <TextLink href="/" className="inline-flex items-center gap-1 text-body-sm">
            <ArrowLeftIcon className="size-3.5" />
            Class overview
          </TextLink>
        }
        title={student.student.displayName}
        subtitle={
          latest ? (
            <span className="inline-flex flex-wrap items-center gap-2">
              <span>
                {student.latestWindow.name}: <span className="tabular text-text-primary">{latest.scaleScore}</span>
              </span>
              <BandBadge band={latest.band} />
            </span>
          ) : (
            "No Winter score yet"
          )
        }
        actions={<StudentNav neighbors={neighbors} />}
      />

      <Reveal>
        <SummaryPanel summary={student.summary} eyebrow="Strengths and gaps" />
      </Reveal>

      <Reveal delay={0.08} className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ScoreHistoryCard student={student} windows={windows} />
        </div>
        <GrowthCard growth={student.growth} firstName={student.student.firstName} />
      </Reveal>

      <Reveal delay={0.16}>
        <Card>
          <CardHeader
            title="Mastery by standard"
            description="Mastered is 80% or more of points; Developing is 50–79%; Not yet is below 50%."
            className="pb-2"
          />
          <MasteryTable rows={student.mastery} />
        </Card>
      </Reveal>

      <Reveal delay={0.2}>
        <Card>
          <CardHeader title="Recent assessment results" className="pb-2" />
          <ResultsTable
            results={student.results}
            missing={student.missingWindows}
            firstName={student.student.firstName}
            joinedWindowName={joinedWindowName}
          />
        </Card>
      </Reveal>
    </PageContainer>
  );
}
