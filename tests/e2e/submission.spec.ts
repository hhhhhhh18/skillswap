import { expect, test } from "@playwright/test";
import { collectPageErrors, fillRequiredFormFields } from "./helpers";

test.describe("Skill submission form", () => {
  test("rejects invalid input with specific inline errors", async ({ page }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    await expect(page.getByText("Demonstration mode.")).toBeVisible();
    await page.getByRole("button", { name: "Submit my skills" }).click();

    await expect(page.getByText("Please enter your full name.")).toBeVisible();
    await expect(page.getByText("Tell us which skill you can teach.")).toBeVisible();
    await expect(
      page.getByText("Tell us which skill you want to learn."),
    ).toBeVisible();
    await expect(page.getByLabel(/Full name/)).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByTestId("submission-success")).toBeHidden();

    await fillRequiredFormFields(page, {
      fullName: "Ananya123",
      teachSkill: "React Development",
      learnSkill: "React Development",
    });
    await page.getByLabel(/Email address/).fill("not-an-email");
    await page.getByRole("button", { name: "Submit my skills" }).click();

    await expect(
      page.getByText("Use letters, spaces, hyphens, apostrophes, or periods only."),
    ).toBeVisible();
    await expect(
      page.getByText("Enter a valid email address, like name@college.edu."),
    ).toBeVisible();
    await expect(page.getByText(/Choose a different skill to learn/)).toBeVisible();
    await expect(page.getByTestId("submission-success")).toBeHidden();

    await page.getByLabel(/Full name/).fill("Ananya Sharma");
    await page.getByLabel(/Email address/).fill("");
    await page.getByLabel(/Skill you want to learn/).fill("UI/UX Design");
    await page.getByRole("button", { name: "Submit my skills" }).click();

    await expect(page.getByTestId("submission-success")).toBeVisible();
    expect(pageErrors).toEqual([]);
  });

  test("submits valid values, shows the confirmation, and resets for another response", async ({
    page,
  }) => {
    const pageErrors = collectPageErrors(page);
    await page.goto("/");

    await fillRequiredFormFields(page, {
      fullName: "Ananya Sharma",
      teachSkill: "React Development",
      learnSkill: "UI/UX Design",
    });
    await page.getByLabel(/Email address/).fill("ananya@college.edu");
    await page
      .getByLabel(/Short introduction/)
      .fill("I can teach React and would love to learn design.");

    await page.getByRole("button", { name: "Submit my skills" }).click();

    const loadingButton = page.getByRole("button", { name: /Submitting/ });
    await expect(loadingButton).toBeDisabled();
    await expect(loadingButton).toContainText("Submitting");

    const success = page.getByTestId("submission-success");
    await expect(success).toBeVisible();
    await expect(success.getByRole("heading", { level: 3 })).toHaveText(
      "You're officially part of SkillSwap!",
    );
    await expect(
      success.getByText(
        "Thanks, Ananya. Your skills have been submitted successfully. Keep learning and sharing!",
      ),
    ).toBeVisible();
    await expect(success.getByText("React Development")).toBeVisible();
    await expect(success.getByText("UI/UX Design")).toBeVisible();
    await expect(success.getByText(/Nothing was sent or saved/)).toBeVisible();
    await expect(
      page.getByRole("heading", { level: 3, name: /Become Part/ }),
    ).toHaveCount(0);

    await page.getByRole("button", { name: "Submit another response" }).click();
    await expect(
      page.getByRole("heading", { name: "Your exchange preferences" }),
    ).toBeVisible();
    await expect(page.getByLabel(/Full name/)).toHaveValue("");
    await expect(page.getByLabel(/Full name/)).toBeFocused();
    await expect(page.getByRole("button", { name: "Submit my skills" })).toBeEnabled();

    expect(pageErrors).toEqual([]);
  });

  test("keeps optional fields optional", async ({ page }) => {
    await page.goto("/");

    await fillRequiredFormFields(page, {
      fullName: "Rohan Verma",
      teachSkill: "Python Programming",
      learnSkill: "Public Speaking",
    });
    await page.getByRole("button", { name: "Submit my skills" }).click();

    await expect(page.getByTestId("submission-success")).toBeVisible();
    await expect(
      page.getByTestId("submission-success").getByText(/Thanks, Rohan\./),
    ).toBeVisible();
  });
});
