import { PageContainer } from "@/components/layout/page-container";

/** Quiet placeholder while a student page streams in. */
export default function Loading() {
  return (
    <PageContainer>
      <div aria-busy="true" aria-label="Loading student" className="flex flex-col gap-8">
        <div className="flex flex-col gap-2">
          <div className="h-4 w-24 rounded-sm bg-surface-subtle" />
          <div className="h-8 w-48 rounded-md bg-surface-subtle" />
        </div>
        <div className="h-28 rounded-lg border border-border bg-surface" />
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="h-72 rounded-lg border border-border bg-surface lg:col-span-2" />
          <div className="h-72 rounded-lg border border-border bg-surface" />
        </div>
      </div>
    </PageContainer>
  );
}
