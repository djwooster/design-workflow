import type { ReactNode } from "react";

export function GuideSection({ id, title, description, children }: { id: string; title: string; description?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="flex scroll-mt-6 flex-col gap-4 border-t border-border pt-8">
      <div>
        <h2 id={`${id}-title`} className="text-title text-text-primary">
          {title}
        </h2>
        {description ? <p className="mt-1 max-w-2xl text-body text-text-secondary">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

export function GuideLabel({ children }: { children: ReactNode }) {
  return <p className="text-body-sm text-text-muted">{children}</p>;
}

/** Token name in mono. */
export function TokenName({ children }: { children: ReactNode }) {
  return <code className="tabular text-body-sm text-text-primary">{children}</code>;
}
