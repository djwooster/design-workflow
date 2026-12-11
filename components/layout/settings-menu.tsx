"use client";

import { Menu } from "@/components/ui/menu";
import { SettingsIcon } from "@/components/ui/icons";

export function SettingsMenu() {
  return (
    <Menu
      label="Settings"
      trigger={<SettingsIcon />}
      items={[{ label: "Style guide", href: "/style-guide", description: "Tokens and components" }]}
    />
  );
}
