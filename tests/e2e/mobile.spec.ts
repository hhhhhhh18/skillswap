import { expect, test } from "@playwright/test";
import {
  collectPageErrors,
  expectNoHorizontalOverflow,
  fillRequiredFormFields,
} from "./helpers";

test.describe("Mobile experience", () => {
  test("mobile menu is accessible, locks scroll, closes on Escape, and navigates", async ({
    page,
  }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    await expect(page.locator('nav[aria-label="Primary"] > ul')).toBeHidden();
    await expectNoHorizontalOverflow(page);

    const openButton = page.getByRole("button", { name: "Open navigation menu" });
    await expect(openButton).toBeVisible();
    await openButton.click();

    const dialog = page.getByRole("dialog", { name: "Site navigation" });
    await expect(dialog).toBeVisible();
    await expect(openButton).toHaveAttribute("aria-expanded", "true");
    await expect(
      page.getByRole("button", { name: "Close navigation menu" }).last(),
    ).toBeFocused();

    const bodyOverflow = await page.evaluate(() => document.body.style.overflow);
    expect(bodyOverflow).toBe("hidden");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(openButton).toBeFocused();
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("");

    await openButton.click();
    await page
      .getByRole("dialog")
      .getByRole("link", { name: /Explore Skills/ })
      .click();

    await expect(page.getByRole("dialog")).toBeHidden();
    await expect(page.locator("#skills")).toBeInViewport();
    await expectNoHorizontalOverflow(page);

    // Dispatch the click directly: Playwright's actionability scroll would
    // otherwise scroll the sticky header button itself and move the page away
    // from #skills, which a real tap on the fixed header does not do.
    await openButton.dispatchEvent("click");
    await expect(
      page.getByRole("dialog").getByRole("link", { name: /Explore Skills/ }),
    ).toHaveAttribute("aria-current", "location");

    expect(pageErrors).toEqual([]);
  });

  test("the layout and submission flow work at 390px", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await fillRequiredFormFields(page, {
      fullName: "Meera Nair",
      teachSkill: "UI/UX Design",
      learnSkill: "React Development",
    });
    await page
      .getByLabel(/Short introduction/)
      .fill("Happy to swap design feedback for React practice.");
    await page.getByRole("button", { name: "Submit my skills" }).click();

    const success = page.getByTestId("submission-success");
    await expect(success).toBeVisible();
    await expect(
      success.getByRole("heading", { name: "You're officially part of SkillSwap!" }),
    ).toBeVisible();
    await expect(success.getByText(/Nothing was sent or saved/)).toBeVisible();
    await expect(
      success.getByRole("button", { name: "Submit another response" }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);

    expect(pageErrors).toEqual([]);
  });

  test("the 360px viewport has no horizontal overflow on key pages", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");

    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expectNoHorizontalOverflow(page);

    await page.locator("#skills").scrollIntoViewIfNeeded();
    await expect(page.getByTestId("skill-card")).toHaveCount(16);
    await expectNoHorizontalOverflow(page);

    await page.getByRole("searchbox", { name: "Search skills" }).fill("design");
    await expect(page.getByTestId("skill-card")).toHaveCount(4);
    await expectNoHorizontalOverflow(page);

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await expect(page.getByRole("dialog", { name: "Site navigation" })).toBeVisible();
    await page.keyboard.press("Escape");

    await page.goto("/privacy/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Privacy Policy" }),
    ).toBeVisible();
    await expectNoHorizontalOverflow(page);
  });
});
