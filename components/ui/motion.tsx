"use client";

import { MotionConfig, motion } from "motion/react";
import type { ReactNode } from "react";
import { enterTransition, motionTokens } from "@/lib/design/motion";

/** Respects the user's reduced-motion setting everywhere. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const enter = {
  hidden: { opacity: 0, y: motionTokens.enterOffsetY },
  visible: { opacity: 1, y: 0, transition: enterTransition },
};

/** Entrance: fade plus slide, 0.3s ease-out. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      animate="visible"
      variants={{ hidden: enter.hidden, visible: { ...enter.visible, transition: { ...enterTransition, delay } } }}
    >
      {children}
    </motion.div>
  );
}

/** Staggers its StaggerItem children by 0.04s. */
export function Stagger({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "ul" | "ol" }) {
  const Component = as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;
  return (
    <Component
      className={className}
      initial="hidden"
      animate="visible"
      variants={{ hidden: {}, visible: { transition: { staggerChildren: motionTokens.stagger } } }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className, as = "div" }: { children: ReactNode; className?: string; as?: "div" | "li" }) {
  const Component = as === "li" ? motion.li : motion.div;
  return (
    <Component className={className} variants={enter}>
      {children}
    </Component>
  );
}
