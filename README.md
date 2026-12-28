# SkillSwap

**Learn Something. Teach Something. Grow Together.**

SkillSwap is a peer-to-peer student skill exchange platform. Students can discover skills they want to learn, see what peers can teach, share what they already know, and submit the two sides of a potential swap: one skill to teach and one skill to learn.

This repository is a complete Web Developer assessment submission: a responsive Next.js application, typed domain layer, automated tests, professional documentation, and a static release build prepared for HostPeppy.

> **Publication status**
>
> - **GitHub repository:** Published at [github.com/hhhhhhhh18/skillswap](https://github.com/hhhhhhhh18/skillswap).
> - **Live website:** Pending HostPeppy upload — see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md). Add the verified URL here after deployment.
> - **Submission mode:** Demonstration mode. The form validates and confirms responses in the browser but does not send or store them.

![SkillSwap homepage hero on desktop](docs/screenshots/00-home-hero-desktop.png)

## Table of contents

- [Overview](#overview)
- [Screenshots](#screenshots)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Architecture](#architecture)
- [Getting started](#getting-started)
- [Environment configuration](#environment-configuration)
- [Available scripts](#available-scripts)
- [Testing](#testing)
- [Production build and preview](#production-build-and-preview)
- [HostPeppy deployment](#hostpeppy-deployment)
- [Limitations and deliberate decisions](#limitations-and-deliberate-decisions)
- [Documentation](#documentation)
- [Author and contact](#author-and-contact)

## Overview

SkillSwap is built around a simple idea: students already have valuable skills, and learning becomes more accessible when knowledge moves in both directions.

The example below is illustrative, not a real user match:

| Sample profile | Can teach         | Wants to learn    |
| -------------- | ----------------- | ----------------- |
| Student A      | React Development | UI/UX Design      |
| Student B      | UI/UX Design      | React Development |

The homepage explains that exchange, lets visitors search and filter 16 seed skills, and provides a validated form for stating their own teaching and learning preferences.

## Screenshots

| Homepage — desktop                                                | Explore Skills — desktop                                                     |
| ----------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| ![Homepage on desktop](docs/screenshots/00-home-hero-desktop.png) | ![Skill explorer on desktop](docs/screenshots/02-explore-skills-desktop.png) |

| Submission confirmation                                                         | Mobile menu                                                                 |
| ------------------------------------------------------------------------------- | --------------------------------------------------------------------------- |
| ![Submission success state](docs/screenshots/04-submission-success-desktop.png) | ![Mobile navigation menu at 390px](docs/screenshots/07-mobile-menu-390.png) |

Additional genuine captures from the production build are in [`docs/screenshots/`](docs/screenshots/), including a full-page desktop view, How It Works, Privacy Policy, and 390px mobile views.

## Features

### Homepage and content

- Editorial hero with a custom CSS/SVG sample-exchange illustration.
- Value proposition strip with no fabricated user counts, ratings, or testimonials.
- Three-step How It Works section: Discover, Connect, Exchange.
- Interactive skill explorer with 16 typed seed skills across four categories.
- Benefits section and a clearly labelled sample reciprocal exchange.
- "Become Part of SkillSwap" submission section with transparent demonstration-mode messaging.
- Privacy Policy, Terms of Use, custom 404 page, loading skeleton, and error boundary.
- Responsive layout verified at 1440, 1280, 768, 390, and 360 px with no horizontal overflow.

### Skill discovery

- Real-time, case-insensitive search across skill names, descriptions, categories, and helper keywords.
- Category filters with live counts for Technology, Creative, Communication, and Professional.
- Combined search + category filtering with AND semantics.
- Sorting by Recommended, A–Z, or Beginner first.
- Quick-search suggestions, result summary, clear-search control, clear-all control, and an accessible empty state.
- URL is the single source of truth for search, category, and sort state, so filtered views are shareable and survive reloads.
- Native History API updates avoid server round-trips and work with the static export.

### Submission workflow

- React Hook Form with a shared Zod schema.
- Fields: full name, optional email, skill to teach, skill to learn, optional short introduction.
- Inline, accessible validation messages and `aria-invalid` state.
- Rejects identical teach/learn skills after normalizing case and whitespace.
- Duplicate-click protection through the disabled loading state and in-flight request coalescing in the service.
- Entered values are preserved when a request fails; a retry uses the same form state.
- Polished confirmation with a swap snapshot, demo disclosure, focus management, and "Submit another response".
- The data layer is a replaceable service interface; the current adapter is intentionally demonstration-only.

### Accessibility

- Semantic landmarks, heading hierarchy, labels, lists, and buttons.
- Skip-to-content link as the first keyboard stop.
- Visible `:focus-visible` styling across controls.
- Accessible mobile dialog with focus trap, Escape to close, scroll lock, focus return, and desktop breakpoint auto-close.
- `aria-current`, `aria-pressed`, `aria-expanded`, `aria-invalid`, `aria-busy`, live regions, and error alerts.
- Reduced-motion support and native keyboard-operable controls.
- Decorative SVG/icon content is hidden from assistive technology.

### SEO and performance

- Page title templates, meta description, canonical URLs, Open Graph and Twitter cards.
- Branded 1200×630 share image, SVG icon, Apple touch icon, and favicon.
- Web app manifest, `robots.txt`, and `sitemap.xml` generated at build time.
- Self-hosted fonts via `next/font` (Fraunces + Manrope), so there are no runtime Google Fonts requests.
- Mostly static Server Components with small client islands for navigation, filtering, and the form.
- No third-party analytics, advertising pixels, cookie banners, or runtime APIs.

## Tech stack

| Layer                | Choice                                                                |
| -------------------- | --------------------------------------------------------------------- |
| Framework            | Next.js 16.5.3 (App Router, static export)                            |
| UI                   | React 19.3.1, TypeScript 6.0.3 (`strict`, `noUncheckedIndexedAccess`) |
| Styling              | Tailwind CSS 4.3.5 with CSS design tokens                             |
| Icons                | Lucide React                                                          |
| Forms                | React Hook Form 7.94 + `@hookform/resolvers` + Zod 4.6                |
| Unit/component tests | Vitest 5.1, React Testing Library 16.3, jest-dom, jsdom               |
| End-to-end tests     | Playwright 1.66 with installed Google Chrome                          |
| Code quality         | ESLint 10 with `eslint-config-next`, Prettier 3                       |
| Fonts                | Fraunces (display) and Manrope (body) through `next/font/google`      |
| Hosting target       | HostPeppy cPanel static hosting (LiteSpeed/Apache)                    |

Exact dependency versions are pinned in [`package.json`](package.json) and [`package-lock.json`](package-lock.json).

## Architecture

```text
src/
├── app/                     App Router pages, layout, metadata routes, legal pages
├── components/
│   ├── exchange/            Reusable illustrative profile card
│   ├── forms/               Validated form, success state, field style tokens
│   ├── home/                Hero, How It Works, Benefits, Exchange, Join sections
│   ├── layout/              Navbar, MobileMenu, Footer, Logo, LocationSync, LegalLayout
│   └── skills/              Explorer, search, category tabs, filters, cards, empty state
├── data/                    Typed skill catalogue and sample exchange profiles
├── hooks/                   URL-backed skill filter store
├── lib/                     Pure filter logic, validation, service, site config, styles
└── types/                   Shared domain types and constants
```

The browser renders static HTML exported by Next.js. Small client components handle:

1. **Navigation** — scroll-spy, mobile dialog, and Next.js route transitions.
2. **Discovery** — a `useSyncExternalStore` hook reads filter state from the URL; native `history.replaceState` updates it without RSC fetches.
3. **Submission** — React Hook Form validates with the shared Zod schema and calls `submitSkillExchange()` through a typed service abstraction.

No global state library is needed. The full design and data flow are documented in [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Getting started

### Prerequisites

- Node.js **20.9 or newer** (built and tested with Node 22.23.2)
- npm 10 or newer (built with npm 10.9.8)
- Git
- Google Chrome or Microsoft Edge for Playwright, screenshots, and asset generation (or set `PLAYWRIGHT_CHANNEL` after installing a Playwright browser)

### Installation

```bash
git clone <your-repository-url>
cd SkillSwap
npm install
cp .env.example .env.local
npm run dev
```

Open <http://localhost:3000>.

No Supabase project, API key, or database is required to run the site.

## Environment configuration

Copy [`.env.example`](.env.example) to `.env.local` for local development.

| Variable               | Required                          | Purpose                                                                                                                                                         |
| ---------------------- | --------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Recommended for production builds | Public HTTPS origin used for canonical URLs, Open Graph metadata, `robots.txt`, and `sitemap.xml`. If omitted, the build falls back to `http://localhost:3000`. |
| `PLAYWRIGHT_CHANNEL`   | Optional                          | Browser channel for tests/scripts. Defaults to `chrome`; use `msedge` or `chromium` if appropriate for your machine.                                            |

Do not commit `.env.local`. The submission service currently reads no secret keys.

## Available scripts

| Command                   | Description                                                                  |
| ------------------------- | ---------------------------------------------------------------------------- |
| `npm run dev`             | Start the Next.js development server.                                        |
| `npm run build`           | Type-check and create the static export in `out/`.                           |
| `npm run preview`         | Serve `out/` locally with the zero-dependency static preview server.         |
| `npm run lint`            | Run ESLint across the repository.                                            |
| `npm run lint:fix`        | Apply safe ESLint fixes.                                                     |
| `npm run format`          | Format supported files with Prettier.                                        |
| `npm run format:check`    | Verify formatting without modifying files.                                   |
| `npm run typecheck`       | Run `tsc --noEmit` in strict mode.                                           |
| `npm run test`            | Run Vitest unit and component tests once.                                    |
| `npm run test:watch`      | Run Vitest in watch mode.                                                    |
| `npm run test:e2e`        | Build the static export and run Playwright tests.                            |
| `npm run check`           | Run lint, typecheck, unit tests, and production build in sequence.           |
| `npm run screenshots`     | Capture documentation screenshots from a running preview server.             |
| `npm run audit:visual`    | Check five viewport sizes for console errors, failed requests, and overflow. |
| `npm run assets:generate` | Re-render the OG image, Apple icon, and favicon from SVG sources.            |

## Testing

### Verified results

The following commands were executed against the final codebase before delivery:

| Check                   | Result                                                                                   |
| ----------------------- | ---------------------------------------------------------------------------------------- |
| `npm run lint`          | Passed, 0 errors                                                                         |
| `npm run typecheck`     | Passed, 0 errors                                                                         |
| `npm run format:check`  | Passed                                                                                   |
| `npm run test`          | **56 passed** across 8 unit/component test files                                         |
| `npx playwright test`   | **15 passed** (12 desktop + 3 mobile) against the exported production build              |
| `npm run build`         | Passed; static export generated in `out/`                                                |
| Visual/responsive audit | No horizontal overflow and no console/network errors at 1440, 1280, 768, 390, and 360 px |

Test coverage includes:

- Seed catalogue integrity and category coverage.
- Search normalization, token matching, combined filters, sorting, and defensive URL parsing.
- Zod validation for names, optional email, required skills, identical skills, and introduction limits.
- Service re-validation, receipt shape, in-flight deduplication, and time-window idempotency.
- URL-backed filter hook behavior, URL hydration, clearing, sorting, and `popstate`.
- Skill cards, explorer interactions, empty state, quick searches, and shareable filtered URLs.
- Form validation, identical-skill rejection, valid submission, optional fields, loading state, error preservation, retry, confirmation, and reset.
- Desktop navigation, scroll-spy, skip link, legal-page routing, mobile menu accessibility, mobile form submission, and 360px overflow.

### Running the tests

```bash
# Unit and component tests
npm run test

# End-to-end tests (builds first, then starts the local static preview server)
npm run test:e2e
```

Playwright defaults to the installed **Chrome** channel. To use Edge, set `PLAYWRIGHT_CHANNEL=msedge`. To use a Playwright-managed browser instead, run `npx playwright install chromium` once and set `PLAYWRIGHT_CHANNEL=chromium`. The same channel variable affects `npm run screenshots`, `npm run audit:visual`, and `npm run assets:generate`.

> The end-to-end suite relies on Playwright's `webServer` to start `npm run preview` on port 4173. If port 4173 is already in use, stop that process or let Playwright reuse it when `CI` is not set.

## Production build and preview

```bash
npm run build
npm run preview -- --port 4173
```

Open <http://127.0.0.1:4173>. The preview server mirrors static cPanel/Apache behavior: directory indexes, trailing-slash routes, explicit MIME types, cache headers for hashed assets, and the custom `404.html`.

To test with a production-like origin:

```bash
# PowerShell
$env:NEXT_PUBLIC_SITE_URL = "https://your-real-domain.example"
npm run build
```

The static output is written to [`out/`](out/). It is generated and intentionally excluded from Git.

## HostPeppy deployment

HostPeppy's public Node.js plans list Node.js 6.x, 8.x, 11.x, and 12.x, while Next.js 16 requires Node.js 20.9 or newer. To stay within verified HostPeppy capabilities without assuming an unsupported Node runtime, SkillSwap is configured with `output: "export"` and deploys as static files through cPanel.

A ready-to-upload archive is prepared at:

```text
releases/skillswap-hostpeppy-static.zip
```

The archive contains the contents of `out/` at its root, including `.htaccess`, `404.html`, hashed `_next/static` assets, legal pages, sitemap, robots file, and social image. Follow the step-by-step checklist in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) to set `NEXT_PUBLIC_SITE_URL`, rebuild, upload to `public_html`, enable AutoSSL, and verify the live site.

**Deployment is not claimed as complete.** No HostPeppy account credentials, domain, or cPanel access were available in the workspace, so the public URL remains to be uploaded and verified.

## Limitations and deliberate decisions

- **Demonstration-only submissions.** The static build has no backend, so form responses are validated and confirmed in browser memory only. They are never transmitted, persisted, or visible to other students. The UI, Privacy Policy, Terms, success state, and footer all state this explicitly.
- **No fake social proof.** There are no invented testimonials, star ratings, member counts, or placement statistics. "16 seed skills", "4 categories", and "₹0 to explore" describe the actual catalogue and product concept. Sample profiles are labelled as illustrative.
- **No accounts or matching engine yet.** Real onboarding, authentication, matching, messaging, moderation, and reporting would be required before students could contact each other. The current service abstraction leaves room for a persistent adapter.
- **Static hosting drove the architecture.** No `POST /api/submissions` route exists because static export cannot host dynamic Next.js route handlers. Persistent submissions would need a server runtime or an external API such as a Supabase Edge Function/serverless endpoint.
- **Site URL is build-time configuration.** Canonical links, Open Graph URLs, sitemap, and robots host depend on `NEXT_PUBLIC_SITE_URL`. Without it, they fall back to `http://localhost:3000`, which is acceptable locally but must not be used for the final public deployment.
- **No custom shadcn/ui components.** The design system uses purpose-built accessible primitives styled with Tailwind tokens. Radix/shadcn was not needed for the small number of interactive patterns, which keeps the dependency surface smaller.
- **Lighthouse scores are targets, not measured claims.** Performance, accessibility, best-practices, and SEO were considered in implementation, but no Lighthouse score is reported as verified in this document. Run Lighthouse against the live HTTPS URL for the assessment record.
- **Contact details are intentionally absent.** The footer displays a clearly marked "Coming soon" contact placeholder rather than inventing an email address or phone number.

## Documentation

- [Architecture](docs/ARCHITECTURE.md) — system overview, component boundaries, data flow, validation, submission workflow, technology decisions, and future backend path.
- [Development](docs/DEVELOPMENT.md) — setup, structure, conventions, scripts, testing, asset pipeline, and troubleshooting.
- [Deployment](docs/DEPLOYMENT.md) — HostPeppy research, static-export decision, build process, cPanel upload, domain/HTTPS, verification, rollback, and troubleshooting.
- [Assessment explanation](docs/ASSESSMENT.md) — Markdown version of the assessment write-up.
- [Assessment Word document](docs/SkillSwap-Web-Developer-Assessment.docx) — formatted submission document with clearly marked placeholders for personal details and publication URLs.

## Author and contact

- **Developer:** [Add your full name]
- **Email:** [Add your email address]
- **Portfolio / LinkedIn:** [Add link if applicable]
- **Live website:** [Add verified HostPeppy URL after deployment]
- **GitHub repository:** <https://github.com/hhhhhhhh18/skillswap>

Official SkillSwap community contact details are not yet available. The footer uses an explicit placeholder rather than fabricated contact information.

## Acknowledgements

- [Next.js](https://nextjs.org/), [React](https://react.dev/), and [Tailwind CSS](https://tailwindcss.com/)
- [Lucide](https://lucide.dev/) icons
- Fraunces and Manrope typefaces, served locally through `next/font`
- [React Hook Form](https://react-hook-form.com/), [Zod](https://zod.dev/), [Vitest](https://vitest.dev/), [Testing Library](https://testing-library.com/), and [Playwright](https://playwright.dev/)
