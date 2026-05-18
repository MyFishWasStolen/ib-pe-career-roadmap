"use client";

import {
  TRACK_FILTER_OPTIONS,
  type TrackFilter,
} from "@/lib/track-filter";

interface TrackFilterBarProps {
  active: TrackFilter;
  onChange: (filter: TrackFilter) => void;
}

export function TrackFilterBar({ active, onChange }: TrackFilterBarProps) {
  return (
    <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filter by track">
      {TRACK_FILTER_OPTIONS.map((option) => {
        const isActive = active === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(option.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              isActive
                ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
                : "border border-zinc-300 bg-white text-zinc-700 hover:border-zinc-400 dark:border-zinc-600 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-zinc-500"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
