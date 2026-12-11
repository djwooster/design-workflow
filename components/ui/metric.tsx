import type { ReactNode } from "react";
import { AnimatedNumber, type NumberFormat } from "./animated-number";
import { Eyebrow } from "./text";

/** Headline number with its label and a line of context. */
export function Metric({ label, value, format = "score", suffix, context }: { label: string; value: number; format?: NumberFormat; suffix?: string; context?: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <Eyebrow>{label}</Eyebrow>
      <p className="flex items-baseline gap-1.5">
        <AnimatedNumber value={value} format={format} className="text-metric tabular text-text-primary" />
        {suffix ? <span className="text-body-sm text-text-muted">{suffix}</span> : null}
      </p>
      {context ? <div className="text-body-sm text-text-secondary">{context}</div> : null}
    </div>
  );
}
