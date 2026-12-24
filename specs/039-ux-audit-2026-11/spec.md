# Feature 039: UI/UX audit remediation (2026-11-30)

**Status**: active | **Created**: 2026-11-30 | **Owner**: curriculum owner (board-direct)

## Why

An external heuristic and technical audit of the live site (11 page types, rendered at 1440px and
360px, slow-3G emulation, WCAG contrast computation, in-browser accessibility instrumentation) scored
the platform 7.4/10 and found the product core strong but the marketing shell and the search
infrastructure broken:

- **Search ships a 49.2MB raw / 12.5MB gzipped JSON index to every visitor** (22,973 documents).
  First suggestion after 4.86s on a fast datacenter connection; at 1.5Mbps the download alone is
  ~67s. For the core audience (budget Android phones on mobile data in Sindh) this is a broken
  feature, and it spends their paid data.
- The sticky account banner occludes content, the primary CTA is clipped at 360px, the homepage asks
  for five competing actions, the signup form lacks feedback and consent affordances, marketing
  pages are heavy next to the excellent ~100KB reading pages, RTL is 90% done, and the self-check
  disclosure is ambiguous.

The reading experience is explicitly out of scope for repair: ~100KB topic pages painting in ~320ms,
the Text & display panel (size, contrast, dark, OpenDyslexic), the pedagogical cycle, real Nastaliq
Urdu and the trust architecture are strengths to preserve, not rewrite.

## Verified corrections to the audit

The audit is external evidence, not repository truth. These claims were checked against `main`
(2db1532d8) and are narrower than stated, so the tasks below target the real gap:

| Audit claim | Repository reality | Real gap |
|---|---|---|
| W10 "No structured data (JSON-LD)" | `src/theme/DocItem/Metadata/index.tsx:37-70` already emits `LearningResource` with `isPartOf: Course` for course pages, `WebSite` otherwise | Landing, FAQ and catalogue pages emit none; no `FAQPage` |
| W2 "body padding-bottom: 0px, no layout compensation" | `HomeCtaBanner.tsx:51` sets `html[data-cta]`; `HomeCtaBanner.module.css:118-123` reserves 76/100/128px by breakpoint | The reservation is a fixed guess, not the measured banner height, so a wrapped banner at 320-360px can exceed it; a fixed bar also occludes mid-viewport by design |
| W7 "add font-display: swap verification" | `src/css/tokens.css:7-21` already sets `font-display: swap` and `unicode-range` on both faces | No `preload` in `docusaurus.config.ts:208-219` headTags; homepage weight |
| W10 "duplicate How to Reach Us heading" | `src/pages/contact.mdx` has one `# Contact Us` (line 6) and one `## How to Reach Us` (line 10) | Not reproducible in source; verify in a browser before changing anything |
| W10 "Grades 9-12 sets false expectations" | `src/pages/about.mdx:8,16` says "next expansion"; `src/components/landing/copy.ts:61` says "planned. No dates yet." | `themeConfig.metadata` keywords (`docusaurus.config.ts:383`) still lists Grades 9-12 as a current keyword |
| W3 CTA overflow | `.ctas` wraps (`landing.module.css:59`) but the button does not shrink; `.wrap` padding is 18px at <=760px (`:207`), leaving 324px at 360px | Regression from T011 (#798), which lengthened `cta1` to "Explore the course catalogue" (`copy.ts:14`) |

## Scope

In: search (interim and permanent), the landing shell (CTA hierarchy, headline, ticker placement,
banner geometry, partner strip, weight budget), signup and reset form affordances, RTL completion,
tap-target and small-text accessibility, the self-check affordance split, structured-data gaps,
contact page, continuous monitoring, and the behavioural research programme.

Out: content and pedagogy changes, the reading-page core, any new OCI resource (the tenancy is at its
Always Free limits), the Cloudflare Workers Paid plan (owner ruling, Feature 037 FR-001), and any
answer key reaching the client (quiz banks stay RLS-protected and `verified_teacher`-gated).

## Requirements

- **FR-001 Search, interim.** First suggestion renders in under 500ms on a fast connection and under
  2s on slow-3G, from a lightweight title index; the multi-MB index is fetched only when the reader
  asks for all results; the waiting state says what is happening in English and Urdu.
- **FR-002 Search, permanent.** (D-2026-0116 replaces the Worker route.) A static Pagefind index built
  after the site build answers queries in the browser; p95 time-to-first-result under 300ms on 3G; no
  multi-MB client download; Urdu queries work (the Urdu pages are indexed as their own language, today
  the plugin has `language: ['en']`, `docusaurus.config.ts:374`); the index is static and local, so
  Spec 001 FR-006/SC-004 and ADR-0002's no-backend guarantee are kept. No file in the build exceeds
  25 MiB and the build stays under 20,000 files (Cloudflare free plan).
- **FR-003 No clipped controls.** At 320, 360 and 390px, in English and Urdu, no primary CTA is
  clipped and no interactive element is under 24px (WCAG 2.2 AA target size).
- **FR-004 Banner geometry.** The reserved space equals the measured banner height at every
  breakpoint, and the partner strip and footer are fully reachable without dismissing the banner.
- **FR-005 One primary action per viewport.** The hero promotes the no-account action; the
  free-access message appears once; account prompts follow value rather than precede it.
- **FR-006 Signup and reset affordances.** Password visibility toggle, an "at least 8 characters"
  helper, inline validation before submit, a Terms and Privacy consent line, a branded Google button
  with an "or" divider, and one-line consequences for the Student and Teacher roles.
- **FR-007 Weight budget.** Homepage transfer under 400KB and slow-3G DOM-ready under 2.5s (from
  ~1.2MB and 5.0s); topic pages stay under 150KB; critical fonts preloaded, Nastaliq only on `/ur/`.
- **FR-008 RTL parity.** The navbar keeps the English positions on Urdu pages (owner, D-2026-0117;
  the audit had asked for mirroring), one language-toggle component, Urdu body line-height at
  least 2.0 for Nastaliq, and localized search placeholder and aria labels.
- **FR-009 Self-check clarity.** Writing an answer and revealing guidance are separate affordances,
  Bloom's tags have a legend, and the assessment ladder is signposted. No answer key reaches the
  client.
- **FR-010 Monitoring.** Lighthouse CI budgets and axe-core run in CI; web-vitals report through the
  existing GA4 so the metrics below are observed rather than asserted.

## Success metrics (audit section 6, adopted)

- Search p95 time-to-first-result under 300ms (now ~4,900ms fast, ~67s+ on 3G); search exit rate down.
- Home slow-3G DOM-ready under 2.5s (now 5.0s); home transfer under 400KB (now ~1.2MB).
- Zero sub-24px tap targets; axe-core zero critical violations; contrast AA maintained.
- Hero CTA click-through up; sample-topic to catalogue progression up; signup completion up.
- Urdu session depth parity with English (Urdu home currently paints ~60% slower).

## Owner rulings (2026-11-30)

- Tasks live in a new feature, not appended to Feature 034. **Numbered 039**: 035 (owner decisions),
  036 (second-account producers), 037 (Workers AI media) and 038 (content pack v2) already exist on
  main, so the "035" discussed in the session was based on a stale checkout.
- Permanent search direction (superseded by D-2026-0116, Pagefind): ~~Cloudflare Worker over a sharded index~~, not a self-hosted engine
  (the OCI host is at its Always Free limits) and not a third-party SaaS index.
- **All three audit phases become issues**, including the owner-blocked research items, so nothing
  from the audit is lost and the board shows what is unresolved.
- The CTA keeps the wording the owner chose in T011 (#798); the overflow is fixed in CSS, not by
  shortening the label.

## Constraints and risks

- A Worker script cannot hold the index: the free plan's script size limit is far below 12.5MB, so
  shards live as static assets on the existing origin (Cloudflare-cached) or in free-tier storage,
  and the Worker fetches only what a query needs. Free-plan request and CPU caps must be recorded
  before deployment, and the Workers Paid plan stays forbidden (Feature 037 FR-001).
- A deployed Worker is new infrastructure: Feature 037 only calls Workers AI by REST from the host
  with a host-local token, so there is no wrangler pipeline to reuse. Deployment credentials stay
  host-local and never enter git.
- ADR-0002 decides "Docusaurus and local search" and Spec 001 FR-006/SC-004 promise offline bilingual
  search. FR-002 therefore needs an ADR amendment with the owner's consent, and an offline fallback.
- The audit's behavioural claims (bounce, decision friction, conversion) are hypotheses until the
  section 7 research runs; the tasks carry measurable acceptance criteria instead of assumed gains.
- `scripts/`, `history/adr/` and `.claude/` are protected paths, so any PR touching them needs the
  owner's approval and the reviewer-account merge path.

## Research programme (audit section 7, owner-blocked)

Moderated usability test (n=8-10, recruited via GEC Badin and the University of Sindh, mixed
Urdu-first and English-first, budget Android on mobile data) with three tasks: find "profession vs
occupation" by search, read a topic and answer a self-check, create an account and join a class.
Run before the search fix to capture the baseline. Then an unmoderated mobile fold test (n=20), an
A/B of the CTA consolidation and headline with signup rate as guardrail, an NVDA and TalkBack pass,
and longitudinal tracking of Urdu-corpus completion against Urdu retention.
