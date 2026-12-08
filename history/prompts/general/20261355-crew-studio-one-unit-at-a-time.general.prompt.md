---
id: 20261355
title: crew Study Studio one unit at a time
stage: general
date: 2026-12-08
surface: agent
model: claude-opus-5-5
feature: none
branch: fix/crew-studio-one-unit
user: owner
command: none
labels: ["board-direct", "crew", "studio-media"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - scripts/crew/media.mjs
 - scripts/crew/crew.mjs
 - tests/crew/studio-stages.test.mjs
tests:
 - node --test tests/crew/studio-stages.test.mjs (8 of 8 pass)
 - npm run test:crew (214 pass; the same 11 fail on unchanged main)
---

## Prompt

prioritize one unit ata time, those three units are stuck for long

## Response snapshot

Three Study Studio units (GENG-300 U1, GNAS-301 U3, EFMP-302 U1) had sat in the owner queue as
"in progress" since late November. Cause: each studio_media round stops at the pacing caps
(youtube.upload 1 an hour and 4 a day, nlm.studio), and the planner's loop guard in
scripts/crew/crew.mjs stops queueing a stage after two merged rounds whose need persists. Both
rounds of every unit had moved items forward, but the guard read them as a loop and the units
were never planned again.

Fix:
- scripts/crew/media.mjs: STUDIO_IN_PROGRESS 2 -> 1, and only the unit with the fewest items
  before qa3-pass gets a studio_media job; a new unit starts only when none is mid-way. Each
  job carries `progress` (the unit's item states).
- scripts/crew/crew.mjs: the two-merged-rounds guard lets a job through when its `progress`
  differs from the last merged round's, so pacing-limited rounds continue and a round that
  changed nothing still stops the loop.
- Tests cover one unit at a time, closest first, and the progress digest.

Board (lead, outside git): queued geng-300-u01-studio_media-r2 and set `crew prioritise
GENG-300`, so the closest unit (3 items at qa2-pass, upload and QG3 only) runs now.

## Outcome

- Impact: one Study Studio unit at a time, finished before the next starts; order GENG-300 U1
  (3 left), GNAS-301 U3 (7 left), EFMP-302 U1 (15 left).
- Tests: studio-stages 8/8.
- Files: media.mjs, crew.mjs, studio-stages test, this PHR.
- Next prompts: owner approves each unit on the Decisions page once all its items are private.
- Reflection: a loop guard needs a progress signal for stages that stop on purpose.

## Handoff (for CEO and agents)

- Shipped: one-unit-at-a-time Study Studio planning with a progress-aware loop guard.
- Decisions: owner ruling 2026-12-08, Study Studio works one unit at a time, closest to done
  first. The GENG-300 priority in control.json should be cleared once GENG-300 U1 reaches the
  owner watch.
- Pending: PR review by the reviewer account; the owner's spot-check of each finished unit.
- Issues affected: none.
