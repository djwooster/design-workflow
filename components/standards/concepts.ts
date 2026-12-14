/**
 * Layout concepts for the Standards page, shown side by side via the concept switcher.
 * Add a concept here and render it in app/standards/page.tsx.
 */
export const STANDARDS_CONCEPTS = [
  { id: "a", label: "Concept A", name: "List and detail", description: "Skills on the left, details on the right" },
  { id: "b", label: "Concept B", name: "Expandable table", description: "One table; rows open to show details" },
  { id: "c", label: "Concept C", name: "Card grid", description: "A card per skill; details open in a drawer" },
] as const;

export type StandardsConceptId = (typeof STANDARDS_CONCEPTS)[number]["id"];

export function parseConcept(value: unknown): StandardsConceptId {
  return STANDARDS_CONCEPTS.some((c) => c.id === value) ? (value as StandardsConceptId) : "a";
}

export function standardsHref(concept: StandardsConceptId, code?: string | null): string {
  const params = new URLSearchParams();
  if (concept !== "a") params.set("concept", concept);
  if (code) params.set("code", code);
  const query = params.toString();
  return query ? `/standards?${query}` : "/standards";
}
