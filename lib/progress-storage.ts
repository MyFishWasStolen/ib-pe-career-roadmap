import { ROADMAP_PHASES } from "@/lib/roadmap-data";

const STORAGE_KEY = "ib-pe-roadmap-milestones";

export function createInitialMilestones(): Record<number, boolean[]> {
  return Object.fromEntries(
    ROADMAP_PHASES.map((phase) => [phase.id, phase.milestones.map(() => false)])
  );
}

export function loadMilestoneState(): Record<number, boolean[]> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, boolean[]>;
    const initial = createInitialMilestones();
    for (const phase of ROADMAP_PHASES) {
      const saved = parsed[String(phase.id)];
      if (saved && saved.length === phase.milestones.length) {
        initial[phase.id] = saved;
      }
    }
    return initial;
  } catch {
    return null;
  }
}

export function saveMilestoneState(state: Record<number, boolean[]>): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota / private mode errors
  }
}
