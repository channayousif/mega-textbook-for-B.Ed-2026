---
id: 20261466
title: Turn the crew claude worker on for one hour
stage: general
date: 2026-12-22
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

turn on Claude for 1 hour

## Response snapshot

Set the crew `claude` worker to `ok` (under `tick.lock`) and scheduled the user timer `crew-claude-off.timer` to set it back to `down` one hour later. No tick was run by hand.

## Outcome

- ✅ Impact: the crew may give jobs to `claude` from its next tick for one hour.
- 🧪 Tests: none.
- 🔁 Next prompts: none.
- 🧠 Reflection: same method as PHR 20261464.

## Handoff (for CEO and agents)

- Shipped: nothing in the repo.
- Decisions to respect: `claude` goes back to `down` about 01:05 PKT on 2026-12-22.
- Pending: commit this record with the next PR.
- Issues affected: none.
