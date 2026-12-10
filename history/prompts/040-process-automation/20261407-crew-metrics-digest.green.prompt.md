---
id: 20261407
title: Crew metrics digest from job histories
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-metrics
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1095"
  adr: null
  pr: null
files:
  - scripts/crew/metrics.mjs
  - scripts/crew/crew.mjs
  - tests/crew/metrics.test.mjs
  - ops/OWNER-PROMPTS.md
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (291 pass, 3 new)
  - node scripts/crew/metrics.mjs on the live board (7 and 30 days)
  - crew.mjs digest --dry-run and cmd "crew metrics" --dry-run
---

## Prompt

merged

(Phase 1 of the approved Feature 040 plan continues with task T009, stacked on #1111.)

## Response snapshot

T009 is the case study's "measure it" step. The new `scripts/crew/metrics.mjs` computes numbers
from data the crew already writes: each job's `history` and the decision log. Nothing new is
recorded, and every number can be checked against a job's history by hand.

For the jobs that landed in a window, it reports:
- **Per job:** queue wait, run time, lead time, retries, limit hits and fix jobs.
- **CI red rate:** counted per PR, either a batch PR or a single-job PR.
- **Owner latency:** time from a C-### question to its answer.

Where it shows up:
- A one-line summary goes in the daily digest.
- `crew metrics [days]` shows a table per stage.
- HELP and the owner prompt sheet list the command.

Live, last 7 days: 58 jobs landed. Median wait was 18 m, run 29 m and lead 5.0 h. 21% of jobs were
retried, and 5% of 42 PRs went CI red. There were 25 limit hits. review_en waited a median 9.9 days
and repair_en 3.1 days: the G3 queue is the bottleneck the assessment named.

## Outcome

- ✅ Impact: the owner sees the crew's performance and where work waits, every day, without opening logs.
- 🧪 Tests: 291 crew tests pass (3 new).
- 📁 Files: metrics.mjs, crew.mjs (digest, command, HELP), metrics test, owner prompt sheet, tasks.md.
- 🔁 Next prompts: Phase 2 (#1096-#1100) after Phase 1 lands; Phase 3 waits on the owner's decisions.
- 🧠 Reflection: owner approval time for packs and Studio (media.json) is not measured yet, because the request time is not recorded; add it with the Phase 2 action ledger.

## Handoff (for CEO and agents)

- Shipped: metrics digest line and `crew metrics`.
- Decisions to respect: metrics are derived only from existing history; do not change the wording of
  history events (`launched on`, `done on`, `merged`, `CI red`, `hit a limit`) without updating
  `jobFacts`.
- Pending: the owner approves #1110, then #1111, then this PR (stacked in that order). Phase 1 is
  complete once they merge.
- Issues: closes #1095 on merge.
