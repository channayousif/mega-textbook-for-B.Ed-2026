---
id: 20264587
title: Homepage weight, fonts, prefetch and analytics
stage: general
date: 2026-12-23
surface: agent
model: claude-opus-5-6
feature: 039
branch: fix/homepage-weight
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#995, #991"
  adr: null
  pr: null
files:
  - scripts/fonts/subset-marks.py
  - static/fonts/NotoNastaliqUrdu-mark.woff2
  - static/fonts/NotoNaskhArabic-mark.woff2
  - src/css/tokens.css
  - src/lib/linkPrefetch.ts
  - src/plugins/font-preload.mjs
  - src/plugins/deferred-gtag.mjs
  - src/theme/Root.tsx
  - docusaurus.config.ts
  - tests/unit/homepageWeight.test.mjs
  - tests/e2e/homepage-weight.spec.ts
tests:
  - vitest tests/unit/homepageWeight.test.mjs
  - e2e homepage-weight (CI)
---

## Prompt

start cluster 2, homepage weight

then: Ok, Move on

## Response snapshot

Measured the live homepage at 360 px on a fresh load: English 1,236 KB, Urdu 741 KB. Then compared the CI builds before and after on one local server with the audit's slow connection (200 KB/s, 150 ms): English 1,356 KB to 559 KB, DOM-ready 4.3 s to 2.7 s; Urdu 1,267 KB to 800 KB, 4.7 s to 3.9 s. The live site's 1.0 s DOM-ready is not comparable, because Cloudflare Rocket Loader moves the scripts past that mark.

- The language switch and the tagline pulled two whole Urdu fonts (248 KB) into the English page. They now use cuts of 16.5 KB, and the build script checks that each word shapes exactly as before.
- Docusaurus downloaded the page behind every on-screen link (228 KB). That is off for the whole site; hover and touch still preload.
- Google Analytics (183 KB) is downloaded on the first scroll, tap or key press, or 8 s after load. The owner was asked and answered "Ok, Move on", taken as consent.
- #991: Nunito is preloaded on English pages. The issue also asked for the Urdu fonts on /ur/; measured, that delayed the first text from 1.39 s to 1.74 s, so Urdu pages preload nothing. The build fails if a preload names a missing file.

## Outcome

- Impact: closes #991; #995 stays open, because 400 KB also needs the site JavaScript split.
- Tests: unit tests pass locally; e2e runs in CI.
- Next: split main.js and the homepage's teasers and carousels.

## Handoff (for CEO and agents)

- Shipped: small Urdu cuts for English pages, no speculative page downloads, late analytics, English heading font preload.
- Decisions to respect: new Urdu words on an English page in a "mark" font must be added to `scripts/fonts/subset-marks.py` and the script rerun. Analytics no longer counts visitors who leave within 8 s without touching the page, so expect a dip from the deploy date.
- Pending: the JavaScript part of #995.
- Issues affected: #991 (closes), #995 (partly).
