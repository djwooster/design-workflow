import type { ReactNode } from "react";

/** Content column: max 1200px, generous spacing between sections. */
export function PageContainer({ children }: { children: ReactNode }) {
  return <div className="mx-auto flex w-full max-w-content flex-col gap-8 px-8 pt-6 pb-16">{children}</div>;
}
