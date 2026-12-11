import { formatPercent } from "@/lib/format";
import type { ItemResult } from "@/lib/types";
import { EmptyState } from "@/components/ui/empty-state";
import { Meter } from "@/components/ui/meter";
import { Table, TBody, TD, TH, THead, TR } from "@/components/ui/table";

/** Percent correct per item and the most common wrong answer. */
export function ItemResultsTable({ items }: { items: ItemResult[] }) {
  if (items.length === 0) {
    return <EmptyState className="m-4" title="No item results" description="Item-level results aren't available for this standard yet." />;
  }
  return (
    <Table caption="Item results">
      <THead>
        <tr>
          <TH className="w-12">Item</TH>
          <TH>Question</TH>
          <TH className="w-40">Percent correct</TH>
          <TH>Most common wrong answer</TH>
        </tr>
      </THead>
      <TBody>
        {items.map((item) => (
          <TR key={item.itemId}>
            <TD className="tabular text-text-primary">{item.number}</TD>
            <TD className="py-2.5">
              <span className="flex flex-col">
                <span className="text-text-primary">{item.prompt}</span>
                <span className="text-body-sm text-text-muted">
                  Correct: {item.correctAnswer} ({item.correctKey})
                </span>
              </span>
            </TD>
            <TD>
              <span className="flex items-center gap-2">
                <Meter value={item.percentCorrect} label={`Item ${item.number}: ${formatPercent(item.percentCorrect)} correct`} />
                <span className="tabular w-12 shrink-0 text-right text-text-primary">{formatPercent(item.percentCorrect)}</span>
              </span>
            </TD>
            <TD className="py-2.5">
              {item.mostCommonWrong ? (
                <span className="flex flex-col">
                  <span className="text-text-primary">
                    <span className="tabular">{item.mostCommonWrong.text}</span>{" "}
                    <span className="text-text-muted">
                      ({item.mostCommonWrong.key}) · {item.mostCommonWrong.count} of {item.responseCount}
                    </span>
                  </span>
                  {item.mostCommonWrong.misconception ? (
                    <span className="text-body-sm text-text-secondary">{item.mostCommonWrong.misconception}</span>
                  ) : null}
                </span>
              ) : (
                <span className="text-body-sm text-text-muted">Everyone answered correctly</span>
              )}
            </TD>
          </TR>
        ))}
      </TBody>
    </Table>
  );
}
