/**
 * Reads the design tokens straight from app/globals.css so the style guide shows the
 * exact definitions the app uses, never a copy. Server-only.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";

export interface Token {
  name: string; // e.g. --color-accent
  value: string;
}

export interface TokenGroup {
  name: string;
  tokens: Token[];
}

export interface TypeSpec {
  role: string;
  size: string;
  lineHeight: string;
  weight: string;
  letterSpacing: string | null;
}

export interface DesignTokens {
  source: string;
  groups: TokenGroup[];
  typeSpecs: TypeSpec[];
}

const GROUP_RE = /\/\*\s*@group\s+(.+?)\s*\*\//;
const DECL_RE = /^\s*(--[\w-]+)\s*:\s*([^;]+);/;

export async function getDesignTokens(): Promise<DesignTokens> {
  "use cache";
  const source = "app/globals.css";
  const css = await readFile(path.join(process.cwd(), source), "utf8");

  const start = css.indexOf("@theme");
  const open = css.indexOf("{", start);
  let depth = 0;
  let end = open;
  for (let i = open; i < css.length; i++) {
    if (css[i] === "{") depth++;
    if (css[i] === "}") depth--;
    if (depth === 0) {
      end = i;
      break;
    }
  }
  const block = css.slice(open + 1, end);

  const groups: TokenGroup[] = [];
  let current: TokenGroup | null = null;
  for (const line of block.split("\n")) {
    const g = line.match(GROUP_RE);
    if (g) {
      current = { name: g[1], tokens: [] };
      groups.push(current);
      continue;
    }
    const d = line.match(DECL_RE);
    if (d && current && d[2].trim() !== "initial") {
      current.tokens.push({ name: d[1], value: d[2].trim() });
    }
  }

  const all = groups.flatMap((g) => g.tokens);
  const lookup = (name: string) => all.find((t) => t.name === name)?.value ?? null;
  const typeSpecs: TypeSpec[] = all
    .filter((t) => /^--text-[\w-]+$/.test(t.name) && !t.name.includes("--", 2))
    .map((t) => {
      const role = t.name.replace("--text-", "");
      return {
        role,
        size: t.value,
        lineHeight: lookup(`${t.name}--line-height`) ?? "",
        weight: lookup(`${t.name}--font-weight`) ?? "",
        letterSpacing: lookup(`${t.name}--letter-spacing`),
      };
    });

  return { source, groups, typeSpecs };
}
