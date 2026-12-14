"use client";

import { usePathname } from "next/navigation";
import { Menu } from "@/components/ui/menu";
import { SettingsIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";

const SETTINGS_ITEMS = [{ label: "Style guide", href: "/style-guide", description: "Tokens and components" }];

/** Settings entry in the sidebar footer. Opens upward. Reads the pathname, so it renders inside Suspense. */
export function SettingsMenu() {
  const pathname = usePathname();
  return <SettingsMenuButton active={pathname.startsWith("/style-guide")} />;
}

/** Static version used as the Suspense fallback and by SettingsMenu. */
export function SettingsMenuButton({ active }: { active: boolean }) {
  return (
    <Menu
      label="Settings"
      side="top"
      align="start"
      items={SETTINGS_ITEMS}
      triggerClassName={(open) =>
        cn(
          "focus-ring flex h-8 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-body font-medium transition-colors duration-150 ease-out",
          active
            ? "bg-accent-subtle text-accent"
            : open
              ? "bg-surface-subtle text-text-primary"
              : "text-text-secondary hover:bg-surface-subtle hover:text-text-primary",
        )
      }
      trigger={
        <>
          <SettingsIcon />
          Settings
        </>
      }
    />
  );
}
