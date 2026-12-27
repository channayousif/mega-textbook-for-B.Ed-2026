---
id: 20264615
title: Crew max mode, a timed switch with reviewer waivers, tied to host resources
stage: general
date: 2026-12-27
surface: agent
model: claude-sonnet-5-5
feature: crew
branch: crew/claude-crew-routing-waiver
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: history/adr/0019
  pr: null
files:
  - scripts/crew/maxmode.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/workers.mjs
  - tests/crew/max-mode.test.mjs
  - history/prompts/general/20264615-crew-max-mode.general.prompt.md
tests:
  - tests/crew/max-mode.test.mjs
  - tests/crew/claude-crew-routing.test.mjs
---

## Prompt

It is good to make a crew max mode with waiver options,

Answers to the clarifying questions: max mode changes parallelism, waivers, the worker pool and quota use. "Remember to watch system resources so that the crew keeps working smoothly, all above permissions are tied to available system resources. We don't want to stall the crew on overdoing." Waivers are time based, like "for 2 hours". Max mode is timed, 1 hour by default, 12 hours at most.

## Response snapshot

Added `scripts/crew/maxmode.mjs` (pure functions) and small hooks in `crew.mjs` and `workers.mjs`. Commands: `crew max on [30m|2h|...] [waive <family,...>]`, `crew max off`, `crew max status`. While on: one extra text slot only when memory and disk are 2 GiB and 8 GB above the normal launch floors; any healthy full worker may take a text stage after its chain (never the opencode lanes, never media lanes); the named families are exempt from the reviewer-independence rule; claude_crew uses its per-stage model table instead of the global override. It ends by itself and the tick reports it.

## Outcome

- ✅ Impact: the owner can lift limits for a bounded time without a code change, and the crew falls back to normal limits whenever resources are tight.
- 🧪 Tests: node --test on max-mode, claude-crew-routing, qwen-routing and claude-routing, 28 of 28 passing. The command path was run through the real handler on an isolated copy of the state, and a dry-run tick with max mode on completed.
- 📁 Files: maxmode.mjs, crew.mjs, workers.mjs, one new test file, this PHR.
- 🔁 Next prompts: decide whether max mode should also show on the board's "Resume here" lines.
- 🧠 Reflection: LongCat-2.5 answered 402 earlier, so full-tier models in max mode may cool claude_crew; it is the one part not covered by the resource condition.

## Handoff (for CEO and agents)

- Shipped / changed: the max mode module and hooks. Off by default; nothing changes until `crew max on`.
- Decisions the team must respect: a waiver only exempts a family from the reviewer rule for author-based reviews (review_en, review_ur). Reviews stay advisory; the human G3/G5 sign-off of ADR-0019 is unchanged. Duration is 1 hour by default and capped at 12 hours (owner, 2026-12-27).
- Pending / next owner: owner merges the PR (crew.mjs and workers.mjs are protected files). CI and a live run with max mode on are not checked yet.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: quota exhaustion on the full-tier model is not a host resource, so max mode cannot guard against it.
- Graders run and results (PASS/FAIL): node --test 28 of 28 PASS; check:no-em-dash on touched files PASS (0 matches).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): cool claude_crew per model so a 2.5 quota hit leaves 2.6 stages running.
