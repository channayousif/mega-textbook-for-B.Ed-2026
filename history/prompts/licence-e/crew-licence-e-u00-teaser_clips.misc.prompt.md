---
id: 20264657
title: LICENCE-E teaser clips, script approval recorded, generation held on quota
stage: misc
date: 2026-12-31
surface: agent
model: claude-sonnet-5-6
feature: 029-notebook-studio
branch: crew/licence-e-u00-teaser_clips
user: crew
command: none
labels: [claude, crew, teaser, licence-e, media-hold]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/licence-e/crew-licence-e-u00-teaser_clips.misc.prompt.md
tests:
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Recorded the owner's script approval for licence-e-ur (script sha256 912a7308...d97e, matching the file) and ran
`node scripts/media/teaser-clips.mjs licence-e`. Shots 1 and 2 failed in gflow with Flow UI selector drift
(new-project button not visible); no file and no take. Shot 3 hit a pacing hold, so the script exited 3 and the job
stopped:
`MEDIA-HOLD: quota until 2026-12-31T19:00:00.000Z - paced: gflow.video: 70 of 50 units spent today; 10 more would pass the cap; next at 2026-12-31T19:00:00.000Z`

## Outcome

- ✅ Impact: licence-e-ur is script-approved; no clips exist yet.
- 🧪 Tests: npm run check:content passed (14 gates).
- 📁 Files: teaser ledger item and this PHR.
- 🔁 Next prompts: rerun teaser_clips after 2026-12-31T19:00Z, once the new-project problem is dealt with.
- 🧠 Reflection: licence-e has no Flow project yet, so it must create one, which is the step that failed.

## Handoff (for CEO and agents)

- Shipped / changed: licence-e-ur moved from scripted to script-approved in the teaser ledger.
- Checked (local / CI / live, or "not checked"): local check:content passed; CI not checked; no live output.
- Decisions the team must respect: none new.
- Pending / next owner: next teaser_clips job makes all 9 shots. Flow balance was still 730 after both failures (same as
  before each submission), so nothing was charged; the two "submitted" entries in the gflow journal are left for the
  script's recovery check to drop. gflow.video pacing still counts 20 credits for them. licence-a to licence-d map to
  Flow project f9e83902-4bb8-40fa-bd93-db53c1e36c7a in ~/.cache/mega-book/gflow-projects.json; licence-e-ur has no
  entry, so gflow tries to create a project and hits the selector drift. That file was not changed.
  Script quirks approved as written: shot 4 uses a masculine verb form for a woman narrator; shot 7's Urdu and Roman
  Urdu endings differ slightly.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: Flow UI selector drift on new project creation; daily pacing cap after 1,000 cycle credits.
- Graders run and results (PASS/FAIL): content gates PASS; QG1 and QG2 not run (no takes).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): map licence-e-ur to the shared licence Flow project before the next run.
