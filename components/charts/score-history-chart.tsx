"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { chartColors, chartLayout, chartSize, chartTickClass } from "@/lib/design/chart";
import { BAND_LABEL } from "@/lib/domain";
import { formatScore } from "@/lib/format";
import type { Band } from "@/lib/types";
import { ClientOnly } from "@/components/ui/client-only";
import { ChartLegend, ChartTooltipCard, type TooltipRow } from "./chart-parts";

export interface ScoreHistoryPoint {
  window: string;
  score: number | null;
  band: Band | null;
  meetsCut: number;
  projected: number | null;
}

/** Scale score across windows, with the Meets cut for each window and the projected Winter score. */
export function ScoreHistoryChart({ data, label }: { data: ScoreHistoryPoint[]; label: string }) {
  const values = data.flatMap((d) => [d.score, d.meetsCut, d.projected]).filter((v): v is number => v !== null);
  const min = Math.floor((Math.min(...values) - 6) / 10) * 10;
  const max = Math.ceil((Math.max(...values) + 6) / 10) * 10;
  const hasProjection = data.some((d) => d.projected !== null);

  return (
    <div className="flex flex-col gap-3">
      <div role="img" aria-label={label}>
        <ClientOnly fallback={<div className="h-55 w-full" />}>
        <ResponsiveContainer width="100%" height={chartSize.height}>
          <LineChart data={data} margin={chartLayout.margin}>
            <CartesianGrid vertical={false} stroke={chartColors.grid} />
            <XAxis dataKey="window" axisLine={false} tickLine={false} tick={{ className: chartTickClass }} tickMargin={chartLayout.tickMargin} padding={chartLayout.xPadding} />
            <YAxis domain={[min, max]} axisLine={false} tickLine={false} tick={{ className: chartTickClass }} tickCount={5} width={chartLayout.yAxisWidth} />
            <Tooltip
              cursor={{ stroke: chartColors.grid, strokeWidth: 1 }}
              content={({ active, payload, label: windowLabel }) => {
                if (!active || !payload?.length) return null;
                const point = payload[0].payload as ScoreHistoryPoint;
                const rows: TooltipRow[] = [];
                if (point.score !== null) {
                  rows.push({
                    label: point.band ? `Score · ${BAND_LABEL[point.band]}` : "Score",
                    value: formatScore(point.score),
                    colorClass: "bg-data-1",
                  });
                }
                if (point.projected !== null && point.window !== data[0]?.window && point.projected !== point.score) {
                  rows.push({ label: "Projected", value: formatScore(point.projected), colorClass: "bg-data-2" });
                }
                rows.push({ label: "Meets cut", value: formatScore(point.meetsCut), colorClass: "bg-chart-reference" });
                return <ChartTooltipCard title={String(windowLabel)} rows={rows} />;
              }}
            />
            <Line
              type="linear"
              dataKey="meetsCut"
              stroke={chartColors.reference}
              strokeWidth={1}
              strokeDasharray={chartLayout.dash}
              dot={false}
              activeDot={false}
              isAnimationActive={false}
            />
            {hasProjection ? (
              <Line
                type="linear"
                dataKey="projected"
                stroke={chartColors.series2}
                strokeWidth={chartSize.strokeWidth}
                strokeDasharray={chartLayout.projectionDash}
                dot={{ r: chartSize.dotRadius, fill: chartColors.surface, stroke: chartColors.series2, strokeWidth: 1.5 }}
                activeDot={false}
                connectNulls
                isAnimationActive={false}
              />
            ) : null}
            <Line
              type="linear"
              dataKey="score"
              stroke={chartColors.series1}
              strokeWidth={chartSize.strokeWidth}
              dot={{ r: chartSize.dotRadius, fill: chartColors.series1, strokeWidth: 0 }}
              activeDot={{ r: chartSize.dotRadius + 1, fill: chartColors.series1, stroke: chartColors.surface, strokeWidth: 2 }}
              connectNulls
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
        </ClientOnly>
      </div>
      <ChartLegend
        items={[
          { label: "Scale score", colorClass: "bg-data-1" },
          ...(hasProjection ? [{ label: "Projected from Fall", colorClass: "border-data-2", swatch: "dashed" as const }] : []),
          { label: "Meets cut", colorClass: "border-chart-reference", swatch: "dashed" as const },
        ]}
      />
    </div>
  );
}
