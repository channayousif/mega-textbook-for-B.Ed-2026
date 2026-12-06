# Tasks: Feature 039 - UI/UX audit remediation (2026-11-30)

Format and tracking loop: see [plan.md](./plan.md). Issue numbers are written back by
`node scripts/issue-sync.mjs --create specs/039-ux-audit-2026-11/tasks.md`.

Source key: `UX audit 2026-11-30 W<n>` is the weakness numbering in the audit the owner supplied;
`file:line` references were verified against main 2db1532d8. Audit claims that did not survive
verification are corrected in [spec.md](./spec.md) and narrowed here.

## Stage 2: quick fixes

- [ ] T001 Stop the primary CTA being clipped at 320-390px (#987)
  - Stage: 2 | Area: landing | Type: fix | Priority: p1 | Owner: no
  - Source: UX audit 2026-11-30 W3; `src/components/landing/copy.ts:14`, `landing.module.css:59,207,215`; regression from Feature 034 T011 (#798)
  - Done when: at 320, 360 and 390px in English and Urdu the hero and final CTA buttons fit inside the viewport with no clipped cap and no horizontal scroll, keeping the wording "Explore the course catalogue" and its Urdu string; the fix is CSS (max-width and wrapping), not a copy change; an e2e regression asserts the button's right edge is within the viewport at all three widths.
- [ ] T002 Reserve the measured banner height instead of a fixed guess (#988)
  - Stage: 2 | Area: landing | Type: fix | Priority: p1 | Owner: no
  - Source: UX audit 2026-11-30 W2; `HomeCtaBanner.tsx:51`, `HomeCtaBanner.module.css:118-123` (76/100/128px)
  - Done when: the reserved space equals the banner's measured height (ResizeObserver into a CSS custom property) at 320, 360, 390, 768 and 1440px, the partner strip and footer are fully visible without dismissing the banner, and the decision on mid-viewport occlusion (inline on first paint, or appear after scroll intent) is recorded in the PR with a screenshot at 360x800.
- [ ] T003 Search interim: instant title suggestions, lazy full index, honest waiting state (#989)
  - Stage: 2 | Area: search | Type: fix | Priority: p1 | Owner: no
  - Source: UX audit 2026-11-30 W1; `docusaurus.config.ts:365-377`, `scripts/build-content-index.mjs:41,128`
  - Done when: typing a query renders a first suggestion in under 500ms on a fast connection and under 2s on slow-3G from the minified `static/content-index.json`; the multi-MB plugin index is fetched only on "See all results"; the waiting state explains itself in English and Urdu; measured before and after numbers are in the PR; no swizzled search component exists today, so the swizzle or suggestions layer is added with a test.
- [ ] T004 Signup and reset: password visibility, policy hint, consent line, branded Google button (#990)
  - Stage: 2 | Area: auth | Type: fix | Priority: p1 | Owner: no
  - Source: UX audit 2026-11-30 W6; `src/pages/app/signup.tsx:100-151`, `src/pages/app/reset.tsx:116`
  - Done when: both pages have an eye toggle, an "at least 8 characters" helper, inline validation before submit, a "By creating an account you agree to Terms & Privacy" line linking both pages, a Google button with the G mark and an "or" divider, and one-line consequences for the Student and Teacher roles; English and Urdu; an e2e covers the toggle and the consent links.
- [ ] T005 Preload the critical fonts (#991)
  - Stage: 2 | Area: performance | Type: fix | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 W7; `docusaurus.config.ts:208-219` (no preload), `src/css/tokens.css:7-21` (swap and unicode-range already set)
  - Done when: the Nunito latin face is preloaded on every page and the Urdu faces only on `/ur/`; `font-display: swap` is unchanged; before and after FCP for the English and Urdu home is recorded in the PR on a fast connection and on slow-3G.
- [ ] T006 Tap targets to 24px and metadata text to 14px on reading pages (#992)
  - Stage: 2 | Area: a11y | Type: fix | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 W10 (14-35 elements under 24px, 18 nodes under 14px on a desktop topic page)
  - Done when: an automated sweep of a topic page at 360px and 1440px reports zero interactive elements under 24px and zero text nodes under 14px, in English and Urdu, with the breadcrumb carets, TOC links and inline controls named in the PR; the sweep is repeatable (script or e2e), not a one-off screenshot.

## Stage 3: landing page and navbar

- [ ] T007 One primary action per viewport on the homepage (#993)
  - Stage: 3 | Area: landing | Type: new | Priority: p1 | Owner: no
  - Source: UX audit 2026-11-30 W4 (five competing CTAs, free-access message repeated five times, catalogue CTA three times)
  - Done when: the hero's primary action is the no-account "Read a sample topic" with the catalogue secondary, each viewport has one primary action, the free-access message appears once, and account prompts sit after value; English and Urdu; the change is described with before and after screenshots at 360px and 1440px.
- [ ] T008 Benefit-led headline and audience paths above the changelog ticker (#994)
  - Stage: 3 | Area: landing | Type: new | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 W5 (audience-not-benefit H1, raw course codes in the ticker before the offer is explained)
  - Done when: the H1 leads with the benefit in English and Urdu, "Find your path" sits directly under the hero, and the changelog ticker moves below the audience section or to a "What's new" page; no raw course code appears above the audience paths; the owner approves the wording.
- [ ] T009 Homepage weight budget under 400KB (#995)
  - Stage: 3 | Area: performance | Type: fix | Priority: p1 | Owner: no
  - Source: UX audit 2026-11-30 W7 (~1.1-1.3MB transfer, 5.0s DOM-ready on slow-3G, main.js 1.08MB raw)
  - Done when: homepage transfer is under 400KB and slow-3G DOM-ready under 2.5s, measured with the same emulation the audit used (200KB/s, 150ms RTT); ticker, reels and carousels are code-split or deferred below the fold; the hero art is compressed; topic pages stay under 150KB; before and after numbers are in the PR.
- [ ] T010 Complete the RTL implementation (#996)
  - Stage: 3 | Area: i18n | Type: fix | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 W8 (header not mirrored, inconsistent toggle orientation, tight Nastaliq line-height, English "Search" placeholder on Urdu pages)
  - Done when: on `/ur/` the navbar is mirrored, one language-toggle component serves the header and the topic card with the same selected-state orientation, Urdu body line-height is at least 2.0 for Nastaliq, and the search placeholder and aria labels are Urdu; screenshots at 360px and 1440px in both locales are in the PR.
- [ ] T011 Mobile drawer: search entry, button-styled CTA, Urdu label font (#997)
  - Stage: 3 | Area: navbar | Type: fix | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 W10 (search unreachable in the open drawer, "Start reading" styled as a plain link, Urdu toggle captured as tofu)
  - Done when: the open drawer offers search, the primary CTA is visually a button, and the Urdu label renders in the Urdu font (font-family inheritance fixed and verified in a capture, not assumed); English and Urdu at 360px.
- [ ] T012 Partner strip legibility and motion control (#998)
  - Stage: 3 | Area: landing | Type: fix | Priority: p3 | Owner: no
  - Source: UX audit 2026-11-30 W10 (48px logos, illegible seals, duplicated marquee set)
  - Done when: logos render at 60-80px with normalized grayscale and wordmark lockups where the seal is unreadable, a slower or static option exists and respects reduced motion, and the duplicated marquee set is verified `aria-hidden` (or removed) with an accessibility-tree check rather than an assumption.
- [ ] T026 Reviewer recruitment placement and social proof near signup (#999)
  - Stage: 3 | Area: landing | Type: new | Priority: p3 | Owner: no
  - Source: UX audit 2026-11-30 action 3.5 (W4/W5)
  - Done when: the reviewer invitation sits below the FAQ or in the Teachers section rather than competing with the hero, and signup carries real social proof (learner counts, college pilots or testimonials) that is truthful and sourced; English and Urdu; no invented numbers.

## Stage 4: learning features

- [ ] T013 Separate writing an answer from revealing guidance in self-checks (#1000)
  - Stage: 4 | Area: assessment | Type: new | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 W9 (the triangle affordance suggests a model answer but opens a private notes textarea)
  - Done when: "Write your answer" and "See guidance" are distinct affordances with distinct icons, Bloom's tags have a one-line legend, the ladder from Check your understanding to Self-assessment checklist to Summative task is signposted, and guidance is shown only where pedagogically allowed; no answer key reaches the client (quiz banks stay RLS-protected and verified_teacher-gated); English and Urdu; a test covers the split.
- [ ] T014 Structured data where it is actually missing (#1001)
  - Stage: 4 | Area: seo | Type: new | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 W10, corrected: `src/theme/DocItem/Metadata/index.tsx:37-70` already emits LearningResource and Course
  - Done when: the landing page emits Organization or WebSite JSON-LD, the landing FAQ emits FAQPage, and catalogue or course pages emit Course; the existing LearningResource output is unchanged; every block validates against schema.org and Google's rich-result test, with the validated output in the PR.
- [ ] T015 Signup meta description and the Grades 9-12 scope claim (#1002)
  - Stage: 4 | Area: seo | Type: fix | Priority: p3 | Owner: no
  - Source: UX audit 2026-11-30 W10, corrected: `about.mdx:8,16` and `copy.ts:61` already say planned; `docusaurus.config.ts:383` keywords still claim it
  - Done when: the signup meta description says what the account is for, and the metadata keywords and about copy agree on whether Grades 9-12 is current or planned (the owner's ruling recorded in the PR); no navigation path promises content that does not exist.

## Stage 5: carried-over engineering

- [ ] T016 ADR and design for Worker-backed search (#1003)
  - Stage: 5 | Area: search | Type: new | Priority: p1 | Owner: yes
  - Source: UX audit 2026-11-30 W1; owner direction 2026-11-30 (Worker + sharded index); ADR-0002 decides local search; Spec 001 FR-006/SC-004 promise offline bilingual search
  - Done when: the owner consents to an ADR amendment recording the Worker route, the shard layout, the offline fallback, the Urdu tokenizer requirement, the free-plan request and CPU caps and the rollback path; the design names where shards live (static assets on the current origin, no new OCI resource, no Workers Paid plan per Feature 037 FR-001). Blocks T017, T018 and T019.
- [ ] T017 Build the search shards and manifest (#1004)
  - Stage: 5 | Area: search | Type: new | Priority: p1 | Owner: no
  - Source: Feature 039 plan (search, permanent, step 2); convention from `scripts/build-content-index.mjs` and `scripts/build-studio-index.mjs`
  - Done when: a build step writes per-course or per-locale shards plus a manifest into `static/`, the total is small enough to cache, Urdu content is included and tokenized, a unit test covers the shard layout and the manifest, and the build is wired into the existing prestart or build hook without slowing the content gates. Blocked by T016.
- [ ] T018 Deploy the query Worker within the free plan (#1005)
  - Stage: 5 | Area: search | Type: new | Priority: p1 | Owner: yes
  - Source: Feature 039 plan (search, permanent, step 3); Feature 037 FR-001 forbids the Workers Paid plan
  - Done when: a Worker answers a query by fetching only the shards it needs and returns ranked top-N JSON; the script stays inside the free-plan size limit (the index is not in the script); request and CPU caps are recorded before deploy; deployment credentials are host-local and never committed; a deploy step and a rollback exist; the owner has approved the Cloudflare token scope. Blocked by T016.
- [ ] T019 Wire the client to the Worker with an offline fallback (#1006)
  - Stage: 5 | Area: search | Type: new | Priority: p1 | Owner: no
  - Source: Feature 039 plan (search, permanent, step 4); Spec 001 FR-006/SC-004
  - Done when: search queries the Worker, falls back to the local index when offline or when the Worker fails (and says so), Urdu queries return Urdu results, p95 time-to-first-result is under 300ms on 3G, no multi-MB download occurs on a normal query, and the before and after measurements are in the PR. Blocked by T016, T017 and T018.
- [ ] T020 Continuous performance and accessibility monitoring (#1007)
  - Stage: 5 | Area: ops | Type: new | Priority: p2 | Owner: no
  - Source: UX audit 2026-11-30 action 3.6; `.lighthouserc.json` exists
  - Done when: Lighthouse CI enforces the budgets (home under 400KB, FCP under 1.5s on slow-3G, topic pages under 150KB), axe-core runs in CI with zero critical violations allowed, and web-vitals report through the existing GA4; the budgets fail the build when breached, and the CI step list stays in step with `scripts/lib/gates.mjs` (`check-docs-sync`).
- [ ] T021 Contact page: verify the duplicate heading, then add a form (#1008)
  - Stage: 5 | Area: platform | Type: fix | Priority: p3 | Owner: no
  - Source: UX audit 2026-11-30 W10, corrected: `src/pages/contact.mdx:6,10` has one of each heading in source
  - Done when: the reported duplicate "How to Reach Us" is reproduced in a browser and fixed, or recorded as not reproducible with the capture that shows it; a simple name/email/message form exists with spam protection and a working delivery path, email and phone stay visible, and English and Urdu both work.

## Stage 6: owner and infrastructure

- [ ] T022 Moderated usability baseline (n=8-10) (#1009)
  - Stage: 6 | Area: research | Type: new | Priority: p2 | Owner: yes
  - Source: UX audit 2026-11-30 section 7 study 1
  - Done when: the owner has recruited 5 B.Ed students, 2 licence candidates and 2 teachers via GEC Badin and the University of Sindh (mixed Urdu-first and English-first, budget Android on mobile data) and run the three tasks (search for "profession vs occupation", read a topic and answer a self-check, create an account and join a class); completion, time and errors are recorded as the baseline before the search fix ships.
- [ ] T023 Unmoderated fold test and the homepage A/B (#1010)
  - Stage: 6 | Area: research | Type: new | Priority: p3 | Owner: yes
  - Source: UX audit 2026-11-30 section 7 studies 2 and 3
  - Done when: a 5-second hero-comprehension and first-click test (n=20, English and Urdu variants) has run, and an A/B of T007 and T008 reports catalogue engagement as the primary metric with signup rate as the guardrail; the owner has approved the tool and any spend.
- [ ] T024 Assistive-technology pass on the reading journey (#1011)
  - Stage: 6 | Area: a11y | Type: new | Priority: p2 | Owner: yes
  - Source: UX audit 2026-11-30 section 7 study 4
  - Done when: an NVDA and TalkBack walkthrough of reading, language switching and the self-check is recorded, the marquee duplicates are confirmed hidden from the accessibility tree, and the dyslexia-font toggle announces its state; findings are fixed or become issues.
- [ ] T025 Track Urdu-corpus completion against Urdu retention (#1012)
  - Stage: 6 | Area: i18n | Type: carryover | Priority: p3 | Owner: yes
  - Source: UX audit 2026-11-30 section 7 study 5
  - Done when: Urdu session depth and retention are reported against translation coverage (the audit cites 150/168 units) through the existing analytics, and the owner has decided whether coverage or UX is the next lever.
