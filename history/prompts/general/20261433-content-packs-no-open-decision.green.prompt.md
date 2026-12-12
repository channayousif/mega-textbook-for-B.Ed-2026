---
id: 20261433
title: Content packs page says when no decision is open instead of promising buttons
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: none
branch: fix/content-packs-no-open-decision
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/PLAN-v2.md
  ticket: null
  adr: null
  pr: null
files:
  - src/pages/app/admin/content-packs.tsx
tests:
  - esbuild parse of the page; CI build and e2e
---

## Prompt

content pack page says: The decision buttons appear when the crew next checks this pack (every few minutes). Reload the page then.

but

nothing appears after waiteng and refreshes.

## Response snapshot

The live data showed that every pack waiting on the owner already had a decision.
- **On the page:**
  - EFMP-301 4.1 Shorts, approved today at 12:54 PKT.
  - GENG-300 1.1 cut points (10 Dec).
  - GENG-300 1.2 cut points (11 Dec).
- **By command:** GENG-300 1.3 Shorts, approved 12-12.

The crew records each decision in the pack only in its next pack job. Those jobs wait for media
hours (from 15:00 PKT) and run one at a time (#1172 queued them). Until then the stage still reads
`waiting-owner`.

For a decision made by crew command, the page has no open gate item and no `owner_decisions` row.
So it showed "the decision buttons appear when the crew next checks", which never comes true.

The fix replaces that line, in the stage panel and in the waiting banner, with one honest message:
- no decision is open here;
- a decision already made (here or by command) is recorded by the next pack job, from 15:00 PKT;
- otherwise the buttons appear after the crew's next check.

## Outcome

- ✅ Impact: the page no longer promises buttons that never come.
- 🧪 Tests: the page parses (esbuild). CI builds the site and runs e2e.
- 📁 Files: src/pages/app/admin/content-packs.tsx.
- 🔁 Next prompts: the owner approves. A later improvement could publish decisions made by command
  to the page.
- 🧠 Reflection: a console that waits on two writers (the page and the crew command) must say what
  it cannot see.

## Handoff (for CEO and agents)

- Shipped: the `NO_OPEN_DECISION` message.
- Decisions to respect: none new.
- Pending: the owner approves this PR. The four pack jobs record the decisions from 15:00 PKT.
- Issues: none.
