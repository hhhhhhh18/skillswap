#!/usr/bin/env node
/**
 * Zero-dependency static preview server for the `out/` directory produced by
 * `next build`. It mirrors how HostPeppy/Apache serves the exported site:
 * directory index files, clean URLs, custom 404 and explicit MIME types.
 */
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import process from "node:process";

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".webp": "image/webp",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

function readOption(name, fallback) {
  const index = process.argv.indexOf(name);
  return index !== -1 && process.argv[index + 1] ? process.argv[index + 1] : fallback;
}

const port = Number(readOption("--port", process.env.PORT ?? "4173"));
const host = readOption("--host", "127.0.0.1");
const root = resolve(readOption("--dir", "out"));

if (!existsSync(join(root, "index.html"))) {
  console.error(
    `No static export found at ${root}. Run "npm run build" before starting the preview server.`,
  );
  process.exit(1);
}

function isInsideRoot(filePath) {
  return filePath === root || filePath.startsWith(`${root}${sep}`);
}

function findFile(pathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  const relativePath = decodedPath.replace(/^\/+/, "");
  const basePath = resolve(root, relativePath);

  if (!isInsideRoot(basePath)) {
    return null;
  }

  const candidates = [];
  if (decodedPath.endsWith("/")) {
    candidates.push(join(basePath, "index.html"));
  } else if (extname(decodedPath)) {
    candidates.push(basePath, join(basePath, "index.html"));
  } else {
    candidates.push(basePath, join(basePath, "index.html"), `${basePath}.html`);
  }

  for (const candidate of candidates) {
    if (!isInsideRoot(candidate) || !existsSync(candidate)) {
      continue;
    }
    const stats = statSync(candidate);
    if (stats.isFile()) {
      return candidate;
    }
  }

  return null;
}

const server = createServer((request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD", "Content-Type": "text/plain" });
    response.end("Method Not Allowed");
    return;
  }

  const requestUrl = new URL(request.url ?? "/", `http://${host}:${port}`);
  const filePath = findFile(requestUrl.pathname);
  const isNotFound = !filePath;
  const servedPath = filePath ?? join(root, "404.html");

  if (!existsSync(servedPath)) {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("Not Found");
    return;
  }

  const extension = extname(servedPath).toLowerCase();
  const contentType = MIME_TYPES[extension] ?? "application/octet-stream";
  const isHashedAsset = requestUrl.pathname.startsWith("/_next/static/");

  response.writeHead(isNotFound ? 404 : 200, {
    "Content-Type": contentType,
    "Cache-Control": isHashedAsset ? "public, max-age=31536000, immutable" : "no-cache",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
  });

  if (request.method === "HEAD") {
    response.end();
    return;
  }

  createReadStream(servedPath).pipe(response);
});

server.listen(port, host, () => {
  console.log(`SkillSwap static preview running at http://${host}:${port}`);
});
