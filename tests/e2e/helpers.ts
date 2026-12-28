import { expect, type Page } from "@playwright/test";

export function collectPageErrors(page: Page): string[] {
  const errors: string[] = [];

  page.on("pageerror", (error) => {
    errors.push(`pageerror: ${error.message}`);
  });
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(`console: ${message.text()}`);
    }
  });
  page.on("requestfailed", (request) => {
    errors.push(
      `requestfailed: ${request.url()} — ${request.failure()?.errorText ?? "unknown"}`,
    );
  });

  return errors;
}

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const metrics = await page.evaluate(() => ({
    viewportWidth: window.innerWidth,
    documentWidth: document.documentElement.scrollWidth,
    bodyWidth: document.body.scrollWidth,
  }));

  expect(
    metrics.documentWidth,
    `document width ${metrics.documentWidth}px exceeds viewport ${metrics.viewportWidth}px`,
  ).toBeLessThanOrEqual(metrics.viewportWidth + 1);
  expect(
    metrics.bodyWidth,
    `body width ${metrics.bodyWidth}px exceeds viewport ${metrics.viewportWidth}px`,
  ).toBeLessThanOrEqual(metrics.viewportWidth + 1);
}

export async function getRenderedSkillNames(page: Page): Promise<string[]> {
  return page.getByTestId("skill-card").locator("h3").allTextContents();
}

export async function fillRequiredFormFields(
  page: Page,
  values: {
    readonly fullName: string;
    readonly teachSkill: string;
    readonly learnSkill: string;
  },
): Promise<void> {
  await page.getByLabel(/Full name/).fill(values.fullName);
  await page.getByLabel(/Skill you can teach/).fill(values.teachSkill);
  await page.getByLabel(/Skill you want to learn/).fill(values.learnSkill);
}
