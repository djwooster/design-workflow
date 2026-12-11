/**
 * Mock test forms. Fixed-form benchmark: every student sees the same items in a window.
 * Winter items carry full prompts and answer options; Fall items carry only what is
 * needed to score them.
 */
import type { WindowId } from "@/lib/types";
import type { MisconceptionId } from "./catalog";

export const OPTION_KEYS = ["A", "B", "C", "D"] as const;

export interface MockItem {
  id: string;
  windowId: WindowId;
  number: number;
  standardCode: string;
  difficulty: number; // 0–1, higher is harder
  prompt: string | null;
  options: string[] | null;
  correctIndex: number | null;
  /** Wrong options that reveal a known misconception. */
  misconceptions: Partial<Record<number, MisconceptionId>>;
  /** The distractor students pick most often when they miss without a known misconception. */
  commonIndex: number | null;
}

/** Items per standard, in test order. Same blueprint each window. */
export const BLUEPRINT: [string, number][] = [
  ["5.NBT.A.1", 3],
  ["5.NBT.A.3", 4],
  ["5.NBT.B.5", 4],
  ["5.NBT.B.7", 4],
  ["5.NF.A.1", 5],
  ["5.NF.B.4", 4],
  ["5.MD.C.5", 3],
  ["5.G.A.2", 3],
];

type ItemSpec = [
  standardCode: string,
  prompt: string,
  options: string[],
  correctIndex: number,
  commonIndex: number,
  difficulty: number,
  misconceptions?: Partial<Record<number, MisconceptionId>>,
];

const WINTER_SPECS: ItemSpec[] = [
  ["5.NBT.A.1", "The 7 in 4.72 is how many times the value of the 7 in 0.472?", ["10", "100", "1/10", "1,000"], 0, 2, 0.45, { 2: "place-value-direction" }],
  ["5.NBT.A.1", "What is 1/10 of 350?", ["3,500", "35", "3.5", "0.35"], 1, 0, 0.3, { 0: "place-value-direction" }],
  ["5.NBT.A.1", "What is the value of the 6 in 3.064?", ["6 tenths", "6 hundredths", "6 thousandths", "6 ones"], 1, 0, 0.4],
  ["5.NBT.A.3", "Which is greater: 0.45 or 0.405?", ["0.405", "0.45", "They are equal", "Not enough information"], 1, 0, 0.5, { 0: "decimal-length" }],
  ["5.NBT.A.3", "Write three and twelve thousandths as a decimal.", ["3.12", "3.012", "3.0012", "3.120"], 1, 0, 0.45],
  ["5.NBT.A.3", "Order from least to greatest: 0.3, 0.29, 0.305", ["0.3, 0.29, 0.305", "0.29, 0.3, 0.305", "0.305, 0.29, 0.3", "0.29, 0.305, 0.3"], 1, 0, 0.55, { 0: "decimal-length" }],
  ["5.NBT.A.3", "Which shows 2.06 in expanded form?", ["2 + 0.6", "2 + 0.06", "2 + 6", "20 + 0.6"], 1, 0, 0.35],
  ["5.NBT.B.5", "324 × 6", ["1,844", "1,944", "1,824", "18,244"], 1, 0, 0.25],
  ["5.NBT.B.5", "47 × 23", ["1,081", "235", "1,071", "981"], 0, 1, 0.45, { 1: "partial-product-zero" }],
  ["5.NBT.B.5", "A school orders 36 boxes of 125 pencils. How many pencils is that?", ["4,500", "4,400", "1,125", "3,600"], 0, 1, 0.5],
  ["5.NBT.B.5", "Which expression is equal to 58 × 40?", ["58 × 4 × 10", "58 × 4 + 10", "58 + 40", "5 × 8 × 40"], 0, 1, 0.35],
  ["5.NBT.B.7", "3.4 + 2.75", ["5.79", "6.15", "6.05", "5.15"], 1, 0, 0.4, { 0: "aligns-last-digits" }],
  ["5.NBT.B.7", "0.6 × 0.4", ["2.4", "0.24", "0.024", "24"], 1, 0, 0.55, { 0: "decimal-placement" }],
  ["5.NBT.B.7", "Five friends share $12.50 equally. How much does each friend get?", ["$2.05", "$2.50", "$25.00", "$2.10"], 1, 0, 0.5],
  ["5.NBT.B.7", "8.2 − 3.65", ["4.55", "5.63", "4.65", "5.45"], 0, 2, 0.5],
  ["5.NF.A.1", "2/3 + 1/4", ["3/7", "11/12", "3/12", "8/12"], 1, 0, 0.5, { 0: "adds-across" }],
  ["5.NF.A.1", "1/2 + 1/3", ["2/5", "5/6", "2/6", "1/6"], 1, 0, 0.45, { 0: "adds-across" }],
  ["5.NF.A.1", "3/4 + 1/8", ["4/12", "7/8", "4/8", "1"], 1, 0, 0.6, { 0: "adds-across" }],
  ["5.NF.A.1", "Which is equal to 3/5 + 1/10?", ["7/10", "4/15", "4/10", "3/10"], 0, 1, 0.55, { 1: "adds-across" }],
  ["5.NF.A.1", "Jada ran 1 1/2 miles and walked 2/3 mile. How far did she go in all?", ["2 1/6 miles", "1 3/5 miles", "1 1/6 miles", "2 1/5 miles"], 0, 1, 0.65, { 1: "adds-across" }],
  ["5.NF.B.4", "2/3 × 6", ["4", "12/18", "2/18", "8"], 0, 1, 0.4],
  ["5.NF.B.4", "3/4 × 2/5", ["3/10", "5/9", "6/9", "15/8"], 0, 1, 0.5, { 1: "adds-across" }],
  ["5.NF.B.4", "A rectangle is 1/2 foot by 3/4 foot. What is its area?", ["3/8 square foot", "5/4 square feet", "4/6 square foot", "3/6 square foot"], 0, 1, 0.55],
  ["5.NF.B.4", "Which product is greater than 5?", ["5 × 3/4", "5 × 1/2", "5 × 4/3", "5 × 1"], 2, 0, 0.6, { 0: "multiply-larger" }],
  ["5.MD.C.5", "A rectangular prism is 4 cm long, 3 cm wide, and 5 cm tall. What is its volume?", ["60 cubic cm", "12 cubic cm", "47 cubic cm", "35 cubic cm"], 0, 1, 0.3, { 1: "adds-dimensions" }],
  ["5.MD.C.5", "A box holds 2 layers of unit cubes with 6 cubes in each layer. What is its volume?", ["12 cubic units", "8 cubic units", "6 cubic units", "36 cubic units"], 0, 1, 0.25],
  ["5.MD.C.5", "Two prisms measure 2 × 3 × 4 units and 1 × 2 × 5 units. What is their combined volume?", ["34 cubic units", "17 cubic units", "120 cubic units", "240 cubic units"], 0, 1, 0.5, { 1: "adds-dimensions" }],
  ["5.G.A.2", "Which point is 3 units right and 5 units up from the origin?", ["(5, 3)", "(3, 5)", "(3, 0)", "(0, 5)"], 1, 0, 0.3, { 0: "reverses-coordinates" }],
  ["5.G.A.2", "The library is at (2, 6) and the park is at (2, 1). How many units apart are they?", ["5", "7", "3", "4"], 0, 1, 0.45],
  ["5.G.A.2", "A plant grows 2 cm each week, starting at 0 cm. Which point shows its height after week 4?", ["(4, 8)", "(8, 4)", "(4, 6)", "(2, 4)"], 0, 1, 0.5, { 1: "reverses-coordinates" }],
];

const WINTER_ITEMS: MockItem[] = WINTER_SPECS.map(
  ([standardCode, prompt, options, correctIndex, commonIndex, difficulty, misconceptions], i) => ({
    id: `winter-2026-${i + 1}`,
    windowId: "winter-2026",
    number: i + 1,
    standardCode,
    difficulty,
    prompt,
    options,
    correctIndex,
    misconceptions: misconceptions ?? {},
    commonIndex,
  }),
);

// Fall difficulties, in blueprint order. Scored only; prompts are not shown in the prototype.
const FALL_DIFFICULTY = [
  0.35, 0.3, 0.45, 0.4, 0.5, 0.55, 0.35, 0.25, 0.45, 0.5, 0.35, 0.4, 0.5, 0.45, 0.55,
  0.45, 0.4, 0.55, 0.5, 0.6, 0.4, 0.5, 0.55, 0.6, 0.3, 0.25, 0.45, 0.3, 0.4, 0.5,
];

const FALL_ITEMS: MockItem[] = BLUEPRINT.flatMap(([code, n]) => Array.from({ length: n }, () => code)).map(
  (standardCode, i) => ({
    id: `fall-2026-${i + 1}`,
    windowId: "fall-2026",
    number: i + 1,
    standardCode,
    difficulty: FALL_DIFFICULTY[i],
    prompt: null,
    options: null,
    correctIndex: null,
    misconceptions: {},
    commonIndex: null,
  }),
);

export const ITEMS: MockItem[] = [...FALL_ITEMS, ...WINTER_ITEMS];
