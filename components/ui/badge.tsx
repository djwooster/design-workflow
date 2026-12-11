import type { ReactNode } from "react";
import { BAND_LABEL, GROWTH_STATUS_LABEL, MASTERY_LABEL } from "@/lib/domain";
import { cn } from "@/lib/cn";
import type { Band, GrowthStatus, MasteryLevel } from "@/lib/types";

export type BadgeTone = "neutral" | "accent" | Band;

const tones: Record<BadgeTone, string> = {
  neutral: "bg-surface-subtle text-text-secondary",
  accent: "bg-accent-subtle text-accent",
  below: "bg-band-below text-band-below-fg",
  approaching: "bg-band-approaching text-band-approaching-fg",
  meets: "bg-band-meets text-band-meets-fg",
  exceeds: "bg-band-exceeds text-band-exceeds-fg",
};

const dots: Record<BadgeTone, string> = {
  neutral: "bg-text-muted",
  accent: "bg-accent",
  below: "bg-band-below-fg",
  approaching: "bg-band-approaching-fg",
  meets: "bg-band-meets-fg",
  exceeds: "bg-band-exceeds-fg",
};

/** Small, rounded-full. Always carries a text label; color is never the only signal. */
export function Badge({ tone = "neutral", dot = false, children, className }: { tone?: BadgeTone; dot?: boolean; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-5 items-center gap-1.5 whitespace-nowrap rounded-full px-2 text-body-sm font-medium", tones[tone], className)}>
      {dot ? <span aria-hidden="true" className={cn("size-1.5 rounded-full", dots[tone])} /> : null}
      {children}
    </span>
  );
}

export function BandBadge({ band }: { band: Band }) {
  return (
    <Badge tone={band} dot>
      {BAND_LABEL[band]}
    </Badge>
  );
}

/** Mastery levels reuse the band palette: Mastered → meets, Developing → approaching, Not yet → below. */
const masteryTone: Record<MasteryLevel, BadgeTone> = {
  mastered: "meets",
  developing: "approaching",
  "not-yet": "below",
};

export function MasteryBadge({ level }: { level: MasteryLevel }) {
  return <Badge tone={masteryTone[level]}>{MASTERY_LABEL[level]}</Badge>;
}

const growthTone: Record<GrowthStatus, BadgeTone> = {
  above: "accent",
  met: "neutral",
  below: "neutral",
};

export function GrowthBadge({ status }: { status: GrowthStatus }) {
  return <Badge tone={growthTone[status]}>{GROWTH_STATUS_LABEL[status]}</Badge>;
}
