import { RoadmapTimeline } from "@/components/RoadmapTimeline";

export default function Home() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <section className="mb-6 text-center sm:mb-8">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          Click a phase to expand details. Check milestones to track progress — your
          state is saved automatically.
        </p>
      </section>

      <RoadmapTimeline />
    </div>
  );
}
