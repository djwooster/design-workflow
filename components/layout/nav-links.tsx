"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { OverviewIcon, StandardsIcon } from "@/components/ui/icons";

export const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: OverviewIcon, match: (p: string) => p === "/" || p.startsWith("/students") },
  { href: "/standards", label: "Standards", icon: StandardsIcon, match: (p: string) => p.startsWith("/standards") },
];

const item =
  "focus-ring flex h-8 items-center gap-2 rounded-md px-2 text-body font-medium transition-colors duration-150 ease-out";

/** Nav with the active item marked. Reads the pathname, so it renders inside Suspense. */
export function NavLinks() {
  const pathname = usePathname();
  return <NavList activeHref={NAV_ITEMS.find((n) => n.match(pathname))?.href ?? null} />;
}

/** Static nav used as the Suspense fallback and by NavLinks. */
export function NavList({ activeHref }: { activeHref: string | null }) {
  return (
    <ul className="flex flex-col gap-0.5">
      {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
        const active = href === activeHref;
        return (
          <li key={href}>
            <Link
              href={href}
              aria-current={active ? "page" : undefined}
              className={cn(
                item,
                active
                  ? "bg-accent-subtle text-accent"
                  : "text-text-secondary hover:bg-surface-subtle hover:text-text-primary",
              )}
            >
              <Icon />
              {label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
