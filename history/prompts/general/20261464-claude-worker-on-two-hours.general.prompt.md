---
id: 20261464
title: Turn the crew claude worker on for two hours
stage: general
date: 2026-12-21
surface: agent
model: claude-sonnet-5-5
feature: none
branch: main
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - none (crew state only)
tests:
  - none
---

## Prompt

turn on Claude for 2 hours

## Response snapshot

Set the crew `claude` worker to `ok` (under `tick.lock`) and scheduled the user timer `crew-claude-off.timer` to set it back to `down` two hours later (22:24 PKT). No tick was run by hand.

## Outcome

- ✅ Impact: the crew may give jobs to `claude` from its next tick until 22:24 PKT.
- 🧪 Tests: none.
- 🔁 Next prompts: none.
- 🧠 Reflection: a `down` worker never expires, so the switch-off needs its own timer.

## Handoff (for CEO and agents)

- Shipped: nothing in the repo.
- Decisions to respect: `claude` goes back to `down` at 22:24 PKT on 2026-12-21.
- Pending: commit this record with the next PR.
- Issues affected: none.
