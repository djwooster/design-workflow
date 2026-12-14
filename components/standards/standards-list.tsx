import Link from "next/link";
import { formatPercent } from "@/lib/format";
import type { StandardMasteryRow } from "@/lib/types";
import { cn } from "@/lib/cn";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Meter } from "@/components/ui/meter";
import { Freshness } from "@/components/ui/freshness";
import type { Freshness as FreshnessType } from "@/lib/types";

/** Standards sorted weakest first. Selection lives in the URL so it can be shared. */
export function StandardsList({ rows, selectedCode, freshness }: { rows: StandardMasteryRow[]; selectedCode: string | null; freshness: FreshnessType }) {
  return (
    <Card className="overflow-hidden">
      <CardHeader title="Class mastery by standard" description={<Freshness freshness={freshness} className="inline" />} className="pb-3" />
      {rows.length === 0 ? (
        <EmptyState className="m-4" title="No standards yet" description="Standards appear after a benchmark with item-level results." />
      ) : (
        <ul className="border-t border-border">
          {rows.map((row) => {
            const selected = row.standard.code === selectedCode;
            return (
              <li key={row.standard.code} className="border-b border-border last:border-b-0">
                <Link
                  href={`/standards?code=${row.standard.code}`}
                  aria-current={selected ? "true" : undefined}
                  scroll={false}
                  className={cn(
                    "focus-ring flex flex-col gap-2 px-4 py-3 transition-colors duration-150 ease-out",
                    selected ? "bg-accent-subtle" : "hover:bg-surface-subtle",
                  )}
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className={cn("text-body font-medium", selected ? "text-accent" : "text-text-primary")}>{row.standard.shortName}</span>
                    <span className="shrink-0 text-body-sm text-text-muted">{row.standard.code}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Meter value={row.percentMastered} label={`${row.standard.shortName}: ${formatPercent(row.percentMastered)} mastered`} />
                    <span className="shrink-0 whitespace-nowrap text-right text-body-sm text-text-secondary">
                      <span className="tabular">{row.masteredCount}</span> of <span className="tabular">{row.studentCount}</span> mastered
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
