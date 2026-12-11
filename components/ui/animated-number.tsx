"use client";

import { animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { motionTokens } from "@/lib/design/motion";
import { formatPercent, formatScore, formatSigned } from "@/lib/format";

export type NumberFormat = "score" | "percent" | "signed";

const formatters: Record<NumberFormat, (n: number) => string> = {
  score: formatScore,
  percent: formatPercent,
  signed: formatSigned,
};

/**
 * Renders the final value on the server, then animates to new values with Motion's
 * animate(). On first mount it counts up from zero while its container fades in.
 */
export function AnimatedNumber({ value, format = "score", className }: { value: number; format?: NumberFormat; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const previous = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const fmt = formatters[format];
    const from = previous.current ?? 0;
    previous.current = value;
    if (reduceMotion || from === value) {
      node.textContent = fmt(value);
      return;
    }
    const controls = animate(from, value, {
      duration: motionTokens.duration.slow,
      ease: motionTokens.ease.out,
      onUpdate: (v) => {
        node.textContent = fmt(v);
      },
    });
    return () => controls.stop();
  }, [value, format, reduceMotion]);

  return (
    <span ref={ref} className={className}>
      {formatters[format](value)}
    </span>
  );
}
