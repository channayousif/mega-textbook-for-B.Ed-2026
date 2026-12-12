---
id: 20261426
title: A Study Studio round that met only the caps runs again the next PKT day
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/studio-stuck-round
user: owner
command: none
labels: [board-direct]
links:
  spec: ops/crew/README.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - tests/crew/studio-stages.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (333 pass, 1 new)
  - crew.mjs plan --dry-run on the live board plans efmp-302-u01-studio_media-r7; board.json unchanged
---

## Prompt

efmp302 is stuck in this state since long, check out why

## Response snapshot

EFMP-302 Unit 1 Study Studio has had 8 items at `qa2-pass` (made and content-checked, not yet uploaded)
since 2026-12-09, and no new round was planned in three days.

The cause is the planner's loop guard in `crew.mjs` `plan()`:
- After two merged rounds, a new round ran only if the ledger moved since the last round.
- Round r6 (2026-12-09) met the daily `youtube.upload` cap of 4/4 and changed nothing. Its first
  attempt committed only a PHR. The handoff listed the 8 items to upload once the cap reset.
- With the ledger unchanged, the guard stopped every later round permanently, though the caps reset
  each PKT day.
- With `STUDIO_IN_PROGRESS = 1`, EFMP-302 U1 stayed the unit "in progress", so no other unit was
  planned either. Only `studio_publish` jobs for already approved units ran.

The fix:
- The guard is now a pure function, `roundLoops` in `scripts/crew/media.mjs`.
- A round whose ledger did not move may run again once its last round ended on an earlier PKT day.
- Rounds that moved the ledger behave as before, and corpus stages (no `progress`) behave as before.
- A unit that cannot move for another reason costs at most one round a day.

## Outcome

- ✅ Impact: EFMP-302 U1 gets its next round (r7) on the first tick after merge, and the Studio queue
  moves again.
- 🧪 Tests: 333 crew tests pass (1 new). The planner dry-run on the live board plans
  `efmp-302-u01-studio_media-r7`.
- 📁 Files: media.mjs, crew.mjs, studio-stages test.
- 🔁 Next prompts: the owner approves; after the merge, the crew uploads the 8 items private across
  the paced days.
- 🧠 Reflection: a loop guard keyed only on "no state change" can't tell a real loop from a quota
  wait. Any guard on media rounds needs a time dimension that matches the caps.

## Handoff (for CEO and agents)

- Shipped: `roundLoops`, a daily reset of the Studio no-progress guard.
- Decisions to respect:
  - Pacing caps are unchanged.
  - One Studio unit at a time (owner, 2026-12-08) is unchanged.
- Pending:
  - The owner approves this PR.
  - r6's handoff says `1EDcts9vRag` (t1-en-audio-p1) is already public while the ledger says
    `qa3-pass`. Confirm with the owner before the sheet is finalised.
- Issues: none.
