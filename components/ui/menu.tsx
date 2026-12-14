"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motionTokens } from "@/lib/design/motion";
import { cn } from "@/lib/cn";
import { buttonClass } from "./button";
import { CheckIcon } from "./icons";

export interface MenuItem {
  label: string;
  href: string;
  description?: string;
  /** Marks the current choice with a check. */
  active?: boolean;
}

/**
 * A small dropdown menu. The only component with a shadow, besides popovers.
 * `side` sets whether it opens below or above the trigger. Pass `triggerClassName`
 * for a labeled trigger; without it the trigger is a square ghost icon button.
 */
export function Menu({
  label,
  trigger,
  items,
  align = "end",
  side = "bottom",
  triggerClassName,
}: {
  label: string;
  trigger: ReactNode;
  items: MenuItem[];
  align?: "start" | "end";
  side?: "bottom" | "top";
  triggerClassName?: (open: boolean) => string;
}) {
  const offsetY = side === "bottom" ? -4 : 4;
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        aria-label={triggerClassName ? undefined : label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={
          triggerClassName
            ? triggerClassName(open)
            : buttonClass("ghost", true, open ? "bg-surface-subtle text-text-primary" : undefined)
        }
      >
        {trigger}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={label}
            initial={{ opacity: 0, y: offsetY }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: offsetY }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.out }}
            className={cn(
              "absolute z-20 min-w-64 rounded-lg border border-border bg-surface p-1 shadow-popover",
              side === "bottom" ? "top-full mt-1" : "bottom-full mb-1",
              align === "end" ? "right-0" : "left-0",
            )}
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                aria-current={item.active ? "true" : undefined}
                onClick={() => setOpen(false)}
                className="focus-ring flex items-start gap-2 rounded-md px-2.5 py-1.5 transition-colors duration-150 ease-out hover:bg-surface-subtle"
              >
                <span className="flex flex-1 flex-col">
                  <span className="text-body font-medium text-text-primary">{item.label}</span>
                  {item.description ? <span className="text-body-sm text-text-muted">{item.description}</span> : null}
                </span>
                {item.active ? (
                  <span className="mt-0.5 text-accent">
                    <CheckIcon />
                  </span>
                ) : null}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
