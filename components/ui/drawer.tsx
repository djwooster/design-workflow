"use client";

import { motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { motionTokens } from "@/lib/design/motion";
import { Button } from "./button";

/**
 * Right-side drawer whose open state lives in the URL: it renders when its content is
 * present, and closing navigates to `closeHref`. Uses the popover shadow.
 */
export function Drawer({ title, closeHref, children }: { title: string; closeHref: string; children: ReactNode }) {
  const router = useRouter();
  const panelRef = useRef<HTMLDivElement>(null);
  const close = () => router.push(closeHref, { scroll: false });

  useEffect(() => {
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.push(closeHref, { scroll: false });
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeHref, router]);

  return (
    <div className="fixed inset-0 z-30">
      <motion.div
        aria-hidden="true"
        onClick={close}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: motionTokens.duration.fast, ease: motionTokens.ease.out }}
        className="absolute inset-0 bg-text-primary/20"
      />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        initial={{ opacity: 0, x: motionTokens.drawerOffsetX }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: motionTokens.duration.base, ease: motionTokens.ease.out }}
        className="absolute inset-y-0 right-0 flex w-full max-w-3xl flex-col border-l border-border bg-bg shadow-popover outline-none"
      >
        <div className="flex h-14 shrink-0 items-center justify-between border-b border-border px-6">
          <p className="text-heading text-text-primary">{title}</p>
          <Button onClick={close}>Close</Button>
        </div>
        <div className="flex-1 overflow-y-auto p-6">{children}</div>
      </motion.div>
    </div>
  );
}
