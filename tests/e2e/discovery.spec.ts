import { expect, test } from "@playwright/test";
import { collectPageErrors, getRenderedSkillNames } from "./helpers";

test.describe("Skill discovery", () => {
  test("search is case-insensitive and matches names, descriptions, and topics", async ({
    page,
  }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    const search = page.getByRole("searchbox", { name: "Search skills" });
    await search.scrollIntoViewIfNeeded();
    await expect(page.getByTestId("skill-card")).toHaveCount(16);

    await search.fill("PYTHON");
    await expect(page.getByTestId("skill-card")).toHaveCount(1);
    expect(await getRenderedSkillNames(page)).toEqual(["Python Programming"]);
    await expect(page.getByTestId("skill-result-summary")).toHaveText(
      "1 skill matches “PYTHON”",
    );

    await search.fill("wireframes");
    await expect(page.getByTestId("skill-card")).toHaveCount(1);
    expect(await getRenderedSkillNames(page)).toEqual(["UI/UX Design"]);

    await search.fill("public speaking");
    await expect(page.getByTestId("skill-card")).toHaveCount(2);
    expect(await getRenderedSkillNames(page)).toEqual([
      "Public Speaking",
      "Presentation Skills",
    ]);

    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(search).toHaveValue("");
    await expect(page.getByTestId("skill-card")).toHaveCount(16);

    expect(pageErrors).toEqual([]);
  });

  test("category filters and combined search-plus-category views are shareable", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /^Creative/ }).click();
    await expect(page.getByTestId("skill-card")).toHaveCount(5);
    await expect(page.getByTestId("skill-result-summary")).toHaveText(
      "5 skills in Creative",
    );
    await expect(page).toHaveURL(/[?&]category=Creative/);

    const search = page.getByRole("searchbox", { name: "Search skills" });
    await search.fill("design");

    await expect(page.getByTestId("skill-card")).toHaveCount(2);
    expect(await getRenderedSkillNames(page)).toEqual([
      "Graphic Design",
      "Digital Illustration",
    ]);
    await expect(page.getByTestId("skill-result-summary")).toHaveText(
      "2 skills in Creative match “design”",
    );
    await expect(page).toHaveURL(/category=Creative/);
    await expect(page).toHaveURL(/q=design/);
    await expect(page.getByRole("button", { name: /^Creative/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    // The filtered view survives a reload, proving the URL is the source of truth.
    await page.reload();
    await expect(page.getByRole("searchbox", { name: "Search skills" })).toHaveValue(
      "design",
    );
    await expect(page.getByRole("button", { name: /^Creative/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByTestId("skill-card")).toHaveCount(2);
    expect(await getRenderedSkillNames(page)).toEqual([
      "Graphic Design",
      "Digital Illustration",
    ]);

    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.getByTestId("skill-card")).toHaveCount(16);
    await expect(page.getByRole("searchbox", { name: "Search skills" })).toHaveValue(
      "",
    );
    await expect(page.getByRole("button", { name: /^All/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page).not.toHaveURL(/q=|category=/);
  });

  test("shows a useful empty state and recovers with one action", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    const search = page.getByRole("searchbox", { name: "Search skills" });
    await search.fill("quantum basket weaving");

    await expect(page.getByTestId("skill-card")).toHaveCount(0);
    await expect(page.getByTestId("skill-result-summary")).toHaveText(
      "0 skills match “quantum basket weaving”",
    );
    await expect(
      page.getByRole("heading", { name: "No skills match that combination yet." }),
    ).toBeVisible();
    await expect(page.getByTestId("skill-empty-state")).toContainText(
      "Try a broader search, choose another category, or clear everything and start again.",
    );

    await page.getByRole("button", { name: "Clear search & filters" }).click();
    await expect(page.getByTestId("skill-card")).toHaveCount(16);
    await expect(search).toHaveValue("");
    await expect(page.getByTestId("skill-empty-state")).toBeHidden();

    // Search and category together can also produce an empty result.
    await page.getByRole("button", { name: /^Professional/ }).click();
    await search.fill("python");
    await expect(page.getByTestId("skill-empty-state")).toContainText(
      "matching “python” in Professional",
    );

    expect(pageErrors).toEqual([]);
  });

  test("supports quick searches, clearing search only, and sorting", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("button", { name: /^Professional/ }).click();
    await expect(page.getByTestId("skill-card")).toHaveCount(3);

    await page.getByRole("button", { name: "Python", exact: true }).click();
    await expect(page.getByTestId("skill-card")).toHaveCount(1);
    expect(await getRenderedSkillNames(page)).toEqual(["Python Programming"]);
    await expect(page.getByRole("button", { name: /^All/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );

    await page.getByRole("searchbox", { name: "Search skills" }).fill("design");
    await page.getByRole("button", { name: /^Creative/ }).click();
    await expect(page.getByTestId("skill-card")).toHaveCount(2);

    await page.getByRole("button", { name: "Clear search" }).click();
    await expect(page.getByRole("searchbox", { name: "Search skills" })).toHaveValue(
      "",
    );
    await expect(page.getByRole("button", { name: /^Creative/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(page.getByTestId("skill-card")).toHaveCount(5);
    await expect(page.getByTestId("skill-result-summary")).toHaveText(
      "5 skills in Creative",
    );

    await page.getByRole("button", { name: "Clear filters" }).click();
    const sort = page.getByRole("combobox", { name: "Sort skills" });
    await sort.selectOption("name-asc");
    await expect(page.getByTestId("skill-card").first().locator("h3")).toHaveText(
      "Content Writing",
    );
    await expect(page).toHaveURL(/sort=name-asc/);

    await sort.selectOption("beginner-first");
    await expect(page).toHaveURL(/sort=beginner-first/);
    const difficultyLabels = await page
      .getByTestId("skill-card")
      .locator("div")
      .filter({ hasText: /^Beginner|^Intermediate$/ })
      .allTextContents();
    if (difficultyLabels.length > 0) {
      expect(difficultyLabels[0]).toContain("Beginner");
    }
    await expect(page.getByTestId("skill-card")).toHaveCount(16);
  });
});
