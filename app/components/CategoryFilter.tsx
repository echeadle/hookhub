"use client";

import { HookCategory } from "@/app/data/hooks";

type FilterOption = HookCategory | "all";

const options: { value: FilterOption; label: string }[] = [
  { value: "all",           label: "All" },
  { value: "security",      label: "Security" },
  { value: "quality",       label: "Quality" },
  { value: "notifications", label: "Notifications" },
  { value: "workflow",      label: "Workflow" },
  { value: "observability", label: "Observability" },
  { value: "other",         label: "Other" },
];

export default function CategoryFilter({
  active,
  onChange,
}: {
  active: FilterOption;
  onChange: (value: FilterOption) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onChange(value)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            active === value
              ? "bg-indigo-600 text-white"
              : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
