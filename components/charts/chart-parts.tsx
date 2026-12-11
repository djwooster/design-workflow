import { cn } from "@/lib/cn";

export type LegendSwatch = "line" | "dashed" | "dot" | "bar";

export interface LegendItem {
  label: string;
  /** A Tailwind background or border class from the data tokens, e.g. "bg-data-1". */
  colorClass: string;
  swatch?: LegendSwatch;
}

/** Custom chart legend: small swatch plus label, in body-sm. */
export function ChartLegend({ items, className }: { items: LegendItem[]; className?: string }) {
  return (
    <ul className={cn("flex flex-wrap items-center gap-x-4 gap-y-1", className)}>
      {items.map((item) => (
        <li key={item.label} className="flex items-center gap-1.5 text-body-sm text-text-secondary">
          <Swatch kind={item.swatch ?? "line"} colorClass={item.colorClass} />
          {item.label}
        </li>
      ))}
    </ul>
  );
}

function Swatch({ kind, colorClass }: { kind: LegendSwatch; colorClass: string }) {
  if (kind === "dot") return <span aria-hidden="true" className={cn("size-2 rounded-full", colorClass)} />;
  if (kind === "bar") return <span aria-hidden="true" className={cn("size-2.5 rounded-sm", colorClass)} />;
  if (kind === "dashed") return <span aria-hidden="true" className={cn("w-4 border-t-2 border-dashed", colorClass)} />;
  return <span aria-hidden="true" className={cn("h-0.5 w-4 rounded-full", colorClass)} />;
}

export interface TooltipRow {
  label: string;
  value: string;
  colorClass: string;
}

/** Tooltip on surface with a border and the popover shadow. */
export function ChartTooltipCard({ title, rows }: { title: string; rows: TooltipRow[] }) {
  return (
    <div className="min-w-36 rounded-md border border-border bg-surface px-3 py-2 shadow-popover">
      <p className="text-body-sm font-medium text-text-primary">{title}</p>
      <ul className="mt-1 flex flex-col gap-0.5">
        {rows.map((r) => (
          <li key={r.label} className="flex items-center justify-between gap-4 text-body-sm text-text-secondary">
            <span className="flex items-center gap-1.5">
              <span aria-hidden="true" className={cn("size-2 rounded-full", r.colorClass)} />
              {r.label}
            </span>
            <span className="tabular text-text-primary">{r.value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
