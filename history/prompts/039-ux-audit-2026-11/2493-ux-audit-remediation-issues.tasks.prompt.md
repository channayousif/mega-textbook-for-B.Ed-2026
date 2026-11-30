---
id: 2493
title: UX audit remediation plan and 26 tracked issues
stage: tasks
date: 2026-11-30
surface: cli
model: qwen4-max
feature: 039-ux-audit-2026-11
branch: 039-ux-audit-2026-11
user: qwen-code session (owner)
command: node scripts/issue-sync.mjs --create specs/039-ux-audit-2026-11/tasks.md
labels: [ux, audit, ops, board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: null
  adr: null
  pr: 1013
files:
  - specs/039-ux-audit-2026-11/spec.md
  - specs/039-ux-audit-2026-11/plan.md
  - specs/039-ux-audit-2026-11/tasks.md
tests:
  - node scripts/issue-sync.mjs --create specs/039-ux-audit-2026-11/tasks.md --dry-run (26 tasks, correct labels and milestones)
  - node scripts/issue-sync.mjs --create specs/039-ux-audit-2026-11/tasks.md (issues #987-#1012, numbers written back)
  - node scripts/issue-sync.mjs (zero drift lines for 039; the 22 reported are pre-existing in 029, 032, 034, 038)
  - scripts/heavy.sh npm test -- tests/unit/issue-sync.test.mjs (4 pass, 0 fail)
  - parseTasks over the new tasks.md (26 tasks, 0 incomplete, 6 owner-blocked)
  - manual U+2014/2015/2E3A/2E3B scan of spec.md, plan.md, tasks.md (0 in authored prose)
---

## Prompt

> here is the ui/ux audit of the project, plan fix and create issues with taskstoissues skill, it is easier to track un resolved issues:

The audit was handed over as a clipboard paste. It is preserved verbatim below, including its own
punctuation, because it is the source evidence for every task; the repository's zero-em-dash rule
governs authored prose, not a quoted external document.

```text
textbook.com.pk — Comprehensive UI/UX Audit & Action Plan
Prepared by: UX Researcher (heuristic evaluation + live technical audit)
Date: 30 November 2026
Method: Live crawl of 11 page types · rendered screenshots at 1440px desktop and 360px mobile (Chromium) · in-browser accessibility & performance instrumentation · slow-3G network emulation · WCAG contrast computation · full-page visual review

Scope note: This is an expert heuristic + technical audit of the live site, not a moderated usability study with participants. Findings marked [verified] were measured directly on the live site. Section 7 proposes the participant research needed to confirm behavioral impact.

1. Executive Summary
textbook.com.pk is a bilingual (English/Urdu) teacher-education platform (B.Ed, ADE, STEDA teaching licence) built on Docusaurus v3, serving static content plus a signed-in LMS (/app/). It is, overall, a well above-average educational site — genuinely mobile-first reading pages, real RTL Urdu support, strong accessibility fundamentals, and honest content-quality signaling.

Overall heuristic score: 7.4 / 10

Dimension	Score	Verdict
Content design & pedagogy	9/10	Excellent learning cycle, Bloom's-tagged self-checks
Mobile reading experience	8.5/10	Light pages (~100KB), adjustable text, dyslexia font
Accessibility fundamentals	8/10	Alt text, labels, focus styles, reduced-motion all present
Bilingual / RTL implementation	7.5/10	Real Nastaliq + hreflang; header not mirrored
Homepage conversion design	6/10	CTA overload, audience-not-benefit headline, banner occlusion
Performance (marketing pages)	5/10	1.1–1.3MB home; Urdu home 1.75s FCP
Search	3/10	49MB index (12.5MB gzipped) downloaded client-side; ~5s to first result on fast network
Signup / trust UX	5.5/10	No password visibility, no policy hint, no terms consent
The single biggest defect: site search ships a 49.2MB raw / 12.5MB compressed JSON index to every visitor's browser [verified]. First result appeared after 4.86s on a fast connection [verified]; on the site's core audience (budget Android phones on mobile data in Sindh) this is effectively a broken feature. Everything else is polish by comparison.

2. What Was Tested [all verified]
Page	Desktop FCP	Mobile FCP	Transfer	Notes
Homepage (EN)	1,168ms	1,072ms	~1.1–1.3MB	46 requests
Homepage (UR)	1,752ms	760ms	~0.95–1.1MB	+250KB Urdu fonts
Topic reading page	324ms	316ms	~101–108KB	Excellent
Course catalogue (/intro/)	376ms	—	22KB	Excellent
Signup (/app/signup/)	348ms	284ms	4KB	Shell only, app hydrates
Slow-3G home (200KB/s, 150ms RTT)	—	5.0s to DOM-ready	—	vs 0.4s for topic page
Also tested: mobile hamburger drawer, search interaction, self-check widgets, flashcards, 404 page, robots.txt/sitemap architecture, partner-logo strip, sticky banner behavior, contact page, teacher/student guides.

3. Strengths (keep and build on these)
S1. Genuinely mobile-first reading experience — the core product is right
Topic pages transfer only ~100KB and reach first paint in ~320ms [verified] — outstanding for mobile-data users.
Fixed bottom reading bar (Previous / Contents / Text & display / Next), reading-progress indicator, dropdown breadcrumbs, "On this page" TOC.
"Text & display" panel: adjustable text size, high contrast, dark mode, and an OpenDyslexic font option — rare and commendable inclusive design.
Print/Save-as-PDF per topic; figures load thumbnails with explicit "View full size" (data-conscious).
S2. Real bilingual implementation, not a token translation
Proper lang="ur" + dir="rtl", genuine Noto Nastaliq Urdu rendering, correct RTL hero/footer mirroring, correct arrow direction, hreflang en/ur/x-default, and a sitemap-index that deliberately exposes the Urdu corpus [verified] — thoughtful SEO engineering.
Honest per-page translation status ("Urdu added unit by unit; pages say when a translation is on the way").
S3. Excellent content design & pedagogy
Every topic follows a consistent cycle: real classroom situation → explanation → activity → check your understanding → summary → self-assessment checklist → practicum task → summative task → further reading [verified].
Self-check questions carry Bloom's taxonomy tags (Remember/Understand/Apply), private answer-notes stored on-device, flashcards with shuffle, "Give feedback" on every page.
Culturally grounded illustrations (Pakistani classrooms, local dress, village scenes) — strong audience fit.
S4. Strong accessibility fundamentals [verified]
0 images missing alt across all pages (64 on home); 0 unlabeled visible inputs; 0 empty links/buttons; single H1, no heading-level skips; skip-to-content link; 38 :focus-visible rules; prefers-reduced-motion respected; marquee Pause buttons with aria-pressed; measured contrast passes AA (orange-on-teal 5.36:1, white-on-teal 11.7:1).
S5. Trust & transparency architecture
"Clear about what has been checked" section; review status shown per page; sources listed; HEC scheme alignment; free-to-read with no account; institutional partner strip (HEC, University of Sindh, STEDA, Govt of Sindh…); real contact details (email, phone, physical address at GEC Badin).
Helpful, recovery-oriented 404 page with links back to reading [verified].
S6. Sound technical hygiene
Cloudflare + HTTP/2/3, gzip, hashed immutable assets, lazy-loading on 61/64 images, zero console errors [verified], correct canonical/OG/Twitter cards, sensible robots.txt (app pages excluded as thin content).
4. Weaknesses (evidence-based, prioritized)
🔴 W1 — CRITICAL: Search is unusable on the target audience's devices
Evidence [verified]: typing "profession" downloaded search-index.json = 49,229,071 bytes raw / 12,508,497 bytes gzipped (22,973 documents; one chunk's serialized index alone is 37.6MB). First suggestion rendered after 4.86s on a fast datacenter connection; at 1.5Mbps mobile data the download alone takes ~67 seconds. During the wait the UI shows only a small spinner — most users will conclude search is broken.
Impact: Search is the primary wayfinding tool for a 1,078-page corpus. Students looking for one syllabus objective will bounce to Google instead. This also burns users' paid mobile data — a trust issue for a free public-education platform.
Fix direction: server-side search API (e.g., Typesense/Meilisearch/Algolia, or a Cloudflare Worker over a sharded index), or at minimum shard the index per-course and fetch lazily + preload a lightweight title-only index (~200KB content-index.json already exists).

🔴 W2 — HIGH: Sticky "Get a free account" banner occludes content; no layout compensation
Evidence [verified]: body padding-bottom: 0px while a fixed bottom banner renders. At 360×800 it overlaps the hero's trust bullets and secondary CTA; at the page end it covers the partner-logo strip almost entirely (screenshot: only the top few pixels of HEC/STEDA logos visible until the banner is dismissed). On short viewports it collides with the primary CTA zone.
Impact: The site's strongest trust signals (institutional endorsements) are hidden by an account nag; on mobile the fold is not safe.
Fix: reserve space (scroll-padding/padding-bottom = banner height), or make the banner inline on first paint / appear only after scroll intent, and never render it over the final footer band.

🔴 W3 — HIGH: Primary CTA overflows the viewport on 360px phones
Evidence [verified]: "Explore the course catalogue →" button geometry: left=18px, right=380px on a 360px viewport (width 362px). The pill's right cap is clipped off-screen. A second instance (final CTA section) is 410px wide, right=450px.
Impact: The single most important button on the site looks broken on the most common budget-Android width. (Page itself doesn't h-scroll — the overflow is clipped, so it reads as a rendering bug.)
Fix: max-width: 100%, allow label wrap or shorten label ("Browse courses"), test at 320/360/390px.

🟠 W4 — Homepage asks for four different actions in one viewport
Evidence [verified]: header "Start reading", hero "Explore the course catalogue", hero "Read a sample topic", sticky banner "Sign up free" + "Sign in" — five competing CTAs above/near the fold; "free/no sign-up" message repeated in 5 places; catalogue CTA appears 3×.
Impact: Decision friction; the lowest-friction highest-value action (read a sample topic — no account) is visually demoted below the catalogue button.
Fix: one primary action per viewport. Recommended hero hierarchy: primary = "Read a sample topic" (instant value), secondary = catalogue; move account prompts to post-value moments.

🟠 W5 — Headline states the audience, not the benefit; insider codes surface too early
Evidence: H1 = "Platform for current & future teachers and teacher educators, in English and اردو" (4 lines on mobile). Immediately below the hero, a two-row changelog ticker shows raw codes (EFMP-302, GQUR-301, GSOS-301) before a first-time visitor knows what the site offers. "Find your path" audience segmentation arrives only after ticker + video reels.
Fix: benefit-led headline (e.g., "Free B.Ed & teaching-licence study material — in English and اردو"); move the changelog ticker below the audience section or into a "What's new" page; put audience paths directly under the hero.

🟠 W6 — Signup form lacks feedback & trust affordances
Evidence [verified]: password field has minlength=8 but no visible policy hint, no strength meter, no visibility (eye) toggle, no confirm field; no Terms/Privacy consent line near submit (privacy page exists in footer only); Google SSO button has no "G" logo, no "or" divider, and pale styling that reads as disabled; role radios (Student/Teacher) have no explanation of consequences; no inline validation visible pre-submit.
Impact: masked-entry typos on mobile keyboards → failed signups; consent gap is also a compliance risk (users include minors in Grades 9–12 scope).
Fix: add eye toggle + "8+ characters" helper, "By creating an account you agree to Terms & Privacy" line, branded Google button + divider, one-line role explanations.

🟠 W7 — Marketing pages are heavy relative to the (excellent) reading pages
Evidence [verified]: home = ~1.1–1.3MB transfer, FCP 1.07–1.17s on fast network, 5.0s DOM-ready on emulated slow-3G; Urdu home adds ~250KB of fonts (Nastaliq 159KB + Naskh 94KB woff2) and reaches 1.75s FCP desktop. main.js bundle is 1.08MB raw. Only analytics domains are preconnected; no font preloads.
Fix: preload the two critical fonts (Nunito latin variable 39KB; Nastaliq only on /ur/), subset/compress hero illustration, code-split homepage widgets (ticker/reels/carousels), defer below-fold JS. Target: home < 400KB, FCP < 1.5s on slow-3G.

🟡 W8 — RTL implementation is 90% done
Evidence [verified via screenshots]: hero/footer correctly mirrored, but the header keeps LTR arrangement (logo left, utilities right) on /ur/; language-toggle selected-state orientation inconsistent between header and topic card; Urdu body Nastaliq line-height tight for the script's deep stacks; search placeholder remains English "Search" on Urdu pages.
Fix: mirror navbar in RTL, unify toggle component, increase Urdu body line-height (~2.0+ for Nastaliq), localize search placeholder/aria labels.

🟡 W9 — Self-check interaction is ambiguous
Evidence [verified]: "▶ Write your answer" disclosure opens a private notes textarea — but the triangle affordance suggests revealing a model answer. No model answer/rubric is exposed to the reader; no legend for Bloom's tag colors; relationship between "Check your understanding", "Self-assessment checklist" and "Summative task" is not signposted.
Fix: split affordances: "Write your answer" (input) vs "See guidance/model answer" (reveal, where pedagogically allowed); add a one-line legend; label the assessment ladder.

🟡 W10 — Small but compounding issues
Tap targets: 14–35 visible elements < 24px on topic pages (breadcrumbs carets, TOC links, inline controls) [verified]. WCAG 2.2 AA target size is 24px; ideal 44px.
Tiny text: 18 nodes < 14px on desktop topic page (metadata, badges) [verified].
Partner logos: render at 48px height — seals illegible, micro-text unreadable; duplicated marquee set has empty alt (acceptable for aria-hidden duplicates, but verify they're actually hidden from AT) [verified].
Mobile drawer: search not reachable inside the open drawer; "Start reading" styled identically to plain links; Urdu toggle rendered as tofu boxes in one capture (font not yet applied in sidebar — verify font-family inheritance for .navbar-sidebar Urdu label) [verified].
Contact page: email is Cloudflare-obfuscated ("[email protected]" in raw HTML) — fine in browser, but there is no contact form, only email/phone; duplicate "How to Reach Us" heading rendered twice [verified].
Scope inconsistency: meta keywords/about mention "Grades 9–12" but no Grade 9–12 content path exists in navigation (25 courses are all teacher-ed) — sets false expectations for school students.
No structured data (JSON-LD) [verified] — missing Course/LearningResource schema is a lost rich-result opportunity for an education site.
Signup meta description is just "Create an account" [verified].
5. Action Plan
Phase 1 — Stop the bleeding (Week 1–2, high impact / low effort)
#	Action	Addresses	Effort	Success metric
1.1	Fix primary CTA overflow at ≤360px (max-width:100%, wrap/shorten label); regression-test 320/360/390	W3	2h	0 clipped CTAs; hero CTA tap-through +measurable
1.2	Reserve layout space for sticky banner; never overlap footer/partner strip; consider showing banner only after 30s or 50% scroll	W2	4h	Partner strip visible without dismissal; banner dismissal rate ↓
1.3	Search hotfix: preload lightweight title index for instant suggestions; fetch full index only on "See all results"; add visible "Loading search… first use may take a moment" state	W1 (interim)	1–2d	First suggestion < 500ms; perceived-broken reports ↓
1.4	Signup: password eye toggle + "at least 8 characters" hint + Terms/Privacy consent line + Google branding/"or" divider	W6	1d	Signup completion rate ↑; validation errors ↓
1.5	Preload Nunito + (on /ur/) Nastaliq; add font-display: swap verification	W7	2h	Home FCP −200–400ms; Urdu FCP < 1.2s fast network
1.6	Enlarge tap targets to ≥24px (breadcrumbs, TOC, inline controls); bump sub-14px metadata to 14px	W10	1d	0 sub-24px interactive elements
Phase 2 — Structural fixes (Week 3–6, high impact / medium effort)
#	Action	Addresses	Effort	Success metric
2.1	Server-side search (Typesense/Meilisearch on a small VM, or Algolia free tier, or Worker + sharded index). Keep client fallback	W1 (permanent)	3–5d	p95 first-result < 300ms on 3G; search usage/session ↑; zero multi-MB downloads
2.2	Homepage CTA consolidation: one primary per viewport; promote "Read a sample topic"; single free-access message	W4	2–3d	Sample-topic → catalogue → signup funnel conversion ↑ (A/B test)
2.3	Benefit-led H1 + move changelog ticker below audience paths; surface "Find your path" directly under hero	W5	2–3d	Time-to-first-content-click ↓; bounce ↓
2.4	Homepage weight budget: code-split ticker/reels/carousels, compress hero art, lazy below-fold JS; target <400KB	W7	3–4d	Slow-3G DOM-ready < 2.5s (from 5.0s)
2.5	Complete RTL: mirror navbar, unify language toggle, Urdu line-height ≥2.0, localize search UI strings	W8	2–3d	Urdu SUS score parity with EN
2.6	Self-check redesign: separate write vs reveal affordances, model-answer/guidance where allowed, Bloom's legend	W9	3–4d	Self-check engagement ↑; answer-note usage ↑
Phase 3 — Growth & polish (Week 7–12, medium impact)
#	Action	Addresses	Effort
3.1	Add JSON-LD Course + LearningResource + FAQPage schema; fix signup meta description	W10	2d
3.2	Partner strip: 60–80px logos, grayscale-normalized, wordmark lockups, slower/static option	W10	1d
3.3	Mobile drawer: include search entry, style primary CTA as button, fix Urdu label font inheritance	W10	1d
3.4	Contact: add simple form (name/email/message) + fix duplicate heading; resolve Grades 9–12 scope claim (either build the path or remove the claim)	W10	2–3d
3.5	Move reviewer recruitment below FAQ / into Teachers section; add social proof near signup (learner counts, college pilots, testimonials)	W4/W5	2d
3.6	Establish continuous monitoring: Lighthouse CI budgets (home <400KB, FCP <1.5s slow-3G), axe-core in CI, real-user monitoring via existing GA4 + web-vitals	all	2d
6. Success Metrics Dashboard
Quantitative (instrument via existing GA4 + web-vitals):

Search: p95 time-to-first-result < 300ms (currently ~4,900ms fast / ~67s+ on 3G); search exit rate ↓ 50%
Performance: home slow-3G DOM-ready < 2.5s (currently 5.0s); home transfer < 400KB (currently ~1.2MB); topic pages keep < 150KB
Funnel: hero CTA click-through +20%; sample-topic → catalogue progression +25%; signup completion +15% (after W6 fixes)
Accessibility: 0 sub-24px tap targets; axe-core 0 critical violations; contrast AA maintained
Engagement: self-check answer-note usage per topic session +30%; Urdu session depth parity with English (currently Urdu home is 60% slower to paint)
Qualitative:

Reduced "search doesn't work" feedback via the on-page Give-feedback widget
Urdu-first users report equal confidence in task completion (post-study SUS)
Teacher pilots report the signup/class-join flow is self-explanatory
7. Recommended Follow-up Research (to validate behaviorally)
This audit establishes what is broken; the studies below establish how much it costs:

Moderated usability test, n=8–10 (5 B.Ed students, 2 licence candidates, 2 teachers; recruit via GEC Badin + University of Sindh; mix of Urdu-first/English-first; budget Android + mobile data). Tasks: (T1) find the topic explaining "profession vs occupation" using search, (T2) read a topic in your stronger language and answer a self-check, (T3) create an account and join a class. Measure completion, time, errors; expect T1 to fail broadly until W1 is fixed — capture it as the baseline.
Unmoderated mobile fold test, n=20 (Maze/Useberry): 5-second test on hero comprehension + first-click test on primary CTA, EN vs UR variants.
A/B test homepage CTA consolidation (W4) and benefit-led headline (W5) once Phase 2 ships; primary metric = catalogue engagement, guardrail = signup rate.
Accessibility pass with assistive tech: NVDA + TalkBack walkthrough of the reading journey and language switch; verify marquee duplicates are aria-hidden and the dyslexia-font toggle announces state.
Longitudinal: track Urdu-corpus completion (150/168 units) against Urdu session retention — translation coverage is a content-UX lever, not just localization.
8. Bottom Line
The product core is genuinely strong: a 100KB topic page that paints in 300ms, adjusts its typography for dyslexic readers, speaks real Nastaliq Urdu, and teaches through a disciplined pedagogical cycle is better than most commercial LMS content. The site's problems are concentrated in the marketing shell and the search infrastructure — a 49MB client-side search index, an occluding sticky banner, a clipped mobile CTA, and an under-specified signup form. Phase 1 (≈1 week of engineering) removes the visible breakage; Phase 2's server-side search is the single highest-ROI investment on the roadmap. Fix those, and the excellent reading experience underneath finally gets the front door it deserves.

All screenshots, measurements, and raw audit data preserved in /tmp/uxaudit/ (audit.json, verify.json, 20+ screenshots).
```

(then, in plan mode, four questions were answered:)

- Where the tasks live: "New feature 035" (corrected to 039, see below)
- Permanent search direction: "Worker + sharded index"
- Issue scope: "All three phases"
- The clipped CTA: "Keep label, fix CSS"

## Response snapshot

**The feature number had to be corrected.** The session's owner checkout sat on `fix/e2e-landing-specs`
(6065b3fc0), where the newest feature is 034, so "035" looked free. On `main` (2db1532d8) features run
to 038: `035-owner-decisions`, `036-second-account-producers`, `037-workers-ai-media`,
`038-content-pack-v2`. The feature is therefore **039**, and the work was done in a fresh worktree
(`/home/a2ahs/wt/ux-audit`, branch `039-ux-audit-2026-11`) off `origin/main`. The branch carries the
numeric prefix because `.specify/scripts/bash/common.sh:75,94` resolves `specs/NNN-*` from it, which
`sp.taskstoissues` step 1 depends on.

**The audit was treated as evidence to verify, not as instructions.** Six of its claims did not
survive contact with the repository, and each correction is recorded in spec.md with `file:line`:

- JSON-LD is not missing. `src/theme/DocItem/Metadata/index.tsx:37-70` already emits
  `LearningResource` with `isPartOf: Course` for course pages and `WebSite` otherwise. The gap is the
  landing page, the FAQ and the catalogue, so T014 targets those instead of re-adding what ships.
- The banner does compensate for its height. `HomeCtaBanner.tsx:51` sets `html[data-cta]` and
  `HomeCtaBanner.module.css:118-123` reserves 76/100/128px by breakpoint. The real defect is that the
  reservation is a fixed guess rather than the measured height, so a wrapped banner at 320-360px can
  exceed it, and a fixed bar occludes mid-viewport by design. T002 asks for a ResizeObserver-driven
  custom property and an explicit decision on mid-viewport behaviour.
- `font-display: swap` and `unicode-range` are already set (`src/css/tokens.css:7-21`). The gap is the
  missing `preload` in `docusaurus.config.ts:208-219` and the homepage weight, so T005 is preloads only.
- The duplicate "How to Reach Us" heading is not in the source: `src/pages/contact.mdx` has one
  `# Contact Us` (line 6) and one `## How to Reach Us` (line 10). T021 requires reproducing it in a
  browser before changing anything, or recording it as not reproducible.
- Grades 9-12 is already labelled "next expansion" (`about.mdx:8,16`) and "planned. No dates yet."
  (`copy.ts:61`). The stale claim is in `themeConfig.metadata` keywords (`docusaurus.config.ts:383`),
  which is what T015 fixes.
- W3 is a regression from a shipped owner request: Feature 034 T011 (#798) lengthened `cta1` to
  "Explore the course catalogue" (`copy.ts:14`). `.ctas` wraps (`landing.module.css:59`) but the button
  does not shrink, and `.wrap` padding is 18px at <=760px (`:207`), leaving 324px at 360px. The owner
  chose to keep the wording, so T001 is a CSS fix with an e2e at 320/360/390 in both locales.

**The search direction carries an architectural consequence the audit does not mention.** ADR-0002
decides "Docusaurus and local search", and Spec 001 FR-006/SC-004 promise offline bilingual search.
A Worker-backed search therefore needs an ADR amendment with the owner's consent and an offline
fallback, which is why T016 is owner-blocked and gates T017-T019. Two further constraints were checked
rather than assumed: Feature 037 only calls Workers AI by REST from the host with a host-local token,
so there is no wrangler pipeline to reuse and the Worker is new infrastructure; and a free-plan Worker
script cannot contain a 12.5MB index, so shards must live as static assets on the current origin
(Cloudflare-cached) with the Worker fetching only what a query needs. The Workers Paid plan stays
forbidden by Feature 037 FR-001, and no new OCI resource is allowed.

**The interim fix has a ready-made source.** `static/content-index.json`, built by
`scripts/build-content-index.mjs` as a prestart hook, already carries `title`, `permalink`,
`course_code`, `unit_no`, `topic_no` and `kind` per record. It is written pretty-printed
(`JSON.stringify(records, null, 2)`), so T003 minifies it and uses it for instant suggestions, fetching
the plugin's full index only on "See all results". There is no swizzled search component in
`src/theme/` today, so T003 adds one.

**Issues were created through the repository's own tool.** `sp.taskstoissues` names a GitHub MCP tool
this session does not have; AGENTS.md names `scripts/issue-sync.mjs --create` as that flow via `gh`,
and it checks the remote before creating anything, which satisfies the command's caution about only
ever creating issues in the remote's repository. Seven labels were missing and were created with the
existing colours (`area:search`, `area:seo`, `area:a11y`, `area:performance`, `area:research`,
`area:auth` at `1D76DB`, `type:fix` at `5319E7`). A dry run printed all 26 tasks with their labels and
milestones before anything was created; the real run made **#987-#1012** and wrote the numbers back.

## Outcome

- ✅ Impact: the audit is now 26 tracked issues across the five existing stage milestones, with
  measurable acceptance criteria, six of them flagged `blocked:owner`. Nothing from the audit is lost,
  including the section 7 research programme, and the board shows what is unresolved. The three
  highest-severity findings (search, banner geometry, clipped CTA) are p1 in Stage 2, and the
  permanent search route is gated on an ADR ruling rather than started blind.
- 🧪 Tests: `parseTasks` reads 26 tasks with zero incomplete metadata; the dry run and the real run
  agree; `node scripts/issue-sync.mjs` reports zero drift for 039 (the 22 it reports are pre-existing
  in 029, 032, 034 and 038 and were left alone); `scripts/heavy.sh npm test --
  tests/unit/issue-sync.test.mjs` passes 4 of 4. An initial `node --test` run of that file failed
  because it is a vitest file, which was a runner mistake, not a regression.
- 📁 Files: `specs/039-ux-audit-2026-11/{spec,plan,tasks}.md` and this PHR. No code fix ships here.
  Repo-side: seven new labels and 26 issues.
- 🔁 Next prompts: rule on T016 (the search ADR) so T017-T019 can start; pick up T001-T006 as the
  first engineering batch; run T022 before the search fix ships so the baseline is captured; decide
  the Grades 9-12 scope wording in T015; approve the Cloudflare token scope for T018.
- 🧠 Reflection: an external audit is a hypothesis list with measurements attached, and the
  measurements are the valuable part. Three of its "missing" features already ship, so accepting it
  wholesale would have created duplicate work and, worse, tasks that "fix" correct code. The second
  lesson is the recurring one: the session checkout was 30-odd commits behind main, which would have
  produced a colliding feature number and stale file references. Verify against `origin/main`, always.

## Handoff (for CEO and agents)

- Shipped / changed: Feature 039 (`specs/039-ux-audit-2026-11/`) with spec, plan and 26 tasks; issues
  #987-#1012 created with `area:`/`type:`/`priority:` labels, the existing stage milestones and
  `blocked:owner` where only the owner can act; seven labels added. The audit is preserved verbatim in
  this PHR, and spec.md records six corrections to it with `file:line`.
- Decisions the team must respect: the CTA keeps the wording from T011 (#798) and is fixed in CSS;
  permanent search is a Cloudflare Worker over a sharded index, not a self-hosted engine and not a
  third-party SaaS index; the Workers Paid plan stays forbidden and no new OCI resource is created;
  ADR-0002's local-search decision and Spec 001's offline guarantee are not silently dropped, so T016
  gates the search work; the reading-page core is out of scope for repair; no answer key reaches the
  client in T013.
- Pending / next owner: T016 (ADR consent), T018 (Cloudflare token scope and free-plan caps), T022,
  T023, T024 and T025 (research and assistive-tech work) are owner-blocked. PR #1013 adds only spec
  files and a PHR, but the ruleset still requires an approving review, so it needs the same
  reviewer-account merge path #975 and #978 used. Feature 034's 22 pre-existing drift items were not
  touched.
- Paperclip issues affected: none. GitHub issues #987-#1012 are new.

## Evaluation notes (flywheel)

- Failure modes observed: the stale checkout nearly produced a colliding feature number (035 is
  `035-owner-decisions` on main); the audit's three "missing feature" claims would have produced
  duplicate or wrong work; and `node --test` was the wrong runner for a vitest file. All three were
  caught before anything was created or committed.
- Graders run and results (PASS/FAIL): task parse PASS (26/26 complete); dry run PASS; issue creation
  PASS (26 issues, numbers written back); drift report PASS for 039; `issue-sync` unit tests PASS
  (4/4); em-dash scan of the three new spec files PASS for authored prose. `npm run check:content` was
  not run because no content file changed; CI runs the full gate suite.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): ship T001 and T002 together as one small PR with an e2e
  that asserts button and banner geometry at 320/360/390 in both locales, and let that e2e become the
  regression guard T006 and T009 extend.
