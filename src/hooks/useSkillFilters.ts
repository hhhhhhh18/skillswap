"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";
import {
  DEFAULT_SKILL_FILTERS,
  filterSkills,
  hasActiveSkillFilters,
  parseCategoryFilter,
  parseSkillSort,
} from "@/lib/skills";
import { LOCATION_CHANGE_EVENT } from "@/lib/location-events";
import type { Skill, SkillCategoryFilter, SkillFilterState, SkillSort } from "@/types";

let cachedSearch: string | null = null;
let cachedFilters: SkillFilterState = DEFAULT_SKILL_FILTERS;

function readFiltersFromSearch(search: string): SkillFilterState {
  const params = new URLSearchParams(search);

  return {
    query: params.get("q") ?? "",
    category: parseCategoryFilter(params.get("category")),
    sort: parseSkillSort(params.get("sort")),
  };
}

function getFiltersSnapshot(): SkillFilterState {
  const search = window.location.search;

  if (search !== cachedSearch) {
    cachedSearch = search;
    cachedFilters = readFiltersFromSearch(search);
  }

  return cachedFilters;
}

function getServerFiltersSnapshot(): SkillFilterState {
  return DEFAULT_SKILL_FILTERS;
}

function emitLocationChange(): void {
  window.dispatchEvent(new Event(LOCATION_CHANGE_EVENT));
}

function subscribeToLocation(onStoreChange: () => void): () => void {
  window.addEventListener(LOCATION_CHANGE_EVENT, onStoreChange);
  window.addEventListener("popstate", onStoreChange);

  return () => {
    window.removeEventListener(LOCATION_CHANGE_EVENT, onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
  };
}

function writeFiltersToUrl(filters: SkillFilterState): void {
  const params = new URLSearchParams(window.location.search);
  const trimmedQuery = filters.query.trim();

  if (trimmedQuery) {
    params.set("q", filters.query);
  } else {
    params.delete("q");
  }

  if (filters.category !== "All") {
    params.set("category", filters.category);
  } else {
    params.delete("category");
  }

  if (filters.sort !== "recommended") {
    params.set("sort", filters.sort);
  } else {
    params.delete("sort");
  }

  const queryString = params.toString();
  const nextSearch = queryString ? `?${queryString}` : "";
  const nextUrl = `${window.location.pathname}${nextSearch}${window.location.hash}`;

  if (window.location.search !== nextSearch) {
    window.history.replaceState(window.history.state, "", nextUrl);
  }
}

export interface UseSkillFiltersResult extends SkillFilterState {
  readonly filteredSkills: Skill[];
  readonly resultCount: number;
  readonly totalCount: number;
  readonly hasActiveFilters: boolean;
  setQuery(query: string): void;
  setCategory(category: SkillCategoryFilter): void;
  setSort(sort: SkillSort): void;
  clearFilters(): void;
}

/**
 * The URL is the single source of truth for discovery state. React reads it
 * through useSyncExternalStore (so the statically rendered HTML stays stable
 * and there are no state-syncing effects) while quick filter changes use the
 * native History API to avoid server round-trips or router re-renders.
 */
export function useSkillFilters(skills: readonly Skill[]): UseSkillFiltersResult {
  const filters = useSyncExternalStore(
    subscribeToLocation,
    getFiltersSnapshot,
    getServerFiltersSnapshot,
  );

  const updateFilters = useCallback((patch: Partial<SkillFilterState>) => {
    const current = getFiltersSnapshot();
    writeFiltersToUrl({ ...current, ...patch });
    emitLocationChange();
  }, []);

  const setQuery = useCallback(
    (query: string) => updateFilters({ query }),
    [updateFilters],
  );

  const setCategory = useCallback(
    (category: SkillCategoryFilter) => updateFilters({ category }),
    [updateFilters],
  );

  const setSort = useCallback(
    (sort: SkillSort) => updateFilters({ sort }),
    [updateFilters],
  );

  const clearFilters = useCallback(() => {
    updateFilters({
      query: DEFAULT_SKILL_FILTERS.query,
      category: DEFAULT_SKILL_FILTERS.category,
      sort: DEFAULT_SKILL_FILTERS.sort,
    });
  }, [updateFilters]);

  const filteredSkills = useMemo(
    () => filterSkills(skills, filters),
    [skills, filters],
  );
  const hasActiveFilters = hasActiveSkillFilters(filters);

  return {
    ...filters,
    filteredSkills,
    resultCount: filteredSkills.length,
    totalCount: skills.length,
    hasActiveFilters,
    setQuery,
    setCategory,
    setSort,
    clearFilters,
  };
}
