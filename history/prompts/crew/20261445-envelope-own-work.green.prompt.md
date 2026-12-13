---
id: 20261445
title: Envelope check counts only the job's own changes
stage: green
date: 2026-12-13
surface: agent
model: claude-opus-5-5
feature: none
branch: crew/envelope-own-work
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/envelope.mjs
  - scripts/crew/crew.mjs
  - tests/crew/envelope.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (347 pass, 1 new)
---

## Prompt

yes fix the envelope check

## Response snapshot

**The problem:** `finishSuccess` listed a job's files with `git diff <startHead>..HEAD`. When a worker
merges main in, or the branch is rebuilt on a newer base, every file main changed meanwhile counted as
the job's own. That produced false "outside" logs: 2512 files for GUHQ-301 U7, whose real diff is 19
files, and 85 for EFMP-408 U4, whose real diff is 15. In enforce mode the same mistake could fail a
clean job.

**The fix:**
- New `envelope.mjs` `ownWork(produced, branchDiff)` keeps only the files that the branch also changes
  against main (`origin/main...HEAD`).
- If git cannot read that diff, every produced file still counts, so a stray file is never hidden.
- `crew.mjs` passes the filtered list to the envelope check.

## Outcome

- ✅ Impact: the envelope logs only real strays, and enforce mode cannot fail a job for main's changes.
- 🧪 Tests: 347 crew tests pass, 1 of them new.
- 📁 Files: as listed.
- 🔁 Next prompts: none.
- 🧠 Reflection: "since the job started" and "what the branch changes" differ once main is merged in.

## Handoff (for CEO and agents)

- **Shipped:** the envelope check is scoped to the job's own changes.
- **Decisions to respect:** observe and enforce modes are unchanged, and no stage's scope changes.
- **Pending:** none.
- **Issues affected:** none.
