#!/usr/bin/env node
/** Scratch visual/responsive audit against the local production preview. */
import { mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { chromium } from "playwright";

const baseUrl = process.env.SITE_URL ?? "http://127.0.0.1:4173";
const outDir = resolve(process.cwd(), "test-results", "visual");
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL ?? "chrome",
});

async function instantScroll(page, selector, offset = 76) {
  await page.evaluate(
    ({ target, topOffset }) => {
      const el = document.querySelector(target);
      if (!el) return;
      window.scrollTo({
        top: Math.max(0, el.getBoundingClientRect().top + window.scrollY - topOffset),
        behavior: "instant",
      });
    },
    { target: selector, topOffset: offset },
  );
  await page.waitForTimeout(350);
}

async function auditViewport(name, viewport, isMobile = false) {
  const context = await browser.newContext({
    viewport,
    isMobile,
    hasTouch: isMobile,
    deviceScaleFactor: 1,
  });
  const page = await context.newPage();
  const consoleProblems = [];
  const failedRequests = [];
  const badResponses = [];
  page.on("response", (response) => {
    if (response.status() >= 400) {
      badResponses.push(`${response.status()} ${response.url()}`);
    }
  });
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      consoleProblems.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => consoleProblems.push(`pageerror: ${error.message}`));
  page.on("requestfailed", (request) => {
    failedRequests.push(
      `${request.url()} — ${request.failure()?.errorText ?? "failed"}`,
    );
  });

  await page.goto(baseUrl, { waitUntil: "networkidle" });
  await page.waitForTimeout(750);

  const metrics = [];
  async function checkOverflow(label) {
    const result = await page.evaluate(() => ({
      viewport: window.innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
    }));
    metrics.push({ label, ...result });
  }

  await checkOverflow(`${name}:top`);
  await page.screenshot({ path: resolve(outDir, `${name}-top.png`) });

  for (const [label, selector] of [
    ["how", "#how-it-works"],
    ["skills", "#skills"],
    ["benefits", "section[aria-labelledby='benefits-heading']"],
    ["exchange", "#exchange-story"],
    ["join", "#join"],
  ]) {
    await instantScroll(page, selector, isMobile ? 72 : 76);
    await checkOverflow(`${name}:${label}`);
    await page.screenshot({ path: resolve(outDir, `${name}-${label}.png`) });
  }

  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await page.waitForTimeout(350);
  await checkOverflow(`${name}:footer`);
  await page.screenshot({ path: resolve(outDir, `${name}-footer.png`) });

  await context.close();
  return { name, metrics, consoleProblems, failedRequests, badResponses };
}

try {
  const reports = [];
  reports.push(await auditViewport("desktop-1440", { width: 1440, height: 900 }));
  reports.push(await auditViewport("laptop-1280", { width: 1280, height: 800 }));
  reports.push(await auditViewport("tablet-768", { width: 768, height: 1024 }));
  reports.push(await auditViewport("mobile-390", { width: 390, height: 844 }, true));
  reports.push(await auditViewport("mobile-360", { width: 360, height: 800 }, true));
  console.log(JSON.stringify(reports, null, 2));
} finally {
  await browser.close();
}
