"use client";

import { bandRank } from "@/lib/domain";
import { formatScore, formatSigned } from "@/lib/format";
import type { RosterRow } from "@/lib/types";
import { Sparkline } from "@/components/charts/sparkline";
import { BandBadge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/ui/data-table";
import { cn } from "@/lib/cn";

const columns: Column<RosterRow>[] = [
  {
    key: "student",
    header: "Student",
    sortValue: (r) => r.student.displayName,
    render: (r) => r.student.displayName,
  },
  {
    key: "score",
    header: "Winter score",
    numeric: true,
    sortValue: (r) => r.latest.scaleScore,
    render: (r) => formatScore(r.latest.scaleScore),
  },
  {
    key: "band",
    header: "Band",
    sortValue: (r) => bandRank(r.latest.band) * 1000 + r.latest.scaleScore,
    render: (r) => <BandBadge band={r.latest.band} />,
  },
  {
    key: "growth",
    header: "Growth vs. projected",
    numeric: true,
    sortValue: (r) => r.growth?.percentOfProjected ?? -Infinity,
    render: (r) =>
      r.growth ? (
        <span className="inline-flex items-baseline gap-1.5">
          <span className={cn(r.growth.status === "below" ? "text-text-primary" : "text-accent")}>{formatSigned(r.growth.actual)}</span>
          <span className="text-text-muted">/ {formatSigned(r.growth.projected)}</span>
          <span className="sr-only">
            {r.growth.status === "below" ? "below projected" : r.growth.status === "met" ? "met projected" : "above projected"}
          </span>
        </span>
      ) : (
        <span className="text-text-muted">No Fall score</span>
      ),
  },
  {
    key: "status",
    header: "Status",
    sortValue: (r) => (r.growth ? ["below", "met", "above"].indexOf(r.growth.status) : -1),
    render: (r) =>
      r.growth ? (
        <span className={cn("text-body-sm", r.growth.status === "below" ? "text-text-secondary" : "text-accent")}>
          {r.growth.status === "below" ? "Below projected" : r.growth.status === "met" ? "Met projected" : "Above projected"}
        </span>
      ) : (
        <span className="text-body-sm text-text-muted">—</span>
      ),
  },
  {
    key: "trend",
    header: "Trend",
    className: "w-24",
    render: (r) => (
      <Sparkline
        points={r.history}
        label={`${r.student.displayName}: ${r.history.map((p) => `${p.shortName} ${p.scaleScore}`).join(", ")}`}
      />
    ),
  },
];

/** Sortable class roster. Clicking a row opens the student. */
export function RosterTable({ rows }: { rows: RosterRow[] }) {
  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowKey={(r) => r.student.id}
      rowHref={(r) => `/students/${r.student.id}`}
      caption="Class roster with Winter scores, bands, growth, and trend"
      initialSort={{ key: "student", direction: "asc" }}
      empty={{ title: "No students on this roster", description: "Students appear here once they are rostered to this class." }}
    />
  );
}
