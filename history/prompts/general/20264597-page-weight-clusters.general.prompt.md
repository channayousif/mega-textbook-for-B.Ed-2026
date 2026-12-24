---
id: 20264597
title: Remaining issues in clusters, and page weight
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: perf/page-weight
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#995"
  adr: null
  pr: null
files:
  - src/remark/glossary-definitions.mjs
  - src/plugins/lean-bundles.mjs
  - src/theme/CodeBlock/index.tsx
  - src/components/Glossary.tsx
  - src/lib/supabase.ts
  - src/contexts/AuthContext.tsx
  - src/components/Studio/TeaserPlayer.tsx
  - docusaurus.config.ts
tests:
  - vitest homepageWeight, mayHaveSession, glossary, notebook-studio-source-pack (19 pass)
  - e2e homepage-weight, auth specs (CI)
---

## Prompt

Organize into clusters and start solving.

## Response snapshot

Clusters for the issues that need no owner decision, one PR each:

- 6, page weight: #995 (this PR), then #1007, which guards the budgets.
- 7, homepage content and search data: #998, #999, #1001.
- 8, learning and contact: #1000, #1008.
- 9, media and crew upkeep: #1015, #1163, #1164; #1165 waits for the qwen quota (about 2026-12-30).
- 10, to sort: #919, #1167, #1168, #1169.
- The issues marked `blocked:owner` go on one decision sheet.

Cluster 6 found that every topic page carried the whole glossary (603 terms, both languages) twice, and that every page carried a code highlighter and every signed-out reader the sign-in library. All are gone from those pages. Teaser posters load when the reader is near them.

## Outcome

- Impact: lighter homepage and topic pages; no content file changed.
- Tests: unit tests pass locally; e2e runs in CI.
- Next: measure on the CI build, then #1007.

## Handoff (for CEO and agents)

- Shipped: see the PR for before and after figures.
- Decisions to respect: `<Glossary>` gets its definitions at build time from `src/remark/glossary-definitions.mjs`; do not import `glossary.json` in a component. Code blocks are plain text.
- Pending: reviewer approval.
- Issues affected: #995.
