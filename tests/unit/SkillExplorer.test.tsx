import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { SkillExplorer } from "@/components/skills/SkillExplorer";
import { SKILLS } from "@/data/skills";

function getRenderedSkillNames(): string[] {
  return screen.queryAllByTestId("skill-card").map((card) => {
    const heading = within(card).getByRole("heading", { level: 3 });
    return heading.textContent ?? "";
  });
}

describe("SkillExplorer", () => {
  it("renders the full catalogue and filters as the user types", async () => {
    const user = userEvent.setup();
    render(<SkillExplorer />);

    expect(screen.getAllByTestId("skill-card")).toHaveLength(SKILLS.length);
    expect(screen.getByTestId("skill-result-summary")).toHaveTextContent(
      `Showing all ${SKILLS.length} skills`,
    );

    const search = screen.getByRole("searchbox", { name: "Search skills" });
    await user.type(search, "design");

    await waitFor(() => {
      expect(screen.getAllByTestId("skill-card")).toHaveLength(4);
    });
    expect(screen.getByTestId("skill-result-summary")).toHaveTextContent(
      "4 skills match “design”",
    );
    expect(getRenderedSkillNames()).toEqual(
      expect.arrayContaining([
        "UI/UX Design",
        "Graphic Design",
        "Digital Illustration",
        "Presentation Skills",
      ]),
    );
  });

  it("combines search and category filters and clears them together", async () => {
    const user = userEvent.setup();
    render(<SkillExplorer />);

    await user.type(screen.getByRole("searchbox", { name: "Search skills" }), "DESIGN");
    await user.click(screen.getByRole("button", { name: /^Creative/ }));

    await waitFor(() => {
      expect(screen.getAllByTestId("skill-card")).toHaveLength(2);
    });
    expect(getRenderedSkillNames()).toEqual(["Graphic Design", "Digital Illustration"]);
    expect(screen.getByRole("button", { name: /^Creative/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByTestId("skill-result-summary")).toHaveTextContent(
      "2 skills in Creative match “DESIGN”",
    );
    expect(window.location.search).toContain("q=DESIGN");
    expect(window.location.search).toContain("category=Creative");

    await user.click(screen.getByRole("button", { name: /^Technology/ }));

    await waitFor(() => {
      expect(getRenderedSkillNames()).toEqual(["UI/UX Design"]);
    });
    expect(screen.getByTestId("skill-result-summary")).toHaveTextContent(
      "1 skill in Technology matches “DESIGN”",
    );

    await user.click(screen.getByRole("button", { name: "Clear filters" }));

    await waitFor(() => {
      expect(screen.getAllByTestId("skill-card")).toHaveLength(SKILLS.length);
    });
    expect(screen.getByRole("searchbox", { name: "Search skills" })).toHaveValue("");
    expect(screen.getByRole("button", { name: /^All/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(window.location.search).toBe("");
  });

  it("shows an accessible empty state for queries and combined filters", async () => {
    const user = userEvent.setup();
    render(<SkillExplorer />);

    const search = screen.getByRole("searchbox", { name: "Search skills" });
    await user.type(search, "astrophysics");

    expect(await screen.findByTestId("skill-empty-state")).toBeVisible();
    expect(
      screen.getByRole("heading", { name: "No skills match that combination yet." }),
    ).toBeVisible();
    expect(screen.queryAllByTestId("skill-card")).toHaveLength(0);
    expect(screen.getByTestId("skill-result-summary")).toHaveTextContent(
      "0 skills match “astrophysics”",
    );

    await user.click(screen.getByRole("button", { name: "Clear search & filters" }));

    await waitFor(() => {
      expect(screen.getAllByTestId("skill-card")).toHaveLength(SKILLS.length);
    });
    expect(screen.queryByTestId("skill-empty-state")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /^Professional/ }));
    await user.type(search, "python");

    expect(await screen.findByTestId("skill-empty-state")).toHaveTextContent(
      "matching “python” in Professional",
    );
    expect(screen.queryAllByTestId("skill-card")).toHaveLength(0);
  });

  it("keeps the selected category when the search text is cleared", async () => {
    const user = userEvent.setup();
    render(<SkillExplorer />);

    await user.click(screen.getByRole("button", { name: /^Creative/ }));
    await waitFor(() => {
      expect(screen.getAllByTestId("skill-card")).toHaveLength(5);
    });

    await user.type(screen.getByRole("searchbox", { name: "Search skills" }), "design");
    await waitFor(() => {
      expect(screen.getAllByTestId("skill-card")).toHaveLength(2);
    });

    await user.click(screen.getByRole("button", { name: "Clear search" }));

    await waitFor(() => {
      expect(screen.getAllByTestId("skill-card")).toHaveLength(5);
    });
    expect(screen.getByRole("button", { name: /^Creative/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getByTestId("skill-result-summary")).toHaveTextContent(
      "5 skills in Creative",
    );
    expect(window.location.search).toBe("?category=Creative");
  });

  it("supports quick searches and sorting", async () => {
    const user = userEvent.setup();
    render(<SkillExplorer />);

    await user.click(screen.getByRole("button", { name: /^Professional/ }));
    await user.click(screen.getByRole("button", { name: "Python" }));

    await waitFor(() => {
      expect(getRenderedSkillNames()).toEqual(["Python Programming"]);
    });
    expect(screen.getByRole("button", { name: /^All/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await user.click(screen.getByRole("button", { name: "Clear filters" }));
    await user.selectOptions(
      screen.getByRole("combobox", { name: "Sort skills" }),
      "name-asc",
    );

    await waitFor(() => {
      expect(getRenderedSkillNames()[0]).toBe("Content Writing");
    });
    expect(window.location.search).toBe("?sort=name-asc");

    await user.selectOptions(
      screen.getByRole("combobox", { name: "Sort skills" }),
      "beginner-first",
    );
    await waitFor(() => {
      expect(window.location.search).toBe("?sort=beginner-first");
    });
    expect(screen.getAllByTestId("skill-card")).toHaveLength(SKILLS.length);
  });

  it("hydrates a shareable filtered view from the URL", async () => {
    window.history.replaceState(null, "", "/?q=design&category=Creative");
    render(<SkillExplorer />);

    await waitFor(() => {
      expect(getRenderedSkillNames()).toEqual([
        "Graphic Design",
        "Digital Illustration",
      ]);
    });
    expect(screen.getByRole("searchbox", { name: "Search skills" })).toHaveValue(
      "design",
    );
    expect(screen.getByRole("button", { name: /^Creative/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});
