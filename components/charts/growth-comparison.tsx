import { formatSigned } from "@/lib/format";
import type { Growth } from "@/lib/types";
import { cn } from "@/lib/cn";

/** Actual vs. projected growth as two aligned bars. Widths are data; colors are tokens. */
export function GrowthComparison({ growth }: { growth: Growth }) {
  const max = Math.max(growth.actual, growth.projected, 1);
  const rows = [
    { label: "Actual", value: growth.actual, fill: "bg-data-1" },
    { label: "Projected", value: growth.projected, fill: "bg-data-2" },
  ];
  return (
    <dl className="flex flex-col gap-3">
      {rows.map((row) => (
        <div key={row.label} className="grid grid-cols-6 items-center gap-3">
          <dt className="col-span-1 text-body-sm text-text-secondary">{row.label}</dt>
          <dd className="col-span-5 flex items-center gap-3">
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-surface-subtle">
              <div
                className={cn("h-full rounded-full", row.fill)}
                style={{ width: `${(Math.max(0, row.value) / max) * 100}%` }}
              />
            </div>
            <span className="w-10 text-right text-numeric tabular text-text-primary">{formatSigned(row.value)}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
