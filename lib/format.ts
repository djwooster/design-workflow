/**
 * Display formatting. Scale scores are whole numbers; percentages use one decimal place.
 */

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MINUS = "−";

export function formatScore(value: number): string {
  return Math.round(value).toString();
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`;
}

/** +12, −3, 0 — uses a true minus sign. */
export function formatSigned(value: number): string {
  const rounded = Math.round(value);
  if (rounded > 0) return `+${rounded}`;
  if (rounded < 0) return `${MINUS}${Math.abs(rounded)}`;
  return "0";
}

export function formatPoints(value: number): string {
  const n = Math.abs(Math.round(value));
  return `${formatSigned(value)} point${n === 1 ? "" : "s"}`;
}

export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${count} ${count === 1 ? singular : plural}`;
}

/** "2026-12-04" → "Dec 4" (or "Dec 4, 2026" with year). Parsed manually to stay timezone-safe. */
export function formatDate(iso: string, options: { year?: boolean } = {}): string {
  const [y, m, d] = iso.split("-").map(Number);
  const base = `${MONTHS[m - 1]} ${d}`;
  return options.year ? `${base}, ${y}` : base;
}

export function formatFraction(correct: number, total: number): string {
  return `${correct} of ${total}`;
}
