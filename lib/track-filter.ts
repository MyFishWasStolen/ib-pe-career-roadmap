import type { RoadmapPhase } from "@/lib/roadmap-data";

export type TrackFilter = "all" | "finance" | "data" | "networking";

export const TRACK_FILTER_OPTIONS: { id: TrackFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "finance", label: "Finance" },
  { id: "data", label: "Data / Tech" },
  { id: "networking", label: "Networking" },
];

export function phaseMatchesFilter(
  phase: RoadmapPhase,
  filter: TrackFilter
): boolean {
  switch (filter) {
    case "finance":
      return phase.trackTags.includes("Finance");
    case "data":
      return phase.trackTags.includes("Data");
    case "networking":
      return phase.trackTags.includes("Networking");
    default:
      return true;
  }
}
