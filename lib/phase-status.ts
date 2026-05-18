export type PhaseStatus = "not-started" | "in-progress" | "complete";

export function getPhaseStatus(
  milestoneChecked: boolean[],
  milestoneCount: number
): PhaseStatus {
  const completed = milestoneChecked.filter(Boolean).length;
  if (completed === 0) return "not-started";
  if (completed >= milestoneCount && milestoneCount > 0) return "complete";
  return "in-progress";
}

export const STATUS_LABELS: Record<PhaseStatus, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  complete: "Complete",
};
