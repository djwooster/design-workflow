import Link from "next/link";
import { Suspense } from "react";
import { PRODUCT_NAME } from "@/lib/config";
import type { ClassInfo } from "@/lib/types";
import { Eyebrow } from "@/components/ui/text";
import { NavLinks, NavList } from "./nav-links";
import { SettingsMenu, SettingsMenuButton } from "./settings-menu";

/** Fixed 220px sidebar: wordmark, nav, then settings and the class and teacher in the footer. */
export function Sidebar({ classInfo }: { classInfo: ClassInfo }) {
  return (
    <aside className="fixed inset-y-0 left-0 z-10 flex w-sidebar flex-col border-r border-border bg-bg">
      <div className="flex h-14 items-center px-5">
        <Link href="/" className="focus-ring rounded-sm text-title text-text-primary">
          {PRODUCT_NAME}
        </Link>
      </div>
      <nav aria-label="Main" className="flex-1 px-3 pt-4">
        <Suspense fallback={<NavList activeHref={null} />}>
          <NavLinks />
        </Suspense>
      </nav>
      <div className="px-3 pb-2">
        <Suspense fallback={<SettingsMenuButton active={false} />}>
          <SettingsMenu />
        </Suspense>
      </div>
      <div className="border-t border-border px-5 py-4">
        <Eyebrow>Class</Eyebrow>
        <p className="mt-1 text-body font-medium text-text-primary">{classInfo.name}</p>
        <p className="text-body-sm text-text-muted">
          {classInfo.teacher.displayName} · {classInfo.schoolYear}
        </p>
      </div>
    </aside>
  );
}
