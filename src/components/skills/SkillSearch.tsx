"use client";

import { Search, X } from "lucide-react";

interface SkillSearchProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function SkillSearch({ value, onChange }: SkillSearchProps) {
  return (
    <div className="relative">
      <label htmlFor="skill-search" className="sr-only">
        Search skills
      </label>
      <Search
        className="pointer-events-none absolute top-1/2 left-4 h-[1.1rem] w-[1.1rem] -translate-y-1/2 text-ink-muted"
        aria-hidden="true"
      />
      <input
        id="skill-search"
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Search skills, tools, or topics…"
        autoComplete="off"
        spellCheck={false}
        aria-describedby="skill-search-hint"
        className="h-13 w-full rounded-2xl border border-line bg-canvas/70 pr-12 pl-11 text-base font-semibold text-ink transition duration-200 placeholder:font-medium placeholder:text-ink-muted/65 focus:border-brand/45 focus:bg-white focus:ring-4 focus:ring-brand/10 sm:text-[0.95rem] [&::-webkit-search-cancel-button]:hidden"
      />
      <span id="skill-search-hint" className="sr-only">
        Results update as you type. Search matches skill names, descriptions,
        categories, and topics.
      </span>
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="absolute top-1/2 right-3 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-ink-muted transition-colors hover:bg-lavender hover:text-brand"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}
