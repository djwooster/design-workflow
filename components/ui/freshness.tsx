import { formatDate } from "@/lib/format";
import type { Freshness as FreshnessType } from "@/lib/types";
import { cn } from "@/lib/cn";

/** "Based on Winter benchmark, Dec 4" */
export function Freshness({ freshness, className }: { freshness: FreshnessType; className?: string }) {
  return (
    <p className={cn("text-body-sm text-text-muted", className)}>
      Based on {freshness.label}, <time dateTime={freshness.date}>{formatDate(freshness.date)}</time>
    </p>
  );
}
