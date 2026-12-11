import Link from "next/link";
import type { MisconceptionGroup, StudentStandardScore } from "@/lib/types";
import { MasteryBadge } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { Eyebrow } from "@/components/ui/text";

function StudentChips({ students }: { students: StudentStandardScore[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {students.map((s) => (
        <li key={s.student.id}>
          <Link
            href={`/students/${s.student.id}`}
            className="focus-ring inline-flex h-7 items-center gap-2 rounded-md border border-border bg-surface px-2.5 text-body-sm transition-colors duration-150 ease-out hover:border-border-strong hover:bg-surface-subtle"
          >
            <span className="font-medium text-text-primary">{s.student.displayName}</span>
            <span className="tabular text-text-muted">
              {s.correct} of {s.total}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Students who haven't mastered the standard, grouped so a teacher could form small groups. */
export function StudentGroups({
  groups,
  notYet,
  developing,
}: {
  groups: MisconceptionGroup[];
  notYet: StudentStandardScore[];
  developing: StudentStandardScore[];
}) {
  if (notYet.length === 0 && developing.length === 0) {
    return <EmptyState title="Every student has mastered this standard" description="No small groups are needed for this standard right now." />;
  }

  return (
    <div className="flex flex-col gap-5">
      {groups.map((g) => (
        <div key={g.misconception} className="rounded-md border border-accent-border bg-accent-subtle p-3">
          <p className="text-label uppercase text-accent">Shared answer pattern</p>
          <p className="mt-1 text-heading text-text-primary">{g.misconception}</p>
          <p className="mt-0.5 text-body-sm text-text-secondary">
            {g.students.length} students chose this kind of answer on at least {g.minItems} items, for example {g.example}.
          </p>
          <div className="mt-3">
            <StudentChips students={g.students} />
          </div>
        </div>
      ))}

      {[
        { level: "not-yet" as const, students: notYet },
        { level: "developing" as const, students: developing },
      ].map(({ level, students }) =>
        students.length > 0 ? (
          <div key={level} className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <MasteryBadge level={level} />
              <Eyebrow as="span">
                {students.length} {students.length === 1 ? "student" : "students"}
              </Eyebrow>
            </div>
            <StudentChips students={students} />
          </div>
        ) : null,
      )}
    </div>
  );
}
