---
id: 20261468
title: OpenCode free-tier crew worker for light jobs
stage: general
date: 2026-12-22
surface: agent
model: claude-sonnet-5-5
feature: none
branch: feat/opencode-free-worker
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/workers.mjs
  - scripts/crew/doctor.mjs
  - tests/crew/worker-chains.test.mjs
  - tests/crew/social-stage.test.mjs
tests:
  - node --test tests/crew/*.test.mjs
---

## Prompt

reset opencode to it's free tier models and use it as crew member for light jobs

## Response snapshot

Added `opencode` back as a crew worker (family `opencode`) running `opencode run --auto -m opencode/deepseek-v4.1-flash-free`, ranked last on five light stages only: flashcards, slides, maint_docs, social_roundup, intel_distill. Reset `~/.config/opencode/opencode.json` (outside the repo) to the free `opencode` provider only (`enabled_providers`), with the model and small model set to the same free model; the old file is kept beside it as a dated backup. A headless run in a scratch repo edited a file and committed it.

## Outcome

- ✅ Impact: spare capacity for light jobs when the paid workers cool, at no cost.
- 🧪 Tests: crew suite 363 passed (run with the media-limits override file ignored).
- 🔁 Next prompts: add stages only after a light job on opencode merges cleanly.
- 🧠 Reflection: free models are the weakest worker, so the stage list is short and opencode is always last.

## Handoff (for CEO and agents)

- Shipped: the worker entry and chain changes; `CREW_OPENCODE_MODEL` overrides the pinned model when a free one is retired (`opencode models | grep opencode/`).
- Decisions to respect: opencode takes light, brief-following stages only, never reviews, media or authoring; every opencode result still goes through the normal gates and independent review.
- Pending: the crew picks it up after this merges and the crew checkout pulls main.
- Issues affected: none.

## Follow-up (same session)

Prompt: "opencode comes with two free models, chack if they have shared qota or separate, and make stategy accordingly"

Finding: the docs list about eleven free models, not two. The free models share one unpublished usage limit (a third-party test on 2026-10-23 saw every free model fail at once and switching models did not help); the official docs give only SubQ Savant 1.4 its own daily request limit. Strategy: two workers, `opencode` (DeepSeek V4.1 Flash, the shared pool) and `opencode_subq` (SubQ Savant 1.4, the separate pool), each with its own health and cooldown, ranked last on the same five light stages. No rotation across the other free models (no extra capacity). Only models whose terms do not train on prompts are allowed (`OPENCODE_ALLOWED`); the stealth and Nemotron trial models are excluded. `--print-logs --log-level ERROR` is passed so a free-limit error reaches the log instead of looking like a hang. Both models completed a headless edit-and-commit in a scratch repo.
