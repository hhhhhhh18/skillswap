# HostPeppy Deployment Guide

## 1. Current status

| Item                           | Status                                                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| Hosting compatibility research | Complete (public HostPeppy plan information checked on 27 December 2026)                                            |
| Deployment architecture        | Static export (`output: "export"`) selected                                                                         |
| Production export              | Complete in `out/`                                                                                                  |
| HostPeppy release archive      | Prepared at `releases/skillswap-hostpeppy-static.zip`                                                               |
| Local production verification  | Complete (preview server, Playwright, visual audit)                                                                 |
| HostPeppy upload               | **Not yet performed** — no HostPeppy account, cPanel/FTP/SSH credentials, or domain were available in the workspace |
| Domain + HTTPS                 | **Not yet configured** — requires the HostPeppy account                                                             |
| Public URL verification        | **Pending deployment**                                                                                              |

Do not mark hosting as complete until the public HTTPS URL has been opened and every check in [section 9](#9-post-deployment-verification) passes on the live domain.

## 2. Hosting compatibility research

### What was checked

HostPeppy's public Node.js hosting page: <https://hostpeppy.com/cheap-nodejs-hosting-india> (accessed 27 December 2026).

The page advertised cPanel, SSH access, Git deployment support, cron jobs, free SSL, LiteSpeed, and Node.js application management. Its plan table listed the same Node.js versions on every shared Node plan:

```text
NODE.JS 6.x, 8.x, 11.x, 12.x
```

### Why that matters

Next.js 16.5.3 declares Node.js `>=20.9.0` in its package metadata. Running the Next.js server on Node 12 or older would be unsupported and likely fail. Deploying a VPS or upgrading plans would require account access and possibly payment, which was not authorised or available.

### Decision: static export (Option A)

SkillSwap is exported as static files and uploaded through cPanel. This provides:

- Full homepage, legal pages, discovery, filters, and demonstration form without Node.js at runtime.
- Compatibility with HostPeppy's cPanel/LiteSpeed shared hosting.
- No secrets, database, or server process to maintain.
- Fast delivery from pre-rendered HTML and hashed assets.

The trade-off is that persistent form storage cannot run on the static host. The submission flow is therefore transparently labelled **demonstration mode** and no network request is made.

### Account-specific items still to verify after login

These cannot be confirmed from public pages:

- The exact HostPeppy plan and its document root for your primary domain or subdomain.
- Whether SSH is enabled on your specific account.
- Whether `AllowOverride` permits `mod_headers` and `mod_deflate` directives used in `.htaccess`.
- AutoSSL availability/status for the chosen domain or subdomain.
- The final public URL to use as `NEXT_PUBLIC_SITE_URL`.

## 3. Build configuration

`next.config.ts`:

```ts
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
};
```

| Setting                    | Reason                                                                                                                  |
| -------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `output: "export"`         | Emits static HTML/assets to `out/`; no Node server needed.                                                              |
| `trailingSlash: true`      | Produces `privacy/index.html`, `terms/index.html`, `404.html`, etc., which work predictably on cPanel/Apache/LiteSpeed. |
| `images.unoptimized: true` | Next Image Optimization requires a server; the site currently uses CSS/SVG art and generated PNG brand assets.          |
| `optimizePackageImports`   | Helps tree-shake Lucide icon imports.                                                                                   |

All routes are static:

```text
┌ ○ /
├ ○ /_not-found
├ ○ /privacy
├ ○ /robots.txt
├ ○ /sitemap.xml
└ ○ /terms
```

## 4. Set the production site URL and build

Canonical URLs, Open Graph URLs, `robots.txt`, and `sitemap.xml` are baked at build time. The value of `NEXT_PUBLIC_SITE_URL` must be the final HTTPS origin **before** building the deployment archive.

Example:

```powershell
# Replace with the real HostPeppy domain or subdomain. No trailing slash is needed.
$env:NEXT_PUBLIC_SITE_URL = "https://skillswap.yourdomain.example"

npm ci
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build
```

On macOS/Linux:

```bash
NEXT_PUBLIC_SITE_URL="https://skillswap.yourdomain.example" npm run build
```

If you skip this variable, the site still functions, but `out/sitemap.xml`, `out/robots.txt`, canonical tags, and metadata will point to `http://localhost:3000`. That is only appropriate for local verification.

The archive currently in `releases/` was built with the local fallback because the final domain is not yet known. **Rebuild with the real `NEXT_PUBLIC_SITE_URL` before the final upload** and recreate the archive.

## 5. What the release archive contains

`releases/skillswap-hostpeppy-static.zip` is a zip of the **contents** of `out/` (not a parent `out/` folder). When extracted into the document root, the result should look like:

```text
public_html/
├── .htaccess
├── 404.html
├── index.html
├── index.txt
├── favicon.ico
├── icon.svg
├── apple-touch-icon.png
├── og-image.png
├── site.webmanifest
├── robots.txt
├── sitemap.xml
├── _next/
│   └── static/...
├── privacy/
│   ├── index.html
│   └── ...
└── terms/
    ├── index.html
    └── ...
```

Important files:

| File                                     | Purpose                                                                                |
| ---------------------------------------- | -------------------------------------------------------------------------------------- |
| `.htaccess`                              | Directory index, custom 404, MIME types, compression, security headers, HTML no-cache. |
| `404.html`                               | Branded static Not Found page served for unknown paths.                                |
| `robots.txt` / `sitemap.xml`             | Generated from `src/app/robots.ts` and `src/app/sitemap.ts`.                           |
| `_next/static/...`                       | Content-hashed JS, CSS, font, and RSC assets.                                          |
| `privacy/index.html`, `terms/index.html` | Static legal routes.                                                                   |
| `og-image.png`                           | 1200×630 social preview image.                                                         |

### Recreate the archive (PowerShell)

```powershell
New-Item -ItemType Directory -Force releases | Out-Null
if (Test-Path releases\skillswap-hostpeppy-static.zip) {
  Remove-Item releases\skillswap-hostpeppy-static.zip
}
Compress-Archive -Path out\* -DestinationPath releases\skillswap-hostpeppy-static.zip -Force
```

`Compress-Archive -Path out\*` includes dotfiles such as `.htaccess` in Windows PowerShell 5.1/PowerShell 7 in this workspace; verify after zipping:

```powershell
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::OpenRead((Resolve-Path releases\skillswap-hostpeppy-static.zip))
$zip.Entries | Where-Object { $_.FullName -match '^\.htaccess$|^index\.html$|^privacy/index\.html$' } | Select-Object FullName
$zip.Dispose()
```

## 6. Test the production output locally

Before uploading:

```bash
npm run preview -- --port 4173
```

Open <http://127.0.0.1:4173> and verify:

- Homepage loads with fonts, icons, and the sample exchange visual.
- `/privacy/` and `/terms/` load.
- A non-existent path such as `/does-not-exist/` shows the branded 404 page (the preview server returns HTTP 404 with `404.html`).
- Search + category + sort update the URL and survive reload.
- Valid form submission shows the confirmation; invalid submissions show inline errors.
- Browser console has no errors on load or navigation.

Automated verification:

```bash
# In a second terminal with the preview server running and CI unset:
npx playwright test
npm run audit:visual
```

## 7. Upload to HostPeppy (cPanel File Manager)

Use this method when SSH/SFTP is unavailable. You need the HostPeppy cPanel login for the account that owns the domain.

1. Log in to HostPeppy billing/client area and open **cPanel** for the hosting plan.
2. Confirm the domain or subdomain's **document root**:
   - Primary domain: usually `public_html`.
   - Addon domain or subdomain: its own document root (check Domains in cPanel; do not assume `public_html`).
3. Back up any existing site files in that document root before changing them.
4. Open **File Manager** → navigate to the document root.
5. Enable **Settings → Show Hidden Files (dotfiles)** so `.htaccess` is visible and preserved.
6. If the directory contains a default `index.html` / `default.html`, remove or rename it so it does not conflict with SkillSwap's `index.html`. Do not delete unrelated account files without a backup.
7. Upload the deployment zip (or upload the files from `out/` preserving directory structure) into the document root.
8. If using the zip: select it → **Extract** → extract into the document root. Confirm files land directly in the document root, not inside an extra `out/` folder.
9. Confirm `.htaccess` is present at the document root. Some File Manager extractors hide dotfiles; if it is missing, upload `out/.htaccess` separately (enable hidden files first).
10. Confirm `index.html`, `404.html`, `_next/`, `privacy/`, and `terms/` are at the document root.
11. Remove the uploaded zip from the document root after extraction so it is not publicly downloadable.

### Alternative: cPanel Git Version Control

HostPeppy's public page mentions Git deployment support. Because the build requires Node.js 20.9+, do not rely on the host to run `npm install && npm run build` on the shared Node plans. If you use Git deployment, commit the generated deployment files to a deployment branch (or use a GitHub Actions artifact workflow) and configure the cPanel repository path to the document root. This is optional; the zip/File Manager method is the documented baseline.

## 8. Domain and HTTPS

1. In cPanel → **Domains** (or **Subdomains**), create or confirm the domain/subdomain that will serve SkillSwap.
2. Point DNS to the HostPeppy nameservers or A record provided in your account. DNS changes can take time to propagate.
3. Open cPanel → **SSL/TLS Status** (or AutoSSL) and run **AutoSSL** for the domain/subdomain. Confirm a valid certificate is issued and active.
4. Force HTTPS after confirming the certificate works. In cPanel or `.htaccess`, redirect HTTP to HTTPS. Example Apache block to add only after SSL is active:

   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteCond %{HTTPS} !=on
     RewriteRule ^ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
   </IfModule>
   ```

5. Rebuild locally with `NEXT_PUBLIC_SITE_URL=https://your-final-origin`, then re-upload so canonical/OG/sitemap URLs use the live HTTPS address.
6. Visit the HTTPS URL with no cache (or a private window) and complete the verification checklist below.

Never use the temporary preview domain or an HTTP-only URL in the final assessment submission.

## 9. Post-deployment verification

Run these checks against the **public HTTPS URL**, not localhost.

| #   | Check                              | Expected                                                                                                                   |
| --- | ---------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| 1   | `GET https://<domain>/`            | HTTP 200; SkillSwap homepage renders with fonts and icons.                                                                 |
| 2   | Browser console on homepage        | No errors or failed requests.                                                                                              |
| 3   | Navigation                         | Home, Explore Skills, How It Works, Join Community scroll and update active state.                                         |
| 4   | `/privacy/` and `/terms/`          | HTTP 200; headings and content render; footer links navigate cleanly.                                                      |
| 5   | Unknown path e.g. `/missing-page/` | Branded 404 page; HTTP 404 status.                                                                                         |
| 6   | `/robots.txt` and `/sitemap.xml`   | Accessible; contain the live HTTPS origin, not localhost.                                                                  |
| 7   | View source / social debugger      | Canonical and `og:url` use the live HTTPS origin; `og:image` loads.                                                        |
| 8   | Search/filter/sort                 | Results and URL update; reload restores the same view.                                                                     |
| 9   | Form validation                    | Empty/invalid/identical inputs show inline errors.                                                                         |
| 10  | Valid form submission              | Loading state then confirmation; demo disclosure remains visible; no network POST is made.                                 |
| 11  | Responsive                         | 390px and 360px mobile widths have no horizontal overflow; menu opens, traps focus, closes with Escape, navigates.         |
| 12  | HTTPS                              | Padlock shown; HTTP redirects to HTTPS; no mixed-content warnings.                                                         |
| 13  | Direct deep links                  | Opening `https://<domain>/privacy/` directly works; reloading on legal pages works.                                        |
| 14  | Optional Lighthouse                | Run against the live HTTPS homepage; record genuine scores separately. Do not copy localhost results as production scores. |

After verification, update these placeholders:

- `README.md` — Publication status, live website URL, GitHub repository URL, author/contact.
- `docs/ASSESSMENT.md` and `docs/SkillSwap-Web-Developer-Assessment.docx` — Live website link, GitHub link, developer details, hosting notes.
- The footer "Contact" block remains a clearly marked placeholder until a real official contact channel exists.

## 10. Caching, performance, and security headers

The bundled `.htaccess` provides:

- HTML: `Cache-Control: no-cache, must-revalidate`, so new deployments are picked up immediately.
- `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: SAMEORIGIN`, and a restrictive `Permissions-Policy`.
- Deflate/gzip for HTML, CSS, JS, JSON, XML, manifest, and SVG.
- Explicit MIME types for `.webmanifest`, `.woff2`, and `.svg`.

Hashed `_next/static` assets can be cached long-term by LiteSpeed/cPanel defaults. If you add custom long-lived caching for assets, restrict it to `/_next/static/` rather than all images, because `og-image.png` and `favicon.ico` are not content-hashed.

A Content-Security-Policy is intentionally not included by default. If added, test it thoroughly against Next.js inline bootstrap scripts and the static export before enabling enforcement.

## 11. Rollback

Before replacing a live deployment, download the current `public_html` (or the previous release zip) as a backup. To roll back:

1. Upload/extract the previous verified archive into the document root.
2. Confirm `.htaccess` and `index.html` were replaced.
3. Purge any server/CDN cache and retest the homepage, legal pages, 404, robots, sitemap, and form.

Keep release archives named with dates or version numbers outside the public document root.

## 12. Troubleshooting

| Symptom                                    | Likely cause                                                                                         | Resolution                                                                                                                                                                                      |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Homepage shows default host page           | `index.html` not extracted into the correct document root, or old default `index.html` still present | Verify document root in cPanel; extract archive directly there and back up/remove conflicting default index.                                                                                    |
| 404s for CSS/JS/fonts                      | Archive extracted into an extra subfolder or `_next/` missing                                        | `_next/` must sit beside `index.html`. Re-extract the archive contents at document root.                                                                                                        |
| `/privacy` or `/terms` 404                 | Trailing-slash directory missing or server rewrite conflict                                          | Upload full `privacy/` and `terms/` folders; link to `/privacy/` and `/terms/`.                                                                                                                 |
| Custom 404 not shown                       | `.htaccess` not uploaded/extracted or `ErrorDocument` ignored                                        | Enable hidden files, upload `out/.htaccess`, confirm `404.html` is at document root, and test a missing path.                                                                                   |
| HTTP 500 after upload                      | Host disallows a directive in `.htaccess` (often `Options`/`mod_headers`)                            | Do not add `Options` directives. Check cPanel Error Log; wrap optional directives in `<IfModule>`; temporarily rename `.htaccess` to isolate the directive, then re-enable only supported ones. |
| Canonical/OG/sitemap show `localhost:3000` | Production build lacked `NEXT_PUBLIC_SITE_URL`                                                       | Set the real HTTPS origin, rebuild, re-zip, re-upload.                                                                                                                                          |
| Browser shows old version after upload     | HTML/asset caching or service worker (none is installed)                                             | Hard refresh/private window, clear LiteSpeed/CDN cache; confirm new `index.html` contains the new hashed `_next/static` names.                                                                  |
| Form does not save anywhere                | Expected: static demo mode                                                                           | This is intentional. Persistent submissions require a backend and updated legal/disclosure copy.                                                                                                |
| SSL warning / HTTP only                    | AutoSSL not issued or DNS not propagated                                                             | Confirm DNS, run AutoSSL, wait for issuance, then add HTTPS redirect.                                                                                                                           |
| `git push` or SSH upload fails             | Account SSH/FTP details not configured or host key not trusted                                       | Use cPanel File Manager instead, or obtain the correct host/port/username from HostPeppy and verify the host key fingerprint before connecting.                                                 |

## 13. If HostPeppy later supports Node.js 20.9+ (Option B)

This is **not** the current deployment path. If HostPeppy confirms a supported Node.js 20.9+ runtime and cPanel Node.js Application Manager on your plan, you could offer an optional server adapter:

1. Remove `output: "export"` and `trailingSlash` static assumptions from `next.config.ts`.
2. Add `src/app/api/submissions/route.ts` with server-side Zod validation, rate limiting, origin checks, spam protection, and persistent storage.
3. Widen `SubmissionService` mode to `"demo" | "remote"` and select an adapter via server configuration; do not expose service-role/database secrets in `NEXT_PUBLIC_*` variables.
4. Configure cPanel Node.js App Manager: application root, Node 20.9+, `npm ci`, `npm run build`, and startup command `npm run start` (add a `start` script).
5. Set environment variables in cPanel, restart the app, enable SSL, and verify.
6. Update Privacy Policy, Terms, demo notices, tests, and documentation before claiming persistence.

Until then, static export remains the verified, honest architecture.

## 14. Credentials and hand-off checklist

To finish deployment, have the account owner complete or provide secure access for:

- [ ] HostPeppy cPanel login (or File Manager access)
- [ ] Target domain or subdomain and its document root
- [ ] Final HTTPS URL for `NEXT_PUBLIC_SITE_URL`
- [ ] Confirmation that AutoSSL/HTTPS is enabled
- [ ] Upload/extract `releases/skillswap-hostpeppy-static.zip` built with the real site URL
- [ ] Run the 14-point verification checklist above on the public URL
- [ ] Update README and assessment documents with the verified URL

Do not send passwords or tokens through Git commits, README files, issue trackers, or chat logs. Use the host's secure login and secret-entry mechanisms.
