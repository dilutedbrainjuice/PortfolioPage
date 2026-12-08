# Repository instructions for coding agents

## Project context
Personal portfolio for Terasit Leong Zhu Yau. Read `docs/SPEC.md` and `docs/DESIGN.md` before changes. Explicit owner decisions override proposed defaults; surface conflicts instead of silently changing requirements.

## Workflow
- Owner preference: use the installed Chisle skill only during code work and deactivate it afterward.
- Stop and report actual Git/dependency failures. For sandbox-only environment restrictions, the owner permits running project commands outside the sandbox; do not install/remove system software or alter other tools/projects.
- Start with a short implementation plan and inspect repository state. For the first task, create `docs/TASKS.md` with ordered, testable work items and report assumptions. Do not implement until the owner approves that plan if the prompt requests planning only.
- Preserve existing files and user changes. Keep commits/diffs small, maintainable, and reviewable; no unrelated refactors.
- Next.js App Router, TypeScript strict, Tailwind, npm lockfile. Prefer server-rendered/static components with minimal client components (theme/menu). Use static export (`output: 'export'`), `generateStaticParams` for project slugs and compatible images. No runtime APIs or extra infrastructure in v1.
- Centralize typed content and theme tokens; avoid duplication and excessive dependencies. Use Markdown/MDX only if justified; typed data is sufficient for initial project content.
- Scope: exactly four featured project case studies. Include the owner-confirmed homelab, owned-media automation, local LLM and daily Linux hobbies in the About section, not as formal projects. Do not expose private homelab infrastructure or invent its technology stack. The older university ML project is out of scope.
- Never invent project details, claims, metrics, links, images, job availability or employer information. Keep unverified content in private task notes, omit it from public pages. Do not make public claims about internal employers beyond the approved resume.
- Keep private resume, portrait originals, personal information, secrets, and production credentials out of commits/builds unless assets are explicitly approved for public use. Do not access other projects or accounts. No automatic git push, deployment, new billable service, or change to existing Cloudflare resources without owner approval.
- Accessibility and responsive behavior are requirements. Avoid flashy effects and generic templates; follow design tokens. Test both themes, route refreshes, navigation, mobile widths and custom 404.
- Configure and run lint, typecheck, production build and Playwright smoke tests. Report commands, results and any skipped tests or limitations. Capture actual preview screenshots for owner review. Never claim a test or deployment was performed unless it was.
- Document local setup, content editing, static export, Wrangler preview and deployment in README. Use Workers Static Assets serving `out/`, with HTML routing that matches emitted files and `404.html`. Do not deploy until instructed.

## Definition of done
A feature is done when its scope matches the spec, the relevant checks pass, the content is grounded, and known limitations are reported. Missing inputs remain explicit in `docs/TASKS.md`. Design review and content approval precede public release.
