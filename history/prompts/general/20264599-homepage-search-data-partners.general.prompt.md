---
id: 20264599
title: Homepage search data, partner strip and signup line, cluster 7
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: feat/homepage-search-data
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#998, #999, #1001"
  adr: null
  pr: null
files:
  - src/lib/structuredData.ts
  - src/pages/index.tsx
  - src/components/CourseCatalog/index.tsx
  - src/theme/DocItem/Metadata/index.tsx
  - src/components/LogoCarousel/index.tsx
  - src/components/LogoCarousel/styles.module.css
  - src/pages/app/signup.tsx
  - src/lib/authCopy.ts
  - static/img/logos/
tests:
  - vitest structuredData, authCopy (6 pass)
  - e2e landing (CI)
---

## Prompt

Organize into clusters and start solving.

(The clusters are listed in PHR 20264597. This is cluster 7.)

## Response snapshot

- #1001: the homepage describes the publisher, the site and its FAQ to search engines; the catalogue lists its courses; each course overview carries a Course block. LearningResource is unchanged.
- #998: partner logos are 64px tall with a readable name under each, grey until pointed at, and move at about half the speed. The Pause button and the still version for reduced motion stay. The images went from 353 KB to 94 KB.
- #999, part: signup states how many courses and units are open, counted at build time. The reviewer invitation was already below the FAQ.

## Outcome

- Impact: closes #998 and #1001.
- Tests: listed above.
- Next: cluster 8, #1000 and #1008.

## Handoff (for CEO and agents)

- Shipped: cluster 7.
- Decisions to respect: signup shows only counts taken from the build; no invented learner numbers.
- Pending: Google's rich-result test needs the live URL, so it is run after deploy; real learner numbers, college pilots or testimonials for #999 come from the owner; Urdu review of the new signup line.
- Issues affected: #998, #999, #1001.
