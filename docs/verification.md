# First-slice verification

Date: 8 December 2026 (Asia/Kuala_Lumpur).
Scope: homepage shell/hero, four project summaries, one tournament-registration case study, theme control and custom 404. This is a preview checkpoint, not full-site or release approval.

## Environment and commands

Linux x86_64; Node 22.23.1; npm 10.9.8; Next.js 16.5.1; React 19.3.1; Tailwind 4.3.5; Playwright 1.65.2; Wrangler 4.171.1. Tests use the existing `/usr/bin/chromium-browser`, headless, two workers, against local Wrangler serving the production `out/` export. No browser or system software was installed/removed.

| Check | Result |
| --- | --- |
| Dependency install / ESLint 9 restoration | Completed; install audit reported zero vulnerabilities. ESLint 9 deprecation remains an accepted compatibility limitation. |
| `npm run lint` | Passed, no warnings after naming the PostCSS config export. |
| `npm run typecheck` | Passed. |
| `npm run build` | Passed using built-in Webpack; statically emitted home, tournament case study, icon and custom 404. |
| `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium-browser npm run test:e2e` | 15 passed in 21.5 seconds on the final run. |
| `git diff --check` | Passed, but files are untracked in a new repository, so this is not a complete patch whitespace review. |

Turbopack failed because the execution environment blocked its internal port binding, including an attempted elevated run. `dev` and `build` now use Next.js's bundled Webpack path; no workaround package or system configuration change was introduced. Network/install and local-browser execution used the owner's approved outside-sandbox path as needed. No deployment, commit or push occurred.

## Browser coverage

- Home and case study: navigation and direct refresh, expected heading/title, working local anchors, no observed page errors in smoke checks.
- Unknown root/nested paths and the deliberately deferred court case study: actual HTTP 404 and useful custom page. Slashless tournament URL redirects to the canonical directory-style route.
- System dark/light preference, explicit light override across reload/navigation, return to System, OS changes, storage denial, reduced-motion emulation and no-JavaScript content/navigation.
- Keyboard skip link reaches main content. Full manual keyboard traversal and assistive-technology testing remain for broader accessibility review.
- Light and dark at 320, 375, 768, 1024 and 1440 CSS pixels: no horizontal overflow; minimum required page gutters checked.
- axe WCAG A/AA rule groups through 2.2 on home, case study and 404 in every viewport/theme combination: no detected violations. This is automated coverage, not a WCAG conformance certification.
- Initial screenshots exposed a Tailwind `container` class collision that removed gutters. Renamed the local class to `page-container`, added a gutter regression assertion, rebuilt and reran the complete suite.

## Actual screenshots inspected

Captures are ignored local artifacts, not public assets. All eight final full-page images were visually inspected for wrapping, spacing, gutters, readable contrast and project/card layout. Desktop is 1440px wide; mobile is 375px. Screenshot viewport height is 960px, with full-page capture enabled.

| Page | Light | Dark |
| --- | --- | --- |
| Homepage, desktop | [Light](../artifacts/screenshots/home-light-1440.png) | [Dark](../artifacts/screenshots/home-dark-1440.png) |
| Homepage, mobile | [Light](../artifacts/screenshots/home-light-375.png) | [Dark](../artifacts/screenshots/home-dark-375.png) |
| Case study, desktop | [Light](../artifacts/screenshots/case-study-light-1440.png) | [Dark](../artifacts/screenshots/case-study-dark-1440.png) |
| Case study, mobile | [Light](../artifacts/screenshots/case-study-light-375.png) | [Dark](../artifacts/screenshots/case-study-dark-375.png) |

## Supplied external links

Read-only HTTP HEAD checks followed redirects; no demo actions, registrations, bookings or logins were performed.

| URL | Observed response |
| --- | --- |
| https://otms-registration-spike.zhuyau0221.workers.dev/ | 200 |
| https://otms-bout-chart-spike.zhuyau0221.workers.dev/ | 200 after redirect to `/login`; public demo access still needs owner review. |
| https://courtflow-demo.vercel.app/ | 200 |
| https://github.com/dilutedbrainjuice | 200 |
| https://www.linkedin.com/in/terasit-leong-zhu-yau-9155b2238/ | 405 for automated HEAD; not evidence of a broken profile, browser/owner verification pending. |

## Remaining limits and review inputs

- This slice intentionally omits `/projects`, three case-study routes, Expertise, About/Beyond the day job and their header links. Exactly four project summaries exist; only the implemented case study has a case-study CTA.
- Portrait is a clearly labeled local-preview placeholder; no approved photograph, project screenshots, public resume or email was available. No invented images, stacks, metrics or availability claims were added.
- Neutral system fonts are used; licensed Geist and the final visual treatment remain subject to owner review. Case-study copy is deliberately short because deeper verified evidence is pending.
- Preview metadata is `noindex, nofollow`. No canonical, sitemap or production base URL is invented.
- Lighthouse three-run medians, field metrics, Firefox/WebKit, full screen-reader review, manual 200% text/400% zoom checks, throttled first-paint theme-flash review, fresh `npm ci` reproducibility and hosted Cloudflare verification have not been performed. They remain in the full-site verification backlog.
- No remote Cloudflare resource was created or modified. Local routing tests do not prove a future hosted deployment works.

Owner review of this concrete slice precedes the remaining implementation, as specified in `START.md`.

## Homepage experience revision — 8 December 2026

Owner requested removal of the hero View work button and inclusion of work experience. Added Ant International and Huawei from SPEC, with role, dates, Kuala Lumpur location and three concise responsibility bullets each. Added a working Experience anchor in the header; retained the header Work link.

`npm run lint`, `npm run typecheck`, `npm run build` and the existing Chromium Playwright suite passed (15 tests, 18.5 seconds). The navigation smoke test now exercises Experience. Light/dark accessibility and responsive checks remain green at all five widths. Homepage desktop/mobile screenshots were regenerated and all four were visually inspected. The local Wrangler preview serves the revised export. No dependencies or system software changed.

## Plain wording and scroll heading revision — 8 December 2026

Changed section order to Working experience, Personal projects, Contact information; header links follow the same order. Removed the suggested slogan, promotional section copy and footer tagline. The shorter introduction uses the existing verified experience.

Added a small client component that changes the hero field every 60px over the first 180px of normal scrolling, reversing on upward scroll. It uses a 180ms fade/vertical transition and reserves the tallest label's space. No scroll locking, pinned full-screen section or animation dependency. Reduced-motion and no-JavaScript modes show all four fields as a static list; screen readers receive a stable heading.

Lint, typecheck and production build pass. Playwright: 17 passed in 24.2 seconds, including two new scroll tests at 375/1440px that verify label changes in both directions, constant heading height and on-screen visibility. Existing five-width/two-theme accessibility and layout checks pass; reduced-motion and no-JavaScript static-list behavior is checked. Refreshed all page captures and added `hero-{1,2,3}-{375,1440}.png` label captures. Visually inspected the desktop light/mobile dark homepage and cloud/AI/fullstack heading samples. No dependencies or system software changed; no deployment occurred.
