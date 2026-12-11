/**
 * Type roles. Values live in app/globals.css (`--text-*`); this file only maps each
 * role to its utility class and usage so components and the style guide can refer to
 * them by name. Class strings are literal so Tailwind can see them.
 */
export const typeRoles = [
  { role: "display", className: "text-display", use: "Page titles", mono: false },
  { role: "title", className: "text-title", use: "Section titles", mono: false },
  { role: "heading", className: "text-heading", use: "Card and panel headings", mono: false },
  { role: "body", className: "text-body", use: "Default text", mono: false },
  { role: "body-sm", className: "text-body-sm", use: "Secondary and table text", mono: false },
  { role: "label", className: "text-label uppercase", use: "Uppercase tracked eyebrows", mono: false },
  { role: "metric", className: "text-metric tabular", use: "Headline numbers", mono: true },
  { role: "numeric", className: "text-numeric tabular", use: "Inline numbers", mono: true },
] as const;
