---
id: 20261366
title: Content pack decisions flow faster and show their state
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/038-pack-decisions-flow
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040
  pr: null
files:
  - src/lib/contentPacks.ts
  - src/pages/app/admin/content-packs.tsx
  - tests/unit/media-pack-decisions.test.mjs
  - scripts/crew/resources.mjs
  - scripts/crew/media.mjs
  - scripts/crew/decisions-fast.sh
  - tests/crew/resources.test.mjs
  - tests/crew/media-stages.test.mjs
  - ops/crew/README.md
tests:
  - vitest media-pack-decisions, media-pack-system, media-pack-review (20 pass)
  - node --test tests/crew resources, media-stages, pack-gates, studio-stages (34 pass)
  - tsc --noEmit (no errors in the changed files)
---

## Prompt

many of the content packs are waiting on me in the dashboard, unfortunately some of them do not have prober approving or feedback mechanism. some of them have approve buttons but don't work.  check the approval and feedback system and make the process more efficient.

(Earlier crew actions in the same session, recorded here: "approved 1078, retry the job", "merge on
green" and "turn on the Claude-crew worker".)

## Response snapshot

Diagnosis from the live data:
- The decisions did work. Every pack-gate decision (EFMP-301 4.1 cuts, GENG-300 1.1 script and cuts,
  1.3 script) was applied, with media.json approvals matching the gate file sha.
- Once applied, the gate left owner_queue, so its buttons went away. But the console row (synced only
  when a pack job runs `pack.mjs sync`) still said the stage was "waiting-owner". The page kept saying
  "Waiting for you" and showed only a CLI command, so the owner saw a waiting pack with no way to act.
- GENG-300 1.1 cuts was approved three times in three minutes. Two were withdrawn as superseded,
  because nothing near the buttons changed state.
- Every stage also showed manual "Mark ..." buttons that stay disabled until the checklist is ticked,
  and whose effect the next sync overwrites. These look like approve buttons that do nothing.
- Approvals waited up to 15 minutes for the tick, then for the one pack slot shared by script drafts and
  video jobs.

Changes:
- Console lib: `standingDecision`, `ownerWaiting`, `gateKey` and `decisionLine`. A queued or applied
  decision made after the stage's last sync counts as decided.
- Console page:
  - A "Waiting for your decision" list across all packs, with Review and decide buttons.
  - A decided stage shows "Decided, crew working" with where the crew is, plus Change my decision, and
    the decision buttons are hidden.
  - Counts exclude decided stages.
  - The manual controls are folded into a collapsed section that says syncs overwrite them.
- Crew: pack_prep gets its own ledger per topic, so script drafts run side by side. pack_make and
  pack_finish share one ledger, so one Gemini assembly or render runs at a time. The pack brief now
  says to run long steps in the foreground and to reuse earlier renders. EFMP-301 4.1 failed three times
  because the worker backgrounded the frame render and ended its turn.
- `scripts/crew/decisions-fast.sh`: cron every 3 minutes between ticks, applying console decisions within
  minutes.

Earlier crew actions: merged #1078 on green with the reviewer's approval, at the owner's request.
Retried `efmp-301-u04-pack_make-t01`. Released the held `claude` worker (owner, 2026-12-10 00:49 PKT).

## Outcome

- ✅ Impact: no more "waiting for you" without buttons; one list of what needs the owner; decisions applied within minutes; script drafts no longer queue behind video work.
- 🧪 Tests: 20 vitest and 34 node:test cases pass; tsc clean on the changed files.
- 📁 Files: console lib, page and test; crew resources, media brief and tests; decisions-fast.sh; crew README.
- 🔁 Next prompts: retry `efmp-301-u04-pack_make-t01` after merge; install the decisions-fast cron line.
- 🧠 Reflection: a state the page derives from two sources (crew sync, owner decisions) needs both on screen.

## Handoff (for CEO and agents)

- Shipped: console decision state and queue; per-topic pack_prep ledger; foreground rule in pack briefs; decisions-fast.sh.
- Decisions to respect:
  - Only one pack_make or pack_finish runs at a time; pack_prep runs per topic.
  - The owner approved the old GENG-300 Unit 1 and GNAS-301 Unit 3 Study Studio cards on 2026-12-10, so
    those items go public at media hours. That is the owner's call.
- Pending:
  - The lead retries the red EFMP-301 4.1 pack_make after merge, and installs the cron line on the host.
  - The owner decides GENG-300 1.2's script.
  - The owner re-signs Gemini profile 2 into Pro.
- Issues: none.
