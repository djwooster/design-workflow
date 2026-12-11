import { BandBadge } from "@/components/ui/badge";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";
import { formatDate, formatPercent } from "@/lib/format";
import type { AssessmentWindow, ResultWithWindow } from "@/lib/types";

/** Every benchmark result, most recent first. Missing windows get a written row. */
export function ResultsTable({ results, missing, firstName, joinedWindowName }: { results: ResultWithWindow[]; missing: AssessmentWindow[]; firstName: string; joinedWindowName: string }) {
  const rows = [...results].reverse();
  return (
    <Table caption="Recent assessment results">
      <THead>
        <tr>
          <TH>Assessment</TH>
          <TH>Date</TH>
          <TH numeric>Scale score</TH>
          <TH>Band</TH>
          <TH numeric>Items correct</TH>
          <TH numeric>Percent correct</TH>
        </tr>
      </THead>
      <TBody>
        {rows.map((r) => (
          <TR key={r.windowId}>
            <TD>
              <span className="flex flex-col">
                <span className="text-text-primary">{r.window.benchmarkLabel}</span>
                <span className="text-body-sm text-text-muted">Grade {r.window.gradeTested} form</span>
              </span>
            </TD>
            <TD>
              <time dateTime={r.window.administeredOn}>{formatDate(r.window.administeredOn, { year: true })}</time>
            </TD>
            <TD numeric>{r.scaleScore}</TD>
            <TD>
              <BandBadge band={r.band} />
            </TD>
            {r.rawScore !== null && r.maxRawScore !== null ? (
              <>
                <TD numeric>
                  {r.rawScore} of {r.maxRawScore}
                </TD>
                <TD numeric>{r.percentCorrect !== null ? formatPercent(r.percentCorrect) : "—"}</TD>
              </>
            ) : (
              <TD colSpan={2} className="text-right text-body-sm text-text-muted">
                Item results not available for prior-grade tests
              </TD>
            )}
          </TR>
        ))}
        {missing.map((w) => (
          <TR key={w.id}>
            <TD>
              <span className="flex flex-col">
                <span className="text-text-primary">{w.benchmarkLabel}</span>
                <span className="text-body-sm text-text-muted">Grade {w.gradeTested} form</span>
              </span>
            </TD>
            <TD>
              <time dateTime={w.administeredOn}>{formatDate(w.administeredOn, { year: true })}</time>
            </TD>
            <TD colSpan={4} className="text-right text-body-sm text-text-muted">
              No score. {firstName} joined this class in {joinedWindowName}.
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
