# Development Guide

## 1. Prerequisites

| Tool                   | Requirement                               | Verified during this build |
| ---------------------- | ----------------------------------------- | -------------------------- |
| Node.js                | `>=20.9.0` (required by Next.js 16)       | 22.23.2                    |
| npm                    | 10+                                       | 10.9.8                     |
| Git                    | Any recent version                        | 2.44.0                     |
| Browser for Playwright | Google Chrome or Microsoft Edge installed | Google Chrome 159          |

The project uses npm and commits `package-lock.json`. No global packages are required.

## 2. Setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

On PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env.local
npm run dev
```

The development server runs at <http://localhost:3000>. No Supabase project or API keys are needed.

### Environment variables

| Variable               | Where used                                                 | Notes                                                                                                                                                                  |
| ---------------------- | ---------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | `src/lib/site.ts`, `layout.tsx`, `robots.ts`, `sitemap.ts` | Must be a valid `http`/`https` origin. Invalid values fall back to `http://localhost:3000`. Set the real HTTPS origin before the production build used for deployment. |
| `PLAYWRIGHT_CHANNEL`   | `playwright.config.ts`, `scripts/*.mjs`                    | Optional. Defaults to `chrome`. Use `msedge` for Edge, or install Chromium (`npx playwright install chromium`) and set `chromium`.                                     |

`.env`, `.env.local`, and other local environment files are ignored by Git. `.env.example` contains no secrets.

## 3. Project structure

```text
src/
├── app/
│   ├── layout.tsx             # Fonts, metadata, skip link, Navbar, LocationSync, Footer
│   ├── page.tsx               # Homepage composition
│   ├── globals.css            # Tailwind v4 tokens, base styles, utilities, motion
│   ├── loading.tsx            # Route loading skeleton
│   ├── error.tsx              # Client error boundary
│   ├── not-found.tsx          # Branded 404
│   ├── privacy/page.tsx
│   ├── terms/page.tsx
│   ├── robots.ts              # Static metadata route
│   └── sitemap.ts             # Static metadata route
├── components/
│   ├── exchange/SampleProfileCard.tsx
│   ├── forms/
│   │   ├── SkillSubmissionForm.tsx
│   │   ├── SubmissionSuccess.tsx
│   │   └── form-styles.ts
│   ├── home/                  # Hero, ValueProposition, HowItWorks, Benefits, ExchangeStory, JoinSection
│   ├── layout/                # Navbar, MobileMenu, Footer, Logo, LocationSync, LegalLayout
│   └── skills/                # ExploreSection + client explorer controls + presentational cards
├── data/
│   ├── skills.ts              # 16 seed skills
│   └── exchange-samples.ts    # Illustrative, non-real profiles
├── hooks/useSkillFilters.ts   # URL-backed filter store
├── lib/
│   ├── skills.ts              # Pure filtering/search/sort helpers
│   ├── validations/submission.ts
│   ├── services/submission-service.ts
│   ├── skill-icons.ts
│   ├── button-styles.ts
│   ├── location-events.ts
│   ├── site.ts
│   └── utils.ts
└── types/index.ts
tests/
├── setup.ts
├── unit/                      # Vitest + RTL
└── e2e/                       # Playwright specs + helpers
scripts/                       # Static preview, asset generation, screenshots, visual audit
docs/                          # Documentation and genuine screenshots
public/                        # Static brand assets, manifest, .htaccess
```

## 4. Development commands

| Command                                   | Purpose                                                                 |
| ----------------------------------------- | ----------------------------------------------------------------------- |
| `npm run dev`                             | Start Next.js dev server.                                               |
| `npm run build`                           | Create the production static export in `out/`.                          |
| `npm run preview -- --port 4173`          | Serve `out/` locally with the zero-dependency server.                   |
| `npm run lint` / `npm run lint:fix`       | Check / auto-fix ESLint issues.                                         |
| `npm run format` / `npm run format:check` | Format / verify formatting with Prettier.                               |
| `npm run typecheck`                       | Strict `tsc --noEmit`.                                                  |
| `npm run test` / `npm run test:watch`     | Vitest unit and component tests.                                        |
| `npm run test:e2e`                        | Build and run Playwright tests.                                         |
| `npm run check`                           | `lint` → `typecheck` → `test` → `build`.                                |
| `npm run assets:generate`                 | Re-render OG image, Apple touch icon, and favicon from SVG sources.     |
| `npm run screenshots`                     | Capture documentation screenshots from the running preview server.      |
| `npm run audit:visual`                    | Run the multi-viewport visual/network audit against the preview server. |

## 5. Coding conventions

### TypeScript

- Strict mode with `noUncheckedIndexedAccess`, `noImplicitOverride`, and `noEmit`.
- Domain types live in `src/types/index.ts`; prefer `readonly` arrays and fields for static data.
- Use `import type` for type-only imports (`@typescript-eslint/consistent-type-imports` is enforced).
- Avoid `any`; use `unknown` and narrowing for untrusted values.

### Components

- Keep route files and large sections as Server Components.
- Add `"use client"` only to the smallest component that needs state, effects, or browser APIs.
- Presentational components such as `SkillCard` and `SampleProfileCard` take typed props and do not fetch or mutate.
- Reuse `buttonStyles()` from `src/lib/button-styles.ts`; do not duplicate button variant strings.
- Use semantic elements (`header`, `nav`, `main`, `section`, `article`, `ol`, `ul`, `footer`) and associate sections with their headings through `aria-labelledby` where useful.
- Keep headings hierarchical: one `h1` per page; section titles are `h2`; cards use `h3`.

### Styling

- Design tokens are declared once in `src/app/globals.css` under `@theme inline`.
- Use the existing palette and spacing rhythm. Avoid arbitrary colors unless adding a deliberate token.
- Preserve visible focus states. Inputs use border + ring focus styles; buttons/links use the global violet focus outline.
- Add motion sparingly; it is disabled under prefers-reduced-motion.
- Do not put `hidden` in the same class list as a display utility from `buttonStyles()` (for example `hidden sm:inline-flex`); CSS source order, not class order, decides precedence. Wrap the component in a responsive container instead.

### Data and validation

- Add or edit skills only in `src/data/skills.ts`. Do not duplicate skill lists in components or tests.
- Keep validation rules in `src/lib/validations/submission.ts`; the form and service both consume the same schema.
- Keep pure logic in `src/lib/skills.ts`; React-specific URL subscription lives in `src/hooks/useSkillFilters.ts`.
- Never add real student data, phone numbers, emails, or private information to seed files.

## 6. Discovery state model

Filter state is **derived from the URL**:

- `q` — raw search query (trimmed only for deciding whether to keep the param)
- `category` — `Technology | Creative | Communication | Professional`; omitted for `All`
- `sort` — `name-asc | beginner-first`; omitted for `recommended`

`useSkillFilters()` wraps `useSyncExternalStore`:

- `getFiltersSnapshot()` caches by `window.location.search` so React receives a stable snapshot between changes.
- `getServerFiltersSnapshot()` returns `DEFAULT_SKILL_FILTERS` so statically exported HTML matches the first hydration pass.
- `setQuery`, `setCategory`, `setSort`, and `clearFilters` merge a patch into the current snapshot, call `window.history.replaceState`, and dispatch `LOCATION_CHANGE_EVENT`.
- `popstate` is also subscribed for browser back/forward.
- `LocationSync` observes `useSearchParams()` and dispatches `LOCATION_CHANGE_EVENT` so Next.js soft navigations that clear or change the query stay in sync.

When adding a new filter:

1. Extend `SkillFilterState` and `DEFAULT_SKILL_FILTERS`.
2. Parse and serialize it in `useSkillFilters.ts` and `parse...` helpers in `lib/skills.ts`.
3. Apply it in `filterSkills()`.
4. Add unit tests for parsing, AND semantics, URL updates, and popstate.
5. Add an E2E assertion for reload/shareability.

## 7. Submission service and demo mode

- `DemoSubmissionService` lives in `src/lib/services/submission-service.ts`.
- It re-validates with `skillSubmissionSchema`, normalizes text, checks `recentSubmissions` (8s window) and `inFlightSubmissions`, waits 650ms, and returns a `SubmissionReceipt`.
- The default singleton uses 650ms latency. Unit tests construct `new DemoSubmissionService({ latencyMs: 0, now: ... })` for deterministic time/dedupe tests.
- `SkillSubmissionForm.test.tsx` mocks `submitSkillExchange` to drive loading, rejection, and success branches deterministically.
- The form does not reset fields on rejection, and the root error alert tells the user their answers are still present.

If a persistent backend is added, widen the `SubmissionService` interface `mode` union, add an adapter (see [ARCHITECTURE.md](ARCHITECTURE.md#12-future-persistent-backend-path-not-implemented)), update the UI demo copy, legal pages, and tests. Do not claim persistence until server-side validation, storage, security rules, and rate limiting are implemented and tested.

## 8. Testing

### Unit and component tests (Vitest)

```bash
npm run test
```

Files:

| File                                       | Focus                                                                                                                                            |
| ------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `tests/unit/skills.test.ts`                | Seed data integrity, normalization, token search, AND filtering, sorting, parsing helpers.                                                       |
| `tests/unit/submission-validation.test.ts` | Zod schema fields, Unicode names, optional email, identical skills, limits.                                                                      |
| `tests/unit/submission-service.test.ts`    | Receipt shape, re-validation, in-flight/sequential dedupe, distinct submissions.                                                                 |
| `tests/unit/useSkillFilters.test.tsx`      | URL hydration, safe fallbacks, setters, clearing, `popstate`.                                                                                    |
| `tests/unit/SkillCard.test.tsx`            | Card content and featured label behavior.                                                                                                        |
| `tests/unit/SkillExplorer.test.tsx`        | Typing, combined filters, empty state, clearing search vs clearing all, quick search, sort, URL hydration.                                       |
| `tests/unit/SkillSubmissionForm.test.tsx`  | Required errors, email validation, identical skills, valid submit, reset/focus, optional fields, loading/dedupe click, error preservation/retry. |
| `tests/unit/SubmissionSuccess.test.tsx`    | Focus on heading, summary content, demo disclosure, reset callback.                                                                              |

`tests/setup.ts` imports `@testing-library/jest-dom/vitest`, cleans up after each test, and resets `window.history` to `/`.

### End-to-end tests (Playwright)

```bash
npm run test:e2e
```

`playwright.config.ts` defines two projects:

- **desktop-chrome** — 1440×900, runs all specs except `mobile.spec.ts`.
- **mobile-chrome** — Pixel 7 emulation at 390×844, runs `mobile.spec.ts` only (which also tests a 360×800 viewport).

The `webServer` block runs `npm run preview -- --port 4173` after `npm run test:e2e` has built `out/`. If you already started the preview server manually and `CI` is not set, Playwright reuses it. If port 4173 is busy and `CI` is set, stop the existing server or run Playwright without the CI flag.

Browser selection:

```bash
# Default: installed Google Chrome
npm run test:e2e

# Microsoft Edge
$env:PLAYWRIGHT_CHANNEL = "msedge"; npm run test:e2e

# Playwright-managed Chromium
npx playwright install chromium
$env:PLAYWRIGHT_CHANNEL = "chromium"; npm run test:e2e
```

On macOS/Linux use `PLAYWRIGHT_CHANNEL=msedge npm run test:e2e` syntax.

Specs:

| Spec                 | Coverage                                                                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `homepage.spec.ts`   | Metadata, section headings, 16 cards, active navigation, hero CTAs, skip link, Privacy/Terms and back-home navigation, no console errors.                                      |
| `discovery.spec.ts`  | Case-insensitive name/description/topic search, category filter, combined + reload persistence, empty state recovery, quick search, clear-search preserving category, sorting. |
| `submission.spec.ts` | Invalid submissions, specific inline errors, valid submit + loading + success + reset, optional fields.                                                                        |
| `mobile.spec.ts`     | Menu open/Escape/focus return/scroll lock/navigation/active state, 390px submission, 360px overflow on home/explorer/menu/privacy.                                             |

### Visual and responsive audit

```bash
npm run build
npm run preview -- --port 4173
# In a second terminal:
npm run audit:visual
```

The audit opens 1440×900, 1280×800, 768×1024, 390×844, and 360×800, scrolls through key sections, checks `scrollWidth <= innerWidth`, records console errors, page errors, failed requests, and HTTP responses ≥400, and writes screenshots to `test-results/visual/`.

## 9. Brand assets and screenshots

- `public/icon.svg` and `public/og-image.svg` are the editable sources.
- `npm run assets:generate` uses Playwright with installed Chrome to render:
  - `public/og-image.png` (1200×630)
  - `public/apple-touch-icon.png` (180×180, opaque)
  - `public/favicon.ico` (64×64 PNG wrapped in an ICO container)
- `npm run screenshots` expects the preview server on port 4173 and writes documentation captures to `docs/screenshots/`. It captures real production-build pages, including a form submission using sample data.

## 10. Common extension tasks

### Add a skill

1. Add a `Skill` object to `SKILLS` in `src/data/skills.ts` with a unique slug-like `id`, existing `icon` key, category, difficulty, duration, and keywords.
2. If a new icon is needed, add an icon name to `SkillIconName` and map it in `SKILL_ICON_MAP`.
3. Run `npm run test` — category counts and tests expecting 16 skills may need updating if you intentionally change the catalogue size. E2E tests contain explicit `16` assertions.

### Add a category

1. Add the literal to `SKILL_CATEGORIES`.
2. Add counts in `countSkillsByCategory()`.
3. Add style tokens in `CATEGORY_STYLES` (`badge`, `iconSurface`, `accentText`, `dot`).
4. Update unit/E2E fixture expectations and the catalogue header copy if needed.

### Change a label or validation rule

1. Edit `src/lib/validations/submission.ts`.
2. Update `tests/unit/submission-validation.test.ts` and form/E2E tests.
3. Check `docs/ARCHITECTURE.md` validation table.
4. If a field changes, update `SkillSubmission`, `NormalizedSkillSubmission`, `SubmissionReceipt`, form field, service normalization, accessibility attributes, and privacy copy.

### Add a new page

1. Create `src/app/<route>/page.tsx` as a Server Component with `metadata`.
2. Use `LegalLayout` for legal-style content or compose existing section primitives.
3. Add the route to `src/app/sitemap.ts` if it should be indexed.
4. Add a Playwright navigation test and verify static export output includes `<route>/index.html`.
5. Internal links should use `next/link`. If the page is a legal route on static hosting, add `prefetch={false}` and verify there are no 404 responses in the browser console.

## 11. Troubleshooting

| Symptom                                        | Cause / resolution                                                                                                                                       |
| ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `next/font` fails during build                 | Fonts are downloaded at build time. Check network access and retry. Do not switch to runtime Google Fonts links.                                         |
| Playwright says executable doesn't exist       | The default `chrome` channel is unavailable. Install Chrome, set `PLAYWRIGHT_CHANNEL=msedge`, or install Chromium and set `PLAYWRIGHT_CHANNEL=chromium`. |
| Playwright reports port 4173 is already in use | Stop the manual preview server or unset `CI` so Playwright reuses it.                                                                                    |
| `robots.txt` / `sitemap.xml` export errors     | Keep `export const dynamic = "force-static"` in `robots.ts` and `sitemap.ts`; static export does not allow dynamic metadata routes.                      |
| Canonical/OG URLs show localhost after build   | Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS origin and rebuild.                                                                                         |
| E2E browser console shows 404s on legal links  | Ensure legal `Link`s keep `prefetch={false}`; Next prefetch can request nested RSC payloads that shared static hosting may not resolve.                  |
| Build folder `out/` is stale                   | Run `npm run build` again; never hand-edit generated files in `out/`.                                                                                    |
| ESLint warns about `<a href="/...">`           | Use `next/link` for internal route links. Plain anchors are acceptable only for same-page hashes.                                                        |

## 12. Pre-commit / delivery checklist

```bash
npm run format:check
npm run lint
npm run typecheck
npm run test
npm run build
npx playwright test
```

Then, with the preview server running:

```bash
npm run audit:visual
```

Confirm:

- No console errors, page errors, failed requests, or HTTP ≥400 responses on the homepage and legal pages.
- No horizontal overflow at the five audited viewports.
- Search + category + sort state updates the URL and survives reload.
- Valid and invalid form paths work, success copy states demonstration mode, and values survive forced errors (covered by component test).
- `.htaccess`, `404.html`, `robots.txt`, `sitemap.xml`, `og-image.png`, `favicon.ico`, and `site.webmanifest` are present in `out/`.
- `NEXT_PUBLIC_SITE_URL` points to the real production origin for the final deployment build.
