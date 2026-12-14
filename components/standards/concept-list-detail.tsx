import type { StandardDetail, StandardsMastery } from "@/lib/types";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/ui/motion";
import { StandardDetailPanel } from "./standard-detail-panel";
import { StandardsList } from "./standards-list";

/** Concept A: skills on the left, the selected skill's details on the right. */
export function ConceptListDetail({
  mastery,
  detail,
  selectedCode,
  requested,
}: {
  mastery: StandardsMastery;
  detail: StandardDetail | null;
  selectedCode: string | null;
  requested: string | null;
}) {
  return (
    <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
      <Reveal className="lg:sticky lg:top-6">
        <StandardsList rows={mastery.rows} selectedCode={detail ? selectedCode : null} freshness={mastery.freshness} />
      </Reveal>
      <Reveal delay={0.08} className="lg:col-span-2" key={selectedCode ?? "none"}>
        {detail ? (
          <StandardDetailPanel detail={detail} />
        ) : (
          <EmptyState
            title={requested ? `No results for ${requested}` : "No skill selected"}
            description={
              requested
                ? "This skill wasn't on the Winter benchmark for this class. Choose one from the list."
                : "Choose a skill from the list to see item results and student groups."
            }
            action={mastery.rows[0] ? <ButtonLink href={`/standards?code=${mastery.rows[0].standard.code}`}>View weakest skill</ButtonLink> : null}
          />
        )}
      </Reveal>
    </div>
  );
}
