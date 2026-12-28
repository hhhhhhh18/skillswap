# SkillSwap — Web Developer Assessment Submission

**Project:** SkillSwap — Learn Something. Teach Something. Grow Together.  
**Assessment:** Web Developer hiring assessment  
**Prepared:** 28 December 2026  
**Public live URL:** [Add verified HostPeppy HTTPS URL after deployment]  
**GitHub repository:** [Add public repository URL after publication]

> **Completion note:** The application, tests, documentation, and static HostPeppy deployment package are complete and verified locally. The final HostPeppy upload and GitHub publication require account/domain access that was not available during preparation. Replace every bracketed placeholder before submitting.

---

## 1. Developer name and contact details

| Field                | Details                             |
| -------------------- | ----------------------------------- |
| Full name            | [Add your full name]                |
| Email address        | [Add your email address]            |
| Phone number         | [Add your phone number, optional]   |
| Location             | [Add city, state/country, optional] |
| Portfolio / LinkedIn | [Add link, optional]                |
| GitHub profile       | [Add GitHub profile URL]            |

---

## 2. Project overview

SkillSwap is a peer-to-peer student skill exchange platform built around a simple idea: every student knows something worth sharing, and every student wants to learn something new.

The tagline is **"Learn Something. Teach Something. Grow Together."** Students can explore skills they want to learn, see what peers can teach, and express their own exchange preferences by naming one skill they can teach and one skill they want to learn.

For example:

- Student A can teach **React Development** and wants to learn **UI/UX Design**.
- Student B can teach **UI/UX Design** and wants to learn **React Development**.

SkillSwap helps students recognise this complementary fit. It is intentionally **not** a paid course marketplace; the core concept is mutual knowledge sharing, accessible learning, and community connection.

The primary audience is college and university students, beginners learning technology, students interested in creative skills, and anyone looking to exchange knowledge. The assessment deliverable includes a production-quality Next.js application, 16 typed seed skills, working discovery filters, a validated submission form, automated tests, professional documentation, and a static deployment package for HostPeppy.

---

## 3. Problem statement

Students often face three connected problems:

1. **Access to affordable learning.** Structured courses and tutoring can be expensive, while free content is overwhelming and lacks feedback or accountability.
2. **Hidden campus knowledge.** Students around us already know useful skills — coding, design, video editing, public speaking, spreadsheets, resume writing — but there is no simple way to discover who can help with what.
3. **One-sided learning platforms.** Most course platforms treat learners only as consumers. They do not help a student recognise that something they already know has value to someone else.

As a result, beginners hesitate to ask for help, potential peer teachers do not know they are needed, and valuable knowledge stays trapped inside small friend groups or departments.

There is also a trust and clarity gap: students need a low-pressure way to state what they can teach and what they want to learn before any real conversation or matching begins.

---

## 4. Proposed solution

SkillSwap proposes a lightweight, reciprocal discovery experience:

- **Discover** — browse a searchable catalogue of skills students can teach, organised into Technology, Creative, Communication, and Professional categories.
- **Connect** — recognise complementary goals: someone wants to learn what you can teach, and you want to learn what they can teach.
- **Exchange** — agree on a simple peer-learning rhythm and share knowledge.

The website implements this concept through:

- A clear editorial homepage that explains the idea and the three-step process.
- A working skill explorer with 16 seed skills, real-time search, category filters, combined filtering, sorting, an empty state, and shareable URLs.
- A validated "Become Part of SkillSwap" form that captures full name, optional email, a skill to teach, a skill to learn, and an optional introduction.
- A polished confirmation state that summarises the learner's swap and clearly explains what happened.
- Legal pages and transparent copy that respect privacy and avoid fake social proof.

This submission is a **static demonstration**. Because HostPeppy's advertised shared Node.js versions are below Next.js 16's requirement, the form runs in an explicitly labelled demonstration mode: it validates and confirms in the browser, but does not transmit or persist responses. The code is structured behind a service interface so a real backend can be added without rewriting the UI.

---

## 5. Design thinking

### Empathise

The design starts from the student's situation: limited budget, limited time, uneven confidence, and uncertainty about whether their current knowledge is "enough" to teach. Many students are one or two steps ahead of someone else, not experts.

### Define

The core problem is not "build a course catalogue". It is: **How might students quickly see what they could learn, recognise what they could offer in return, and express a swap preference without friction or embarrassment?**

### Ideate

Key decisions explored:

- **Reciprocity as the visual centrepiece.** A two-card swap illustration, a "Can teach / Wants to learn" structure, and a sample reciprocal exchange make the concept understandable before reading much text.
- **Catalogue with multiple discovery paths.** Search, categories, quick suggestions, and sorting support different browsing styles.
- **Calm, editorial visual identity.** Deep indigo and warm off-white with soft lavender, lime highlights, and orange accents create a friendly academic feel that avoids generic SaaS gradients or stock imagery.
- **Honest social proof.** No invented member counts, ratings, or testimonials. The page uses principles, sample exchanges, and actual catalogue counts only.
- **Progressive disclosure in the form.** Required fields are obvious, helper text explains optional fields, and the demo disclosure appears before submission and again on success.

### Prototype

- Typography: Fraunces for editorial display headings and Manrope for clear interface text, self-hosted through `next/font`.
- Design tokens: CSS custom properties in Tailwind v4 for colours, shadows, fonts, radii, and motion.
- Layout: generous whitespace, a 1240px content shell, restrained rounded corners, flat index-style benefit grid, and selected elevated cards.
- Custom visuals: hand-built CSS/SVG exchange illustration and branded Open Graph image, icons, and favicon.
- Motion: subtle hero card float, reveal, and mobile menu slide; all motion respects reduced-motion preferences.

### Test and iterate

The prototype was tested through unit tests, React Testing Library component tests, Playwright desktop/mobile tests, and a multi-viewport visual/network audit. Testing surfaced and fixed real issues, including:

- A mobile header CTA that stayed visible because two display utilities conflicted in CSS order.
- A sort select label clipped at 1440px.
- A mobile menu fade that briefly showed the page underneath.
- A scroll-spy ordering bug when the visual order of sections differed from the navigation order.
- Duplicate scroll offsets that prevented the active navigation state from updating after anchor clicks.
- Next.js link prefetch requests returning 404s on the static host.

### Design principles

1. **Clarity before cleverness** — a first-time visitor should understand the exchange model within seconds.
2. **Reciprocity everywhere** — teach and learn are always presented as a pair.
3. **Honesty by design** — demo mode, sample profiles, and missing contact details are labelled explicitly.
4. **Accessibility is part of quality** — keyboard access, focus management, semantic HTML, and contrast are not afterthoughts.
5. **Restrained polish** — visual interest comes from type, layout, colour, and custom illustration rather than decoration overload.

---

## 6. Architecture

SkillSwap uses a modular Next.js App Router architecture with strict separation between data, business logic, and presentation.

### High-level flow

```text
Typed seed skills + exchange samples
                │
                ▼
Server Components render homepage sections and static content
                │
        ┌───────┴────────┐
        ▼                ▼
SkillExplorer      SkillSubmissionForm
(client island)    (client island)
        │                │
URL filter store   React Hook Form + Zod
        │                │
Pure filterSkills  submitSkillExchange()
        │                │
SkillCard/Grid     DemoSubmissionService
                         │
                    SubmissionReceipt → Success UI
```

### Key architectural choices

- **Server Components by default.** Homepage sections, cards, legal layout, and footer are static Server Components. Only navigation, the explorer, and the form use `"use client"`.
- **Central data source.** `src/data/skills.ts` stores the 16 skills as typed records with IDs, names, descriptions, categories, icon keys, difficulty, suggested duration, featured flags, and keywords.
- **Pure domain logic.** `src/lib/skills.ts` handles normalization, token matching, AND filtering, sorting, URL parsing, and category counts. It is independently testable.
- **URL as filter state.** `useSkillFilters` reads filter state from the URL through `useSyncExternalStore`; changes use native `history.replaceState` plus a custom event. This makes views shareable, avoids server round-trips, and removes state-sync effects. `LocationSync` bridges Next.js route query changes.
- **Shared validation.** One Zod schema in `src/lib/validations/submission.ts` is used by the React Hook Form resolver and again at the service boundary.
- **Replaceable submission service.** UI components call `submitSkillExchange()`. The current `DemoSubmissionService` validates, normalizes, coalesces in-flight duplicates, deduplicates repeated payloads for 8 seconds, waits 650ms to exercise loading states, and returns a typed receipt. No network request or storage occurs.
- **Static export for hosting.** `output: "export"` and `trailingSlash: true` produce `out/` with `index.html` files, `404.html`, metadata routes, hashed assets, and `.htaccess` for cPanel/LiteSpeed.
- **No unnecessary global state or libraries.** No Redux, Zustand, React Query, UI kit, or CSS-in-JS runtime is needed.

### Separation of concerns

| Layer        | Location                                                       | Responsibility                                        |
| ------------ | -------------------------------------------------------------- | ----------------------------------------------------- |
| Presentation | `src/components/home`, `skills`, `layout`, `forms`, `exchange` | Accessible UI, composition, interaction states        |
| Domain types | `src/types/index.ts`                                           | Shared contracts and literal constants                |
| Data         | `src/data/*`                                                   | Typed seed catalogue and clearly illustrative samples |
| Pure logic   | `src/lib/skills.ts`, `utils.ts`                                | Filtering, sorting, parsing, formatting               |
| Validation   | `src/lib/validations/submission.ts`                            | Single source of validation rules                     |
| Data access  | `src/lib/services/submission-service.ts`                       | Submission contract and demo adapter                  |
| URL state    | `src/hooks/useSkillFilters.ts`, `LocationSync.tsx`             | Shareable filter state and router bridging            |

More detail is available in [ARCHITECTURE.md](ARCHITECTURE.md).

---

## 7. Technology choices

| Layer                  | Technology                                          | Why it was chosen                                                                                                  |
| ---------------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Framework              | Next.js 16.5.3, App Router                          | Modern React architecture, server components, strong metadata support, static export for cPanel hosting            |
| Language               | TypeScript 6.0.3 strict, `noUncheckedIndexedAccess` | Safer domain modelling and early error detection                                                                   |
| UI                     | React 19.3.1                                        | Component model and mature ecosystem                                                                               |
| Styling                | Tailwind CSS 4.3.5 with CSS tokens                  | Consistent design system, responsive utilities, small runtime footprint                                            |
| Icons                  | Lucide React                                        | Clean, consistent, tree-shakeable icon set                                                                         |
| Forms                  | React Hook Form 7.94 + Zod 4.6                      | Performant form state, accessible validation, one shared schema                                                    |
| Unit/component testing | Vitest 5.1 + React Testing Library 16.3 + jest-dom  | Fast tests focused on behaviour and accessibility roles                                                            |
| End-to-end testing     | Playwright 1.66                                     | Real browser verification of discovery, navigation, form, and mobile menu on the static build                      |
| Linting/formatting     | ESLint 10 + eslint-config-next + Prettier 3         | Consistent, maintainable code and React/Next best practices                                                        |
| Fonts                  | Fraunces + Manrope via `next/font`                  | Distinct editorial identity with build-time self-hosting and no runtime third-party requests                       |
| Hosting model          | Next.js static export on HostPeppy                  | Compatible with HostPeppy cPanel/LiteSpeed plans whose advertised Node versions are below Next.js 16's requirement |

Stable versions were checked against the npm registry before installation. No package version was invented.

---

## 8. Development workflow

The project followed an eight-phase workflow:

1. **Discovery** — inspected the empty workspace, confirmed Node 22.23.2, npm 10.9.8 and Git 2.44.0, checked current package versions, and reviewed HostPeppy's public hosting specifications.
2. **Architecture** — chose static export, defined types, seed data, pure filter logic, Zod schema, service interface, and design tokens before building pages.
3. **Design system and layout** — implemented global tokens, fonts, logo, sticky navigation, accessible mobile menu, footer, buttons, form fields, and card styles.
4. **Homepage and discovery** — built Hero, value proposition, How It Works, skill explorer, benefits, sample exchange, and legal pages; added URL-synced search, category filters, sorting, and empty state.
5. **Submission workflow** — added React Hook Form, shared Zod schema, demo service, loading/error/success states, duplicate protection, focus management, and disclosure copy.
6. **Quality** — added accessibility attributes and keyboard behavior, SEO metadata and generated assets, 56 unit/component tests, 15 Playwright tests, a static preview server, and a multi-viewport visual audit.
7. **Documentation and Git preparation** — created README, architecture, development, deployment, assessment documents, genuine screenshots, and local Git history.
8. **Deployment preparation** — built the static export, applied HostPeppy `.htaccess` rules, created the release archive, and documented exact upload and verification steps. Public upload remains pending account access.

Quality gates run locally:

```text
npm run format:check  → passed
npm run lint          → passed
npm run typecheck     → passed
npm run test          → 56 passed (8 files)
npx playwright test   → 15 passed (12 desktop, 3 mobile)
npm run build         → passed; static export generated
npm run audit:visual  → no overflow, console errors, failed requests, or HTTP errors at five viewports
```

---

## 9. Main features

### Homepage

- Sticky navigation with SkillSwap logo, Home, Explore Skills, How It Works, Join Community, and a Get Started CTA.
- Hero headline "Your Skills Have Value. Share Them With The World.", supporting copy, primary/secondary CTAs, trust points, and a custom sample-exchange visual.
- Four-part value proposition strip.
- Three-step How It Works cards with connector arrows.
- Benefits section covering teaching, affordable learning, practical skills, connections, portfolio building, and communication.
- Clearly labelled sample exchange showing complementary profiles without contact details.
- Submission section with exchange guidance and the form.
- Footer with brand description, navigation, legal links, "Coming soon" contact placeholder, and dynamic copyright year.

### Skill discovery

- 16 seed skills across four categories.
- Every skill includes ID, name, description, category, icon, difficulty, duration, featured status, and keywords.
- Real-time case-insensitive search across names, descriptions, categories, and keywords.
- Category tabs with counts and `aria-pressed` state.
- AND semantics for combined search + category filtering.
- Sorting: Recommended, A–Z, Beginner first.
- Quick search chips, clear-search button, clear-all button, result count, and contextual empty state.
- Shareable/reload-safe URL state (`q`, `category`, `sort`).

### Submission form

- Full name, optional email, skill to teach, skill to learn, optional introduction.
- Datalist suggestions populated from seed skills while still allowing custom entries.
- Required-field validation, Unicode-friendly name validation, optional email validation, 320-character introduction limit, and identical-skill prevention.
- Inline error messages, loading state, duplicate-click protection, error alert with preserved values, and retry.
- Confirmation heading "You're officially part of SkillSwap!", success copy, swap snapshot, demo note, and reset action.
- No network call or storage claim.

### Quality and platform features

- Responsive desktop, laptop, tablet, and mobile layouts.
- Keyboard-accessible mobile dialog with focus trap and focus return.
- Skip link, semantic headings, landmarks, reduced-motion support, visible focus styles.
- Metadata, Open Graph/Twitter image, icons, manifest, robots, sitemap.
- Privacy Policy, Terms of Use, branded 404, loading, and error states.
- Static preview server and cPanel `.htaccess` configuration.

---

## 10. Validation and testing

### Validation design

- **Client:** React Hook Form with `zodResolver(skillSubmissionSchema)` in `onTouched` mode. Errors are linked through `aria-describedby` and `aria-invalid`.
- **Boundary:** the service calls `skillSubmissionSchema.parse()` again, so direct callers cannot bypass rules.
- **Cross-field rule:** teach and learn skills are normalized with Unicode NFKC, lowercasing, and whitespace collapsing before equality comparison.
- **Error recovery:** if the service rejects, a root alert explains that answers are still present and the submit button becomes available again.
- **Duplicate protection:** disabled submit button/loading state, shared in-flight promise for identical concurrent payloads, and an 8-second in-memory dedupe window for sequential duplicates.

### Automated tests

| Suite                   | Files   | Tests | What is covered                                                                                                                                                                                                                                         |
| ----------------------- | ------- | ----- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Unit/component (Vitest) | 8       | 56    | Catalogue integrity, search/filter/sort, URL parsing, Zod schema, service dedupe/validation, URL-backed hook, cards, explorer, form, success state                                                                                                      |
| End-to-end (Playwright) | 4 specs | 15    | Homepage load, metadata, navigation/scroll-spy, skip link, legal routing, search, category, combined filters + reload, empty state, quick search, sort, invalid/valid submission, loading, confirmation, reset, mobile menu, 390px form, 360px overflow |

Browser console errors and failed requests are asserted to be empty in the E2E tests. E2E runs against the **production static export** served by the same zero-dependency preview server used for local verification, not the dev server.

### Visual and responsive verification

A dedicated audit opened the production build at:

- 1440 × 900 desktop
- 1280 × 800 laptop
- 768 × 1024 tablet
- 390 × 844 mobile
- 360 × 800 mobile

For each size it scrolled through Hero, How It Works, Explore Skills, Benefits, Exchange Story, Join, and footer; checked `scrollWidth <= innerWidth`; and monitored console errors, page errors, failed requests, and HTTP responses ≥400. The final audit reported no overflow and no errors. Genuine screenshots are stored in `docs/screenshots/`.

### Issues found and resolved through testing

- Corrected a test expectation after confirming "design" legitimately matches four skills across the full catalogue (including Presentation Skills' description), while still returning two when Creative is selected.
- Fixed the sort dropdown width so "Sort: Recommended" is fully visible with its chevron.
- Fixed a mobile header CTA conflict where `hidden sm:inline-flex` lost to the button's base `inline-flex`; moved the responsive visibility to a wrapper.
- Replaced a fade-in menu animation that briefly revealed the page underneath with a faster, fully opaque slide-in.
- Reworked the scroll-spy to account for DOM order rather than navigation order and to avoid highlighting a section after it has left the viewport.
- Removed duplicate anchor scroll offsets (`scroll-padding-top` + `[id] { scroll-margin-top }`) so anchor targets land consistently below the header and active states update.
- Disabled RSC prefetch on legal-route links to remove 404 console errors on the static host while preserving client-side navigation.
- Hardened the service with in-flight request coalescing after removing an unnecessary render-time ref from the form.

---

## 11. Hosting process

### Hosting research

HostPeppy's public Node.js hosting page (accessed 27 December 2026) advertises cPanel, SSH, Git deployment, AutoSSL, LiteSpeed, and Node.js application management. However, its shared Node plans list **Node.js 6.x, 8.x, 11.x, and 12.x**. Next.js 16 requires Node.js **20.9+**.

### Architecture selected

**Option A — static export.** The site is exported to `out/` and uploaded to cPanel. This avoids reliance on an unsupported Node runtime and requires no server process.

### Deployment preparation completed

1. Configured `output: "export"`, `trailingSlash: true`, and unoptimised images.
2. Added `public/.htaccess` with `DirectoryIndex`, `ErrorDocument 404 /404.html`, MIME types, compression, security headers, and HTML no-cache handling.
3. Built and tested the production output locally with `npm run preview`, Playwright, and the visual audit.
4. Created a zero-dependency static preview server that mirrors cPanel/Apache routing behavior.
5. Prepared `releases/skillswap-hostpeppy-static.zip` containing the contents of `out/` at archive root.
6. Wrote [DEPLOYMENT.md](DEPLOYMENT.md) with exact cPanel upload/extract steps, domain/SSL instructions, a 14-point post-deployment verification checklist, rollback, and troubleshooting.

### Remaining hosting steps (external)

- Rebuild with the real `NEXT_PUBLIC_SITE_URL` once the final domain/subdomain is known.
- Upload and extract the archive into the correct cPanel document root.
- Enable AutoSSL/HTTPS and force HTTPS.
- Open the public URL and complete the verification checklist.
- Update the live website link in README and this assessment.

**No public hosting success is claimed until those steps are completed and the live URL is verified.**

---

## 12. Challenges encountered

| Challenge                                                                          | How it was addressed                                                                                                                                                           | Lesson                                                                                      |
| ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------- |
| HostPeppy Node versions were incompatible with Next.js 16                          | Verified public hosting specifications before coding and chose static export rather than assuming a modern Node runtime                                                        | Confirm deployment constraints before choosing architecture                                 |
| Form needed to "work" without a backend while remaining honest                     | Built a real validated workflow with loading, error, duplicate protection, and confirmation, wrapped in unmistakable demonstration-mode disclosures                            | Real functionality and real persistence are different claims; never blur them               |
| Shareable filter state on a static host                                            | Made the URL the single source of truth using `useSyncExternalStore`, native History API, `popstate`, and a LocationSync bridge                                                | URL-driven state can be simpler and more robust than duplicating state in React and effects |
| Next.js Link prefetch caused 404 console errors for legal routes on static hosting | Set `prefetch={false}` on legal routes and verified client navigation in an audit and E2E test                                                                                 | Framework defaults must be verified in the actual hosting mode                              |
| Active navigation did not match the visible section                                | Corrected DOM-order/depth logic, selected only sections still intersecting the marker, and removed duplicate anchor scroll offsets                                             | Scroll-spy needs testing with real anchor clicks, not just manual scrolling                 |
| Responsive display utility conflict hid the mobile CTA fix in the wrong direction  | Detected in the 390px visual audit, moved `hidden sm:block` to a wrapper, and re-audited all five widths                                                                       | Visual testing catches CSS precedence bugs unit tests cannot                                |
| Accessible mobile dialog and form focus flow                                       | Implemented focus trap, Escape close, scroll lock, focus return, heading focus on success, and focus return to the form on reset; verified with keyboard actions in Playwright | Accessibility behavior needs to be designed and tested as interaction logic                 |
| Avoided generic AI/template look and fabricated social proof                       | Used a custom type pairing, palette, exchange illustration, editorial layouts, real catalogue counts, and labelled samples; omitted testimonials and membership metrics        | Credibility comes from specificity and honesty, not invented numbers                        |

---

## 13. How AI tools were used

AI assistance was used as a development accelerator and reviewer, not as a substitute for verification or ownership.

- **Architecture and scaffolding:** exploring the Next.js/static-export structure, designing typed domain contracts, and drafting the service abstraction.
- **Implementation support:** generating initial component, styling, validation, and test drafts that were then reviewed, corrected, and integrated.
- **Testing and QA:** proposing unit/component/E2E scenarios and audit scripts; all reported test results came from commands actually executed in the workspace.
- **Design and content:** drafting copy, documentation structure, and brand asset source files, with manual checks for honesty, tone, and placeholders.
- **Hosting research:** summarizing public HostPeppy plan information and identifying the Node-version constraint.

All AI-assisted output was reviewed against the assessment requirements. No deployment, persistence, user statistics, testimonials, credentials, or test outcomes were fabricated. The developer should be able to explain every part of the codebase and customize the placeholders before submission.

---

## 14. What I learned

- **Start with deployment constraints.** A five-minute hosting check changed the entire application architecture and avoided building features that could not run on the target environment.
- **URL state is a product feature.** Making search, category, and sort shareable improves usability and simplifies state management when modelled carefully.
- **One validation schema at two boundaries is powerful.** Sharing Zod between the form and the service prevents drift and makes behaviour predictable.
- **Honest limits build trust.** Clearly labelling demo mode, sample profiles, and missing contact information makes the project feel more professional, not less complete.
- **Accessibility is interaction design.** Focus trap, focus return, live regions, error associations, and keyboard paths need explicit implementation and browser-level tests.
- **Visual QA finds what unit tests miss.** Viewport audits caught clipped text, a stale menu transparency effect, overflow risks, and CSS precedence issues.
- **Tests should verify the built artifact.** Running Playwright against the static export caught routing/prefetch issues that would not appear in the development server.
- **A polished product is also clear about what it does not do.** Accounts, matching, messaging, moderation, and persistent storage are documented as future work rather than implied.

---

## 15. Live website link

**Live URL:** [Add verified HostPeppy HTTPS URL after deployment]

**Current status:** The HostPeppy-ready static build is complete and locally verified. Upload and public verification are pending because HostPeppy account/domain access was not available in the workspace. After uploading the archive from `releases/`, open the public URL in a private window and complete the checklist in [DEPLOYMENT.md](DEPLOYMENT.md#9-post-deployment-verification). Then replace this placeholder.

---

## 16. GitHub repository link

**Repository:** [Add public GitHub repository URL after publication]

**Current status:** The project is prepared as a local Git repository with meaningful commits, a `.gitignore` that excludes environment files, dependencies, and build output, and complete documentation. Push to GitHub when account access is available, confirm the repository is public, and replace this placeholder.

---

## Submission checklist

- [x] Homepage explains SkillSwap.
- [x] More than six functional skill cards exist (16 seed skills).
- [x] Search works.
- [x] Category filtering works.
- [x] Combined search + filtering works.
- [x] Submission form exists with all required fields.
- [x] Validation works with inline errors.
- [x] Confirmation message works and discloses demo mode.
- [x] Desktop layout verified at 1440 and 1280.
- [x] Tablet layout verified at 768.
- [x] Mobile layout verified at 390 and 360 with no horizontal overflow.
- [x] Accessibility checks completed (keyboard, focus, labels, roles, reduced motion).
- [x] SEO metadata, robots, sitemap, manifest, icons, and OG image configured.
- [x] Unit, component, and end-to-end tests executed and passing.
- [x] Production static build succeeds.
- [x] README, architecture, development, deployment, and assessment documentation completed.
- [x] Word assessment document prepared.
- [ ] GitHub repository published (pending GitHub account/repository creation and push).
- [ ] HostPeppy upload and HTTPS configured (pending cPanel/domain access).
- [ ] Public HostPeppy URL opened and verified.
- [ ] Placeholders for developer details, live URL, and GitHub URL replaced.

---

**Developer signature:** ______________________________  
**Date:** ______________________________
