import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SKILLS } from "@/data/skills";
import { useSkillFilters } from "@/hooks/useSkillFilters";

describe("useSkillFilters", () => {
  it("starts with the full catalogue and default URL", () => {
    const { result } = renderHook(() => useSkillFilters(SKILLS));

    expect(result.current.query).toBe("");
    expect(result.current.category).toBe("All");
    expect(result.current.sort).toBe("recommended");
    expect(result.current.resultCount).toBe(SKILLS.length);
    expect(result.current.hasActiveFilters).toBe(false);
  });

  it("hydrates filters from shareable URL parameters", () => {
    window.history.replaceState(null, "", "/?q=design&category=Creative&sort=name-asc");

    const { result } = renderHook(() => useSkillFilters(SKILLS));

    expect(result.current.query).toBe("design");
    expect(result.current.category).toBe("Creative");
    expect(result.current.sort).toBe("name-asc");
    expect(result.current.filteredSkills.map((skill) => skill.name)).toEqual([
      "Digital Illustration",
      "Graphic Design",
    ]);
    expect(result.current.hasActiveFilters).toBe(true);
  });

  it("falls back to safe defaults for unknown URL values", () => {
    window.history.replaceState(null, "", "/?category=Unknown&sort=weird");

    const { result } = renderHook(() => useSkillFilters(SKILLS));

    expect(result.current.category).toBe("All");
    expect(result.current.sort).toBe("recommended");
    expect(result.current.resultCount).toBe(SKILLS.length);
  });

  it("keeps search and category in sync with the URL and applies both", () => {
    const { result } = renderHook(() => useSkillFilters(SKILLS));

    act(() => result.current.setCategory("Creative"));
    expect(window.location.search).toBe("?category=Creative");
    expect(result.current.resultCount).toBe(5);

    act(() => result.current.setQuery("design"));
    expect(window.location.search).toBe("?category=Creative&q=design");
    expect(result.current.filteredSkills.map((skill) => skill.name)).toEqual([
      "Graphic Design",
      "Digital Illustration",
    ]);

    act(() => result.current.setCategory("Technology"));
    expect(result.current.filteredSkills.map((skill) => skill.name)).toEqual([
      "UI/UX Design",
    ]);
  });

  it("clears query, category, and sort together", () => {
    window.history.replaceState(
      null,
      "",
      "/?q=python&category=Technology&sort=name-asc",
    );
    const { result } = renderHook(() => useSkillFilters(SKILLS));

    expect(result.current.resultCount).toBe(1);

    act(() => result.current.clearFilters());

    expect(window.location.search).toBe("");
    expect(result.current.query).toBe("");
    expect(result.current.category).toBe("All");
    expect(result.current.sort).toBe("recommended");
    expect(result.current.resultCount).toBe(SKILLS.length);
    expect(result.current.hasActiveFilters).toBe(false);
  });

  it("syncs when the browser emits a popstate event", async () => {
    const { result } = renderHook(() => useSkillFilters(SKILLS));

    act(() => result.current.setQuery("react"));
    expect(result.current.resultCount).toBe(1);

    act(() => {
      window.history.replaceState(null, "", "/?q=speaking&category=Communication");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });

    await waitFor(() => {
      expect(result.current.query).toBe("speaking");
      expect(result.current.category).toBe("Communication");
      expect(result.current.resultCount).toBe(1);
    });
  });
});
