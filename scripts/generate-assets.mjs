#!/usr/bin/env node
/**
 * Renders the social share image, Apple touch icon and favicon from the brand's
 * SVG sources using an installed Chrome/Edge browser through Playwright.
 * Override the browser channel with PLAYWRIGHT_CHANNEL (for example "msedge").
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "playwright";

const root = process.cwd();
const publicDir = resolve(root, "public");
const ogSource = pathToFileURL(resolve(publicDir, "og-image.svg")).href;
const logoSvg = readFileSync(resolve(publicDir, "icon.svg"), "utf8");

const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL ?? "chrome",
});

try {
  // Open Graph image (1200 × 630 PNG)
  const ogPage = await browser.newPage({
    viewport: { width: 1200, height: 630 },
    deviceScaleFactor: 1,
  });
  await ogPage.goto(ogSource, { waitUntil: "networkidle" });
  await ogPage.screenshot({
    path: resolve(publicDir, "og-image.png"),
    type: "png",
  });
  await ogPage.close();

  // Apple touch icon (180 × 180, opaque so iOS does not add a black fill)
  const applePage = await browser.newPage({
    viewport: { width: 180, height: 180 },
    deviceScaleFactor: 1,
  });
  await applePage.setContent(
    `<!doctype html><html><body style="margin:0;background:#342B86;overflow:hidden">
      <div style="width:180px;height:180px;display:grid;place-items:center">
        <div style="width:162px;height:162px">${logoSvg.replace("<svg ", '<svg width="162" height="162" ')}</div>
      </div>
    </body></html>`,
  );
  await applePage.screenshot({
    path: resolve(publicDir, "apple-touch-icon.png"),
    type: "png",
  });
  await applePage.close();

  // Favicon (64 × 64 PNG wrapped in an ICO container)
  const faviconPage = await browser.newPage({
    viewport: { width: 64, height: 64 },
    deviceScaleFactor: 1,
  });
  await faviconPage.setContent(
    `<!doctype html><html><body style="margin:0;background:transparent;overflow:hidden">
      <div style="width:64px;height:64px">${logoSvg.replace("<svg ", '<svg width="64" height="64" ')}</div>
    </body></html>`,
  );
  const iconPng = await faviconPage.screenshot({ type: "png", omitBackground: true });
  await faviconPage.close();

  const icoHeader = Buffer.alloc(22);
  icoHeader.writeUInt16LE(0, 0);
  icoHeader.writeUInt16LE(1, 2);
  icoHeader.writeUInt16LE(1, 4);
  icoHeader.writeUInt8(64, 6);
  icoHeader.writeUInt8(64, 7);
  icoHeader.writeUInt8(0, 8);
  icoHeader.writeUInt8(0, 9);
  icoHeader.writeUInt16LE(1, 10);
  icoHeader.writeUInt16LE(32, 12);
  icoHeader.writeUInt32LE(iconPng.length, 14);
  icoHeader.writeUInt32LE(22, 18);
  writeFileSync(resolve(publicDir, "favicon.ico"), Buffer.concat([icoHeader, iconPng]));

  console.log(
    "Generated public/og-image.png, public/apple-touch-icon.png, public/favicon.ico",
  );
} finally {
  await browser.close();
}
