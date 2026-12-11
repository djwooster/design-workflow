/**
 * Mock assessment catalog: windows, domains, standards, and misconceptions.
 * Only lib/data may import from lib/mock.
 */
import type { AssessmentWindow, ClassInfo, Domain, Standard } from "@/lib/types";

export const CLASS_INFO: ClassInfo = {
  id: "room-12-math-5",
  name: "Room 12 · Math 5",
  gradeLevel: 5,
  subject: "Mathematics",
  schoolYear: "2026–27",
  teacher: { id: "t-alvarez", displayName: "Ms. Alvarez" },
  studentCount: 24,
};

export const WINDOWS: AssessmentWindow[] = [
  {
    id: "spring-2026",
    name: "Spring 2026",
    shortName: "Spring",
    benchmarkLabel: "Spring benchmark (grade 4)",
    administeredOn: "2026-04-21",
    gradeTested: 4,
    isPriorGrade: true,
    hasItemData: false,
    itemCount: null,
    cuts: { approaching: 183, meets: 198, exceeds: 218 },
  },
  {
    id: "fall-2026",
    name: "Fall 2026",
    shortName: "Fall",
    benchmarkLabel: "Fall benchmark",
    administeredOn: "2026-09-15",
    gradeTested: 5,
    isPriorGrade: false,
    hasItemData: true,
    itemCount: 30,
    cuts: { approaching: 185, meets: 200, exceeds: 220 },
  },
  {
    id: "winter-2026",
    name: "Winter 2026",
    shortName: "Winter",
    benchmarkLabel: "Winter benchmark",
    administeredOn: "2026-12-04",
    gradeTested: 5,
    isPriorGrade: false,
    hasItemData: true,
    itemCount: 30,
    cuts: { approaching: 190, meets: 205, exceeds: 225 },
  },
];

export const DOMAINS: Domain[] = [
  { code: "NBT", name: "Number and Operations in Base Ten", shortName: "Base ten" },
  { code: "NF", name: "Number and Operations—Fractions", shortName: "Fractions" },
  { code: "MD", name: "Measurement and Data", shortName: "Measurement" },
  { code: "G", name: "Geometry", shortName: "Geometry" },
];

export const STANDARDS: Standard[] = [
  {
    code: "5.NBT.A.1",
    domain: "NBT",
    shortName: "Place value relationships",
    description:
      "Recognize that a digit in one place represents 10 times as much as it represents in the place to its right and 1/10 of what it represents in the place to its left.",
  },
  {
    code: "5.NBT.A.3",
    domain: "NBT",
    shortName: "Reading, writing, and comparing decimals",
    description: "Read, write, and compare decimals to thousandths.",
  },
  {
    code: "5.NBT.B.5",
    domain: "NBT",
    shortName: "Multiplying multi-digit whole numbers",
    description: "Fluently multiply multi-digit whole numbers using the standard algorithm.",
  },
  {
    code: "5.NBT.B.7",
    domain: "NBT",
    shortName: "Decimal operations",
    description:
      "Add, subtract, multiply, and divide decimals to hundredths, using models or strategies based on place value.",
  },
  {
    code: "5.NF.A.1",
    domain: "NF",
    shortName: "Adding and subtracting unlike fractions",
    description:
      "Add and subtract fractions with unlike denominators, including mixed numbers, by replacing given fractions with equivalent fractions.",
  },
  {
    code: "5.NF.B.4",
    domain: "NF",
    shortName: "Multiplying fractions",
    description: "Apply and extend previous understandings of multiplication to multiply a fraction or whole number by a fraction.",
  },
  {
    code: "5.MD.C.5",
    domain: "MD",
    shortName: "Volume of rectangular prisms",
    description:
      "Relate volume to multiplication and addition, and solve real-world and mathematical problems involving the volume of right rectangular prisms.",
  },
  {
    code: "5.G.A.2",
    domain: "G",
    shortName: "Graphing points to solve problems",
    description:
      "Represent real-world and mathematical problems by graphing points in the first quadrant of the coordinate plane, and interpret coordinate values in context.",
  },
];

export const MISCONCEPTIONS = {
  "adds-across": "Adds numerators and denominators",
  "decimal-length": "Treats a longer decimal as larger",
  "aligns-last-digits": "Lines up last digits instead of decimal points",
  "decimal-placement": "Misplaces the decimal point in a product",
  "place-value-direction": "Reverses the direction of place value",
  "partial-product-zero": "Drops the zero in the second partial product",
  "multiply-larger": "Assumes multiplying always makes a number larger",
  "adds-dimensions": "Adds dimensions instead of multiplying",
  "reverses-coordinates": "Reverses the x- and y-coordinates",
} as const;

export type MisconceptionId = keyof typeof MISCONCEPTIONS;
