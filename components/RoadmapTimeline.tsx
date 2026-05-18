"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { PhasePanel } from "@/components/PhasePanel";
import { ProgressBar } from "@/components/ProgressBar";
import { TimelineNode } from "@/components/TimelineNode";
import { TrackFilterBar } from "@/components/TrackFilterBar";
import { getPhaseStatus } from "@/lib/phase-status";
import {
  createInitialMilestones,
  loadMilestoneState,
  saveMilestoneState,
} from "@/lib/progress-storage";
import { ROADMAP_PHASES, type RoadmapPhase } from "@/lib/roadmap-data";
import { phaseMatchesFilter, type TrackFilter } from "@/lib/track-filter";

export function RoadmapTimeline() {
  const [expandedId, setExpandedId] = useState<number | null>(1);
  const [milestoneState, setMilestoneState] = useState<Record<number, boolean[]>>(
    createInitialMilestones
  );
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [hydrated, setHydrated] = useState(false);

  const expandedPhase = useMemo(
    () => ROADMAP_PHASES.find((phase) => phase.id === expandedId) ?? null,
    [expandedId]
  );

  useEffect(() => {
    const saved = loadMilestoneState();
    if (saved) setMilestoneState(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveMilestoneState(milestoneState);
  }, [milestoneState, hydrated]);

  useEffect(() => {
    if (!expandedId) return;

    const isMobile = () => window.matchMedia("(max-width: 639px)").matches;
    if (!isMobile()) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [expandedId]);

  const isPhaseComplete = useCallback(
    (phaseId: number, milestoneCount: number) => {
      const checked = milestoneState[phaseId] ?? [];
      return (
        milestoneCount > 0 &&
        checked.length === milestoneCount &&
        checked.every(Boolean)
      );
    },
    [milestoneState]
  );

  const toggleMilestone = (phaseId: number, index: number) => {
    setMilestoneState((prev) => {
      const current = [...(prev[phaseId] ?? [])];
      current[index] = !current[index];
      return { ...prev, [phaseId]: current };
    });
  };

  const toggleAllMilestones = (phaseId: number, count: number, complete: boolean) => {
    setMilestoneState((prev) => ({
      ...prev,
      [phaseId]: Array.from({ length: count }, () => complete),
    }));
  };

  const completedCount = useMemo(
    () =>
      ROADMAP_PHASES.filter((p) => isPhaseComplete(p.id, p.milestones.length)).length,
    [isPhaseComplete]
  );

  const renderPanel = (phase: RoadmapPhase) => {
    const checked = milestoneState[phase.id] ?? [];
    const complete = isPhaseComplete(phase.id, phase.milestones.length);

    return (
      <PhasePanel
        phase={phase}
        milestoneChecked={checked}
        onMilestoneToggle={(index) => toggleMilestone(phase.id, index)}
        gatekeeperUnlocked={complete}
      />
    );
  };

  return (
    <>
      <ProgressBar completed={completedCount} total={ROADMAP_PHASES.length} />
      <TrackFilterBar active={trackFilter} onChange={setTrackFilter} />

      <div className="relative pl-1 sm:pl-0">
        <div
          className="absolute bottom-0 left-0 top-0 w-0.5 bg-gradient-to-b from-purple-200 via-teal-200 to-coral-200 dark:from-purple-600 dark:via-teal-600 dark:to-coral-600"
          aria-hidden
        />

        <ul className="space-y-6 sm:space-y-8">
          {ROADMAP_PHASES.map((phase) => {
            const checked = milestoneState[phase.id] ?? [];
            const complete = isPhaseComplete(phase.id, phase.milestones.length);
            const status = getPhaseStatus(checked, phase.milestones.length);
            const isExpanded = expandedId === phase.id;
            const matchesFilter = phaseMatchesFilter(phase, trackFilter);

            return (
              <li key={phase.id} className="relative">
                <TimelineNode
                  phase={phase}
                  isExpanded={isExpanded}
                  isComplete={complete}
                  status={status}
                  isDimmed={!matchesFilter}
                  onToggleExpand={() =>
                    setExpandedId((id) => (id === phase.id ? null : phase.id))
                  }
                  onToggleComplete={() =>
                    toggleAllMilestones(phase.id, phase.milestones.length, !complete)
                  }
                />
                {isExpanded && (
                  <div className="mt-3 hidden sm:ml-6 sm:block">
                    {renderPanel(phase)}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>

      {expandedPhase && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end sm:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`Phase ${expandedPhase.id} details`}
        >
          <button
            type="button"
            className="absolute inset-0 bg-black/60"
            aria-label="Close phase details"
            onClick={() => setExpandedId(null)}
          />
          <div className="relative max-h-[88vh] overflow-y-auto overscroll-contain rounded-t-2xl shadow-2xl">
            <PhasePanel
              phase={expandedPhase}
              milestoneChecked={milestoneState[expandedPhase.id] ?? []}
              onMilestoneToggle={(index) =>
                toggleMilestone(expandedPhase.id, index)
              }
              gatekeeperUnlocked={isPhaseComplete(
                expandedPhase.id,
                expandedPhase.milestones.length
              )}
              showSheetHandle
              className="rounded-b-none rounded-t-2xl border-b-0"
            />
          </div>
        </div>
      )}
    </>
  );
}
