---
id: 20264619
title: Owner approval of three Shorts and the C06-1 script, and two test shots
stage: misc
date: 2026-12-28
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: media/approve-shorts-c06
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - specs/studio/lectures/c06-1/script.approval.json
tests: []
---

## Prompt

> approved

(In answer to: "Do you approve the three Shorts again? Reply 'approved', and the crew can start with two test shots of
LICENCE-A after the merge.")

## Response snapshot

Recorded the approval of LICENCE-A, B and C for their current hashes. `sync.mjs pull` found the owner's approval of the
current C06-1 script on the page and wrote its record. Made LICENCE-A shots 2 and 4 with the new prompt and read them.

## Outcome

- ✅ Impact: the fix of #1359 works on real clips: the teacher has the right dress in shot 2, which failed before.
- 🧪 Tests: both takes pass QG1 and the transcript match; frames read.
- 📁 Files: listed above.
- 🔁 Next prompts: send the 30-second test recording (#1338).
- 🧠 Reflection: the look of the pupils is followed less well than the look of the teacher.

## Handoff (for CEO and agents)

- Shipped / changed: three items at `script-approved`, the C06-1 script approval, two takes (20 credits).
- Checked (local / CI / live, or "not checked"): takes read frame by frame. CI runs on the PR. No Short was assembled or uploaded.
- Decisions the team must respect: approvals cover these hashes only. For LICENCE-B and C make two shots first and read
  every frame before the rest.
- Pending / next owner: the crew makes LICENCE-A shots 5 to 8, then B and C. The owner sends the test recording. The clip
  hold of 2026-12-27 is lifted.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: girls without a dupatta although `scene.cast.pupil` asks for it (shot 2, not shot 4).
- Graders run and results (PASS/FAIL): QG1 PASS x2; QG2 0.94 and 1.0.
- Prompt variant (if applicable): teaser@6 with `scene.cast`
- Next experiment (smallest change to try): name the girls separately in `scene.cast` if B or C shows the same.
