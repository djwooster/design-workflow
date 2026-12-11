import Link from "next/link";
import type { NeedsAttention } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Stagger, StaggerItem } from "@/components/ui/motion";
import { Freshness } from "@/components/ui/freshness";

/** A short list of students, each with a plain-language reason and the evidence behind it. */
export function NeedsAttentionList({ data }: { data: NeedsAttention }) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader title="Needs attention" description={<Freshness freshness={data.freshness} className="inline" />} />
      <div className="flex-1 p-2">
        {data.items.length === 0 ? (
          <EmptyState
            className="m-2"
            title="No students flagged"
            description="No one's scores dropped, slipped a band, or grew well below projected this window."
          />
        ) : (
          <Stagger as="ul" className="flex flex-col">
            {data.items.map((item) => (
              <StaggerItem as="li" key={item.student.id}>
                <Link
                  href={`/students/${item.student.id}`}
                  className="focus-ring group flex items-center gap-3 rounded-md px-2 py-2.5 transition-colors duration-150 ease-out hover:bg-surface-subtle"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-body font-medium text-text-primary">{item.student.displayName}</span>
                      <Badge tone={item.kind === "challenge" ? "accent" : "neutral"}>{item.reasonLabel}</Badge>
                    </div>
                    <p className="text-body-sm text-text-secondary">{item.detail}</p>
                  </div>
                  <span className="text-text-muted transition-colors duration-150 ease-out group-hover:text-text-primary">
                    <ChevronRightIcon />
                  </span>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </Card>
  );
}
