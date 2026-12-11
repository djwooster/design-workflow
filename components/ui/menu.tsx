"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { motionTokens } from "@/lib/design/motion";
import { cn } from "@/lib/cn";
import { buttonClass } from "./button";

export interface MenuItem {
  label: string;
  href: string;
  description?: string;
}

/** A small dropdown menu. The only component with a shadow, besides popovers. */
export function Menu({ label, trigger, items, align = "end" }: { label: string; trigger: ReactNode; items: MenuItem[]; align?: "start" | "end" }) {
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
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        className={buttonClass("ghost", true, open ? "bg-surface-subtle text-text-primary" : undefined)}
      >
        {trigger}
      </button>
      <AnimatePresence>
        {open ? (
          <motion.div
            id={menuId}
            role="menu"
            aria-label={label}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.out }}
            className={cn(
              "absolute top-full z-20 mt-1 min-w-48 rounded-lg border border-border bg-surface p-1 shadow-popover",
              align === "end" ? "right-0" : "left-0",
            )}
          >
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="focus-ring flex flex-col rounded-md px-2.5 py-1.5 transition-colors duration-150 ease-out hover:bg-surface-subtle"
              >
                <span className="text-body font-medium text-text-primary">{item.label}</span>
                {item.description ? <span className="text-body-sm text-text-muted">{item.description}</span> : null}
              </Link>
            ))}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
