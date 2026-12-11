import { GrowthComparison } from "@/components/charts/growth-comparison";
import { GrowthBadge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { formatPercent } from "@/lib/format";
import type { Growth } from "@/lib/types";

export function GrowthCard({ growth, firstName }: { growth: Growth | null; firstName: string }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader title="Growth vs. projected" description="Fall to Winter, in scale score points" action={growth ? <GrowthBadge status={growth.status} /> : null} />
      <CardBody className="flex flex-1 flex-col gap-5">
        {growth ? (
          <>
            <GrowthComparison growth={growth} />
            <div className="mt-auto border-t border-border pt-4">
              <p className="text-metric tabular text-text-primary">{formatPercent(growth.percentOfProjected)}</p>
              <p className="mt-1 text-body-sm text-text-secondary">
                of projected growth. Projected growth is the typical gain for students who scored like {firstName} in Fall.
              </p>
            </div>
          </>
        ) : (
          <EmptyState title="Growth not available" description={`Growth needs both a Fall and a Winter score for ${firstName}.`} />
        )}
      </CardBody>
    </Card>
  );
}
