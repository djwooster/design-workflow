import type { Token } from "@/lib/design/tokens";
import { TokenName } from "./section";

/**
 * Color swatch. It references the token by variable (never by value) because the
 * token list is read at runtime; this is the one place a color is set inline.
 */
export function Swatch({ token, note }: { token: Token; note?: string }) {
  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-border bg-surface">
      <div className="h-14 border-b border-border" style={{ backgroundColor: `var(${token.name})` }} />
      <div className="flex flex-col gap-0.5 p-3">
        <TokenName>{token.name}</TokenName>
        <span className="tabular text-body-sm text-text-muted">{token.value}</span>
        {note ? <span className="text-body-sm text-text-secondary">{note}</span> : null}
      </div>
    </div>
  );
}
