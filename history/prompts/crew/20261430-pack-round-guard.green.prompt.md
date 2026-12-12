---
id: 20261430
title: Content pack jobs carry progress so owner decisions queue the next round
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/pack-round-guard
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/PLAN-v2.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - tests/crew/pack-gates.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (335 pass, 2 new)
  - crew.mjs plan --dry-run on the live board plans geng-300-u01-pack_make-t01-r2; board.json unchanged
---

## Prompt

on content packs, no approval buttons, it says: The decision buttons appear when the crew next checks this pack (every few minutes). Reload the page then.

## Response snapshot

The live data showed four packs waiting on the owner, for three reasons.

- **EFMP-301 4.1 Shorts:** the gate item exists, made when the shorts step ran at 01:48Z after the
  pack was unblocked. The buttons show after a reload.
- **GENG-300 1.3 Shorts:** the owner approved these through the crew command on 2026-12-12. A
  command decision writes no `owner_decisions` row, so the page has no gate item and no decision to
  show, and prints the "buttons appear" line until a pack job records the approval.
- **GENG-300 1.1 and 1.2 cut points:** the owner decided on the console on 2026-12-10 and 12-11.
  No pack job ever recorded those decisions.

The cause is the planner's loop guard, the same class of bug as #1156:
- After two merged rounds, a job is queued again only if its `progress` changed.
- Pack jobs carried no `progress`, so an owner decision after two rounds never queued a third.
- GENG-300 Topics 1, 2 and 3 each had two merged `pack_make` rounds, and EFMP-301 4.1 would have
  stalled the same way after the Shorts decision.

The fix:
- `packProgress` gives every pack job its stage statuses as progress.
- A job that records an owner decision also carries that decision (gate, verdict, time). A new
  decision is therefore always progress, and roundLoops' daily reset covers cap waits.
- One `pack_make` at a time (owner, 2026-12-10) is unchanged. Topics 2 and 3 follow Topic 1.

## Outcome

- ✅ Impact: owner pack decisions are recorded again, and the console stages move on.
- 🧪 Tests: 335 crew tests pass (2 new). The live dry run plans `geng-300-u01-pack_make-t01-r2`.
- 📁 Files: media.mjs, crew.mjs, pack-gates test.
- 🔁 Next prompts: the owner approves. After the merge the crew records GENG-300 1.1, then 1.2, then
  1.3. The owner decides EFMP-301 4.1 Shorts on the console.
- 🧠 Reflection: every planner input that waits on a person needs a progress value that changes when
  the person acts. Otherwise the loop guard reads the wait as a loop.

## Handoff (for CEO and agents)

- Shipped: `packProgress`, so pack jobs pass progress to the loop guard.
- Decisions to respect: one `pack_make` at a time is kept.
- Pending: the owner approves this PR.
- Issues: none.
