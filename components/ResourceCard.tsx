"use client";

import { ExternalLink, Link2 } from "lucide-react";
import type { ExternalResource } from "@/lib/roadmap-data";

interface ResourceCardProps {
  resource: ExternalResource;
  accentClassName?: string;
}

export function ResourceCard({ resource, accentClassName }: ResourceCardProps) {
  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex gap-3 rounded-lg border border-zinc-200 bg-white p-4 transition hover:border-zinc-300 hover:shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:hover:border-zinc-500"
    >
      <span
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-zinc-100 dark:bg-zinc-800 ${accentClassName ?? "text-zinc-600 dark:text-zinc-300"}`}
        aria-hidden
      >
        <Link2 className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-start justify-between gap-2">
          <span
            className={`font-semibold group-hover:underline ${accentClassName ?? "text-zinc-900 dark:text-zinc-50"}`}
          >
            {resource.label}
          </span>
          <ExternalLink
            className="h-4 w-4 shrink-0 text-zinc-400 transition group-hover:text-zinc-600 dark:group-hover:text-zinc-300"
            aria-hidden
          />
        </span>
        <span className="mt-1 block text-xs text-zinc-600 dark:text-zinc-400">
          {resource.description}
        </span>
      </span>
    </a>
  );
}
