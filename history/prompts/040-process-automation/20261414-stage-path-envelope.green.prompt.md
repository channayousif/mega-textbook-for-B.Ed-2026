---
id: 20261414
title: Stage-to-allowed-paths envelope checked after each job
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-path-envelope
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1098"
  adr: null
  pr: null
files:
  - scripts/crew/envelope.mjs
  - scripts/crew/crew.mjs
  - tests/crew/envelope.test.mjs
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (295 pass, 4 new)
  - replay over every crew job merged since 2026-11-01 (874 jobs on checked stages)
---

## Prompt

yes, fix the test and start phase 2

## Response snapshot

T012 is the case study's least privilege, applied to the files each job may change. Until now the
brief's "Scope" section was prose only. New `scripts/crew/envelope.mjs`, checked in
`finishSuccess` before anything is pushed:
- **enforce:** media, packs, Study Studio, teasers, social roundup, the daily intelligence note
  and the maintenance survey. A file outside the stage's scope fails the job, and the worker gets
  the list back ("revert these").
- **observe:** corpus stages (author, repair, translate, figures, illustrations, flashcards,
  slides). They legitimately touch shared files, so files outside the course are only logged on the
  job, to learn the real envelope before enforcing it.
- **unchecked:** fix, salvage, maintenance tasks and reviews. Their tasks name what they touch,
  and maintenance PRs are reviewed by another model family.

The case for enforcing is a replay over the 874 crew jobs on checked stages merged since 11-01: 155 jobs on the
enforced stages, with 0 files outside their scope. The observed stages flagged only the expected
shared files (`glossary.json` twice, `flashcards-needed.json` 16 times, one
`svg-style-baseline.json`).

## Outcome

- ✅ Impact: a job cannot quietly change a file outside its stage's scope (scripts, other units, site code) on the enforced stages.
- 🧪 Tests: 295 crew tests pass (4 new); the replay found 0 false failures.
- 📁 Files: envelope.mjs, crew.mjs (finishSuccess), envelope test, tasks.md.
- 🔁 Next prompts: per-stage MCP (#1099), fenced briefs (#1100), then social intent (#1097) once #1120 lands.
- 🧠 Reflection: after a few weeks of observe logs, the corpus envelope can move to enforce with the shared files listed explicitly.

## Handoff (for CEO and agents)

- Shipped: path envelope (enforce for exact-scope stages, observe for corpus).
- Decisions to respect: a new file a stage must write goes into `envelope.mjs` together with its
  scope text, or that stage's jobs will fail.
- Pending: the owner approves this PR.
- Issues: closes #1098 on merge.
