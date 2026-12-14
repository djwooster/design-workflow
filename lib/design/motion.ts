/**
 * Motion tokens for JavaScript animations (Motion). Ease-out only, no springs,
 * nothing longer than 0.4s. The CSS easing token `--ease-out` in app/globals.css
 * uses the same curve for hover and focus transitions.
 */
export const motionTokens = {
  duration: {
    fast: 0.15, // hover, menus
    base: 0.3, // entrances
    slow: 0.4, // number changes; the maximum
  },
  ease: {
    out: [0.22, 1, 0.36, 1] as [number, number, number, number],
  },
  stagger: 0.04,
  enterOffsetY: 8,
  drawerOffsetX: 24,
} as const;

export const enterTransition = {
  duration: motionTokens.duration.base,
  ease: motionTokens.ease.out,
};

/** Rows of the style guide's motion table. */
export const motionSpec = [
  { name: "duration.fast", value: `${motionTokens.duration.fast}s`, use: "Hover, menus, small state changes" },
  { name: "duration.base", value: `${motionTokens.duration.base}s`, use: "Entrances: fade plus slide" },
  { name: "duration.slow", value: `${motionTokens.duration.slow}s`, use: "Animated number changes; the maximum" },
  { name: "ease.out", value: `cubic-bezier(${motionTokens.ease.out.join(", ")})`, use: "All motion. No springs, no bounce" },
  { name: "stagger", value: `${motionTokens.stagger}s`, use: "Delay between list items" },
  { name: "enterOffsetY", value: `${motionTokens.enterOffsetY}px`, use: "Entrance slide distance (y 8 → 0)" },
  { name: "drawerOffsetX", value: `${motionTokens.drawerOffsetX}px`, use: "Drawer slide-in distance from the right" },
];
