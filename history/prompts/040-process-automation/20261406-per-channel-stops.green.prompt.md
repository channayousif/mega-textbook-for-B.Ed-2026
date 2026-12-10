---
id: 20261406
title: Per-channel stop switches for outward actions
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-channel-stops
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1094"
  adr: null
  pr: null
files:
  - scripts/crew/stops.mjs
  - scripts/media/pacing.mjs
  - scripts/crew/crew.mjs
  - tests/crew/stops.test.mjs
  - ops/OWNER-PROMPTS.md
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (288 pass, 5 new)
  - crew.mjs cmd "crew stop" and "crew stop uploads" with --dry-run (live control.json unchanged)
---

## Prompt

merged

(Phase 1 of the approved Feature 040 plan continues with task T008, stacked on #1110.)

## Response snapshot

T008, the case study's kill switch, now one switch per outward channel:
- **Commands:** `crew stop|start uploads|publish|flow|nlm|social|merge|all`. `crew stop <job>`
  still stops a job; a group name decides which meaning applies. A bare `crew stop` lists what is
  stopped.
- **New module:** `scripts/crew/stops.mjs` holds the groups, reads `control.stops` straight from
  control.json, maps a channel to its group, and formats the replies.
- **Pacing:** `paceCheck()` returns a hold for a stopped channel, re-checked hourly, so `pace()`
  throws PaceHold. Every producer, the pacing CLI and `yt-describe` obey it without their own code.
- **Crew launches:** the lane `room()` check refuses a stopped channel, so lane jobs (uploads,
  NotebookLM, Flow) do not launch.
- **Merges:** the crew's auto-merge waits while `merge` is stopped or the crew is paused. CI and
  review still run. An owner's own "merge" answer to a protected-file question is not affected.
- **Social:** new social runs wait while `social` is stopped or the crew is paused.
- **Visibility:** `crew status` shows a ⛔ line listing the stops. HELP and `ops/OWNER-PROMPTS.md`
  list the commands.

## Outcome

- ✅ Impact: one message stops a single risky channel (for example, YouTube uploads after a warning) without pausing the whole crew.
- 🧪 Tests: 288 crew tests pass (5 new).
- 📁 Files: stops.mjs, pacing.mjs, crew.mjs, stops test, owner prompt sheet, tasks.md.
- 🔁 Next prompts: metrics digest (#1095).
- 🧠 Reflection: putting the check in `paceCheck` covers every producer at once; the MCP-driven uploads in crew jobs are covered at launch by `room()`, and fully in code once Phase 2's YouTube wrapper lands.

## Handoff (for CEO and agents)

- Shipped: per-channel stops, plus pause now also holds auto-merge and new social runs.
- Decisions to respect: a stop never kills a running job; it holds the next outward call. Stops
  live in control.json, so a producer run by hand obeys them too.
- Pending: the owner approves this PR after #1110 (this branch is stacked on it); T009 metrics next.
- Issues: closes #1094 on merge.
