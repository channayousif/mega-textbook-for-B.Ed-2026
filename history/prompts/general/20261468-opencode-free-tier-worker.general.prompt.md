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
