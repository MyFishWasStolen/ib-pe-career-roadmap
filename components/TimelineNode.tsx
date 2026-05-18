"use client";

import {
  COLOR_THEME_CLASSES,
  type RoadmapPhase,
} from "@/lib/roadmap-data";
import { STATUS_LABELS, type PhaseStatus } from "@/lib/phase-status";

interface TimelineNodeProps {
  phase: RoadmapPhase;
  isExpanded: boolean;
  isComplete: boolean;
  status: PhaseStatus;
  isDimmed: boolean;
  onToggleExpand: () => void;
  onToggleComplete: () => void;
}

const DOT_COMPLETE: Record<RoadmapPhase["colorTheme"], string> = {
  purple: "border-purple-600 bg-purple-600 dark:border-purple-200 dark:bg-purple-200",
  teal: "border-teal-600 bg-teal-600 dark:border-teal-200 dark:bg-teal-200",
  coral: "border-coral-600 bg-coral-600 dark:border-coral-200 dark:bg-coral-200",
};

const DOT_OUTLINE: Record<RoadmapPhase["colorTheme"], string> = {
  purple: "border-purple-600 bg-white dark:border-purple-200 dark:bg-zinc-950",
  teal: "border-teal-600 bg-white dark:border-teal-200 dark:bg-zinc-950",
  coral: "border-coral-600 bg-white dark:border-coral-200 dark:bg-zinc-950",
};

const DOT_IN_PROGRESS: Record<RoadmapPhase["colorTheme"], string> = {
  purple:
    "border-purple-600 bg-purple-200 dark:border-purple-200 dark:bg-purple-600",
  teal: "border-teal-600 bg-teal-200 dark:border-teal-200 dark:bg-teal-600",
  coral: "border-coral-600 bg-coral-200 dark:border-coral-200 dark:bg-coral-600",
};

export function TimelineNode({
  phase,
  isExpanded,
  isComplete,
  status,
  isDimmed,
  onToggleExpand,
  onToggleComplete,
}: TimelineNodeProps) {
  const theme = COLOR_THEME_CLASSES[phase.colorTheme];
  const nodeStyle =
    status === "complete"
      ? theme.node.solid
      : status === "in-progress"
        ? theme.node.inProgress
        : theme.node.outline;

  const dotClass =
    status === "complete"
      ? DOT_COMPLETE[phase.colorTheme]
      : status === "in-progress"
        ? DOT_IN_PROGRESS[phase.colorTheme]
        : DOT_OUTLINE[phase.colorTheme];

  return (
    <div
      className={`relative flex gap-3 pl-4 transition-opacity duration-300 sm:gap-4 sm:pl-6 ${isDimmed ? "opacity-20" : "opacity-100"}`}
    >
      <span
        className={`absolute left-0 top-6 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 sm:h-4 sm:w-4 ${dotClass}`}
        aria-hidden
      />

      <div className="min-w-0 flex-1 pb-2">
        <button
          type="button"
          onClick={onToggleExpand}
          className={`group w-full rounded-xl border-2 px-3 py-3 text-left transition-all hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-zinc-950 sm:px-4 sm:py-4 ${nodeStyle} ${isExpanded ? `ring-2 ${theme.node.ring}` : ""}`}
          aria-expanded={isExpanded}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-md px-2 text-xs font-bold ${theme.panel.badge}`}
                >
                  {phase.id}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide sm:text-xs ${theme.panel.badge}`}
                >
                  {STATUS_LABELS[status]}
                </span>
                <span className="text-xs font-medium opacity-80">
                  {phase.timeline}
                </span>
              </div>
              <h2 className="text-base font-semibold leading-snug sm:text-lg">
                {phase.title}
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {phase.trackTags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${theme.panel.badge}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <label
              className="flex shrink-0 items-center gap-2"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              <span className="sr-only">Mark phase complete</span>
              <input
                type="checkbox"
                checked={isComplete}
                onChange={onToggleComplete}
                className="h-5 w-5 cursor-pointer rounded border-2 border-current accent-current"
              />
            </label>
          </div>
        </button>
      </div>
    </div>
  );
}
