# Portfolio implementation plan

Status: plan approved; first implementation slice verified and awaiting owner review. Full site and public release remain pending.
Prepared: 8 December 2026 (Asia/Kuala_Lumpur).

## Implementation checkpoint — 8 December 2026

- Owner approved implementation and the compatible ESLint 9 pin after an ESLint 10 peer conflict. Git was initialized and now works; no commits or pushes have been made.
- Installed project-local dependencies and npm lockfile. Node/system software were not installed, replaced or removed.
- Implemented static export configuration, typed project/profile content, homepage shell/hero, four project summaries, theme control, one tournament-registration case study and custom 404.
- Built-in Webpack is used because Turbopack's internal port binding is blocked in this execution environment, including the attempted elevated build. This changes the bundler, not the required framework or export architecture.
- Lint/typecheck/export and all 15 browser tests pass after the visual gutter fix. All eight final preview screenshots were inspected. Commands, results, external-link checks and skipped coverage are recorded in `docs/verification.md`.
- Chisle applies only while coding, then turns off. Actual Git/dependency failures must be reported before proceeding. The owner permits project checks outside the sandbox for environment-only failures, with no system software or unrelated-tool changes.
- This slice intentionally defers `/projects`, the other three case-study pages, Expertise, About/Beyond the day job and their navigation links until owner review. Missing pages have no case-study CTA and return 404. These are not completed final-site requirements.
- Portrait remains a local-preview placeholder. Screenshots, deeper case-study details, public email/resume approval, final font/design approval and hosted deployment authorization remain open. Preview is nonindexed; no production base URL is invented.
- Planning-phase checkboxes below remain the full-site backlog, not a claim that every phase is complete. Refer to the checkpoint and verification record for delivered scope.

## Owner-requested homepage revision

- Removed the hero “View work” button at the owner’s request; the header Work link remains.
- Added Ant International and Huawei work experience from the supplied SPEC, with three concise resume-level bullets per role and an Experience navigation anchor.
- Content is centralized in `src/content/experience.ts`. No new employer claims or current-job assumptions were introduced.

## Owner-requested order and wording revision

- Working experience is section 01, Personal projects is section 02, then Contact information. Header links follow that order.
- Removed the suggested hero slogan, promotional section copy and footer tagline. The introduction is a short factual sentence.
- Hero cycles through Backend development, Cloud infrastructure, AI development and Fullstack development in response to normal page scrolling, with a short fade/vertical transition. No scroll locking, full-screen pinning or new animation dependency.
- Heading space is reserved to avoid layout shifts. A static list of all four fields is available with reduced motion or JavaScript disabled; screen readers receive one stable heading rather than repeated announcements.
- These explicit owner decisions supersede the earlier suggested section order, slogan and static-hero defaults.

## Source of truth and inspected state

Read in full: `AGENTS.md`, `docs/SPEC.md`, `docs/DESIGN.md`, and `START.md`. Explicit owner decisions take precedence; differences below require review rather than silent changes.

Observed locally:
- Only the four source documents existed before this plan. No package manifest, lockfile, source tree, public assets, or tests were found.
- `git status --short` failed: this directory is not recognized as a Git repository. A protected `.git` directory exists, but no `.git/HEAD` or `.git/config` was found. Do not delete or replace that directory; resolve repository initialization/access before relying on Git history or diffs.
- Linux x86_64; Node v22.23.1, npm 10.9.8, Git 2.56.1. `npx` is present. npm registry is `https://registry.npmjs.org/`; cache is `/home/terasit/.npm`.
- Chromium, Google Chrome and Firefox executables are on PATH. Browser launch, Playwright browser binaries, system libraries and headless rendering have not been tested. Wrangler is not on PATH.
- No dependencies were installed, application scaffolded, credentials accessed, remote account inspected, demo exercised, or build/test/deployment run. Existing documents were preserved.

## Scope, assumptions and approval gates

- Build a static, typography-led portfolio using Next.js App Router, strict TypeScript and Tailwind. Content is local typed data; no backend, CMS, database, authentication, analytics, chatbot or contact form service.
- Exactly four featured projects in the supplied order, plus `/projects`, four dedicated case studies and a custom 404. Exclude the university ML/EEG project from all public data, UI and metadata.
- Treat documented resume-derived facts as the available content source; do not search other projects/accounts or infer missing facts. Public claims and assets still need owner review.
- Proposed defaults: Workers Static Assets, Geist Sans with restrained Mono use, supplied semantic colors, directory-style exported routes, system/light/dark theme selector. These are proposals for approval, not permission to publish.
- Use four compact technical hobby entries within About; include Taekwondo as a distinct personal note in the same section. No extra project routes or inferred motivation connecting sports to the tournament systems.
- Plan approval allows the next agreed implementation scope only. Following `START.md`, first deliver a small vertical slice: shell/header, hero, theme and tournament-registration case study, with checks and actual screenshots. Obtain review before expanding to all remaining sections/pages.
- Missing portrait may be represented only by a neutral local-preview placeholder. Missing project images/links/sections are omitted in previews; no public placeholder claims. Required release assets remain blockers even when preview implementation can proceed.
- Public release requires content/design approval and a separate explicit deployment instruction. No automatic commit, push, Cloudflare resource change or billable service creation.

## Proposed architecture and dependencies

```text
src/
  app/
    layout.tsx                 # document, fonts, metadata, header/footer
    globals.css                # semantic tokens, theme and base styles
    page.tsx                   # homepage sections
    not-found.tsx
    projects/
      page.tsx                 # four-project index
      [slug]/page.tsx           # generated static case studies
    robots.ts                  # export-compatible policy after decision
    sitemap.ts                 # only once approved public base URL exists
  components/
    site-header.tsx
    site-footer.tsx
    theme-control.tsx          # small client boundary
    mobile-nav.tsx             # only if compact navigation needs it
    project-card.tsx
    project-article.tsx
    section-heading.tsx
    home/                      # substantial homepage sections only
  content/
    types.ts
    site.ts                    # approved profile, contact and social links
    projects.ts                # single ordered source for all project views
    experience.ts
    expertise.ts
    interests.ts
public/
  images/                      # approved, optimized public derivatives only
  fonts/                       # licensed local font files if selected
  resume/                      # approved sanitized PDF only
  favicon.*                    # final format chosen during implementation
tests/
  smoke.spec.ts
  accessibility.spec.ts
  content.spec.ts
docs/
  TASKS.md
  verification.md              # actual results, conditions and review references
README.md
next.config.ts
package.json
package-lock.json
tsconfig.json
eslint.config.mjs
postcss.config.mjs
playwright.config.ts
wrangler.jsonc
.gitignore
```

Keep components near their use; no generic design-system package, repository/service layer, global state library or barrel-file framework. Extract a helper only when a concrete repeated need appears. Documentation/evidence folders must not be copied into `out/`.

Dependency proposal (resolve compatible stable versions and lock only after approval):
- Runtime: `next`, `react`, `react-dom`.
- Development/build: `typescript`, matching React/Node type packages, `tailwindcss`, its compatible PostCSS integration, `postcss`, `eslint`, `eslint-config-next`.
- Verification/preview: `@playwright/test`, `@axe-core/playwright`, `wrangler`, `lighthouse` as development dependencies. Use one test runner for meaningful content assertions and browser smoke checks.
- Fonts: prefer licensed local Geist WOFF2 files via `next/font/local`; decide file source and license before inclusion. System fallbacks keep content readable. Avoid a build-time remote font dependency where possible.
- Theme: a small bootstrap script and control; no theme/state package initially. Text labels or a few simple SVGs avoid an icon dependency. Add Lucide only if actual icon usage justifies it.
- No MDX, animation library, component kit, custom image service, Cloudflare Next.js runtime adapter or Worker handler is needed.

Proposed scripts: `dev` → `next dev`; `lint` → `eslint .`; `typecheck` → `tsc --noEmit`; `build` → `next build`; `preview` → `wrangler dev` serving the built assets locally; `test:e2e` → `playwright test`. Document browser installation separately. Deployment command is documentation only until explicitly authorized.

## Ordered implementation phases

Each checkbox describes future work, not completed implementation. Dependencies refer to phase numbers. Begin testing with the vertical slice; phase 13 completes the full verification matrix rather than postponing testing until the end.

### 1. Environment and dependency setup

**Objective:** Establish a reproducible local toolchain without damaging the supplied workspace.

**Implementation tasks**
- [ ] Resolve the nonfunctional Git state with the owner/environment; preserve protected paths and existing files. Establish a usable repository only within authorized scope.
- [ ] Recheck current stable Next.js/React/Tailwind/ESLint/Wrangler compatibility and Node requirements at implementation time; select a supported Node version and document it.
- [ ] Confirm npm cache/write access and registry access; plan scoped remediation if network or sandbox restrictions prevent installation.
- [ ] Install only selected dependencies after plan/slice approval; retain `package-lock.json` and record versions.
- [ ] Add ignore rules for dependencies, export/build output, local credentials, private inputs, browser reports and temporary screenshots; originals belong outside the repository.

**Dependencies:** Owner approval for implementation; local filesystem/tool access.

**Acceptance criteria:** Supported versions recorded; reproducible npm lockfile; source documents preserved; no private artifacts tracked. Git limitations remain explicit if unresolved.

**Verification:** Record `node --version`, `npm --version`, `git status`, dependency inventory and successful `npm ci` after lockfile creation. Do not claim checks that permissions prevent.

### 2. Next.js initialization and configuration

**Objective:** Produce the smallest functioning static App Router application.

**Implementation tasks**
- [ ] Initialize carefully in the existing nonempty directory without replacing `AGENTS.md` or documentation; inspect scaffolder defaults rather than accepting unwanted extras.
- [ ] Enable strict TypeScript, Tailwind, ESLint and `@/*` source imports.
- [ ] Configure `output: 'export'`, proposed `trailingSlash: true`, and pre-optimized images with `images.unoptimized: true` when using `next/image`.
- [ ] Add the agreed scripts; no `next start` dependency for exported previews.
- [ ] Create root layout and custom not-found entry; avoid runtime APIs, request-bound data, server actions, ISR and default runtime image optimization.

**Dependencies:** 1.

**Acceptance criteria:** Minimal build creates `out/index.html` and `out/404.html`; lint/typecheck/build pass; no runtime server required.

**Verification:** Run the three checks, inspect export files and load them using local Wrangler preview once phase 14's minimal configuration is present.

### 3. Repository architecture

**Objective:** Keep routing, content, styling and small interactive boundaries easy to understand.

**Implementation tasks**
- [ ] Establish the proposed directories only as needed; keep server components as the default.
- [ ] Share header/footer in the root layout and project rendering between homepage/index/detail pages.
- [ ] Keep approved public content in `src/content`; keep unresolved input descriptions in this plan without embedding private source material.
- [ ] Draft README setup/content-editing/export/preview guidance and extend it as commands become verified.

**Dependencies:** 2.

**Acceptance criteria:** No duplicated project records, unnecessary abstraction layers, or private input imports. Client boundaries are limited to interactive behavior.

**Verification:** Review imports and generated client bundles; follow the README from a clean local install when practical.

### 4. Content models and TypeScript interfaces

**Objective:** Represent verified content while making omissions safe and deliberate.

**Implementation tasks**
- [ ] Define a `ProjectSlug` union for the four specified slugs and an ordered readonly project collection.
- [ ] Define `Project` with slug, title, summary, optional verified context/role, tags, optional image, links, optional narrative sections and related slugs. Separate verified results from limitations; never require fabricated filler.
- [ ] Define small `ProjectLink`, `ImageAsset` (source, dimensions, alt), `Experience`, `ExpertiseGroup`, `Interest`, and profile/contact types. Avoid generic CMS block schemas.
- [ ] Model absent resume/email/demo/repository/status as absent values; render no dead CTA. Use `satisfies` and strict types without adding schema libraries unless justified.
- [ ] Populate approved facts from SPEC; only Go is currently assigned to a featured project's language stack. Do not infer stacks from demo hosting or general expertise.
- [ ] Keep the source of each claim reviewable through a content review checklist; do not ship private notes as client data.

**Dependencies:** 3; owner inputs for details beyond supplied facts.

**Acceptance criteria:** Exactly four unique project records; all slugs and related references valid; no excluded project or unverified status/metric/technology assignments.

**Verification:** Typecheck and meaningful data assertions for count, slug uniqueness, references and optional-link behavior; owner review of rendered copy.

### 5. Design tokens and typography

**Objective:** Implement the restrained editorial direction consistently.

**Implementation tasks**
- [ ] Centralize all seven supplied light/dark color roles as semantic CSS variables mapped to Tailwind; add semantic interactive variants only when needed.
- [ ] Use 1120px content width, 720–780px article width, 20/32/48px responsive gutters, 8px spacing with 4px adjustments, 56–96px section rhythm and 8–12px card radii.
- [ ] Apply fluid heading sizes within DESIGN ranges, 16–18px body, readable line height and 65–75 character text measures.
- [ ] Add licensed self-hosted fonts, stable fallbacks and sensible font loading; avoid excessive weights or decorative effects.
- [ ] Measure real color pairings and strengthen interactive boundaries if necessary; document material token changes for review.

**Dependencies:** 2–3; visual defaults approved through slice review.

**Acceptance criteria:** Cohesive light/dark styles; AA text/control contrast; readable small labels; no hard-coded duplicate palette or avoidable font layout shift.

**Verification:** Contrast checks, browser computed styles, font loading inspection and actual desktop/mobile screenshots in both themes.

### 6. Reusable UI components

**Objective:** Reuse the few patterns the site genuinely needs.

**Implementation tasks**
- [ ] Build semantic header/footer, skip link, section heading, project card and case-study article layout.
- [ ] Use native links/buttons with visible focus and preferred 44px touch targets; never nest card/demo links.
- [ ] Add mobile navigation only if wrapping links cannot remain clear; if needed, support Escape, focus return and correct expanded state. Prefer a nonmodal disclosure over a focus-trapping overlay.
- [ ] Render external/demo/resume links only when available and approved; indicate new-tab behavior if used.

**Dependencies:** 3–5.

**Acceptance criteria:** Shared patterns work by keyboard, touch and screen reader; navigation reaches homepage anchors from detail routes; no inaccessible clickable containers.

**Verification:** Keyboard traversal, link target inspection, axe checks and narrow-width inspection on the slice.

### 7. Light and dark theme implementation

**Objective:** Follow the OS initially and reliably persist explicit choices.

**Implementation tasks**
- [ ] Provide a compact accessible System/Light/Dark control (proposed); persist explicit selection and allow returning to System.
- [ ] Apply the saved/system theme before first paint through a minimal early script; use defensive storage access and validate stored values.
- [ ] Follow OS changes only in System mode; synchronize the control after hydration without changing server-rendered content unnecessarily.
- [ ] Provide CSS system-theme fallback when JavaScript is unavailable; keep content and navigation usable.
- [ ] Respect reduced motion and verify any later CSP permits the bootstrap without opening unnecessary policy exceptions.

**Dependencies:** 5–6.

**Acceptance criteria:** Correct first load, reload and route-change behavior; no visible wrong-theme flash/hydration warnings; storage denial does not break the page.

**Verification:** Playwright coverage for both OS preferences, explicit overrides, reset to System, reload, navigation, storage failure and no-JavaScript readability; manually inspect cold loads with throttling.

### 8. Homepage layout and sections

**Objective:** Let recruiters scan the profile quickly while offering technical depth.

**Implementation tasks**
- [ ] Build the slice's header and non-fullscreen hero first: professional identifier, full name, approved headline/intro, View work and approved secondary links.
- [ ] Add owner-approved portrait on the right at roughly 240–300px desktop; copy-first mobile layout, explicit dimensions and optimized derivative without EXIF location metadata.
- [ ] After slice review, compose Work, Experience, Expertise, About, Contact and footer in source order with `#work`, `#experience`, `#skills`, `#about`, `#contact`.
- [ ] Use a 2×2 desktop/single-column mobile project grid; concise resume-level experience and grouped skills; no inferred current employment or availability.
- [ ] Keep contact/social options useful while public email/resume approval is pending; do not create unavailable buttons.

**Dependencies:** 4–7; portrait/public contact inputs for completion; slice approval before expansion.

**Acceptance criteria:** Clear professional positioning; all expected sections/anchors; exactly four featured cards; portrait present for final release; no internal employer details beyond approved content.

**Verification:** Review copy and asset approval records; test anchor visibility, link behavior and responsive screenshots, including image loading/layout shifts.

### 9. Project case study pages

**Objective:** Present truthful technical evidence through a consistent static template.

**Implementation tasks**
- [ ] Implement `/projects` and `/projects/[slug]`, with `generateStaticParams` covering exactly the four slugs and static per-project metadata.
- [ ] Start with tournament registration for the slice; keep the other three pages for the next reviewed increment.
- [ ] Render summary, context, problem, solution, verified flow/architecture, decisions/trade-offs, results/limitations and links only where evidence supports them.
- [ ] Use actual approved screenshots or verified accessible diagrams; sparse evidence produces shorter pages, not invented depth.
- [ ] Add back and related/next navigation using validated slugs; route unknown slugs to a genuine 404.
- [ ] Check supplied demo URLs read-only during implementation/review; no registrations, bookings or other state-changing interactions without authorization.

**Dependencies:** 4–6, 12 metadata integration, 14 routing integration; owner evidence and permission for assets.

**Acceptance criteria:** `/projects/` and all four detail exports exist; project order preserved; tournament systems remain separate; no absent harness link implied; direct loads/refreshes work.

**Verification:** Inspect generated files, load every route directly and through internal links, refresh, check related links and unknown-slug HTTP status. Record external-link limitations rather than mistaking an access block for a dead project.

### 10. Personal interests section

**Objective:** Add authentic conversation starters without inflating professional claims.

**Implementation tasks**
- [ ] Create the four first-person Beyond the day job entries: own NAS/home media server; automation for owned movies/TV; local LLM personal assistant; everyday Linux use.
- [ ] Use two columns on desktop and one on mobile with labels/dividers and a lower visual emphasis than work/experience.
- [ ] Include university Taekwondo coaching (Sep 2022–Jun 2023) and SUKIPT 2022 Kyorugi Under-58kg bronze as a short separate personal note within About.
- [ ] Omit hardware, distro, NAS/media/model stacks, network topology, private service URLs and invented project motivation. Optional languages/education use supplied facts only.

**Dependencies:** 4–5, 8; owner review of wording.

**Acceptance criteria:** Four technical hobby entries plus verified Taekwondo note; no extra projects or private infrastructure exposure.

**Verification:** Content assertions for entry count and manual source-to-copy review; inspect both responsive layouts and themes.

### 11. Responsive design and accessibility

**Objective:** Meet WCAG 2.2 AA intent across the specified layouts and interactions.

**Implementation tasks**
- [ ] Check 320, 375, 768, 1024 and 1440 CSS px; fix overflow, long headings/URLs, image sizing and navigation wrapping.
- [ ] Validate landmarks, heading hierarchy, skip link, focus visibility/order, descriptive links/alt text and anchor offsets.
- [ ] Check 200% text zoom and 400% browser zoom/reflow, reduced motion, touch targets, menu dismissal and focus not obscured by header.
- [ ] Keep essential content available without JavaScript or hover; make diagrams understandable through nearby text/alt descriptions.

**Dependencies:** 6–10; apply first to slice, then repeat for completed routes.

**Acceptance criteria:** No unintended horizontal overflow; all controls operable by keyboard; no known AA failures left unexplained. Automated checks complement manual review.

**Verification:** Playwright viewport/theme matrix, axe per page type, manual keyboard and available screen-reader review. Report screen-reader/platform coverage not available locally.

### 12. SEO and performance optimization

**Objective:** Supply accurate discoverability metadata with a lightweight static experience.

**Implementation tasks**
- [ ] Add unique titles/descriptions, Open Graph metadata and approved favicon. Use public absolute metadata URLs only once the intended base URL is confirmed.
- [ ] Decide preview indexing policy before any hosted preview; propose noindex preview builds, with indexable production policy only after approval.
- [ ] Add sitemap/canonicals only for the approved base URL; avoid imaginary domains or preview URLs leaking into production metadata.
- [ ] Optimize approved images into appropriately sized WebP/AVIF derivatives, reserve dimensions, prioritize only a justified hero/LCP image and lazy-load below-fold media.
- [ ] Limit client JavaScript/fonts, inspect bundle sizes and eliminate unnecessary dependencies without speculative optimization.

**Dependencies:** 4–9, approved assets and indexing/base-URL decisions.

**Acceptance criteria:** Correct per-route metadata, no invented URL, stable layout. Target mobile Lighthouse median performance ≥90, accessibility ≥95, best practices ≥95 and SEO ≥95; aim for lab LCP ≤2.5s and CLS ≤0.1.

**Verification:** Inspect exported head/robots/sitemap when applicable. Run three Lighthouse measurements per representative homepage/case-study target on production preview, record medians, tool version/throttling and environment. Explain noindex-related SEO exceptions on review builds; lab results are not field-performance claims.

### 13. Automated testing and visual verification

**Objective:** Produce repeatable evidence that the static site works and matches the intended design.

**Implementation tasks**
- [ ] Configure Playwright against built `out/` served by local Wrangler, not only the development server; establish initial smoke tests during the slice.
- [ ] Cover all six public routes (home, index, four details), unknown root/nested paths, refresh, anchor navigation, project/demo link rendering and theme persistence.
- [ ] Add focused content assertions and axe checks; avoid tests that merely repeat markup implementation.
- [ ] Cover both themes and required widths; test Chromium and add available Firefox/WebKit engine coverage, explicitly reporting unavailable browsers.
- [ ] Capture actual homepage screenshots in light/dark at 1440 and 375px, and a sample case study at both widths in both themes; include the slice and final review sets. Inspect rather than merely generate captures.
- [ ] Record commands, pass/fail/skip results and screenshot paths in `docs/verification.md`; keep unapproved imagery and test artifacts out of public assets/commits.

**Dependencies:** 1–12 and local configuration from 14; approved slice scope first.

**Acceptance criteria:** Lint, typecheck, production build and smoke tests pass; no unexplained console/hydration errors; inspected screenshots are available for owner review. Missing assets/tests remain explicit.

**Verification:** `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e`; manually inspect screenshots and HTTP responses. Re-run relevant checks after fixes; do not claim a deployed or tested state based only on code inspection.

### 14. Cloudflare deployment configuration

**Objective:** Prepare a static-only deployment that matches exported HTML and real 404 semantics.

**Implementation tasks**
- [ ] Bring minimal local preview configuration forward to phase 2/slice testing: `wrangler.jsonc` with `assets.directory: './out'`, `assets.html_handling: 'auto-trailing-slash'`, `assets.not_found_handling: '404-page'` and an implementation-time compatibility date.
- [ ] Pair proposed Next.js `trailingSlash: true` with directory index files such as `out/projects/court-booking/index.html`; inspect actual output before treating the configuration as correct.
- [ ] Use no Worker script, runtime adapter or SPA fallback. Unknown routes must return `out/404.html` with HTTP 404, never the homepage with 200.
- [ ] Document local `wrangler dev`, dry-run packaging, and explicit manual deployment instructions; do not put deployment into default build/test scripts.
- [ ] Obtain the intended unique Worker name/account and approval before any remote creation or upload; do not access or change existing applications. Domain remains optional.
- [ ] After explicit deployment instruction, verify hosted preview direct loads/refreshes, redirects, assets and true 404 status; public release may remain a separate approval gate.

**Dependencies:** 2 exports; 13 validation; owner authorization for all remote actions. Minimal local configuration is an early prerequisite, not a reason to postpone export testing.

**Acceptance criteria:** Local static preview matches emitted files; build is deployable without runtime infrastructure. Hosted verification is complete only after authorization and actual testing.

**Verification:** Use browser tests and HTTP checks for `/`, `/projects`, canonical slash forms, all detail paths, nonexistent nested paths and assets; inspect redirect loops/MIME types/statuses. A dry run or local preview is not a deployment.

### 15. Final production readiness review

**Objective:** Release only a grounded, reviewed and reproducible portfolio.

**Implementation tasks**
- [ ] Close or explicitly defer each owner input below; required release assets/permissions cannot be silently waived.
- [ ] Review every public claim, image, employer reference, demo/social link and download; check the sanitized PDF's content and metadata.
- [ ] Inspect tracked/proposed files and `out/` for secrets, original resume/portrait, personal data, preview placeholders and internal employer material.
- [ ] Complete README instructions for setup, content editing, static export, Wrangler preview/deployment and required checks; verify reproducibility.
- [ ] Present final actual screenshots, test results, performance medians, limitations, indexing policy and deployment target for content/design approval.
- [ ] Stop before public release until explicitly instructed. After authorized deployment, verify the live URL and retained artifact/rollback procedure; make no automatic push or commit.

**Dependencies:** 1–14, final owner inputs and approvals; hosted verification conditional on deployment authorization.

**Acceptance criteria:** All spec criteria met or deviations explicitly accepted; content/design approved; required checks green; no private artifacts; release and live verification only claimed when performed.

**Verification:** Walk the SPEC acceptance criteria against recorded evidence, review export contents, rerun affected checks after final changes and document unresolved risks. Owner approval is recorded distinctly from automated test success.

## Missing inputs, ambiguities and risks

| Item | Current evidence / proposed handling | Needed by |
| --- | --- | --- |
| Portrait | No asset supplied. Need owner-approved photo, crop and public-use consent; publish only optimized metadata-stripped derivative. Local neutral placeholder only. | Final hero/design approval and release |
| Public resume | Original is not present and should not be copied into this repo. Need approved sanitized PDF without phone/unwanted metadata. Omit resume links meanwhile. | Release |
| Email/contact preference | No public email approved. Use supplied GitHub/LinkedIn meanwhile; do not infer email or job availability. | Release contact review |
| Actual project images | All four pending. Obtain screenshots using synthetic/approved data and permission; redact identifiers. Verified diagrams can supplement evidence, but do not silently waive SPEC's screenshot input. | Case-study depth and release |
| Project evidence | Roles, dates, team context, most stacks, trade-offs, limitations, status and outcomes are incomplete. Existing SPEC facts suffice for short previews; request only details needed for truthful depth. | Detailed content review |
| Project visibility | Need confirmation screenshots/claims may be public, especially for related tournament systems. No inspection of other repositories/accounts without scope approval. | Release |
| Court title | User says “Court Booking System”; SPEC inventory/routes say “Court Booking System Demo.” Proposed public title: user's title, with demo link clearly labeled; confirm final title during copy review. Slug remains court-booking. | Content approval |
| Taekwondo placement | User includes it among personal interests; DESIGN specifies four technical entries plus separate sports note. Proposed resolution: same About area, four hobby entries plus Taekwondo note. | Plan/design approval |
| Design and suggested copy | Tokens, Geist, headline and intro are proposals. Approve direction through the first slice; do not treat planning documents as approval of visual assets. | Slice review |
| Theme control | System default and persistent override required; exact UI unspecified. Propose three choices so users can restore System without clearing storage. | Slice review |
| Domain/indexing/Worker identity | Unspecified. No canonical or sitemap domain invented. Propose nonindexed hosted review build, unique new Worker only after approval; hosted preview still requires upload permission. | Before hosted preview/release |
| Git state | Protected .git exists but Git does not recognize repository. No history/diff baseline available. Do not repair destructively. | Version-control workflow |
| Tool/network availability | Browser executables are present but Playwright/headless dependencies unverified; registry/font/download access may be restricted. Record blockers, never claim unrun tests. | Setup and tests |
| Framework drift | Versions unpinned today; current release compatibility must be checked at installation. Scaffolding may write AGENTS.md; preserve the supplied instructions. | Initialization |
| Export/routing | Runtime image APIs and SPA fallback would violate static requirements. Directory export + matching Workers routing is proposed and must be tested locally and, when authorized, hosted. | Slice and release |
| Theme flash/storage | Early script ordering, storage denial and hydration can cause visible or functional bugs. Test cold load and disabled JS explicitly. | Slice review |
| Evidence versus visual polish | Missing images/details must not produce fake screenshots or invented engineering depth. Short factual pages are acceptable previews; release backlog remains visible here. | Every content/design review |
| Lighthouse limitations | Local CPU/browser/network and preview noindex can affect scores. Report conditions and exceptions; no guarantees or field-metric claims. | Final verification |

## Approval requested and next increment

Approve or amend this plan, particularly the proposed route convention, visual direction and hobby placement. The recommended next instruction is to implement only the small vertical slice described above, run lint/typecheck/build and initial Playwright tests, and present desktop/mobile screenshots for review before proceeding with the rest. Missing owner inputs can arrive during preview work; they remain explicit release blockers where marked.

## Technical references consulted for this plan

These references support the technical proposals; version choices will be rechecked when implementation is authorized.

- [Next.js installation](https://nextjs.org/docs/app/getting-started/installation): environment requirements and scaffolding defaults. Installed Node exceeds the currently documented minimum; complete dependency compatibility is still untested.
- [Next.js static export](https://nextjs.org/docs/app/guides/static-exports): exported HTML, static route generation and unsupported runtime features.
- [Cloudflare SSG routing and custom 404](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/): directory-based HTML routing and 404-page handling.

## Final owner UI revision

Hero now shows four static lines; scroll component and animation logic removed. Theme control is a sun/moon icon button that switches and persists light/dark on click, following OS preference until explicitly changed. This supersedes the earlier scroll-heading and three-choice theme proposals.
