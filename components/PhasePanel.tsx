"use client";

import { MilestoneItem } from "@/components/MilestoneItem";
import { ResourceCard } from "@/components/ResourceCard";
import {
  COLOR_THEME_CLASSES,
  type RoadmapPhase,
} from "@/lib/roadmap-data";

interface PhasePanelProps {
  phase: RoadmapPhase;
  milestoneChecked: boolean[];
  onMilestoneToggle: (index: number) => void;
  gatekeeperUnlocked: boolean;
  className?: string;
  showSheetHandle?: boolean;
}

export function PhasePanel({
  phase,
  milestoneChecked,
  onMilestoneToggle,
  gatekeeperUnlocked,
  className = "",
  showSheetHandle = false,
}: PhasePanelProps) {
  const theme = COLOR_THEME_CLASSES[phase.colorTheme];

  return (
    <div
      className={`rounded-xl border p-5 ${theme.panel.bg} ${theme.panel.border} ${className}`}
      role="region"
      aria-label={`Phase ${phase.id} details`}
    >
      {showSheetHandle && (
        <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-zinc-300 dark:bg-zinc-600 sm:hidden" aria-hidden />
      )}

      <p className={`text-sm font-medium ${theme.panel.accent}`}>Focus</p>
      <p className="mt-1 text-base text-zinc-800 dark:text-zinc-100">{phase.focus}</p>

      <section className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
          Action items
        </h3>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-zinc-800 dark:text-zinc-200">
          {phase.actionItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
          Resources
        </h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {phase.resources.map((resource) => (
            <ResourceCard
              key={resource.url}
              resource={resource}
              accentClassName={theme.panel.accent}
            />
          ))}
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
          Milestones
        </h3>
        <ul className="mt-3 space-y-2">
          {phase.milestones.map((milestone, index) => (
            <MilestoneItem
              key={milestone}
              label={milestone}
              checked={milestoneChecked[index] ?? false}
              onToggle={() => onMilestoneToggle(index)}
            />
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
          Gatekeeper task
        </h3>
        <div
          className={`mt-3 flex gap-3 rounded-xl border-2 p-4 ${
            gatekeeperUnlocked
              ? `border-solid ${theme.panel.border} bg-white dark:bg-zinc-900`
              : "border-dashed border-zinc-300 bg-zinc-100 dark:border-zinc-600 dark:bg-zinc-900"
          }`}
        >
          <span className="text-xl" aria-hidden>
            {gatekeeperUnlocked ? "🔓" : "🔒"}
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {gatekeeperUnlocked
                ? "Gatekeeper — ready to complete"
                : "Locked until milestones complete"}
            </p>
            <p className="mt-1 text-sm text-zinc-800 dark:text-zinc-200">
              {phase.gatekeeperTask}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-6">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
          Skills unlocked
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {phase.skillsUnlocked.map((skill) => (
            <span
              key={skill}
              className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.panel.badge}`}
            >
              {skill}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
