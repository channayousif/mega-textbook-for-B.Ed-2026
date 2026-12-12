---
id: 20261432
title: claude_crew runs flashcards, slides and figure refresh; stale reviews closed; owner checkout on main
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/claude-crew-light-stages
user: owner
command: none
labels: [board-direct]
links:
  spec: ops/crew/README.md
  ticket: "#1162"
  adr: null
  pr: null
files:
  - scripts/crew/workers.mjs
  - tests/crew/worker-chains.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (336 pass)
---

## Prompt

crew status

aude_crew to those stages' worker lists. 2. close them. sync with main

## Response snapshot

`crew status` showed nothing running since 05:15Z with 30 jobs queued. `claude_crew` was the only
free worker: `claude` is paused by the owner, codex is cooling to 12-18, qwen to 12-30, and agy is
retired.
- Media jobs wait for media hours (after 15:00 PKT, D-2026-0101).
- Flashcards, slides and refresh_figures had no free worker in their chains.
- The 21 `pr_review` jobs and 2 illustrate jobs need agy or codex.

The owner chose three actions:
1. **`claude_crew` added to the three Feature 032 chains** (refresh_figures, flashcards, slides),
   after codex and before qwen. Four jobs can now run.
2. **The 21 queued `pr_review` jobs closed** (status `closed`, a history line each), under
   `tick.lock`. Each reviewed PR was confirmed merged first. `prsToReview` only queues reviews for
   open PRs, so they do not come back.
3. **The owner checkout was synced with main.** It was clean, with no commits beyond main and its
   branch pushed. It moved from `fix/e2e-landing-specs` (1,773 behind) to `main` at #1174. This
   closes #1162.

## Outcome

- ✅ Impact: four light jobs run on claude_crew, the review backlog is gone, and owner sessions load
  current rules and skills.
- 🧪 Tests: 336 crew tests pass.
- 📁 Files: workers.mjs, worker-chains test.
- 🔁 Next prompts: the owner approves. New non-crew PRs still get a pr_review job that waits for
  codex, until agy or codex returns.
- 🧠 Reflection: when workers retire or cool, every stage chain needs a live worker, or its jobs
  wait silently. `crew status` now shows it, but the chains must be updated with the roster.

## Handoff (for CEO and agents)

- Shipped: claude_crew in three chains.
- Decisions to respect:
  - pr_review independence is unchanged: claude_crew is not a pr_review worker without an owner
    ruling.
  - The `claude` worker stays paused.
- Pending: the owner approves this PR.
- Issues: closes #1162.
