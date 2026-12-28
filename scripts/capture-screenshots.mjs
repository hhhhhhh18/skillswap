#!/usr/bin/env node
/**
 * Captures genuine screenshots of the running production build for the README
 * and assessment document. Start the preview server first:
 *   npm run preview -- --port 4173
 * Then run:
 *   npm run screenshots
 */
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.SITE_URL ?? "http://127.0.0.1:4173";
const outputDir = resolve(process.cwd(), "docs", "screenshots");
mkdirSync(outputDir, { recursive: true });

const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL ?? "chrome",
});

async function scrollToSelector(page, selector, offset = 76) {
  await page.evaluate(
    ({ targetSelector, topOffset }) => {
      const element = document.querySelector(targetSelector);
      if (!element) {
        return;
      }
      const top = element.getBoundingClientRect().top + window.scrollY - topOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
    },
    { targetSelector: selector, topOffset: offset },
  );
  await page.waitForTimeout(450);
}

async function captureDesktop() {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(850);
  await page.screenshot({
    path: resolve(outputDir, "00-home-hero-desktop.png"),
    fullPage: false,
  });
  await page.screenshot({
    path: resolve(outputDir, "01-home-desktop.png"),
    fullPage: true,
  });

  await scrollToSelector(page, "#skills");
  await page.screenshot({
    path: resolve(outputDir, "02-explore-skills-desktop.png"),
    fullPage: false,
  });

  await scrollToSelector(page, "#how-it-works");
  await page.screenshot({
    path: resolve(outputDir, "03-how-it-works-desktop.png"),
    fullPage: false,
  });

  await page.getByLabel(/Full name/).fill("Ananya Sharma");
  await page.getByLabel(/Email address/).fill("ananya@college.edu");
  await page.getByLabel(/Skill you can teach/).fill("React Development");
  await page.getByLabel(/Skill you want to learn/).fill("UI/UX Design");
  await page
    .getByLabel(/Short introduction/)
    .fill("I can teach React fundamentals and would love to learn design.");
  await page.getByRole("button", { name: "Submit my skills" }).click();
  await page.getByTestId("submission-success").waitFor();
  await page.waitForTimeout(250);
  await scrollToSelector(page, "#join", 76);
  await page.screenshot({
    path: resolve(outputDir, "04-submission-success-desktop.png"),
    fullPage: false,
  });

  await page.goto(`${baseUrl}/privacy/`, { waitUntil: "networkidle" });
  await page.screenshot({
    path: resolve(outputDir, "05-privacy-page-desktop.png"),
    fullPage: false,
  });

  await context.close();
}

async function captureMobile() {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.screenshot({
    path: resolve(outputDir, "06-home-mobile-390.png"),
    fullPage: true,
  });

  await page.getByRole("button", { name: "Open navigation menu" }).click();
  await page.getByRole("dialog").waitFor();
  await page.waitForTimeout(400);
  await page.screenshot({
    path: resolve(outputDir, "07-mobile-menu-390.png"),
    fullPage: false,
  });
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "detached" });

  await scrollToSelector(page, "#skills", 72);
  await page.screenshot({
    path: resolve(outputDir, "08-explore-skills-mobile-390.png"),
    fullPage: false,
  });

  await context.close();
}

try {
  await captureDesktop();
  await captureMobile();
  console.log(`Screenshots saved to ${outputDir}`);
} finally {
  await browser.close();
}
