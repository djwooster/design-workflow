import type { ReactNode } from "react";
import { SettingsMenu } from "./settings-menu";

/** Page title and subtitle on the left; page actions and the settings menu on the right. */
export function PageHeader({ title, subtitle, eyebrow, actions }: { title: string; subtitle?: ReactNode; eyebrow?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="flex items-start justify-between gap-6">
      <div className="min-w-0">
        {eyebrow ? <div className="mb-2">{eyebrow}</div> : null}
        <h1 className="text-display text-text-primary">{title}</h1>
        {subtitle ? <p className="mt-1 text-body text-text-secondary">{subtitle}</p> : null}
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {actions}
        <SettingsMenu />
      </div>
    </header>
  );
}
