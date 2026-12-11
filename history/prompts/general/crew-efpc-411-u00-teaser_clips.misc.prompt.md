---
id: crew-efpc-411-u00-teaser_clips
title: EFPC-411 teaser clips (shots 1-5 made, shot 6 held on quota)
stage: misc
date: 2026-12-11
surface: agent
model: claude
feature: 029-notebook-studio
branch: crew/efpc-411-u00-teaser_clips
user: crew
command: crew job efpc-411-u00-teaser_clips
labels: [claude, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
tests:
  - node scripts/media/teaser-clips.mjs efpc-411 (QG1 and QG2 pass on shots 1-5, exit 3)
---

## Prompt

Read .crew/brief.md and carry it out: record the owner's script approval for efpc-411-ur, then run teaser-clips.mjs efpc-411, review each take and advance to clips-qa.

## Response snapshot

Recorded script-approved (sha 251f10a6...). teaser-clips.mjs made shots 1-5 (QG1 pass, QG2 pass); shot 6 hit the gflow hourly cap (MEDIA-HOLD until 2026-12-11T17:02:33Z, exit 3). Takes committed; strips not yet reviewed, no clipqa verdicts recorded.

## Outcome

- ✅ Impact: efpc-411-ur is script-approved with 5 of 6 takes recorded.
- 🧪 Tests: QG1/QG2 automatic checks pass for shots 1-5.
- 📁 Files: specs/studio/teasers/media-teasers.json
- 🔁 Next prompts: rerun teaser-clips.mjs efpc-411 after the hold, then review strips and clipqa.
- 🧠 Reflection: the run is paced about 4 to 7 minutes per shot; use a background run.

## Handoff (for CEO and agents)

- Shipped / changed: script-approved recorded; takes for shots 1-5 in the ledger.
- Decisions the team must respect: owner approval stands; no publication.
- Pending / next owner: shot 6 generation, strip review of all six, clipqa, advance to clips-generated and clips-qa.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: foreground timeout on a paced run (use background).
- Graders run and results (PASS/FAIL): automatic QG1/QG2 PASS shots 1-5.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
