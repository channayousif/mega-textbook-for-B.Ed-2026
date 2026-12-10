---
id: 20261404
title: Crew alerts for silent stalls, long cooling and stuck jobs
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-crew-alerts
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1091, #1092"
  adr: null
  pr: "#1107"
files:
  - scripts/crew/idle.mjs
  - scripts/crew/crew.mjs
  - tests/crew/idle.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (277 pass)
  - crew status on a copy of the live state
---

## Prompt

analyse the https://agentfactory.panaversity.org/automating-repeatable-processes/overview/ and find opportunities to benefit our project for a more organized and efficient processes and workflows in this repo, consider yourself a forward deployed engineer also read and analyse https://docs.google.com/document/d/17rGiGWE0HqxX2QH13ZcW6cWelTADKw5hagExVBaqMY4/edit?usp=sharing. I want to tweak this project with leading research in the field.

(Phase 1 of the approved Feature 040 plan: tasks T005 and T006.)

## Response snapshot

The case study's "drift alerts" control and its exceptions table. On 2026-12-10 nothing ran for
8.5 hours and nobody was told. New pure module `scripts/crew/idle.mjs`:
- **Idle:** jobs are queued, none runs, and no pause, resource hold or recorded lane wait explains
  it. It raises a ⚠️ alert after 2 hours, repeats every 6 hours, and sends a ✅ line when work flows
  again. It runs as a tick phase.
- **Long cooling:** a worker parked for more than 24 hours, named with its last error. It goes in
  the daily digest and `crew status`.
- **Stuck jobs:** a job queued for more than 72 hours, or with no worker left in its chain. It goes
  in the digest and `crew status`.

On a copy of the live state, `crew status` showed codex and qwen parked until 12-18 and 12-30, and
13 stuck jobs, the oldest at 11 days. It also showed the disk floor holding launches.

Ops in the same prompt:
- The root disk reached 219 MB free (100%). Six full session worktrees from this conversation, each
  about 3.2 GB, were the main cause.
- Removed the five whose branches were pushed and clean (#1078, #1083/#1085, #1088, #1090, #1106),
  after checking each for unpushed or uncommitted work. Free space is back to 17 GB.

## Outcome

- ✅ Impact: a silent stall is reported within 2 hours; parked workers and stuck jobs are named every day.
- 🧪 Tests: 277 crew tests pass (4 new).
- 📁 Files: idle.mjs, crew.mjs (tick phase, digest, status), idle test.
- 🔁 Next prompts: `crew doctor` (#1093), per-channel stops (#1094), metrics (#1095).
- 🧠 Reflection: session worktrees are full checkouts; a session must remove each one as soon as its branch is pushed.

## Handoff (for CEO and agents)

- Shipped: idle alert, long-cooling and stuck-job lines.
- Decisions to respect:
  - An expected wait (media hours, a busy lane or ledger, a pause, a resource floor) is not idle.
  - Remove session worktrees once their branch is pushed: one checkout is about 3.2 GB.
- Pending: the lead clears or retires the 13 stuck jobs; `~/crew-wt` holds 30 GB of crew worktrees worth a cleanup pass; the owner approves this PR.
- Issues: closes #1091 and #1092 on merge.
