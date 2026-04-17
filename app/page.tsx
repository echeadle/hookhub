"use client";

import { useState } from "react";
import { hooks, HookCategory } from "@/app/data/hooks";
import HookCard from "@/app/components/HookCard";
import CategoryFilter from "@/app/components/CategoryFilter";

type FilterOption = HookCategory | "all";

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("all");

  const filtered =
    activeCategory === "all"
      ? hooks
      : hooks.filter((h) => h.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-6xl px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            HookHub
          </h1>
          <p className="mt-1 text-gray-500 dark:text-gray-400 text-sm">
            Discover open-source Claude Code hooks
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="mb-6">
          <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        </div>

        {filtered.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            No hooks found for this category.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map((hook) => (
              <HookCard key={hook.id} hook={hook} />
            ))}
          </div>
        )}

        <footer className="mt-12 text-center text-xs text-gray-400 dark:text-gray-600">
          {filtered.length} hook{filtered.length !== 1 ? "s" : ""} shown
        </footer>
      </main>
    </div>
  );
}
