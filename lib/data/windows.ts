import { db } from "@/lib/mock";
import type { AssessmentWindow } from "@/lib/types";
import { LATEST_WINDOW_ID, windowById } from "./internal";

export async function getAssessmentWindows(): Promise<AssessmentWindow[]> {
  return db.windows;
}

export async function getLatestWindow(): Promise<AssessmentWindow> {
  return windowById(LATEST_WINDOW_ID);
}
