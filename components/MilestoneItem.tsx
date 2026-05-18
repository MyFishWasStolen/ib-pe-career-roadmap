"use client";

interface MilestoneItemProps {
  label: string;
  checked: boolean;
  onToggle: () => void;
}

export function MilestoneItem({ label, checked, onToggle }: MilestoneItemProps) {
  return (
    <li>
      <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-transparent px-2 py-2 hover:bg-white dark:hover:bg-zinc-900">
        <input
          type="checkbox"
          checked={checked}
          onChange={onToggle}
          className="mt-0.5 h-4 w-4 shrink-0 rounded accent-current"
        />
        <span className="text-sm text-zinc-800 dark:text-zinc-200">{label}</span>
      </label>
    </li>
  );
}
