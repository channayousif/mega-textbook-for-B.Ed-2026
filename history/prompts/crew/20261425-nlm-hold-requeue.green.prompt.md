---
id: 20261425
title: NotebookLM holds requeue pack jobs instead of failing them; disk reclaimed
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/crew-nlm-hold-requeue
user: owner
command: none
labels: [board-direct]
links:
  spec: ops/crew/README.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/resources.mjs
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - tests/crew/resources.test.mjs
  - tests/crew/nlm-hold.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (332 pass, 3 new)
---

## Prompt

ok, move on to next step

## Response snapshot

With Feature 040 done, the next items were disk space and the two pack jobs that had failed three
times.

**Disk.** 11 GB was free, close to the crew's 8 GB launch floor; `~/crew-wt` held 39 worktrees using
37 GB. I removed 23 worktrees of merged or closed jobs, without `--force` and under the tick lock;
each was checked first for no uncommitted changes and no commits beyond main:
- 20 worktrees of `~/crew-system`;
- 3 that belonged to `~/deploy/mega_book`. Only the worktree folders and records went; the deploy
  checkout stayed clean on main.

Free space is now 35 GB. Left in place:
- the career crew's 12 worktrees;
- `sem4-gov` and `sem4-intake-eval`;
- every running, queued and red job's worktree.

**GENG-300 1.2 pack_make, failed 3 times.** All three attempts found `nlm.studio` at its daily cap and
stopped correctly with a handoff, and the crew failed each one as "committed only a PHR". Two gaps
caused that:
1. **Launch.** The notebook lane launches when NotebookLM *or* upload has room, so a job whose next
   step is NotebookLM launched into a hold.
2. **Requeue.** Only `teaser_clips` turned a `MEDIA-HOLD:` line into a requeue that uses no attempt.

The fix:
- `laneChannels` takes the pack step: a `notebooklm` step needs `nlm.studio` (or `nlm2.studio`) itself.
- The `paceNlm` brief tells the worker, on a hold, to print a `MEDIA-HOLD: quota until <time>` line
  and commit nothing.
- `mediaHoldRequeue` now covers `studio_media`, `audio_overview` and the pack stages. It records Flow
  quota only for clips, because NotebookLM holds are already counted by `pacing.mjs`.

**EFMP-301 4.1 pack_make.** Its attempts died without an exit file, so they were killed from outside,
and the logs and journal show no cause.

Both jobs were requeued with `crew retry`. The settings warning in their logs comes from a `Write(...)`
deny rule that Claude Code says is unused. It belongs to the ADR-0031 video approval guard, so it is
left to the owner.

## Outcome

- ✅ Impact: NotebookLM caps no longer burn pack jobs' attempts, and the crew has room to work again.
- 🧪 Tests: 332 crew tests pass (3 new).
- 📁 Files: resources.mjs, media.mjs, crew.mjs and two test files.
- 🔁 Next prompts: watch the two retried pack jobs; if EFMP-301 4.1 dies without an exit file again, look into how it is killed.
- 🧠 Reflection: "nothing to commit" has two meanings, "I failed" and "I was told to wait", and the crew could not tell them apart without a machine-readable line.

## Handoff (for CEO and agents)

- Shipped: step-aware NotebookLM launch room, and hold requeue for pack and Study Studio jobs.
- Decisions to respect:
  - A pacing hold ends with a `MEDIA-HOLD:` line and no commit.
  - Do not edit the video approval deny rules without the owner (ADR-0031).
- Pending: the owner approves this PR; the two pack jobs are retried; the `claude` worker stays paused.
- Issues: none.
