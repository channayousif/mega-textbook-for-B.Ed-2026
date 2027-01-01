---
id: 20264613
title: claude_crew model routing, LongCat-2.5 for complex stages and 2.6 Flash Preview for light ones
stage: general
date: 2026-12-25
surface: agent
model: claude-sonnet-5-5
feature: crew
branch: crew/claude-crew-worker
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/workers.mjs
  - tests/crew/claude-crew-routing.test.mjs
  - history/prompts/general/20264613-claude-crew-model-routing.general.prompt.md
tests:
  - tests/crew/claude-crew-routing.test.mjs
  - tests/crew/qwen-routing.test.mjs
  - tests/crew/claude-routing.test.mjs
---

## Prompt

Use 2.5 for all complex,  for light straight forward tasks 2.6

Context from the same session: the owner said claude-crew has a 5M token daily quota, with 0.5x usage for its LongCat 2.6 flash preview model.

## Response snapshot

Added `CLAUDE_CREW_ROUTING` and `claudeCrewRouting(stage, env)` to `scripts/crew/workers.mjs`, and made the `claude_crew` command pass `--model` for the stage. The complex set is derived from `QWEN_ROUTING`'s max tier, so claude_crew and qwen agree on what counts as judgement work. Every other stage, and any stage not listed, runs on LongCat-2.6-Flash-Preview. Overrides: `CREW_CLAUDE_CREW_MODEL_<STAGE>` for one stage, `CREW_CLAUDE_CREW_MODEL` for all. Verified against the LongCat account's model list (`LongCat-2.5`, `LongCat-2.6-Flash-Preview`) and a live one-word call through `claude-crew --model LongCat-2.6-Flash-Preview`, which returned `ok`.

## Outcome

- ✅ Impact: claude_crew spends the cheaper 0.5x model on brief-following stages and keeps LongCat-2.5 for judgement stages.
- 🧪 Tests: `node --test` on the new routing test plus the qwen and claude routing tests, 19 passing, 0 failing.
- 📁 Files: workers.mjs (routing table, function, command), one new test, this PHR.
- 🔁 Next prompts: decide when to set claude_crew back to ok; decide the OpenClaw primary model.
- 🧠 Reflection: the quota looks per model, since 2.5 and 2.0 answered 402 while 2.6 Flash Preview answered 200 at the same moment.

## Handoff (for CEO and agents)

- Shipped / changed: claude_crew now passes `--model` per stage. Not committed, not pushed, no PR yet.
- Decisions the team must respect: complex means QWEN_ROUTING max tier (owner, 2026-12-25). Use the env overrides, not a code change, to move one stage.
- Pending / next owner: claude_crew health is still `down` (set by lead on 2026-12-24, no expiry); the owner or lead sets it ok with `crew health claude_crew ok`. A 402 on a complex stage cools the whole worker, so light stages pause with it. The owner chooses whether to split cooling per model.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: LongCat-2.5 answered 402 "Usage limit reached" while LongCat-2.6-Flash-Preview answered 200; worker-level cooling cannot tell the two apart.
- Graders run and results (PASS/FAIL): node --test routing suites PASS (19 of 19); check:no-em-dash on the touched files PASS (0 matches).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): cool claude_crew per model so a 2.5 quota hit leaves 2.6 stages running.
