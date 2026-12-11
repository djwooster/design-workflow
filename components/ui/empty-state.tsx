import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A written empty state. Never leave an area blank. */
export function EmptyState({ title, description, action, className }: { title: string; description?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-1 rounded-md border border-dashed border-border-strong bg-surface-subtle px-6 py-8 text-center", className)}>
      <p className="text-heading text-text-primary">{title}</p>
      {description ? <p className="max-w-sm text-body text-text-secondary">{description}</p> : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </div>
  );
}
