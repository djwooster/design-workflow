import type { Metadata } from "next";
import { Suspense } from "react";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ConceptCards } from "@/components/standards/concept-cards";
import { ConceptListDetail } from "@/components/standards/concept-list-detail";
import { ConceptMenu, ConceptSwitcher } from "@/components/standards/concept-switcher";
import { ConceptTable } from "@/components/standards/concept-table";
import { parseConcept, standardsHref } from "@/components/standards/concepts";
import { StandardDetailPanel } from "@/components/standards/standard-detail-panel";
import { Drawer } from "@/components/ui/drawer";
import { Reveal } from "@/components/ui/motion";
import { CURRENT_CLASS_ID } from "@/lib/config";
import { getStandardDetail, getStandardsMastery } from "@/lib/data";
import type { StandardDetail } from "@/lib/types";

export const metadata: Metadata = { title: "Standards" };

export default function StandardsPage({ searchParams }: PageProps<"/standards">) {
  return (
    <PageContainer>
      <PageHeader
        title="Standards"
        subtitle="What the class struggled with most on the Winter benchmark, weakest first."
        actions={
          <Suspense fallback={<ConceptMenu current="a" code={null} />}>
            <ConceptSwitcher />
          </Suspense>
        }
      />
      <Suspense fallback={<StandardsSkeleton />}>
        <StandardsContent searchParams={searchParams} />
      </Suspense>
    </PageContainer>
  );
}

async function StandardsContent({ searchParams }: { searchParams: PageProps<"/standards">["searchParams"] }) {
  const params = await searchParams;
  const concept = parseConcept(params.concept);
  const requested = typeof params.code === "string" ? params.code : null;
  const mastery = await getStandardsMastery(CURRENT_CLASS_ID);

  if (concept === "a") {
    const selectedCode = requested ?? mastery.rows[0]?.standard.code ?? null;
    const detail = selectedCode ? await getStandardDetail(CURRENT_CLASS_ID, selectedCode) : null;
    return <ConceptListDetail mastery={mastery} detail={detail} selectedCode={selectedCode} requested={requested} />;
  }

  // Concepts B and C show every skill at once, so they need every skill's details.
  const detailList = await Promise.all(mastery.rows.map((r) => getStandardDetail(CURRENT_CLASS_ID, r.standard.code)));
  const details: Record<string, StandardDetail> = Object.fromEntries(
    detailList.flatMap((d) => (d ? [[d.mastery.standard.code, d] as const] : [])),
  );

  if (concept === "b") {
    const initialOpen = requested && details[requested] ? requested : (mastery.rows[0]?.standard.code ?? null);
    return (
      <Reveal key="b">
        <ConceptTable rows={mastery.rows} details={details} initialOpen={initialOpen} freshness={mastery.freshness} />
      </Reveal>
    );
  }

  const selected = requested ? details[requested] : undefined;
  return (
    <>
      <ConceptCards rows={mastery.rows} details={details} selectedCode={selected ? requested : null} freshness={mastery.freshness} />
      {selected ? (
        <Drawer key={requested} title="Skill details" closeHref={standardsHref("c")}>
          <StandardDetailPanel detail={selected} />
        </Drawer>
      ) : null}
    </>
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
