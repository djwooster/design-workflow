"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useId, useState } from "react";
import { motionTokens } from "@/lib/design/motion";
import { formatDate } from "@/lib/format";
import type { WrittenSummary } from "@/lib/types";
import { cn } from "@/lib/cn";
import { ChevronDownIcon } from "./icons";

/**
 * A written summary on an accent tint. Its source and freshness are always shown, and
 * the evidence behind it is one click away.
 */
export function SummaryPanel({ summary, eyebrow = "Summary" }: { summary: WrittenSummary; eyebrow?: string }) {
  const [open, setOpen] = useState(false);
  const evidenceId = useId();

  return (
    <section aria-label={eyebrow} className="rounded-lg border border-accent-border bg-accent-subtle">
      <div className="flex flex-col gap-3 p-4">
        <p className="text-label uppercase text-accent">{eyebrow}</p>
        <p className="max-w-3xl text-body text-text-primary">{summary.text}</p>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="text-body-sm text-text-secondary">
            Based on {summary.freshness.label},{" "}
            <time dateTime={summary.freshness.date}>{formatDate(summary.freshness.date)}</time>
          </p>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={evidenceId}
            onClick={() => setOpen((v) => !v)}
            className="focus-ring inline-flex cursor-pointer items-center gap-1 rounded-sm text-body-sm font-medium text-accent transition-colors duration-150 ease-out hover:text-accent-hover"
          >
            {open ? "Hide evidence" : "Show evidence"}
            <ChevronDownIcon className={cn("size-3.5 transition-transform duration-150 ease-out", open && "rotate-180")} />
          </button>
        </div>
      </div>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            id={evidenceId}
            key="evidence"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.out }}
            className="overflow-hidden"
          >
            {summary.evidence.length > 0 ? (
              <dl className="mx-4 mb-2 divide-y divide-accent-border border-t border-accent-border">
                {summary.evidence.map((e) => (
                  <div key={e.label} className="flex items-baseline justify-between gap-6 py-2">
                    <dt className="text-body-sm text-text-secondary">{e.label}</dt>
                    <dd className="text-right text-body-sm text-text-primary">
                      {e.href ? (
                        <Link href={e.href} className="focus-ring rounded-sm font-medium text-accent underline-offset-2 hover:text-accent-hover hover:underline">
                          {e.value}
                        </Link>
                      ) : (
                        <span className="tabular">{e.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="border-t border-accent-border px-4 py-3 text-body-sm text-text-secondary">
                No supporting figures are available for this summary.
              </p>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
