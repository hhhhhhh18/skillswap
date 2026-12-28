"use client";

import { RotateCcw, SearchX } from "lucide-react";
import { buttonStyles } from "@/lib/button-styles";
import type { SkillCategoryFilter } from "@/types";

interface SkillEmptyStateProps {
  readonly query: string;
  readonly category: SkillCategoryFilter;
  readonly onClear: () => void;
}

export function SkillEmptyState({ query, category, onClear }: SkillEmptyStateProps) {
  const trimmedQuery = query.trim();
  const scopeDescription = [
    trimmedQuery ? `matching “${trimmedQuery}”` : null,
    category !== "All" ? `in ${category}` : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      role="status"
      data-testid="skill-empty-state"
      className="flex flex-col items-center rounded-[1.5rem] border border-dashed border-brand/22 bg-canvas/65 px-6 py-14 text-center sm:px-10"
    >
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-lavender text-brand">
        <SearchX className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-5 font-display text-[1.6rem] leading-tight font-semibold tracking-[-0.025em] text-ink sm:text-[1.85rem]">
        No skills match that combination yet.
      </h3>
      <p className="mt-2.5 max-w-lg text-[0.92rem] leading-relaxed text-ink-muted">
        We couldn&apos;t find a skill {scopeDescription || "with those filters"}. Try a
        broader search, choose another category, or clear everything and start again.
      </p>
      <button
        type="button"
        onClick={onClear}
        className={buttonStyles({ size: "md", className: "mt-6" })}
      >
        <RotateCcw className="h-4 w-4" aria-hidden="true" />
        Clear search &amp; filters
      </button>
    </div>
  );
}
