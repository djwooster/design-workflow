import { PageContainer } from "@/components/layout/page-container";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";

export default function StudentNotFound() {
  return (
    <PageContainer>
      <PageHeader title="Student not found" />
      <EmptyState
        title="This student isn't on your roster"
        description="They may have moved to another class, or the link may be out of date."
        action={<ButtonLink href="/">Back to class overview</ButtonLink>}
      />
    </PageContainer>
  );
}
