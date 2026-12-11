"use client";

import { MASTERY_ORDER } from "@/lib/domain";
import { formatPercent, formatSigned } from "@/lib/format";
import type { StudentStandardMastery } from "@/lib/types";
import { MasteryBadge } from "@/components/ui/badge";
import { DataTable, type Column } from "@/components/ui/data-table";

const columns: Column<StudentStandardMastery>[] = [
  {
    key: "standard",
    header: "Standard",
    sortValue: (m) => m.standard.code,
    render: (m) => (
      <span className="flex flex-col">
        <span className="tabular text-text-primary">{m.standard.code}</span>
        <span className="text-body-sm text-text-muted">{m.standard.shortName}</span>
      </span>
    ),
  },
  {
    key: "fall",
    header: "Fall",
    numeric: true,
    sortValue: (m) => m.prior?.percent ?? -1,
    render: (m) =>
      m.prior ? (
        <span className="inline-flex flex-col items-end">
          <span>{formatPercent(m.prior.percent)}</span>
          <span className="text-body-sm text-text-muted">
            {m.prior.correct} of {m.prior.total}
          </span>
        </span>
      ) : (
        <span className="text-text-muted">—</span>
      ),
  },
  {
    key: "winter",
    header: "Winter",
    numeric: true,
    sortValue: (m) => m.latest.percent,
    render: (m) => (
      <span className="inline-flex flex-col items-end">
        <span>{formatPercent(m.latest.percent)}</span>
        <span className="text-body-sm text-text-muted">
          {m.latest.correct} of {m.latest.total}
        </span>
      </span>
    ),
  },
  {
    key: "change",
    header: "Change",
    numeric: true,
    sortValue: (m) => (m.prior ? m.latest.percent - m.prior.percent : 0),
    render: (m) =>
      m.prior ? (
        <span className="text-text-secondary">
          {formatSigned(m.latest.percent - m.prior.percent)}
          <span className="text-text-muted"> pts</span>
        </span>
      ) : (
        <span className="text-text-muted">—</span>
      ),
  },
  {
    key: "level",
    header: "Winter mastery",
    sortValue: (m) => MASTERY_ORDER.indexOf(m.level) * 1000 + m.latest.percent,
    render: (m) => <MasteryBadge level={m.level} />,
  },
];

export function MasteryTable({ rows }: { rows: StudentStandardMastery[] }) {
  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowKey={(m) => m.standard.code}
      caption="Mastery by standard, Fall and Winter"
      initialSort={{ key: "level", direction: "asc" }}
      empty={{ title: "No standard results yet", description: "Mastery appears after a benchmark with item-level results." }}
    />
  );
}
