"use client";

import { useMemo } from "react";
import { CategoryTabs } from "@/components/skills/CategoryTabs";
import { SkillEmptyState } from "@/components/skills/SkillEmptyState";
import { SkillFilters } from "@/components/skills/SkillFilters";
import { SkillGrid } from "@/components/skills/SkillGrid";
import { SkillSearch } from "@/components/skills/SkillSearch";
import { SKILLS } from "@/data/skills";
import { useSkillFilters } from "@/hooks/useSkillFilters";
import { countSkillsByCategory } from "@/lib/skills";
import { formatCount } from "@/lib/utils";
import type { SkillCategoryFilter } from "@/types";

const QUICK_SEARCHES = ["Python", "design", "speaking", "resume"] as const;

function buildResultSummary(
  resultCount: number,
  totalCount: number,
  query: string,
  category: SkillCategoryFilter,
): string {
  const trimmedQuery = query.trim();
  const resultLabel = formatCount(resultCount, "skill");
  const verb = resultCount === 1 ? "matches" : "match";

  if (trimmedQuery && category !== "All") {
    return `${resultLabel} in ${category} ${verb} “${trimmedQuery}”`;
  }

  if (trimmedQuery) {
    return `${resultLabel} ${verb} “${trimmedQuery}”`;
  }

  if (category !== "All") {
    return `${resultLabel} in ${category}`;
  }

  return `Showing all ${formatCount(totalCount, "skill")}`;
}

export function SkillExplorer() {
  const {
    query,
    category,
    sort,
    filteredSkills,
    resultCount,
    totalCount,
    hasActiveFilters,
    setQuery,
    setCategory,
    setSort,
    clearFilters,
  } = useSkillFilters(SKILLS);

  const categoryCounts = useMemo(() => countSkillsByCategory(SKILLS), []);

  function applyQuickSearch(term: string) {
    setCategory("All");
    setQuery(term);
  }

  return (
    <div className="rounded-[1.75rem] border border-white/20 bg-paper p-4 text-ink shadow-lift sm:p-6 lg:p-8">
      <SkillSearch value={query} onChange={setQuery} />

      <div className="mt-5 flex flex-col gap-4 border-b border-line/80 pb-5 xl:flex-row xl:items-center xl:justify-between xl:gap-5">
        <CategoryTabs
          activeCategory={category}
          counts={categoryCounts}
          onChange={setCategory}
        />
        <SkillFilters
          sort={sort}
          hasActiveFilters={hasActiveFilters}
          onSortChange={setSort}
          onClear={clearFilters}
        />
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
        <p
          role="status"
          aria-live="polite"
          data-testid="skill-result-summary"
          className="text-sm font-bold text-ink"
        >
          {buildResultSummary(resultCount, totalCount, query, category)}
        </p>

        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="mr-1 font-bold text-ink-muted">Try:</span>
          {QUICK_SEARCHES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => applyQuickSearch(term)}
              className="rounded-full border border-line bg-canvas px-3 py-1.5 font-bold text-ink-muted transition-colors hover:border-brand/25 hover:bg-lavender hover:text-brand"
            >
              {term}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {filteredSkills.length > 0 ? (
          <SkillGrid skills={filteredSkills} />
        ) : (
          <SkillEmptyState query={query} category={category} onClear={clearFilters} />
        )}
      </div>
    </div>
  );
}
