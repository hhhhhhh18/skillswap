import {
  SKILL_CATEGORIES,
  SKILL_SORTS,
  type Skill,
  type SkillCategory,
  type SkillCategoryFilter,
  type SkillFilterState,
  type SkillSort,
} from "@/types";

export const DEFAULT_SKILL_FILTERS: SkillFilterState = {
  query: "",
  category: "All",
  sort: "recommended",
};

const DIFFICULTY_ORDER: Record<Skill["difficulty"], number> = {
  Beginner: 0,
  Intermediate: 1,
  Advanced: 2,
};

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function getSearchTokens(query: string): string[] {
  return normalizeSearchText(query).split(" ").filter(Boolean);
}

/**
 * Case-insensitive, accent-insensitive, token-based search across skill name,
 * description, category and helper keywords. Every token must match somewhere.
 */
export function matchesSkillQuery(skill: Skill, query: string): boolean {
  const tokens = getSearchTokens(query);

  if (tokens.length === 0) {
    return true;
  }

  const searchableText = normalizeSearchText(
    [skill.name, skill.description, skill.category, ...skill.keywords].join(" "),
  );

  return tokens.every((token) => searchableText.includes(token));
}

export function isSkillCategoryFilter(value: unknown): value is SkillCategoryFilter {
  return value === "All" || isSkillCategory(value);
}

export function isSkillCategory(value: unknown): value is SkillCategory {
  return (
    typeof value === "string" && (SKILL_CATEGORIES as readonly string[]).includes(value)
  );
}

export function isSkillSort(value: unknown): value is SkillSort {
  return (
    typeof value === "string" && (SKILL_SORTS as readonly string[]).includes(value)
  );
}

export function parseCategoryFilter(
  value: string | null | undefined,
): SkillCategoryFilter {
  if (!value) {
    return "All";
  }

  const normalized = normalizeSearchText(value);

  return (
    SKILL_CATEGORIES.find((category) => normalizeSearchText(category) === normalized) ??
    "All"
  );
}

export function parseSkillSort(value: string | null | undefined): SkillSort {
  return isSkillSort(value) ? value : "recommended";
}

function sortSkills(skills: readonly Skill[], sort: SkillSort): Skill[] {
  const copy = [...skills];

  switch (sort) {
    case "name-asc":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "beginner-first":
      return copy.sort((a, b) => {
        const difficultyDifference =
          DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty];
        return difficultyDifference || a.name.localeCompare(b.name);
      });
    case "recommended":
    default:
      return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
  }
}

/**
 * Applies search, category and sorting together. A skill has to satisfy both
 * the query and the selected category.
 */
export function filterSkills(
  skills: readonly Skill[],
  filters: SkillFilterState,
): Skill[] {
  const matchingSkills = skills.filter((skill) => {
    const matchesCategory =
      filters.category === "All" || skill.category === filters.category;
    return matchesCategory && matchesSkillQuery(skill, filters.query);
  });

  return sortSkills(matchingSkills, filters.sort);
}

export function countSkillsByCategory(
  skills: readonly Skill[],
): Record<SkillCategoryFilter, number> {
  const counts: Record<SkillCategoryFilter, number> = {
    All: skills.length,
    Technology: 0,
    Creative: 0,
    Communication: 0,
    Professional: 0,
  };

  for (const skill of skills) {
    counts[skill.category] += 1;
  }

  return counts;
}

export function hasActiveSkillFilters(filters: SkillFilterState): boolean {
  return (
    filters.query.trim().length > 0 ||
    filters.category !== "All" ||
    filters.sort !== "recommended"
  );
}
