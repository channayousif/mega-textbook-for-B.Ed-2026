---
id: 20264657
title: Crew licence-e-u00 teaser clips r2
stage: misc
date: 2027-01-01
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/licence-e-u00-teaser_clips-r2
user: crew
command: none
labels: ["claude", "crew"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
tests:
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Made the missing shots 6 to 9 of licence-e-ur through gflow and recorded a verdict on each.
Shot 7's first attempt returned no media URL; the script recovered it on the next run.
The retakes of shots 1, 3 and 4 did not start: the hourly Veo cap was reached
(MEDIA-HOLD, next at 2026-12-31T23:32:51.204Z). The item stays at `script-approved`.

## Outcome

- ✅ Impact: all nine shots now have a first take; shots 2, 5 and 7 are usable.
- 🧪 Tests: `npm run check:content` passed (14 gates).
- 📁 Files: the licence-e-ur item in the teaser ledger, and this PHR.
- 🔁 Next prompts: retake shots 1, 3, 4, 6, 8 and 9 after the cap resets.
- 🧠 Reflection: QG2 scored 1.0 on takes with picture faults, so every strip needs reading.

## Handoff (for CEO and agents)

- Shipped / changed: takes 1 of shots 6 to 9 recorded with verdicts. Shots 6, 8 and 9 fail (uncovered hair and lettering; world map, emblem and uncovered hair; drawn subscribe button). Shot 7 passes with notes.
- Checked (local / CI / live, or "not checked"): local content gates pass; CI not checked; live not checked; nothing uploaded.
- Decisions the team must respect: none new. The approved script and prompts are unchanged.
- Pending / next owner: crew claude worker, first retake each of shots 1, 3, 4, 6, 8 and 9 (`node scripts/media/teaser-clips.mjs licence-e --shots 1,3,4,6,8,9`), then clips-generated and clips-qa. The hourly cap of 5 means at least two runs.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: drawn overlays, map posters and uncovered hair despite the style text; Flow returned no media URL once.
- Graders run and results (PASS/FAIL): check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): if a retake fails the same way, propose changed shot prompts to the owner before spending the second retake.
