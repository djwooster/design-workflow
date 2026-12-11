import { formatPercent } from "@/lib/format";
import type { StandardDetail } from "@/lib/types";
import { MasteryBadge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { Eyebrow } from "@/components/ui/text";
import { ItemResultsTable } from "./item-results-table";
import { StudentGroups } from "./student-groups";

export function StandardDetailPanel({ detail }: { detail: StandardDetail }) {
  const { mastery, items } = detail;
  const stats = [
    { level: "mastered" as const, count: mastery.masteredCount },
    { level: "developing" as const, count: mastery.developingCount },
    { level: "not-yet" as const, count: mastery.notYetCount },
  ];

  return (
    <div className="flex flex-col gap-4">
      <Card>
        <CardBody className="flex flex-col gap-4">
          <div>
            <Eyebrow>{mastery.standard.code}</Eyebrow>
            <h2 className="mt-1 text-title text-text-primary">{mastery.standard.shortName}</h2>
            <p className="mt-1 max-w-2xl text-body text-text-secondary">{mastery.standard.description}</p>
          </div>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-md border border-border bg-border md:grid-cols-4">
            <div className="flex flex-col gap-1 bg-surface p-3">
              <dt className="text-body-sm text-text-secondary">Class percent correct</dt>
              <dd className="tabular text-title text-text-primary">{formatPercent(mastery.percentCorrect)}</dd>
            </div>
            {stats.map((s) => (
              <div key={s.level} className="flex flex-col items-start gap-1 bg-surface p-3">
                <dt>
                  <MasteryBadge level={s.level} />
                </dt>
                <dd className="text-body-sm text-text-secondary">
                  <span className="tabular text-title text-text-primary">{s.count}</span> of {mastery.studentCount}
                </dd>
              </div>
            ))}
          </dl>
        </CardBody>
      </Card>

      <Card>
        <CardHeader
          title="Item results"
          description={`${items.length} items on the Winter benchmark · ${mastery.studentCount} students responded`}
          className="pb-2"
        />
        <ItemResultsTable items={items} />
      </Card>

      <Card>
        <CardHeader
          title="Students who haven't mastered this"
          description="Grouped by shared answer pattern, then by mastery level"
        />
        <CardBody>
          <StudentGroups groups={detail.misconceptionGroups} notYet={detail.notYet} developing={detail.developing} />
        </CardBody>
      </Card>
    </div>
  );
}
