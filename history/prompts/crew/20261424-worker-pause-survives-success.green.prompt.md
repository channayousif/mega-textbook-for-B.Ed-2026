---
id: 20261424
title: A paused worker stays paused when a job on it finishes
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/crew-pause-survives-success
user: owner
command: none
labels: [board-direct]
links:
  spec: ops/crew/README.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/idle.mjs
  - scripts/crew/crew.mjs
  - tests/crew/worker-pause.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (329 pass, 2 new)
---

## Prompt

merged all

Continue

## Response snapshot

The owner had asked to pause the `claude` worker, and I set it `down`. The pause did not hold, for two
reasons:
1. **My edit lost a race with a tick.** My first edit was made while a tick held `tick.lock`, and the
   tick saved its older copy over it.
2. **The crew code erased the pause.** I re-applied it under the lock, but it was erased again:
   `crew.mjs` reset a worker to `{ state: 'ok', strikes: 0 }` whenever a job on it succeeded. When the
   job already running on claude finished, the pause was gone, and the crew launched new jobs on claude
   (`geng-300-u04-flashcards`, then `gqur-300-u02-refresh_figures`).

`cool()` had the same hole: a limit hit by a job still running on a paused worker would turn `down`
into `cooling`, which expires to `ok`.

The fix:
- New `isPaused` and `healthAfterSuccess` in `scripts/crew/idle.mjs`. A success clears cooling and
  strikes but never a `down`.
- `cool()` returns early for a `down` worker.
- Only `crew.mjs health <worker> ok` lifts a pause now.

Until this merges, a session watcher re-applies `claude down` under the tick lock every 5 minutes.
It has re-applied the pause twice, at 17:03Z and 17:18Z, and it stops once the fix is live in
`~/crew-system`.

## Outcome

- ✅ Impact: an owner or lead pause on any worker now holds until it is lifted on purpose.
- 🧪 Tests: 329 crew tests pass (2 new). They ran on a 272 MB export of main, because disk was too low for a 3.3 GB worktree.
- 📁 Files: idle.mjs, crew.mjs, test.
- 🔁 Next prompts: the owner merges; the owner resumes claude with `node scripts/crew/crew.mjs health claude ok` when wanted.
- 🧠 Reflection: hand edits to crew state need the tick lock, and the code must treat `down` as owner intent. The bug only showed because an owner pause met a job that finished successfully.

## Handoff (for CEO and agents)

- Shipped: a `down` worker is never lifted by a job's success or by a limit.
- Decisions to respect:
  - Only `health <worker> ok` lifts a pause.
  - Edit `~/.crew/mega-book/*.json` only while holding `tick.lock`.
- Pending: the owner approves this PR. `claude` stays paused at the owner's request.
- Issues: none.
