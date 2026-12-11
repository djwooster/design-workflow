/**
 * The mock database. Only lib/data imports this module.
 */
import { CLASS_INFO, DOMAINS, MISCONCEPTIONS, STANDARDS, WINDOWS } from "./catalog";
import { DATASET } from "./generate";
import { ITEMS, OPTION_KEYS } from "./items";
import { STUDENTS } from "./roster";

export const db = {
  classInfo: CLASS_INFO,
  windows: WINDOWS,
  domains: DOMAINS,
  standards: STANDARDS,
  misconceptions: MISCONCEPTIONS,
  items: ITEMS,
  optionKeys: OPTION_KEYS,
  students: STUDENTS,
  responses: DATASET.responses,
  results: DATASET.results,
  projections: DATASET.projections,
};

export type MockDb = typeof db;
export type { MockStudent } from "./roster";
export type { MockItem } from "./items";
