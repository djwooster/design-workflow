/**
 * Data access layer. Pages and components get data only through these async functions.
 * Today they read mock data from lib/mock; later they can call a real API with the same
 * signatures.
 */
export { getClass, getClassMetrics, getClassSummary, getNeedsAttention, getProficiencyDistribution, getRoster } from "./class";
export { getStandardDetail, getStandardsMastery } from "./standards";
export { getStudent, getStudentIds, getStudentNeighbors } from "./students";
export { getAssessmentWindows, getLatestWindow } from "./windows";
