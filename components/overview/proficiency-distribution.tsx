import { BAND_LABEL } from "@/lib/domain";
import { formatPercent, formatSigned } from "@/lib/format";
import type { ProficiencyDistribution as Distribution } from "@/lib/types";
import { cn } from "@/lib/cn";
import { BandBadge } from "@/components/ui/badge";
import { Card, CardBody, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Num } from "@/components/ui/text";

const markClass = {
  below: "bg-band-below-mark",
  approaching: "bg-band-approaching-mark",
  meets: "bg-band-meets-mark",
  exceeds: "bg-band-exceeds-mark",
} as const;

/** Students per band: one stacked bar for shape, then a labeled row per band. */
export function ProficiencyDistribution({ distribution }: { distribution: Distribution }) {
  const { bands, total, priorWindowName } = distribution;
  return (
    <Card className="flex h-full flex-col">
      <CardHeader title="Proficiency distribution" description={`${total} students · change since ${priorWindowName}`} />
      <CardBody className="flex flex-1 flex-col gap-4">
        {total === 0 ? (
          <EmptyState title="No scores yet" description="The distribution appears once students have Winter benchmark scores." />
        ) : (
          <>
            <div
              role="img"
              aria-label={bands.map((b) => `${BAND_LABEL[b.band]}: ${b.count}`).join(", ")}
              className="flex h-3 w-full gap-0.5 overflow-hidden rounded-sm"
            >
              {bands
                .filter((b) => b.count > 0)
                .map((b) => (
                  <div key={b.band} className={cn("h-full", markClass[b.band])} style={{ width: `${b.percent}%` }} />
                ))}
            </div>
            <ul className="flex flex-col divide-y divide-border">
              {[...bands].reverse().map((b) => {
                const change = b.count - b.priorCount;
                return (
                  <li key={b.band} className="flex items-center justify-between gap-3 py-2 first:pt-0 last:pb-0">
                    <BandBadge band={b.band} />
                    <div className="flex items-baseline gap-3">
                      <Num className="text-numeric text-text-primary">{b.count}</Num>
                      <Num className="w-12 text-right text-body-sm text-text-muted">{formatPercent(b.percent)}</Num>
                      <span className="w-14 text-right text-body-sm text-text-muted">
                        <Num>{change === 0 ? "—" : formatSigned(change)}</Num>
                        <span className="sr-only"> since {priorWindowName}</span>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </>
        )}
      </CardBody>
    </Card>
  );
}
