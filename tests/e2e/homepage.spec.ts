import { expect, test } from "@playwright/test";
import { collectPageErrors, expectNoHorizontalOverflow } from "./helpers";

test.describe("Homepage and navigation", () => {
  test("loads the full homepage with metadata, sections, and seeded skills", async ({
    page,
  }) => {
    const pageErrors = collectPageErrors(page);

    await page.goto("/");

    await expect(page).toHaveTitle(
      /SkillSwap — Learn Something\. Teach Something\. Grow Together\./,
    );
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      /Your Skills Have Value\.\s+Share Them\s+With The World\./,
    );
    await expect(
      page.getByText(
        "Learn something new, teach what you know, and connect with students who believe in growing together.",
      ),
    ).toBeVisible();

    await expect(
      page.getByRole("heading", { name: "Three steps. One shared exchange." }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Find your next swap." }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Learning works better as a two-way street." }),
    ).toBeAttached();
    await expect(
      page.getByRole("heading", {
        name: "Two people. Two skills. One reciprocal swap.",
      }),
    ).toBeAttached();
    await expect(
      page.getByRole("heading", { name: "Become Part of SkillSwap" }),
    ).toBeVisible();

    await expect(page.getByTestId("skill-card")).toHaveCount(16);
    await expect(page.getByTestId("skill-result-summary")).toHaveText(
      "Showing all 16 skills",
    );

    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      "content",
      /peer-to-peer student skill exchange platform/i,
    );
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute(
      "content",
      /SkillSwap/,
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute(
      "href",
      "/site.webmanifest",
    );

    await expectNoHorizontalOverflow(page);
    expect(pageErrors).toEqual([]);
  });

  test("primary navigation scrolls to sections and tracks the active section", async ({
    page,
  }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    const primaryNav = page.getByRole("navigation", { name: "Primary" });

    await primaryNav.getByRole("link", { name: "How It Works" }).click();
    await expect(page.locator("#how-it-works")).toBeInViewport();
    await expect(
      primaryNav.getByRole("link", { name: "How It Works" }),
    ).toHaveAttribute("aria-current", "location");

    await primaryNav.getByRole("link", { name: "Explore Skills" }).click();
    await expect(page.locator("#skills")).toBeInViewport();
    await expect(
      primaryNav.getByRole("link", { name: "Explore Skills" }),
    ).toHaveAttribute("aria-current", "location");
    await expect(
      primaryNav.getByRole("link", { name: "How It Works" }),
    ).not.toHaveAttribute("aria-current", "location");

    await primaryNav.getByRole("link", { name: "Join Community" }).click();
    await expect(page.locator("#join")).toBeInViewport();
    await expect(
      primaryNav.getByRole("link", { name: "Join Community" }),
    ).toHaveAttribute("aria-current", "location");

    await primaryNav.getByRole("link", { name: "Home", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();

    expect(pageErrors).toEqual([]);
  });

  test("hero calls to action reach discovery and the submission form", async ({
    page,
  }) => {
    await page.goto("/");

    await page.getByRole("link", { name: "Explore Skills" }).first().click();
    await expect(page.locator("#skills")).toBeInViewport();

    await page.goto("/");
    await page.getByRole("link", { name: "Share Your Skills" }).click();
    await expect(page.locator("#join")).toBeInViewport();
    await expect(
      page.getByRole("heading", { name: "Become Part of SkillSwap" }),
    ).toBeVisible();
  });

  test("skip link is the first keyboard stop and jumps to main content", async ({
    page,
  }) => {
    await page.goto("/");

    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Skip to main content" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeInViewport();

    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main-content$/);
  });

  test("footer legal links navigate between static pages without errors", async ({
    page,
  }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    await page.locator("footer").getByRole("link", { name: "Privacy Policy" }).click();
    await expect(page).toHaveURL(/\/privacy\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Privacy Policy" }),
    ).toBeVisible();
    await expect(page.getByText(/does not send or store what you type/i)).toBeVisible();

    await page.getByRole("link", { name: "Terms of Use" }).last().click();
    await expect(page).toHaveURL(/\/terms\/$/);
    await expect(
      page.getByRole("heading", { level: 1, name: "Terms of Use" }),
    ).toBeVisible();
    await expect(page.getByText(/currently runs in demonstration mode/i)).toBeVisible();

    await page.getByRole("link", { name: "Back to home" }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Your Skills Have Value.",
    );

    await expectNoHorizontalOverflow(page);
    expect(pageErrors).toEqual([]);
  });
});
