import { cn } from "@/lib/cn";

export type MeterTone = "accent" | "muted" | "below" | "approaching" | "meets" | "exceeds";

const fills: Record<MeterTone, string> = {
  accent: "bg-data-1",
  muted: "bg-border-strong",
  below: "bg-band-below-mark",
  approaching: "bg-band-approaching-mark",
  meets: "bg-band-meets-mark",
  exceeds: "bg-band-exceeds-mark",
};

/**
 * Horizontal bar for a 0–100 value. The width is data, so it is the one inline style;
 * colors come from tokens.
 */
export function Meter({ value, tone = "accent", label, className }: { value: number; tone?: MeterTone; label: string; className?: string }) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="meter"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(clamped * 10) / 10}
      className={cn("h-1.5 w-full overflow-hidden rounded-full bg-surface-subtle", className)}
    >
      <div className={cn("h-full rounded-full", fills[tone])} style={{ width: `${clamped}%` }} />
    </div>
  );
}
