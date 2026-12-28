import { describe, expect, it } from "vitest";
import { SKILLS } from "@/data/skills";
import {
  countSkillsByCategory,
  DEFAULT_SKILL_FILTERS,
  filterSkills,
  getSearchTokens,
  hasActiveSkillFilters,
  matchesSkillQuery,
  normalizeSearchText,
  parseCategoryFilter,
  parseSkillSort,
} from "@/lib/skills";
import { SKILL_CATEGORIES, SKILL_DIFFICULTIES } from "@/types";

describe("skill seed data", () => {
  it("contains at least twelve complete, uniquely identified skills", () => {
    expect(SKILLS.length).toBeGreaterThanOrEqual(12);

    const ids = new Set(SKILLS.map((skill) => skill.id));
    expect(ids.size).toBe(SKILLS.length);

    for (const skill of SKILLS) {
      expect(skill.id).toMatch(/^[a-z0-9-]+$/);
      expect(skill.name.trim().length).toBeGreaterThan(0);
      expect(skill.description.trim().length).toBeGreaterThan(30);
      expect(SKILL_CATEGORIES).toContain(skill.category);
      expect(SKILL_DIFFICULTIES).toContain(skill.difficulty);
      expect(skill.duration.trim().length).toBeGreaterThan(0);
      expect(skill.keywords.length).toBeGreaterThan(0);
    }
  });

  it("covers every category with at least three skills", () => {
    const counts = countSkillsByCategory(SKILLS);

    expect(counts.All).toBe(SKILLS.length);
    for (const category of SKILL_CATEGORIES) {
      expect(counts[category]).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("skill search matching", () => {
  it("normalizes case, accents, and repeated whitespace", () => {
    expect(normalizeSearchText("  UI/UX   DÉSIGN  ")).toBe("ui/ux design");
    expect(getSearchTokens("  React   Hooks ")).toEqual(["react", "hooks"]);
  });

  it("treats an empty or whitespace-only query as matching everything", () => {
    for (const skill of SKILLS) {
      expect(matchesSkillQuery(skill, "")).toBe(true);
      expect(matchesSkillQuery(skill, "   ")).toBe(true);
    }
  });

  it("matches skill names case-insensitively", () => {
    const react = SKILLS.find((skill) => skill.id === "react-development");
    expect(react).toBeDefined();
    expect(matchesSkillQuery(react!, "REACT")).toBe(true);
    expect(matchesSkillQuery(react!, "react development")).toBe(true);
  });

  it("matches words from descriptions and helper keywords", () => {
    const design = SKILLS.find((skill) => skill.id === "ui-ux-design");
    const photography = SKILLS.find((skill) => skill.id === "photography");

    expect(design).toBeDefined();
    expect(photography).toBeDefined();
    expect(matchesSkillQuery(design!, "wireframes")).toBe(true);
    expect(matchesSkillQuery(design!, "figma")).toBe(true);
    expect(matchesSkillQuery(photography!, "composition")).toBe(true);
  });

  it("requires every token in a multi-word query to match", () => {
    expect(matchesSkillQuery(SKILLS[0]!, "web html")).toBe(true);
    expect(matchesSkillQuery(SKILLS[0]!, "web quantum")).toBe(false);
  });
});

describe("filterSkills", () => {
  it("returns the full catalogue when filters are at their defaults", () => {
    const result = filterSkills(SKILLS, DEFAULT_SKILL_FILTERS);
    expect(result).toHaveLength(SKILLS.length);
    expect(result[0]?.featured).toBe(true);
  });

  it("filters by category alone", () => {
    const result = filterSkills(SKILLS, {
      ...DEFAULT_SKILL_FILTERS,
      category: "Creative",
    });

    expect(result.length).toBeGreaterThanOrEqual(4);
    expect(result.every((skill) => skill.category === "Creative")).toBe(true);
  });

  it("combines search and category with AND semantics", () => {
    const creativeDesign = filterSkills(SKILLS, {
      ...DEFAULT_SKILL_FILTERS,
      query: "design",
      category: "Creative",
    });

    expect(creativeDesign.map((skill) => skill.name)).toEqual([
      "Graphic Design",
      "Digital Illustration",
    ]);

    const technologyDesign = filterSkills(SKILLS, {
      ...DEFAULT_SKILL_FILTERS,
      query: "DESIGN",
      category: "Technology",
    });

    expect(technologyDesign.map((skill) => skill.name)).toEqual(["UI/UX Design"]);
  });

  it("returns an empty list when no skill satisfies both conditions", () => {
    const result = filterSkills(SKILLS, {
      ...DEFAULT_SKILL_FILTERS,
      query: "python",
      category: "Creative",
    });

    expect(result).toEqual([]);
  });

  it("sorts alphabetically without mutating the source array", () => {
    const originalOrder = SKILLS.map((skill) => skill.id);
    const result = filterSkills(SKILLS, {
      ...DEFAULT_SKILL_FILTERS,
      sort: "name-asc",
    });

    expect(result[0]?.name).toBe("Content Writing");
    expect(result.at(-1)?.name).toBe("Web Development");
    expect(result.map((skill) => skill.name)).toEqual(
      [...result.map((skill) => skill.name)].sort((a, b) => a.localeCompare(b)),
    );
    expect(SKILLS.map((skill) => skill.id)).toEqual(originalOrder);
  });

  it("sorts beginners first, then alphabetically within a level", () => {
    const result = filterSkills(SKILLS, {
      ...DEFAULT_SKILL_FILTERS,
      sort: "beginner-first",
    });
    const firstIntermediateIndex = result.findIndex(
      (skill) => skill.difficulty === "Intermediate",
    );

    expect(firstIntermediateIndex).toBeGreaterThan(0);
    expect(
      result
        .slice(0, firstIntermediateIndex)
        .every((skill) => skill.difficulty === "Beginner"),
    ).toBe(true);
    expect(
      result
        .slice(firstIntermediateIndex)
        .every((skill) => skill.difficulty !== "Beginner"),
    ).toBe(true);

    const beginnerNames = result
      .slice(0, firstIntermediateIndex)
      .map((skill) => skill.name);
    expect(beginnerNames).toEqual(
      [...beginnerNames].sort((a, b) => a.localeCompare(b)),
    );
  });
});

describe("filter helpers", () => {
  it("parses category and sort values defensively", () => {
    expect(parseCategoryFilter("creative")).toBe("Creative");
    expect(parseCategoryFilter("  COMMUNICATION ")).toBe("Communication");
    expect(parseCategoryFilter("not-a-category")).toBe("All");
    expect(parseCategoryFilter(null)).toBe("All");

    expect(parseSkillSort("name-asc")).toBe("name-asc");
    expect(parseSkillSort("beginner-first")).toBe("beginner-first");
    expect(parseSkillSort("invalid")).toBe("recommended");
    expect(parseSkillSort(undefined)).toBe("recommended");
  });

  it("detects whether any filter or non-default sort is active", () => {
    expect(hasActiveSkillFilters(DEFAULT_SKILL_FILTERS)).toBe(false);
    expect(hasActiveSkillFilters({ ...DEFAULT_SKILL_FILTERS, query: "react" })).toBe(
      true,
    );
    expect(
      hasActiveSkillFilters({ ...DEFAULT_SKILL_FILTERS, category: "Technology" }),
    ).toBe(true);
    expect(hasActiveSkillFilters({ ...DEFAULT_SKILL_FILTERS, sort: "name-asc" })).toBe(
      true,
    );
    expect(hasActiveSkillFilters({ ...DEFAULT_SKILL_FILTERS, query: "   " })).toBe(
      false,
    );
  });
});
