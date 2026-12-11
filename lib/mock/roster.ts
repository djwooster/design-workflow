/**
 * Fictional students. Invented first names and last initials only.
 *
 * Each student has an overall share of items answered correctly per window, plus optional
 * per-standard adjustments. Item responses, raw scores, and scale scores are all derived
 * from these in generate.ts, so every view adds up.
 */
import type { WindowId } from "@/lib/types";
import type { MisconceptionId } from "./catalog";

export interface MockStudent {
  id: string;
  firstName: string;
  lastInitial: string;
  joinedWindowId: WindowId;
  ability: { fall: number; winter: number };
  adjust?: Partial<Record<"fall" | "winter", Record<string, number>>>;
  /** Misconceptions this student shows on Winter items. */
  misconceptions?: MisconceptionId[];
}

export const STUDENTS: MockStudent[] = [
  // Fractions slipping: strong on fractions in Fall, much weaker in Winter.
  {
    id: "maya-l",
    firstName: "Maya",
    lastInitial: "L",
    joinedWindowId: "spring-2026",
    ability: { fall: 0.66, winter: 0.72 },
    adjust: { fall: { "5.NF.A.1": 0.12, "5.NF.B.4": 0.1 }, winter: { "5.NF.B.4": -0.1 } },
    misconceptions: ["adds-across"],
  },
  // Strong growth: Approaching in Fall, a few points under Exceeds in Winter.
  { id: "diego-r", firstName: "Diego", lastInitial: "R", joinedWindowId: "spring-2026", ability: { fall: 0.55, winter: 0.68 } },
  { id: "amara-o", firstName: "Amara", lastInitial: "O", joinedWindowId: "spring-2026", ability: { fall: 0.84, winter: 0.84 } },
  // Growth well below projected.
  { id: "jonah-b", firstName: "Jonah", lastInitial: "B", joinedWindowId: "spring-2026", ability: { fall: 0.44, winter: 0.36 } },
  { id: "priya-s", firstName: "Priya", lastInitial: "S", joinedWindowId: "spring-2026", ability: { fall: 0.74, winter: 0.76 } },
  { id: "liam-k", firstName: "Liam", lastInitial: "K", joinedWindowId: "spring-2026", ability: { fall: 0.3, winter: 0.37 } },
  { id: "sofia-m", firstName: "Sofia", lastInitial: "M", joinedWindowId: "spring-2026", ability: { fall: 0.62, winter: 0.7 }, misconceptions: ["adds-across"] },
  // Moved down a band.
  { id: "ethan-w", firstName: "Ethan", lastInitial: "W", joinedWindowId: "spring-2026", ability: { fall: 0.7, winter: 0.58 } },
  { id: "zara-h", firstName: "Zara", lastInitial: "H", joinedWindowId: "spring-2026", ability: { fall: 0.8, winter: 0.82 } },
  { id: "mateo-g", firstName: "Mateo", lastInitial: "G", joinedWindowId: "spring-2026", ability: { fall: 0.5, winter: 0.6 }, misconceptions: ["adds-across"] },
  { id: "hannah-p", firstName: "Hannah", lastInitial: "P", joinedWindowId: "spring-2026", ability: { fall: 0.58, winter: 0.66 } },
  // Joined in Fall: no Spring score.
  { id: "kofi-a", firstName: "Kofi", lastInitial: "A", joinedWindowId: "fall-2026", ability: { fall: 0.52, winter: 0.62 } },
  { id: "lily-c", firstName: "Lily", lastInitial: "C", joinedWindowId: "spring-2026", ability: { fall: 0.7, winter: 0.66 } },
  { id: "noah-t", firstName: "Noah", lastInitial: "T", joinedWindowId: "spring-2026", ability: { fall: 0.46, winter: 0.56 }, misconceptions: ["adds-across"] },
  { id: "ava-d", firstName: "Ava", lastInitial: "D", joinedWindowId: "spring-2026", ability: { fall: 0.64, winter: 0.7 } },
  { id: "ryan-n", firstName: "Ryan", lastInitial: "N", joinedWindowId: "spring-2026", ability: { fall: 0.38, winter: 0.46 } },
  { id: "isla-f", firstName: "Isla", lastInitial: "F", joinedWindowId: "spring-2026", ability: { fall: 0.78, winter: 0.78 } },
  { id: "omar-e", firstName: "Omar", lastInitial: "E", joinedWindowId: "spring-2026", ability: { fall: 0.56, winter: 0.64 }, misconceptions: ["adds-across"] },
  { id: "grace-y", firstName: "Grace", lastInitial: "Y", joinedWindowId: "spring-2026", ability: { fall: 0.68, winter: 0.7 } },
  { id: "leo-v", firstName: "Leo", lastInitial: "V", joinedWindowId: "spring-2026", ability: { fall: 0.48, winter: 0.53 } },
  { id: "nadia-j", firstName: "Nadia", lastInitial: "J", joinedWindowId: "spring-2026", ability: { fall: 0.88, winter: 0.95 } },
  { id: "caleb-q", firstName: "Caleb", lastInitial: "Q", joinedWindowId: "spring-2026", ability: { fall: 0.35, winter: 0.41 } },
  { id: "rosa-i", firstName: "Rosa", lastInitial: "I", joinedWindowId: "spring-2026", ability: { fall: 0.6, winter: 0.67 } },
  { id: "theo-u", firstName: "Theo", lastInitial: "U", joinedWindowId: "spring-2026", ability: { fall: 0.52, winter: 0.6 } },
];

/** Class-wide difficulty shifts per standard, per window. Winter 5.NF.A.1 is the standard most of the class missed. */
export const STANDARD_SHIFT: Record<"fall" | "winter", Record<string, number>> = {
  fall: {
    "5.NBT.A.1": 0.12,
    "5.NBT.A.3": 0.08,
    "5.NBT.B.5": 0.22,
    "5.NBT.B.7": 0.06,
    "5.NF.A.1": 0.02,
    "5.NF.B.4": 0.04,
    "5.MD.C.5": 0.18,
    "5.G.A.2": 0.2,
  },
  winter: {
    "5.NBT.A.1": 0.16,
    "5.NBT.A.3": 0.12,
    "5.NBT.B.5": 0.26,
    "5.NBT.B.7": 0.14,
    "5.NF.A.1": -0.04,
    "5.NF.B.4": 0.2,
    "5.MD.C.5": 0.26,
    "5.G.A.2": 0.22,
  },
};
