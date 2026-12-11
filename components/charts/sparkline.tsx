"use client";

import { Line, LineChart, YAxis } from "recharts";
import { chartColors, chartLayout, chartSize } from "@/lib/design/chart";
import type { ScorePoint } from "@/lib/types";
import { ClientOnly } from "@/components/ui/client-only";

/** Tiny score trend across assessment windows. */
export function Sparkline({ points, label }: { points: ScorePoint[]; label: string }) {
  if (points.length < 2) {
    return <span className="text-body-sm text-text-muted">Not enough data</span>;
  }
  const last = points.length - 1;
  return (
    <div role="img" aria-label={label} className="inline-block align-middle">
      <ClientOnly fallback={<div className="h-6 w-18" />}>
      <LineChart
        width={chartSize.sparklineWidth}
        height={chartSize.sparklineHeight}
        data={points}
        margin={chartLayout.sparklineMargin}
        accessibilityLayer={false}
      >
        <YAxis hide domain={["dataMin - 4", "dataMax + 4"]} />
        <Line
          type="linear"
          dataKey="scaleScore"
          stroke={chartColors.series1}
          strokeWidth={1.5}
          isAnimationActive={false}
          dot={(props: { cx?: number; cy?: number; index?: number }) =>
            props.index === last ? (
              <circle key="last" cx={props.cx} cy={props.cy} r={2} fill={chartColors.series1} />
            ) : (
              <g key={props.index} />
            )
          }
        />
      </LineChart>
      </ClientOnly>
    </div>
  );
}
