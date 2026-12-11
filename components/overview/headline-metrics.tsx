import { formatPercent, formatSigned } from "@/lib/format";
import type { ClassMetrics } from "@/lib/types";
import { Card } from "@/components/ui/card";
import { Metric } from "@/components/ui/metric";
import { Num } from "@/components/ui/text";

/** Average scale score, % at or above Meets, and median growth vs. projected. */
export function HeadlineMetrics({ metrics }: { metrics: ClassMetrics }) {
  const scoreChange = metrics.averageScore - metrics.averageScorePrior;
  return (
    <Card className="grid grid-cols-1 divide-y divide-border md:grid-cols-3 md:divide-x md:divide-y-0">
      <div className="p-4">
        <Metric
          label="Average scale score"
          value={metrics.averageScore}
          format="score"
          context={
            <>
              <Num>{formatSigned(scoreChange)}</Num> since Fall (<Num>{Math.round(metrics.averageScorePrior)}</Num>)
            </>
          }
        />
      </div>
      <div className="p-4">
        <Metric
          label="At or above Meets"
          value={metrics.percentProficient}
          format="percent"
          context={
            <>
              <Num>{metrics.proficientCount}</Num> of <Num>{metrics.studentCount}</Num> students · Fall{" "}
              <Num>{formatPercent(metrics.percentProficientPrior)}</Num>
            </>
          }
        />
      </div>
      <div className="p-4">
        <Metric
          label="Median growth vs. projected"
          value={metrics.medianPercentOfProjected}
          format="percent"
          suffix="of projected"
          context={
            <>
              <Num>{formatSigned(metrics.medianGrowth)}</Num> points vs. <Num>{formatSigned(metrics.medianProjected)}</Num> projected ·{" "}
              <Num>{metrics.aboveProjectedCount}</Num> above projected
            </>
          }
        />
      </div>
    </Card>
  );
}
