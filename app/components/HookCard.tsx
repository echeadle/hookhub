import { Hook, HookCategory } from "@/app/data/hooks";

const categoryStyles: Record<HookCategory, { badge: string; label: string }> = {
  security:     { badge: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",         label: "Security" },
  quality:      { badge: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",      label: "Quality" },
  notifications:{ badge: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300", label: "Notifications" },
  workflow:     { badge: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",  label: "Workflow" },
  observability:{ badge: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300", label: "Observability" },
  other:        { badge: "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300",         label: "Other" },
};

export default function HookCard({ hook }: { hook: Hook }) {
  const { badge, label } = categoryStyles[hook.category];

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-semibold text-gray-900 dark:text-white text-base leading-snug">
          {hook.name}
        </h2>
        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${badge}`}>
          {label}
        </span>
      </div>

      <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2 flex-1">
        {hook.description}
      </p>

      <div className="flex items-center justify-between mt-auto pt-1">
        {hook.author && (
          <span className="text-xs text-gray-400 dark:text-gray-500">
            @{hook.author}
          </span>
        )}
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="ml-auto text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline"
        >
          View Repo →
        </a>
      </div>
    </div>
  );
}
