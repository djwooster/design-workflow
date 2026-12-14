"use client";

import { useState } from "react";
import { ScoreHistoryChart } from "@/components/charts/score-history-chart";
import { Sparkline } from "@/components/charts/sparkline";
import { AnimatedNumber } from "@/components/ui/animated-number";
import { BandBadge, MasteryBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { DataTable, type Column } from "@/components/ui/data-table";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import type { Band, MasteryLevel } from "@/lib/types";

/* Sample content for demonstrating components. Not student data. */

interface DemoRow {
  code: string;
  name: string;
  percent: number;
  band: Band;
  level: MasteryLevel;
}

const demoRows: DemoRow[] = [
  { code: "5.NF.A.1", name: "Adding fractions with different denominators", percent: 41.7, band: "approaching", level: "not-yet" },
  { code: "5.NBT.B.7", name: "Calculating with decimals", percent: 72.5, band: "meets", level: "developing" },
  { code: "5.MD.C.5", name: "Finding the volume of a box", percent: 90.3, band: "exceeds", level: "mastered" },
];

const demoColumns: Column<DemoRow>[] = [
  { key: "code", header: "Standard", sortValue: (r) => r.code, render: (r) => <span className="tabular text-text-primary">{r.code}</span> },
  { key: "name", header: "Name", sortValue: (r) => r.name, render: (r) => r.name },
  { key: "percent", header: "Percent correct", numeric: true, sortValue: (r) => r.percent, render: (r) => `${r.percent.toFixed(1)}%` },
  { key: "band", header: "Band", render: (r) => <BandBadge band={r.band} /> },
  { key: "level", header: "Mastery", render: (r) => <MasteryBadge level={r.level} /> },
];

export function TableDemo() {
  return (
    <Card>
      <DataTable rows={demoRows} columns={demoColumns} rowKey={(r) => r.code} caption="Example table" initialSort={{ key: "percent", direction: "asc" }} />
    </Card>
  );
}

export function EmptyTableDemo() {
  return (
    <Card>
      <DataTable
        rows={[] as DemoRow[]}
        columns={demoColumns}
        rowKey={(r) => r.code}
        caption="Empty table"
        empty={{ title: "No results yet", description: "Results appear here after the next benchmark window closes." }}
      />
    </Card>
  );
}

export function ChartDemo() {
  return (
    <ScoreHistoryChart
      label="Example score history: Spring 198, Fall 193, Winter 220"
      data={[
        { window: "Spring", score: 198, band: "meets", meetsCut: 198, projected: null },
        { window: "Fall", score: 193, band: "approaching", meetsCut: 200, projected: 193 },
        { window: "Winter", score: 220, band: "meets", meetsCut: 205, projected: 209 },
      ]}
    />
  );
}

export function SparklineDemo() {
  return (
    <Sparkline
      label="Example trend: 198, 193, 220"
      points={[
        { windowId: "spring-2026", shortName: "Spring", scaleScore: 198 },
        { windowId: "fall-2026", shortName: "Fall", scaleScore: 193 },
        { windowId: "winter-2026", shortName: "Winter", scaleScore: 220 },
      ]}
    />
  );
}

const motionItems = ["Fade plus slide on enter", "Lists stagger by 0.04s", "Ease-out only, 0.4s at most"];

export function MotionDemo() {
  const [run, setRun] = useState(0);
  const [value, setValue] = useState(62.5);
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <Card className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <p className="text-heading text-text-primary">Entrance and stagger</p>
          <Button onClick={() => setRun((n) => n + 1)}>Replay</Button>
        </div>
        <Stagger key={run} as="ul" className="flex flex-col gap-2">
          {motionItems.map((item) => (
            <StaggerItem as="li" key={item} className="rounded-md border border-border bg-surface-subtle px-3 py-2 text-body text-text-secondary">
              {item}
            </StaggerItem>
          ))}
        </Stagger>
      </Card>
      <Card className="flex flex-col gap-3 p-4">
        <div className="flex items-center justify-between">
          <p className="text-heading text-text-primary">Number change</p>
          <Button onClick={() => setValue((v) => (v === 62.5 ? 70.8 : 62.5))}>Change value</Button>
        </div>
        <AnimatedNumber value={value} format="percent" className="text-metric tabular text-text-primary" />
        <p className="text-body-sm text-text-muted">Animated with Motion&apos;s animate(), 0.4s ease-out.</p>
      </Card>
    </div>
  );
}
