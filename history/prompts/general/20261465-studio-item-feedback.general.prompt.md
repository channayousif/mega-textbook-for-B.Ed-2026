---
id: 20261465
title: Comment on Study Studio items before the unit is complete
stage: general
date: 2026-12-21
surface: agent
model: claude-sonnet-5-5
feature: 035
branch: feat/studio-item-feedback
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/owner-queue.mjs
  - scripts/crew/decisions-sync.mjs
  - scripts/crew/media.mjs
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - tests/crew/, tests/unit/ownerDecisions.test.mjs
tests:
  - node --test tests/crew/*.test.mjs
  - vitest tests/unit/ownerDecisions.test.mjs
---

## Prompt

I cannot record my feedback on anyone until the whole unit is complete. that must change

## Response snapshot

Every ready Study Studio item now has a comment box, on units still being made and on finished ones. A comment
asks for that item to be remade; several items go in one send and the crew runs one `crew reject-studio` per item.
The card shows the request until the remake merges. Also fixed: a remake asked on a finished unit created no job,
so it was never done.

## Outcome

- ✅ Impact: the owner can give feedback as soon as an item is watchable.
- 🧪 Tests: crew suite and page library tests.
- 🔁 Next prompts: comment on the EFMP-302 Unit 1 items after the deploy.
- 🧠 Reflection: the crew command already took single items; the page and the planner were the limits.

## Handoff (for CEO and agents)

- Shipped: per-item comments on Study Studio cards; planner job for pending remakes.
- Decisions to respect: a comment means remake; approval stays per unit.
- Pending: none for code.
- Issues affected: none.
