# Terasit's portfolio

Next.js App Router, strict TypeScript and Tailwind CSS, exported to static files for Cloudflare Workers Static Assets. No application backend or runtime Worker script.

## Current review slice

Homepage with a static four-line development-area heading, working experience followed by four personal project summaries, persistent sun/moon light/dark toggle, one tournament-registration case study, contact information and custom 404. This is a local design preview, not release-ready. The portrait is an explicitly labeled placeholder; the remaining case studies, project index, expertise and About/interests sections are deferred to the next review increment. Missing public assets and content approvals remain in `docs/TASKS.md`.

## Local setup

Use Node 22.12+ (verified with 22.23.1) and npm (verified with 10.9.8).

```bash
npm ci
npm run dev
```

Open the localhost URL printed by Next.js. `dev` and `build` use Next.js's built-in Webpack option because this agent environment blocks a local port used internally by Turbopack. No separate Webpack installation is needed.

ESLint is pinned to 9.39.5: ESLint 10 conflicts with transitive lint plugins in the selected Next.js config. npm warns that ESLint 9 is deprecated. Revisit this pin when those plugins support ESLint 10; do not bypass peer checks with `--force` or `--legacy-peer-deps`.

## Content and design

- The hero shows all four fields as static lines. The theme icon switches between light and dark and persists the choice.
- Edit approved profile/social copy in `src/content/site.ts`.
- Edit resume-grounded work history in `src/content/experience.ts`.
- Edit the four ordered projects in `src/content/projects.ts`. Optional links are omitted when unavailable. A project with verified `sections` gets a statically generated case-study route and card link; this slice enables only tournament registration.
- Edit semantic theme colors, typography and layout rules in `src/app/globals.css`. The preview uses a neutral system sans-serif; a licensed local Geist font can be added during design refinement.
- Add only owner-approved, optimized public assets. Never add original resume/portrait files, credentials, private infrastructure information or internal employer material.
- When the portrait arrives, replace the preview placeholder with an approved WebP/AVIF derivative, explicit dimensions and meaningful alt text. Public resume/email links remain absent until approved.

## Checks and production preview

```bash
npm run lint
npm run typecheck
npm run build
npm run preview
```

The export is `out/`. Wrangler serves it locally at `http://127.0.0.1:8787`; it does not publish the site. Stop with Ctrl+C. Never use `next start` to serve this static export.

Playwright starts its own local Wrangler preview when that port is free. Run after building:

```bash
# Use an existing Chromium executable; no browser installation required.
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium-browser npm run test:e2e
```

On another machine, set that variable to your Chromium path. If Playwright's Chromium is already installed, `npm run test:e2e` works without the variable. Otherwise browser installation is a separate, explicit setup step (`npx playwright install chromium`), not part of tests or builds. Do not install system dependencies automatically.

Tests cover light/dark layouts at 320/375/768/1024/1440px, automated accessibility, theme persistence/OS changes/storage denial, no-JavaScript content, navigation, direct route refresh and 404 status. Full-page preview captures are written to ignored `artifacts/screenshots/`. Results and manual review limits are recorded in `docs/verification.md`.

## Static routing and deployment

Next.js exports directory-style routes (`trailingSlash: true`), such as `out/projects/tournament-registration/index.html`. `wrangler.jsonc` serves `out/` with `auto-trailing-slash` HTML handling and `404-page` fallback to `out/404.html`. There is no SPA fallback. Unknown paths return HTTP 404.

The current Worker name is a local-preview proposal, not an approved remote target. Before any upload, obtain owner approval of the target account/name, content, images, indexing policy and deployment itself. Do not modify an existing Cloudflare application. Preview metadata currently sets `noindex, nofollow`; canonical/sitemap/base URLs are intentionally absent until a URL is approved. Noindex is not access control.

After explicit authorization and target configuration, the manual deployment sequence is:

```bash
npm run lint
npm run typecheck
npm run build
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/usr/bin/chromium-browser npm run test:e2e
npx wrangler deploy
```

That last command uploads to Cloudflare; it has not been run. Verify the actual hosted URL, nested route refreshes, asset loading, redirects and 404 HTTP status after an authorized deployment. A local preview does not establish hosted behavior.
