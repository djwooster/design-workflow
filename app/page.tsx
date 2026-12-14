import { HeadlineMetrics } from "@/components/overview/headline-metrics";
import { NeedsAttentionList } from "@/components/overview/needs-attention-list";
import { ProficiencyDistribution } from "@/components/overview/proficiency-distribution";
import { RosterTable } from "@/components/overview/roster-table";
import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardHeader } from "@/components/ui/card";
import { Reveal } from "@/components/ui/motion";
// import { SummaryPanel } from "@/components/ui/summary-panel";
import { CURRENT_CLASS_ID } from "@/lib/config";
import {
  getClass,
  getClassMetrics,
  // getClassSummary,
  getLatestWindow,
  getNeedsAttention,
  getProficiencyDistribution,
  getRoster,
} from "@/lib/data";
import { formatDate } from "@/lib/format";

export default async function OverviewPage() {
  const [classInfo, window, /* summary, */ metrics, distribution, attention, roster] = await Promise.all([
    getClass(CURRENT_CLASS_ID),
    getLatestWindow(),
    // getClassSummary(CURRENT_CLASS_ID),
    getClassMetrics(CURRENT_CLASS_ID),
    getProficiencyDistribution(CURRENT_CLASS_ID),
    getNeedsAttention(CURRENT_CLASS_ID),
    getRoster(CURRENT_CLASS_ID),
  ]);

  return (
    <PageContainer>
      <PageHeader
        title="Class overview"
        subtitle={`${classInfo.name} · ${window.benchmarkLabel}, ${formatDate(window.administeredOn, { year: true })}`}
      />

      <Reveal className="flex flex-col gap-4">
        {/* Class summary hidden for now. Restore by uncommenting (and the getClassSummary call above).
        <SummaryPanel summary={summary} eyebrow="Class summary" /> */}
        <HeadlineMetrics metrics={metrics} />
      </Reveal>

      <Reveal delay={0.08} className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <NeedsAttentionList data={attention} />
        </div>
        <div className="lg:col-span-2">
          <ProficiencyDistribution distribution={distribution} />
        </div>
      </Reveal>

      <Reveal delay={0.16}>
        <Card>
          <CardHeader
            title="Class roster"
            description={`${roster.length} students · growth is Fall to Winter, actual / projected`}
            className="pb-2"
          />
          <RosterTable rows={roster} />
        </Card>
      </Reveal>
    </PageContainer>
  );
}
