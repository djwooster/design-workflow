"use client";

import { useSearchParams } from "next/navigation";
import { Menu } from "@/components/ui/menu";
import { ChevronDownIcon } from "@/components/ui/icons";
import { buttonClass } from "@/components/ui/button";
import { STANDARDS_CONCEPTS, parseConcept, standardsHref, type StandardsConceptId } from "./concepts";

/** Header dropdown for switching between layout concepts. Reads the URL, so it renders inside Suspense. */
export function ConceptSwitcher() {
  const params = useSearchParams();
  return <ConceptMenu current={parseConcept(params.get("concept"))} code={params.get("code")} />;
}

export function ConceptMenu({ current, code }: { current: StandardsConceptId; code: string | null }) {
  const active = STANDARDS_CONCEPTS.find((c) => c.id === current)!;
  return (
    <Menu
      label="Layout concept"
      align="end"
      triggerClassName={(open) => buttonClass("secondary", false, open ? "border-border-strong bg-surface-subtle" : undefined)}
      trigger={
        <>
          <span className="text-text-muted">Layout:</span>
          {active.label}
          <ChevronDownIcon className="size-3.5 text-text-muted" />
        </>
      }
      items={STANDARDS_CONCEPTS.map((c) => ({
        label: `${c.label} · ${c.name}`,
        description: c.description,
        href: standardsHref(c.id, code),
        active: c.id === current,
      }))}
    />
  );
}
