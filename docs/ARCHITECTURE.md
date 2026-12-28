# SkillSwap Architecture

## 1. System overview

SkillSwap is a statically exported Next.js App Router application. Next.js prerenders every route at build time into HTML, RSC payload files, CSS, JavaScript, fonts, and public assets in `out/`. HostPeppy's cPanel/LiteSpeed hosting serves those files directly; no Node.js process, database, or server-side API is required at runtime.

```mermaid
flowchart LR
    subgraph Build["Build time (Node.js 20.9+)"]
        A[Next.js App Router] --> B[Server Components]
        A --> C[Client Component bundles]
        A --> D[Metadata routes: robots, sitemap]
        B --> E[Static HTML + RSC payloads]
        C --> F[Hashed JS/CSS/fonts]
        D --> G[robots.txt, sitemap.xml]
        H[Typed skill data + validation + services] --> A
    end

    subgraph Host["HostPeppy cPanel static hosting"]
        E --> I[LiteSpeed/Apache + .htaccess]
        F --> I
        G --> I
    end

    I --> J[Student browser]
    J --> K[Static HTML renders immediately]
    F --> L[Hydration: Navbar, SkillExplorer, SubmissionForm]
    L --> M[URL-backed filter store]
    L --> N[DemoSubmissionService in memory]
```

### Deployment constraint that shaped the architecture

HostPeppy's public Node.js hosting page lists Node.js **6.x, 8.x, 11.x, and 12.x** across its shared Node plans ([hostpeppy.com/cheap-nodejs-hosting-india](https://hostpeppy.com/cheap-nodejs-hosting-india), accessed 27 December 2026). Next.js 16 requires Node.js 20.9 or newer. Rather than assume an unsupported runtime or require a paid VPS upgrade, SkillSwap targets **static export**:

- `next.config.ts` sets `output: "export"`, `trailingSlash: true`, and `images.unoptimized: true`.
- The site runs fully without external credentials or a database.
- The form uses a clearly labelled demonstration adapter.
- A persistent Supabase/API implementation is documented as a future extension, not claimed as current functionality.

## 2. Route and rendering map

| Route                                                                 | File                                              | Rendering               | Notes                                                                                              |
| --------------------------------------------------------------------- | ------------------------------------------------- | ----------------------- | -------------------------------------------------------------------------------------------------- |
| `/`                                                                   | `src/app/page.tsx`                                | Static Server Component | Composes Hero, ValueProposition, HowItWorks, ExploreSection, Benefits, ExchangeStory, JoinSection. |
| `/privacy/`                                                           | `src/app/privacy/page.tsx`                        | Static Server Component | Uses shared `LegalLayout` and `LegalSection`.                                                      |
| `/terms/`                                                             | `src/app/terms/page.tsx`                          | Static Server Component | Uses shared legal primitives.                                                                      |
| `/_not-found`                                                         | `src/app/not-found.tsx` + exported `out/404.html` | Static Server Component | `.htaccess` points 404s to `/404.html`.                                                            |
| `/robots.txt`                                                         | `src/app/robots.ts`                               | Static metadata route   | `dynamic = "force-static"`.                                                                        |
| `/sitemap.xml`                                                        | `src/app/sitemap.ts`                              | Static metadata route   | `dynamic = "force-static"`.                                                                        |
| `/site.webmanifest`                                                   | `public/site.webmanifest`                         | Static file             | Linked from root metadata.                                                                         |
| `/og-image.png`, `/favicon.ico`, `/apple-touch-icon.png`, `/icon.svg` | `public/`                                         | Static assets           | Rendered/created from brand SVG sources.                                                           |

`src/app/layout.tsx` owns the persistent shell: fonts, metadata, viewport, skip link, `Navbar`, `LocationSync` inside `Suspense`, `<main id="main-content">`, and `Footer`.

## 3. Directory structure

```text
skillswap/
├── public/
│   ├── .htaccess                  # cPanel/LiteSpeed headers, compression, 404
│   ├── icon.svg                   # Scalable brand mark
│   ├── favicon.ico                # 64px ICO container
│   ├── apple-touch-icon.png       # 180px opaque touch icon
│   ├── og-image.svg / .png        # 1200×630 social share asset
│   └── site.webmanifest
├── scripts/
│   ├── serve-static.mjs           # Zero-dependency preview server for out/
│   ├── generate-assets.mjs        # Renders PNG/ICO brand assets through Chrome
│   ├── capture-screenshots.mjs    # Documentation screenshots
│   └── visual-audit.mjs           # Multi-viewport overflow/console/network audit
├── src/
│   ├── app/                       # App Router routes and global styles
│   ├── components/
│   │   ├── exchange/              # SampleProfileCard
│   │   ├── forms/                 # SkillSubmissionForm, SubmissionSuccess, form-styles
│   │   ├── home/                  # Hero, ValueProposition, HowItWorks, Benefits, ExchangeStory, JoinSection
│   │   ├── layout/                # Navbar, MobileMenu, Footer, Logo, LocationSync, LegalLayout
│   │   └── skills/                # SkillExplorer, SkillSearch, CategoryTabs, SkillFilters, SkillGrid, SkillCard, SkillEmptyState, ExploreSection
│   ├── data/
│   │   ├── skills.ts              # 16 typed seed skills — single source of truth
│   │   └── exchange-samples.ts    # Clearly labelled illustrative profiles
│   ├── hooks/useSkillFilters.ts   # URL-backed external-store hook
│   ├── lib/
│   │   ├── skills.ts              # Pure search/filter/sort/parse functions
│   │   ├── validations/submission.ts
│   │   ├── services/submission-service.ts
│   │   ├── skill-icons.ts         # Icon + category/difficulty style maps
│   │   ├── button-styles.ts       # Shared button variants/sizes
│   │   ├── location-events.ts     # Event name shared by URL store and LocationSync
│   │   ├── site.ts                # Site config and normalized site URL
│   │   └── utils.ts
│   └── types/index.ts             # Domain types and literal constants
├── tests/
│   ├── unit/                      # Vitest + React Testing Library
│   └── e2e/                       # Playwright desktop and mobile specs
├── docs/                          # Architecture, development, deployment, assessment, screenshots
├── next.config.ts
├── playwright.config.ts
├── vitest.config.mts
├── eslint.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

## 4. Component architecture and boundaries

### Server Components (default)

- **Homepage sections** (`Hero`, `ValueProposition`, `HowItWorks`, `Benefits`, `ExchangeStory`, `JoinSection`) render static markup and import typed data directly.
- **`ExploreSection`** renders the dark section shell, heading, catalogue counts, and the client `SkillExplorer` island.
- **`SkillCard` and `SkillGrid`** are pure presentational components. They have no event handlers and can render on the server or inside the client explorer.
- **`LegalLayout` / `LegalSection`** keep legal pages consistent without duplicating styles.
- **`Footer`** is a Server Component and computes the copyright year at build time.

### Client Components (only where interaction requires them)

| Component             | Why it is a client component                        | Key responsibilities                                                                                    |
| --------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `Navbar`              | Scroll state, active section, mobile menu state     | Sticky header, rAF-throttled scroll-spy, CTA, menu trigger with `aria-expanded`.                        |
| `MobileMenu`          | Dialog lifecycle and keyboard handling              | Focus trap, Escape close, body scroll lock, focus return, backdrop/desktop-breakpoint close.            |
| `LocationSync`        | Uses `useSearchParams`                              | Bridges Next.js router query changes to the URL filter store. Wrapped in `Suspense` in the root layout. |
| `SkillExplorer`       | Reads filter store and renders interactive controls | Composes search, tabs, sort/clear controls, result summary, quick searches, grid, and empty state.      |
| `SkillSearch`         | Controlled input                                    | Search field, clear button, accessible hint.                                                            |
| `CategoryTabs`        | Buttons with pressed state                          | `All` + four category filters and counts.                                                               |
| `SkillFilters`        | Select and clear action                             | Sort select and conditional clear-all button.                                                           |
| `SkillEmptyState`     | Clear action                                        | Contextual empty-state copy and reset button.                                                           |
| `SkillSubmissionForm` | Form state, validation, async submit                | React Hook Form, field errors, loading/error states, success swap.                                      |
| `SubmissionSuccess`   | Focus management                                    | Receipt summary, demo disclosure, focus heading, reset/explore actions.                                 |
| `error.tsx`           | Next.js error boundary requirement                  | Unexpected-error fallback with reset and home actions.                                                  |

### Design system

Global tokens live in `src/app/globals.css` under Tailwind v4's `@theme inline`:

- Fonts: `--font-display` (Fraunces via `--font-fraunces`), `--font-sans` (Manrope via `--font-manrope`).
- Colors: `canvas` (`#f7f4ec`), `paper` (`#fffdf8`), `ink` (`#1e1a33`), `ink-muted` (`#5d5872`), `brand` (`#342b86`), `brand-deep` (`#211b5c`), `violet` (`#6254e8`), `lavender` (`#eeebff`), `lime` (`#dff36f`), `coral` (`#ff9364`), `mint` (`#c3eddf`), `line` (`#e1dcd2`), `danger` (`#b4232c`).
- Shadows: `shadow-card`, `shadow-lift`, `shadow-button`.
- Utilities/components: `.shell` (max-width 1240px + responsive gutters), `.section-pad`, `.eyebrow`, `.skip-link`, `.no-scrollbar`, `.dot-grid`, `.dot-grid-light`, `.marker-sketch`.
- Motion: `animate-rise`, `animate-menu`, `animate-float-slow`, `animate-float-slower`; all reduced to near-zero duration under `prefers-reduced-motion: reduce`.

Button styling is centralized in `src/lib/button-styles.ts` rather than repeated class strings. Card surfaces use restrained radii (typically 1.4–2rem) and a mix of bordered list grids, flat tinted panels, and elevated cards to avoid a template-like "everything is a rounded box" look.

## 5. Data model

`src/types/index.ts` defines:

```ts
type SkillCategory = "Technology" | "Creative" | "Communication" | "Professional";
type SkillDifficulty = "Beginner" | "Intermediate" | "Advanced";
type SkillIconName = "code" | "braces" | "chart" | ... | "fileUser";

interface Skill {
  id: string;
  name: string;
  description: string;
  category: SkillCategory;
  icon: SkillIconName;          // mapped to a Lucide component in skill-icons.ts
  difficulty: SkillDifficulty;
  duration: string;
  featured: boolean;
  keywords: readonly string[];
}
```

`src/data/skills.ts` is the single source of truth for the 16 seed skills. Icons are stored as serializable names and resolved through `SKILL_ICON_MAP`, keeping data plain and easy to move to a CMS/database later. Sample exchange profiles in `src/data/exchange-samples.ts` contain no contact details and are explicitly labelled illustrative in the UI.

## 6. Skill discovery data flow

```text
User types / clicks tab / changes sort
            │
            ▼
SkillExplorer calls setQuery / setCategory / setSort / clearFilters
            │
            ▼
useSkillFilters.updateFilters()
  ├─ reads current snapshot from window.location.search
  ├─ merges the patch and writes canonical query params (q, category, sort)
  ├─ window.history.replaceState(...)  (no navigation / no RSC request)
  └─ dispatches "skillswap:locationchange"
            │
            ▼
useSyncExternalStore re-reads the URL snapshot
            │
            ▼
filterSkills(SKILLS, filters)  ← pure function in src/lib/skills.ts
            │
            ▼
SkillGrid / SkillEmptyState re-render; result summary updates aria-live region
```

### Why `useSyncExternalStore` instead of local state + effects

- **Single source of truth.** The URL owns `q`, `category`, and `sort`, so copying a link or reloading restores the exact view.
- **No syncing effects.** Reading the URL snapshot through `useSyncExternalStore` avoids `setState`-in-effect patterns and keeps the first client render aligned with the statically rendered defaults.
- **Shareable without server round-trips.** `history.replaceState` updates the address bar instantly and works in a static export where router RSC fetches can be unreliable on simple shared hosts.
- **React-aware.** `LocationSync` observes Next.js `useSearchParams` and dispatches the same custom event, so soft navigations (for example clicking a link that clears the query) also refresh the snapshot. Browser back/forward is covered by the `popstate` listener.

### Search semantics

- `normalizeSearchText`: NFKD normalization, diacritic removal, lowercase, whitespace collapse.
- `getSearchTokens`: splits the normalized query into tokens.
- `matchesSkillQuery`: every token must appear in the normalized concatenation of `name`, `description`, `category`, and `keywords`.
- `filterSkills`: applies category and query conditions with **AND** semantics, then sorts a copy of the array.
- Sort modes: `recommended` (featured skills first, otherwise seed order), `name-asc`, `beginner-first` (difficulty rank, then name).
- Invalid URL values fall back safely: unknown category → `All`; unknown sort → `recommended`.
- `countSkillsByCategory` always reports counts over the full seed catalogue, so category chips do not jump around as text is typed.

### Empty and edge states

- Zero results renders `SkillEmptyState` with contextual text and a reset button.
- Clearing the search input preserves the selected category; "Clear filters" resets query, category, and sort together.
- Clicking a quick-search chip resets category to `All` before applying the query, so every suggestion returns results.

## 7. Validation and submission workflow

### Shared schema

`src/lib/validations/submission.ts` exports `skillSubmissionSchema`, used by both the form resolver and the service boundary.

| Field          | Rules                                                                                                                           |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `fullName`     | Trimmed; 2–80 chars; Unicode letters/marks first, then letters/marks/apostrophes/periods/hyphens/spaces; no digits or symbols.  |
| `email`        | Optional; trimmed; valid email when non-empty; max 254 chars. Empty string and `undefined` are accepted.                        |
| `teachSkill`   | Trimmed; 2–80 chars; required.                                                                                                  |
| `learnSkill`   | Trimmed; 2–80 chars; required; must not equal `teachSkill` after Unicode normalization, lowercasing, and whitespace collapsing. |
| `introduction` | Optional; trimmed; max 320 chars.                                                                                               |

Client validation runs through `zodResolver(skillSubmissionSchema)` with React Hook Form in `mode: "onTouched"`, so fields validate on blur and revalidate on change. The service calls `skillSubmissionSchema.parse(input)` again, ensuring the data boundary does not rely solely on the UI.

### Flow

```text
User submits form
      │
      ▼
React Hook Form + zodResolver
  ├─ invalid → inline FieldError messages with role="alert"; focus stays accessible; no service call
  └─ valid
        │
        ▼
submitSkillExchange(values)  → SubmissionService.submit()
        │
        ▼
DemoSubmissionService
  ├─ re-validates with skillSubmissionSchema
  ├─ normalizes whitespace/email casing for internal fingerprinting only
  ├─ checks recentSubmissions (8 s dedupe window) and inFlightSubmissions (concurrent coalescing)
  ├─ waits 650 ms to exercise loading state
  └─ resolves SubmissionReceipt { id, mode: "demo", status: "accepted", receivedAt, teachSkill, learnSkill }
        │
        ├─ success → SubmissionSuccess (focus heading, swap snapshot, demo disclosure, reset/new response)
        └─ rejection → root error alert; form values remain intact for retry
```

### Duplicate-submission protection

1. **UI:** the submit button is disabled and `aria-busy="true"` is set on the form while `isSubmitting`.
2. **Service, concurrent:** identical in-flight calls share the same `Promise<SubmissionReceipt>` and return the same receipt.
3. **Service, sequential:** identical normalized payloads within 8 seconds return the existing receipt.

The dedupe maps are in-memory only; they are a demonstration safeguard, not persistent idempotency.

### Data returned by the service

The receipt contains no name, email, or introduction. The confirmation uses the receipt's teach/learn labels plus the name already held in the form's React state. The user-entered optional email is never echoed back and never sent anywhere.

### Service abstraction

```ts
export interface SubmissionService {
  readonly mode: "demo";
  submit(input: SkillSubmission): Promise<SubmissionReceipt>;
}

export const submissionService: SubmissionService = new DemoSubmissionService();
export function submitSkillExchange(input: SkillSubmission): Promise<SubmissionReceipt>;
```

UI components depend only on `submitSkillExchange()`. Replacing storage does not require changes to form fields, validation, or success UI.

## 8. Navigation, layout, and metadata

### Sticky navigation and scroll-spy

- The header is sticky (`top: 0`, `z-50`) with a subtle border/shadow transition after 12px of scroll.
- On the homepage, a `requestAnimationFrame`-throttled scroll handler finds the nav section whose top is above the 150px marker **and** whose bottom is still below it, choosing the closest top. When the viewport is in a non-nav section (Benefits, ExchangeStory, ValueProposition), no nav item is falsely highlighted. Reaching the page bottom marks "Join Community" active.
- CSS uses only `scroll-padding-top: 5.5rem` (no duplicate `scroll-margin-top`) so anchor targets land just below the 72px header and the 150px active-section marker works reliably.

### Mobile menu accessibility

- Panel is rendered only when open with `role="dialog"`, `aria-modal="true"`, and `aria-labelledby`.
- Trigger keeps `aria-expanded` and `aria-controls="mobile-navigation"`.
- On open: body scroll locks, close button receives focus, focus is trapped within the panel.
- On Escape, backdrop click, link click, or crossing the `lg` breakpoint: menu closes; focus returns to the trigger for keyboard users.

### Static metadata

- `src/lib/site.ts` normalizes `NEXT_PUBLIC_SITE_URL`, validating protocol and falling back to `http://localhost:3000` for local builds.
- `layout.tsx` sets `metadataBase`, title template, description, keywords, canonical, Open Graph, Twitter card, icons, manifest, and robots directives.
- `robots.ts` and `sitemap.ts` are static metadata routes with `dynamic = "force-static"` required by `output: "export"`.
- Legal links use `prefetch={false}`. On a static export served by a basic host, Next's default Link prefetch attempted to fetch nested RSC payload paths that 404ed and logged console errors. Disabling prefetch for those routes removed the errors while keeping client-side navigation functional. This was verified in the audit and E2E suite.

## 9. Hosting configuration

- **Static export** in `out/` — every route has its own directory and `index.html` because of `trailingSlash: true`.
- **`public/.htaccess`** is copied to `out/.htaccess` and configures:
  - `DirectoryIndex index.html`
  - `ErrorDocument 404 /404.html`
  - MIME types for `.webmanifest`, `.woff2`, `.svg`
  - gzip/deflate for text assets
  - `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`
  - `Cache-Control: no-cache, must-revalidate` for HTML files
- Hashed `_next/static/*` files are served with long-lived immutable caching by the preview server; cPanel/LiteSpeed can apply equivalent caching at the server level.
- `next/font` self-hosts the font files under `_next/static/media`, avoiding third-party requests and layout shift.

## 10. Technology decisions

| Decision                                             | Rationale                                                                                   | Trade-off                                                                                     |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| Next.js App Router + static export                   | Modern React architecture, strong metadata support, deployable on HostPeppy shared hosting. | No runtime API routes or ISR in this deployment.                                              |
| TypeScript strict + `noUncheckedIndexedAccess`       | Catches unsafe array/index access and keeps domain contracts explicit.                      | Slightly more narrowing code in tests and helpers.                                            |
| Tailwind CSS v4 tokens                               | Fast, consistent design system; no runtime CSS-in-JS.                                       | Requires discipline to keep class strings centralized.                                        |
| Custom accessible primitives instead of shadcn/Radix | Few interactive patterns; minimizes dependencies and bundle size.                           | Dialog/focus-trap logic is maintained in-repo.                                                |
| React Hook Form + Zod                                | Small, widely used, performant form stack with one schema shared across client and service. | `.trim()` transforms require careful default-value typing.                                    |
| URL as filter source via `useSyncExternalStore`      | Instant, shareable, no router round-trip, no state-sync effects.                            | Requires the `LocationSync` bridge for Next.js soft navigations.                              |
| In-memory demo adapter                               | Honest, credential-free, deployable, fully testable.                                        | No persistence, accounts, or real matching.                                                   |
| Installed Chrome for Playwright                      | Works in the available Windows environment without downloading browser binaries.            | CI/Linux environments need Chrome or `PLAYWRIGHT_CHANNEL=chromium` after installing Chromium. |
| Zero-dependency static preview server                | Mirrors cPanel routing/MIME behavior and enables E2E without adding `serve`.                | Small custom Node script to maintain.                                                         |
| Custom SVG/CSS art and generated OG image            | Distinct visual identity with no stock photography or licensing ambiguity.                  | Brand assets must be regenerated when copy/layout changes.                                    |

## 11. Security, privacy, and accessibility considerations

- **Data minimization:** only the fields needed for the concept are collected; email and introduction are optional. Demo mode transmits nothing.
- **No secrets:** no API keys, database URLs, or tokens are read or stored. `.env.example` documents only the public site URL.
- **Output safety:** React escapes all rendered strings. No `dangerouslySetInnerHTML` is used.
- **External links:** the application opens no user-supplied URLs.
- **No analytics/trackers/cookies:** the application sets none.
- **Headers:** `.htaccess` adds baseline security headers; CSP is not set because a safe static-site CSP needs careful hashing of Next inline bootstrap scripts and is left for deployment hardening.
- **Accessibility:** WCAG 2.2 AA principles applied: keyboard access, focus visibility, focus management, labels/descriptions, status/alert regions, contrast-checked palette, reduced motion, semantic structure, touch targets, and no horizontal overflow at target viewports.

## 12. Future persistent backend path (not implemented)

A real community launch would need accounts, consent, moderation, and safe contact. A possible next step:

1. Add a server-capable host or serverless API (for example, Supabase Edge Function or a small Node/Vercel API) behind a `SUBMISSION_API_URL`.
2. Implement a second adapter:

   ```ts
   class RemoteSubmissionService implements SubmissionService {
     readonly mode = "remote" as const; // widen interface in types first
     async submit(input: SkillSubmission) {
       const payload = skillSubmissionSchema.parse(input);
       const response = await fetch("/api/submissions", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify(payload),
       });
       if (!response.ok) throw new Error("Submission failed");
       return (await response.json()) as SubmissionReceipt;
     }
   }
   ```

3. Validate again on the server with the same schema, enforce rate limiting, a honeypot or CAPTCHA, origin checks, and request size limits.
4. Store only what is needed. A suggested future table (not currently created or used):

   ```sql
   create table public.skill_submissions (
     id uuid primary key default gen_random_uuid(),
     full_name text not null check (char_length(full_name) between 2 and 80),
     email text,
     teach_skill text not null check (char_length(teach_skill) between 2 and 80),
     learn_skill text not null check (char_length(learn_skill) between 2 and 80),
     introduction text check (introduction is null or char_length(introduction) <= 320),
     created_at timestamptz not null default now()
   );

   alter table public.skill_submissions enable row level security;
   -- No public SELECT/UPDATE/DELETE policies: submissions stay private.
   -- Inserts should go through a server-side function/service-role client, never a browser key.
   ```

5. Never expose a Supabase service-role key in `NEXT_PUBLIC_*` variables or client bundles.
6. Update the Privacy Policy, Terms, and form disclosures before enabling real storage.
7. Add moderation, deletion/retention, abuse reporting, and consent workflows before showing any student profiles publicly.

## 13. Testing architecture

- **Pure functions** (`filterSkills`, validation schema, URL parsing, service) are tested directly in Node/jsdom without a browser.
- **Hook tests** exercise the URL external store with jsdom `history.replaceState` and `PopStateEvent`.
- **Component tests** render `SkillCard`, `SkillExplorer`, `SkillSubmissionForm`, and `SubmissionSuccess` with React Testing Library and `userEvent`. The service is mocked only in form tests so loading, error, and retry paths can be controlled deterministically; the real service is tested separately.
- **E2E tests** run against the built static export served by `scripts/serve-static.mjs`, covering desktop and mobile projects, shareable URLs, reload persistence, form flows, navigation, console/network errors, and horizontal overflow.
- **Visual audit** checks five viewport sizes, captures screenshots into `test-results/visual/`, and fails on overflow or failed responses.

See [DEVELOPMENT.md](DEVELOPMENT.md) for commands and [README.md](../README.md#testing) for verified results.
