"use client";

import { AnimatePresence, motion } from "motion/react";
import { Fragment, useState } from "react";
import { motionTokens } from "@/lib/design/motion";
import { formatPercent } from "@/lib/format";
import type { StandardDetail, StandardMasteryRow } from "@/lib/types";
import { cn } from "@/lib/cn";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { Freshness } from "@/components/ui/freshness";
import { ChevronDownIcon } from "@/components/ui/icons";
import { Meter } from "@/components/ui/meter";
import { Table, TBody, TD, TH, THead } from "@/components/ui/table";
import { ItemResultsTable } from "./item-results-table";
import { StudentGroups } from "./student-groups";

/** Concept B: every skill in one table. Rows expand in place to show item results and student groups. */
export function ConceptTable({
  rows,
  details,
  initialOpen,
  freshness,
}: {
  rows: StandardMasteryRow[];
  details: Record<string, StandardDetail>;
  initialOpen: string | null;
  freshness: StandardDetail["freshness"];
}) {
  const [open, setOpen] = useState<Set<string>>(new Set(initialOpen ? [initialOpen] : []));
  const toggle = (code: string) =>
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(code)) next.delete(code);
      else next.add(code);
      return next;
    });

  if (rows.length === 0) {
    return <EmptyState title="No skills yet" description="Skills appear after a benchmark with item-level results." />;
  }

  return (
    <Card>
      <CardHeader
        title="Class mastery by skill"
        description={<Freshness freshness={freshness} className="inline" />}
        className="pb-2"
      />
      <Table caption="Class mastery by skill, weakest first">
        <THead>
          <tr>
            <TH>Skill</TH>
            <TH className="w-64">Mastered</TH>
            <TH numeric>Developing</TH>
            <TH numeric>Not yet</TH>
            <TH numeric>Class correct</TH>
            <TH className="w-10">
              <span className="sr-only">Expand</span>
            </TH>
          </tr>
        </THead>
        <TBody>
          {rows.map((row) => {
            const isOpen = open.has(row.standard.code);
            const detail = details[row.standard.code];
            const panelId = `skill-${row.standard.code}`;
            return (
              <Fragment key={row.standard.code}>
                <tr
                  onClick={() => toggle(row.standard.code)}
                  className={cn(
                    "cursor-pointer border-b border-border transition-colors duration-150 ease-out",
                    isOpen ? "bg-accent-subtle" : "hover:bg-surface-subtle",
                  )}
                >
                  <TD className="py-2.5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggle(row.standard.code);
                      }}
                      className="focus-ring flex cursor-pointer flex-col rounded-sm text-left"
                    >
                      <span className={cn("text-body font-medium", isOpen ? "text-accent" : "text-text-primary")}>
                        {row.standard.shortName}
                      </span>
                      <span className="text-body-sm text-text-muted">{row.standard.code}</span>
                    </button>
                  </TD>
                  <TD>
                    <span className="flex items-center gap-3">
                      <Meter value={row.percentMastered} label={`${row.standard.shortName}: ${formatPercent(row.percentMastered)} mastered`} />
                      <span className="shrink-0 whitespace-nowrap text-text-primary">
                        <span className="tabular">{row.masteredCount}</span> of <span className="tabular">{row.studentCount}</span>
                      </span>
                    </span>
                  </TD>
                  <TD numeric>{row.developingCount}</TD>
                  <TD numeric>{row.notYetCount}</TD>
                  <TD numeric>{formatPercent(row.percentCorrect)}</TD>
                  <TD className="text-text-muted">
                    <ChevronDownIcon className={cn("size-4 transition-transform duration-150 ease-out", isOpen && "rotate-180")} />
                  </TD>
                </tr>
                <tr className={cn(isOpen && "border-b border-border")}>
                  <td colSpan={6} className="p-0">
                    <AnimatePresence initial={false}>
                      {isOpen && detail ? (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.out }}
                          className="overflow-hidden"
                        >
                          <div className="grid grid-cols-1 gap-6 bg-surface-subtle p-4 xl:grid-cols-5">
                            <div className="flex flex-col gap-2 xl:col-span-3">
                              <h3 className="text-heading text-text-primary">Item results</h3>
                              <div className="rounded-lg border border-border bg-surface">
                                <ItemResultsTable items={detail.items} />
                              </div>
                            </div>
                            <div className="flex flex-col gap-2 xl:col-span-2">
                              <h3 className="text-heading text-text-primary">Students who haven&apos;t mastered this</h3>
                              <div className="rounded-lg border border-border bg-surface p-4">
                                <StudentGroups
                                  groups={detail.misconceptionGroups}
                                  notYet={detail.notYet}
                                  developing={detail.developing}
                                />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </td>
                </tr>
              </Fragment>
            );
          })}
        </TBody>
      </Table>
    </Card>
  );
}
