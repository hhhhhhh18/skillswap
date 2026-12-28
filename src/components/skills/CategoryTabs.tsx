"use client";

import { SKILL_CATEGORIES } from "@/types";
import type { SkillCategoryFilter } from "@/types";
import { cn } from "@/lib/utils";

interface CategoryTabsProps {
  readonly activeCategory: SkillCategoryFilter;
  readonly counts: Record<SkillCategoryFilter, number>;
  readonly onChange: (category: SkillCategoryFilter) => void;
}

const CATEGORY_OPTIONS: readonly SkillCategoryFilter[] = ["All", ...SKILL_CATEGORIES];

export function CategoryTabs({ activeCategory, counts, onChange }: CategoryTabsProps) {
  return (
    <div
      role="group"
      aria-label="Filter skills by category"
      className="no-scrollbar -mx-1 max-w-full overflow-x-auto px-1 pb-1 xl:overflow-visible"
    >
      <div className="flex w-max min-w-full gap-2">
        {CATEGORY_OPTIONS.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(category)}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-bold transition duration-200",
                isActive
                  ? "border-brand bg-brand text-white shadow-[0_8px_18px_-10px_rgba(52,43,134,0.75)]"
                  : "border-line bg-paper text-ink-muted hover:border-brand/25 hover:bg-canvas hover:text-ink",
              )}
            >
              {category}
              <span
                className={cn(
                  "inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[0.65rem] font-extrabold",
                  isActive ? "bg-white/16 text-white" : "bg-canvas text-ink-muted",
                )}
              >
                {counts[category]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
