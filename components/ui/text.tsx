import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Uppercase tracked eyebrow label. */
export function Eyebrow({ children, className, as: Tag = "p" }: { children: ReactNode; className?: string; as?: "p" | "span" | "h3" | "dt" }) {
  return <Tag className={cn("text-label uppercase text-text-muted", className)}>{children}</Tag>;
}

/** Inline number in mono with tabular figures. */
export function Num({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("tabular", className)}>{children}</span>;
}
