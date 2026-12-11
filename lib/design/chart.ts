/**
 * Chart styling. Colors reference the CSS tokens in app/globals.css by variable,
 * never by value, so charts follow the design system automatically.
 */
export const chartColors = {
  series1: "var(--color-data-1)",
  series2: "var(--color-data-2)",
  series3: "var(--color-data-3)",
  series4: "var(--color-data-4)",
  grid: "var(--color-chart-grid)",
  reference: "var(--color-chart-reference)",
  surface: "var(--color-surface)",
} as const;

/** Tailwind classes applied to SVG axis tick text. */
export const chartTickClass = "fill-text-muted text-body-sm tabular";

export const chartSize = {
  height: 220,
  sparklineHeight: 24,
  sparklineWidth: 72,
  strokeWidth: 2,
  dotRadius: 3.5,
} as const;

/** Chart layout in px. Recharts takes these as props, so they live here rather than in CSS. */
export const chartLayout = {
  margin: { top: 8, right: 12, bottom: 0, left: -12 },
  sparklineMargin: { top: 4, right: 4, bottom: 4, left: 4 },
  xPadding: { left: 24, right: 24 },
  tickMargin: 8,
  yAxisWidth: 48,
  dash: "4 4",
  projectionDash: "5 4",
} as const;
