import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SkillCard } from "@/components/skills/SkillCard";
import { SKILLS } from "@/data/skills";

describe("SkillCard", () => {
  it("renders the skill name, description, category, difficulty, and duration", () => {
    const skill = SKILLS.find((item) => item.id === "web-development")!;
    render(<SkillCard skill={skill} />);

    const article = screen.getByRole("article", { name: skill.name });

    expect(within(article).getByRole("heading", { name: skill.name })).toBeVisible();
    expect(within(article).getByText(skill.description)).toBeVisible();
    expect(within(article).getByText("Technology")).toBeVisible();
    expect(within(article).getByText("Beginner")).toBeVisible();
    expect(within(article).getByText(skill.duration)).toBeVisible();
    expect(within(article).getByText("Featured pick")).toBeVisible();
  });

  it("does not show the featured label on non-featured skills", () => {
    const skill = SKILLS.find((item) => item.id === "react-development")!;
    render(<SkillCard skill={skill} />);

    const article = screen.getByRole("article", { name: skill.name });

    expect(within(article).getByText("Intermediate")).toBeVisible();
    expect(within(article).queryByText("Featured pick")).not.toBeInTheDocument();
  });
});
