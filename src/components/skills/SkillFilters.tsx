"use client";

import { ChevronDown, RotateCcw } from "lucide-react";
import type { SkillSort } from "@/types";

interface SkillFiltersProps {
  readonly sort: SkillSort;
  readonly hasActiveFilters: boolean;
  readonly onSortChange: (sort: SkillSort) => void;
  readonly onClear: () => void;
}

export function SkillFilters({
  sort,
  hasActiveFilters,
  onSortChange,
  onClear,
}: SkillFiltersProps) {
  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
      <div className="relative">
        <label htmlFor="skill-sort" className="sr-only">
          Sort skills
        </label>
        <select
          id="skill-sort"
          value={sort}
          onChange={(event) => onSortChange(event.target.value as SkillSort)}
          className="h-10 w-[13.25rem] cursor-pointer appearance-none rounded-full border border-line bg-paper pr-9 pl-4 text-sm font-bold text-ink-muted transition-colors hover:border-brand/25 hover:text-ink focus:border-brand/45 focus:ring-4 focus:ring-brand/10"
        >
          <option value="recommended">Sort: Recommended</option>
          <option value="name-asc">Sort: A to Z</option>
          <option value="beginner-first">Sort: Beginner first</option>
        </select>
        <ChevronDown
          className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
          aria-hidden="true"
        />
      </div>

      {hasActiveFilters ? (
        <button
          type="button"
          onClick={onClear}
          className="inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-sm font-bold text-brand transition-colors hover:bg-lavender"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          Clear filters
        </button>
      ) : null}
    </div>
  );
}
