---
id: 20264604
title: ADR-0002 search amendment
stage: general
date: 2026-12-24
surface: agent
model: claude-opus-5-6
feature: 039
branch: docs/adr-0002-search
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/039-ux-audit-2026-11/spec.md
  ticket: "#1003"
  adr: history/adr/0002-content-platform-architecture-and-hosting.md
  pr: null
files:
  - history/adr/0002-content-platform-architecture-and-hosting.md
  - history/adr/README.md
  - specs/039-ux-audit-2026-11/tasks.md
tests:
  - none (records only)
---

## Prompt

Next, use ask tool for decisions

Owner's answer when asked whether to amend ADR-0002 for the search change: "Yes, amend it (Recommended)".

## Response snapshot

- ADR-0002 has an amendment: Pagefind in place of the local-search plugin, how Urdu is matched, the limits, the rejected routes and the rollback.
- Five finished or superseded search tasks in spec 039 are ticked.

## Outcome

- Impact: closes #1003.
- Tests: none; the text was checked against `scripts/build-search-index.mjs` and `src/lib/pagefindSearch.ts`.
- Next: the owner reads it in the PR before it merges.

## Handoff (for CEO and agents)

- Shipped: the amendment.
- Decisions to respect: D-2026-0116; no hosted search service.
- Pending: owner's read of the PR.
- Issues affected: #1003.
