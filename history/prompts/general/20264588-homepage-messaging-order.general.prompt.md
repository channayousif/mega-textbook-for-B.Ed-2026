---
id: 20264588
title: Homepage messaging and section order
stage: general
date: 2026-12-23
surface: agent
model: claude-opus-5-6
feature: 039
branch: feat/homepage-messaging
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#993, #994"
  adr: null
  pr: null
files:
  - src/pages/index.tsx
  - src/components/landing/copy.ts
  - src/components/landing/HomeCtaBanner.tsx
  - tests/e2e/home-cta.spec.ts
  - tests/e2e/landing.spec.ts
  - tests/e2e/landing-hero-fold.spec.ts
tests:
  - e2e home-cta, landing, landing-hero-fold (CI)
---

## Prompt

Ok move on to the next step of plan

Owner's answers to the two questions asked: headline "Become a confident teacher"; Grades 9-12 "Planned (Recommended)".

## Response snapshot

- H1 is now "Become a confident teacher, in English and اردو." and "پُراعتماد استاد بنیں، اردو اور انگریزی میں۔" (owner's choice). The page title and tagline for search still name the audience.
- The hero's main button is "Read a sample topic", with the catalogue second.
- "Find your path" follows the hero; the news ticker, teasers and climb come after it. The course code is gone from the hero card.
- "Free" is said in the Access section only; five other mentions were reworded in both languages.
- The sign-up banner appears after the reader has scrolled past the hero, not after 1.5 s. This replaces the timing recorded in PR #1288.

## Outcome

- Impact: closes #993 and #994.
- Tests: e2e updated, run in CI.
- Next: cluster 4, signup and reset (#990, #1002).

## Handoff (for CEO and agents)

- Shipped: new headline, section order, one main action in the hero, later sign-up banner.
- Decisions to respect: headline wording is the owner's; Grades 9-12 is planned, not current.
- Pending: Urdu review of the reworded strings a2t, a2d, a4l and f_d.
- Issues affected: #993, #994.
