# Portfolio — Design direction

Status: Phase 1 proposal for owner review. Design choices below are defaults, not pre-approved visual assets.

## Owner revisions (8 December 2026)

The owner replaced the proposed hero slogan with scroll-responsive Backend development / Cloud infrastructure / AI development / Fullstack development text. Use a restrained fade/vertical transition, natural scrolling, stable layout and a static reduced-motion/no-JavaScript fallback. Working experience comes first, Personal projects second, then Contact information. Use those plain section labels, remove promotional headings/taglines and omit the View work hero button. These decisions override the corresponding initial defaults below.

## 1. Concept
**Quiet confidence / editorial engineering.** Typography-led, organized, visually balanced, restrained accent color and real evidence of work. A professional profile with the readability of a good technical publication, rather than a flashy landing page or a résumé pasted into HTML. No excessive animation, gradient blobs, 3D effects, fake terminal typing, skill meters or decorative dashboard clutter.

## 2. Visual tokens
Use CSS semantic variables for all colors, then map to Tailwind utilities. These are starting values; validate contrast for each actual foreground/background pairing in both themes.

| Token | Light | Dark |
| --- | --- | --- |
| background | #FAFAF8 | #121416 |
| surface | #FFFFFF | #1B1E21 |
| text | #202321 | #F1F3F1 |
| muted | #5B6560 | #A5AEA9 |
| border | #DDE2DD | #343C38 |
| accent / link | #28664F | #8FD2B4 |
| accent-on-fill | #FFFFFF | #12251D |

Use accent sparingly: links, focus rings, primary CTA, small highlights. Do not use border color as text. Interactive boundaries must have adequate contrast; strengthen borders where needed.

Typography: Geist Sans (or a comparable neutral sans), Geist Mono only for technical labels/code. Self-host font assets where possible, use fallback system fonts. Hero heading clamp roughly 38–64px, section headings 26–36px, card titles 18–22px, body 16–18px, metadata >= 13–14px. Body line-height 1.55–1.75; comfortable article measure about 65–75 characters. No excessive letter spacing.

Layout: max content width 1120px, case-study text 720–780px, gutters 20px mobile / 32px tablet / 48px desktop, 8px-based spacing with 4px fine increments. Section padding 56–96px responsive. Cards 8–12px radius, subtle 1px borders, minimal shadows. Use dividers and whitespace instead of boxing everything.

## 3. Homepage anatomy
1. Header: wordmark/name, Work, Experience, About, theme switch. Compact, accessible mobile menu if needed; do not obscure anchor targets.
2. Hero: short professional identifier, full name, suggested headline, brief intro, primary View work CTA and secondary GitHub/resume. Portrait on right, approximately 240–300px on desktop, smaller on mobile; one image, clean natural crop. No decorative fake headshot. On small screens stack portrait and copy without pushing all important content below fold; prefer copy first. No full-viewport hero.
3. Selected work: 2x2 desktop grid; single column mobile. Real application image or verified system diagram per project; consistent image aspect ratio about 16:10. Project name, problem/benefit one-liner, 2–4 relevant tags, case-study link and live demo if available. Do not nest interactive links. Keep absent screenshots omitted or use a clearly abstract local-preview placeholder.
4. Experience: simple chronological list with company, role, dates, two or three concise bullets, not logo-heavy or animated. Ant International then Huawei.
5. Expertise: grouped text or compact tags by backend, cloud, AI, application development. No rating bars or fabricated levels of mastery.
6. About: short narrative, education, coaching/athletic detail and languages if desired. Include a subsection titled “Beyond the day job” with four concise entries: Homelab & self-hosting, Media automation, Local AI, Linux daily driver. Use small Lucide icons or simple text labels, a two-column desktop layout and one column on mobile; favor light dividers or subtle borders over heavy cards. Keep the visual hierarchy below featured work and experience. No project CTAs or fabricated technical details. Taekwondo can appear as a short separate personal note. Avoid repeating hero content. Use a personal voice without invented motives.
7. Contact/footer: calm invitation, email if approved, GitHub, LinkedIn, approved resume. Avoid adding job availability claims without confirmation.

## 4. Project index and case-study templates
Project index follows homepage card system, includes all four projects; no filters required for four entries. Case study starts with back link, project title, one-line context, relevant verified metadata and links. Real screenshot/diagram can be full content width, followed by article layout with problem, solution, engineering decisions, trade-offs and outcome/limitations where supported. Use a compact summary for recruiter scanning, meaningful headings for technical reading. Add next/related project navigation. No generic mock charts, unverified system architecture or imaginary KPIs. For projects with sparse source material, use a shorter truthful case study, not fabricated depth.

## 5. Interaction
- Light/dark: default to system, allow explicit toggle and persist preference; visible keyboard focus and accessible labels. Verify no initial theme flash and contrast in both modes.
- Hover/focus: subtle underline, border or color changes. Transition 120–180ms if useful; no layout shifts or essential content on hover. Respect prefers-reduced-motion. No scroll-jacking or reveal animations that hide content.
- External links: recognizable text/arrow only where helpful; if new tab, indicate and use appropriate rel. Download resume only when approved asset exists. Avoid dead CTA placeholders in public build.
- Use semantic HTML, accessible landmarks, skip link, 44px preferred touch targets, WCAG 2.2 AA target and focus states. Avoid clickable divs.

## 6. Image and content direction
Professional portrait: owner-supplied, natural light, simple background, no forced corporate styling; request consent and remove EXIF location metadata. Use an optimized WebP/AVIF with explicit dimensions and responsive sizes. For project images use actual screenshots with synthetic/approved data and redact personal or proprietary information. Next.js default runtime image optimization is not available in static export; use pre-optimized assets and unoptimized/custom loader image behavior as appropriate. No stock imagery needed. Use diagrams only after architecture verification. All screenshots and portrait are pending.

## 7. Responsive and review deliverables
Produce screenshots of homepage in light/dark at desktop (1440px) and mobile (375px), plus a sample case study at both widths. Check 320/768/1024 widths, keyboard flow, reduced motion, text zoom, image loading and theme persistence. Owner reviews visual design and actual content before deployment. Record any missing assets or departures from spec.
