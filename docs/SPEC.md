# Portfolio — Product requirements

Status: Phase 1 revision 2, ready for owner review
Owner: Terasit Leong Zhu Yau
Source: owner-provided December 2026 resume and confirmed portfolio preferences, including owner-supplied homelab and Linux hobbies.

## 1. Purpose
Build a personal engineering portfolio that is visually refined, functional and restrained. A recruiter should understand the owner's role, experience and strengths quickly; an engineer should be able to explore the evidence behind the work. Position the owner as a multidisciplinary Software Engineer with strengths in backend systems, cloud infrastructure and AI engineering, not as a specialist in only one of these areas.

Suggested headline: **Building reliable systems and practical software.**
Suggested introduction: I'm a software engineer with experience in fintech backend systems, cloud infrastructure and AI engineering. I enjoy building software that solves real-world problems, from distributed services to intelligent applications.

## 2. Scope and constraints
- Next.js App Router, TypeScript strict mode, Tailwind CSS; use the current stable compatible releases and lock dependencies. Use npm unless the owner chooses otherwise.
- Static-first: Next.js `output: 'export'`, pre-rendered pages, Cloudflare Workers Static Assets serving `out/`. No database, runtime server, authentication, contact form backend, CMS, chatbot or analytics required for v1. Cloudflare Pages static export is also viable; Workers is the proposed default.
- Light and dark themes with system preference by default and persistent manual override; accessible, responsive layouts; personal portrait included when supplied.
- Hybrid structure: homepage with anchor navigation, project index and dedicated case studies. No blog in v1. Domain is undecided; use a preview URL first and do not invent a canonical production URL.
- No public deployment or remote push without explicit owner authorization. Never modify existing Cloudflare applications.

## 3. Routes and content
| Route | Content |
| --- | --- |
| `/` | Header, hero, selected work, experience, expertise, about (including Beyond the day job), contact, footer |
| `/projects` | All projects, with concise descriptions and status labels only when verified |
| `/projects/tournament-registration` | Sports Tournament Registration System |
| `/projects/bout-chart-generation` | Bout Chart Generation System |
| `/projects/court-booking` | Court Booking System Demo |
| `/projects/llm-agent-harness` | LLM Agent Harness |
| custom 404 | Useful message and home/projects links |

Homepage anchors: `#work`, `#experience`, `#skills`, `#about`, `#contact`. Header includes name/home, Work, Experience, About, theme toggle; GitHub and resume links where appropriate. Footer includes contact and social links. Mobile navigation must remain usable with keyboard and screen reader.

## 4. Source-grounded content inventory
### Featured projects (four, in order)
1. Sports Tournament Registration System — built athlete registration for local clubs and coaches; reuses player profiles across tournaments; automatically generates elimination bout charts; separated registration, roster storage and bout-chart generation services; authentication and production security are stated in the resume. Demo: https://otms-registration-spike.zhuyau0221.workers.dev/
2. Bout Chart Generation System — elimination-style charts with a constraint-based scheduler for bout order across rings, categories, rest requirements and limited equipment; live ring/court progress with CDN caching and revalidation to reduce backend requests and infrastructure costs. Demo: https://otms-bout-chart-spike.zhuyau0221.workers.dev/
3. Court Booking System Demo — Go backend, live availability, server-side pricing and transaction-based concurrency control to prevent double bookings. Demo: https://courtflow-demo.vercel.app/
4. LLM Agent Harness (personal project) — conversation state management, multi-step execution loops, tool/function calling, input/output schemas and execution adapters connecting model decisions to application operations. No demo or repository supplied; omit absent links.

The tournament systems are related but keep their pages separate unless the owner confirms the relationship and wants to merge them. Demo links are from the resume, not independently tested. Do not imply public source code exists. Only Go (court booking) is explicitly assigned as a programming language to a featured project; obtain the remaining project stacks from code or owner confirmation.

### Case study structure
Title, short summary, role/context, problem, solution, architecture or flow, key engineering decisions and trade-offs, results/limitations, links, related projects. Only render sections with verified content. Mark missing detail privately in the content backlog, not as filler on the public site. Do not invent metrics, user counts, team sizes, dates, technology assignments or outcomes. Screenshots must come from actual projects; diagrams must be verified by owner/source code and be accessible. Optional links: live demo, repo, article. External demos should open reliably; a missing link is omitted, never a dead button.

### Experience
- Ant International — Java Backend Engineer, Kuala Lumpur, Sep 2025–Sep 2026. Fintech payments/accounting on distributed Java microservices; multi-phase order cancellation, idempotent API contracts and cross-team integration; scheduled file generation/SFTP upload with retry and monitoring; sharding and asynchronous messaging; reusable AI-assisted coding skills and OpenSpec; internal hackathon miniAlipay prototype with tool-calling chatbot. Keep employer details at resume-level abstraction; do not show internal code, screenshots, endpoints, proprietary designs or confidential data.
- Huawei — Site Reliability Engineer, Kuala Lumpur, Sep 2024–Sep 2025. Cloud operations and incident diagnosis across OSI layers; Terraform provisioning for compute/storage/networking/IAM and CI/CD; Prometheus/Grafana monitoring; Kubernetes autoscaling, resource optimization and chaos engineering. Consolidate duplicate Kubernetes bullets without changing meaning.
- University of Nottingham — Bachelor of Computer Science (Honours), July 2024, 2:1. GPA is optional, and only the resume's stated `> 3.3` may be used if included.

### Expertise
- Backend: Java, Go, Python, MySQL, PostgreSQL; distributed services, API design, transaction safety.
- Cloud/reliability: Linux, Docker, Kubernetes, Terraform, Git, Bash, SSH, networking, CI/CD, Prometheus/Grafana.
- AI engineering: LLM integration, prompt engineering, tool calling, agent harnesses, orchestration/state management, RAG, embeddings, vector databases, semantic search.
- Application development: TypeScript, Next.js, HTML, CSS.
- Development workflows: Claude Code, Codex, OpenCode, OpenSpec (secondary, not the headline skills).
- Languages (optional about content): English and Mandarin native, Malay advanced, Thai conversational, as stated in resume.

### Beyond the day job (homepage About subsection)
Include four compact personal-interest entries, not additional formal projects or case-study routes. Use first-person copy and the owner-confirmed facts below:
- Homelab & self-hosting: I run my own NAS and home media server.
- Media automation: I've written automation to organize my personal collection of movies and TV shows that I own.
- Local AI: I host a local LLM for personal assistant use.
- Linux daily driver: Linux is my everyday operating system, not just something I SSH into at work.
Suggested intro: Technology is as much a hobby for me as it is a profession. I enjoy building, self-hosting and automating things that make my everyday life a little better.
Keep the tone conversational and concise, with enough specificity to invite technical interview questions. Do not invent hardware, NAS software, Linux distribution, media tooling, model names, inference stack, network topology, metrics or automation implementation details. No home IP addresses, hostnames, credentials, private service links, library contents or other sensitive infrastructure details. Optional verified technical detail may be added later with owner approval. Exclude the old university ML project from all public pages, navigation, project lists, data, and metadata; do not substitute a new formal project for it.

### About and contact
Brief human profile including University of Nottingham, university Taekwondo coaching (Sep 2022–Jun 2023), SUKIPT 2022 Kyorugi Under-58kg bronze medal, and the Beyond the day job subsection. Do not assert a connection between sports background and project motivation without owner confirmation. No claim about current employer, job-seeking or availability unless confirmed.
GitHub: https://github.com/dilutedbrainjuice
LinkedIn: https://www.linkedin.com/in/terasit-leong-zhu-yau-9155b2238/
Use resume email only after owner confirms public contact preference; use mailto, not a form. Publish an owner-approved sanitized PDF resume without phone number or unwanted metadata; never copy the original private resume to public assets or commit it. Portrait must be owner-supplied/approved, not generated or scraped.

## 5. Functional acceptance criteria
- All routes build statically and work on direct navigation and refresh, including nested case-study routes and a real 404.
- Homepage provides working navigation to work, experience, about and contact; project cards link to real case studies; all available demo/social links are valid at review time. No unverified placeholder URLs or lorem ipsum.
- Exactly four featured projects and four case-study routes; the About section includes the four owner-confirmed hobby entries, with no invented implementation details or private infrastructure exposure.
- Theme follows OS initially, saves explicit choice, has accessible label and avoids visible theme flash. Content remains readable without JavaScript, aside from enhanced controls.
- Layout works at 320, 375, 768, 1024, 1440 CSS px with no horizontal overflow; keyboard navigation, focus, skip link, semantic landmarks, heading hierarchy, accessible contrast, reduced motion; meaningful images have alt text.
- Unique title and description per page, Open Graph metadata, favicon; sitemap/canonical URLs only once final base URL is known (preview indexing policy decided before publish).
- Performance targets: mobile Lighthouse performance >= 90, accessibility >= 95, best practices >= 95, SEO >= 95, measured on production build, three runs with median reported; targets not guarantees. Aim for LCP <= 2.5s and CLS <= 0.1 in testing; no claim about field metrics without data. Record test conditions and exceptions.
- `npm run lint`, typecheck, production build, and Playwright smoke tests pass; include both themes, nav, detail routes, mobile and 404. Verify local static serving and Cloudflare preview before publishing.
- No credentials, tokens, original resume or internal company material in repository or build output. README documents setup, content updates, build, preview and deployment. Do not announce deploy success without verification.

## 6. Launch backlog / owner inputs
Required before public release: professional portrait; public contact email and sanitized resume approval; actual project screenshots; verified details, stacks, links, status and trade-offs; project visibility/permissions; check branding and all claims. A domain is optional; a workers.dev preview is sufficient for review. Confirm if actively seeking work before adding availability wording. A first implementation may use a neutral portrait placeholder only in local preview and omit unavailable assets until supplied.

## 7. Technical references
- Next.js static export: https://nextjs.org/docs/app/guides/static-exports
- Cloudflare static assets: https://developers.cloudflare.com/workers/static-assets/
- Cloudflare SSG/404 routing: https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/
- Cloudflare Pages static Next.js alternative: https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/
