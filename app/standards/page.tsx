import type { Metadata } from "next";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { StandardDetailPanel } from "@/components/standards/standard-detail-panel";
import { StandardsList } from "@/components/standards/standards-list";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Reveal } from "@/components/ui/motion";
import { CURRENT_CLASS_ID } from "@/lib/config";
import { getStandardDetail, getStandardsMastery } from "@/lib/data";

export const metadata: Metadata = { title: "Standards" };

export default function StandardsPage({ searchParams }: PageProps<"/standards">) {
  return (
    <PageContainer>
      <PageHeader title="Standards" subtitle="What the class struggled with most on the Winter benchmark, weakest first." />
      <Suspense fallback={<StandardsSkeleton />}>
        <StandardsContent searchParams={searchParams} />
      </Suspense>
    </PageContainer>
  );
}

async function StandardsContent({ searchParams }: { searchParams: PageProps<"/standards">["searchParams"] }) {
  const params = await searchParams;
  const requested = typeof params.code === "string" ? params.code : null;
  const mastery = await getStandardsMastery(CURRENT_CLASS_ID);
  const selectedCode = requested ?? mastery.rows[0]?.standard.code ?? null;
  const detail = selectedCode ? await getStandardDetail(CURRENT_CLASS_ID, selectedCode) : null;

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
            title={requested ? `No results for ${requested}` : "No standard selected"}
            description={
              requested
                ? "This standard wasn't on the Winter benchmark for this class. Choose one from the list."
                : "Choose a standard from the list to see item results and student groups."
            }
            action={mastery.rows[0] ? <ButtonLink href={`/standards?code=${mastery.rows[0].standard.code}`}>View weakest standard</ButtonLink> : null}
          />
        )}
      </Reveal>
    </div>
  );
}

function StandardsSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading standards" className="grid grid-cols-1 items-start gap-4 lg:grid-cols-3">
      <div className="h-96 rounded-lg border border-border bg-surface" />
      <div className="flex flex-col gap-4 lg:col-span-2">
        <div className="h-40 rounded-lg border border-border bg-surface" />
        <div className="h-72 rounded-lg border border-border bg-surface" />
      </div>
    </div>
  );
}
