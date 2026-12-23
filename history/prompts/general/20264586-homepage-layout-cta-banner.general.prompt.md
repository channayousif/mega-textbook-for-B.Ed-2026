---
id: 20264586
title: Homepage layout, CTA fit and measured banner height
stage: general
date: 2026-12-23
surface: agent
model: claude-sonnet-5-5
feature: 039
branch: fix/homepage-layout
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#987, #988"
  adr: null
  pr: null
files:
  - src/components/landing/landing.module.css
  - src/components/landing/HomeCtaBanner.tsx
  - src/components/landing/HomeCtaBanner.module.css
  - tests/e2e/landing-hero-fold.spec.ts
  - tests/e2e/home-cta.spec.ts
  - specs/039-ux-audit-2026-11/tasks.md
tests:
  - e2e landing-hero-fold and home-cta (run in CI)
---

## Prompt

check GitHub open issues, plan solving them

then: start with the homepage re-measure, one PR per cluster

then: start with cluster 1, homepage layout

## Response snapshot

Re-measured the live homepage first: the English hero button "Explore the course catalogue" ran past the viewport at 320 and 360 px (right edge 374 px) and fit at 390 px. Cluster 1 fixes #987 and #988.

- #987: hero and final buttons may wrap (`max-width: 100%`, normal white-space) so the label never leaves the viewport; wording unchanged.
- #988: the banner measures itself with a ResizeObserver and sets `--cta-banner-h` on the root; the body reserves that height instead of 76/100/128 px guesses (the old numbers stay as the first-paint fallback).
- Mid-viewport occlusion decision: keep the 1.5 s delay, so the banner rises after the hero has been seen; no change to the timing. At 360x800 it covers the lower hero ticks only after that delay.
- Local English build checked at 320, 360, 390, 768 and 1440 px: no clipped button, no sideways scroll, reserved space equals the banner height (134 px phone, 64 px desktop), footer clear of the banner. Urdu is covered by the new e2e tests in CI (not built locally).

## Outcome

- Impact: closes #987 and #988.
- Tests: two e2e additions, run in CI.
- Next: cluster 2 (homepage weight, #995 and #991), then messaging (#993, #994) after the owner decides the wording.

## Handoff (for CEO and agents)

- Shipped: CTA wrapping and measured banner height; tasks T001 and T002 ticked.
- Decisions to respect: button wording unchanged; banner delay unchanged.
- Pending: the Urdu pages are verified only by CI e2e; clusters 2 to 5 follow, one PR each.
- Issues affected: #987, #988 (close with this PR).
