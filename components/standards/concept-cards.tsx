import Link from "next/link";
import { formatPercent } from "@/lib/format";
import type { StandardDetail, StandardMasteryRow } from "@/lib/types";
import { cn } from "@/lib/cn";
import { EmptyState } from "@/components/ui/empty-state";
import { Freshness } from "@/components/ui/freshness";
import { Meter } from "@/components/ui/meter";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { standardsHref } from "./concepts";

/** Concept C: a card per skill, weakest first. Selecting a card opens its details in a drawer. */
export function ConceptCards({
  rows,
  details,
  selectedCode,
  freshness,
}: {
  rows: StandardMasteryRow[];
  details: Record<string, StandardDetail>;
  selectedCode: string | null;
  freshness: StandardDetail["freshness"];
}) {
  if (rows.length === 0) {
    return <EmptyState title="No skills yet" description="Skills appear after a benchmark with item-level results." />;
  }

  return (
    <div className="flex flex-col gap-3">
      <Freshness freshness={freshness} />
      <Stagger as="ul" className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {rows.map((row, index) => {
          const topWrong = details[row.standard.code]?.items
            .filter((i) => i.mostCommonWrong)
            .sort((a, b) => (b.mostCommonWrong?.count ?? 0) - (a.mostCommonWrong?.count ?? 0))[0];
          const selected = row.standard.code === selectedCode;
          return (
            <StaggerItem as="li" key={row.standard.code}>
              <Link
                href={standardsHref("c", row.standard.code)}
                scroll={false}
                aria-current={selected ? "true" : undefined}
                className={cn(
                  "focus-ring flex h-full flex-col gap-4 rounded-lg border bg-surface p-4 transition-colors duration-150 ease-out",
                  selected ? "border-accent-border bg-accent-subtle" : "border-border hover:border-border-strong",
                )}
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-body-sm text-text-muted">
                    {index === 0 ? "Weakest · " : ""}
                    {row.standard.code}
                  </span>
                  <span className="text-heading text-text-primary">{row.standard.shortName}</span>
                </div>

                <div className="flex flex-col gap-2">
                  <p className="flex items-baseline gap-1.5">
                    <span className="text-metric tabular text-text-primary">{row.masteredCount}</span>
                    <span className="text-body-sm text-text-secondary">of {row.studentCount} mastered</span>
                  </p>
                  <Meter value={row.percentMastered} label={`${row.standard.shortName}: ${formatPercent(row.percentMastered)} mastered`} />
                  <p className="text-body-sm text-text-muted">
                    <span className="tabular">{row.developingCount}</span> developing · <span className="tabular">{row.notYetCount}</span> not yet
                  </p>
                </div>

                <div className="mt-auto border-t border-border pt-3">
                  {topWrong?.mostCommonWrong ? (
                    <p className="text-body-sm text-text-secondary">
                      Most missed: item {topWrong.number}, <span className="tabular text-text-primary">{topWrong.mostCommonWrong.text}</span>{" "}
                      chosen by <span className="tabular">{topWrong.mostCommonWrong.count}</span>
                    </p>
                  ) : (
                    <p className="text-body-sm text-text-muted">No common wrong answer</p>
                  )}
                </div>
              </Link>
            </StaggerItem>
          );
        })}
      </Stagger>
    </div>
  );
}
