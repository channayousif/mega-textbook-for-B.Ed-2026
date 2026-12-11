---
id: crew-efmp-409-u00-teaser_clips
title: EFMP-409 teaser clips (shots 1-5 generated, MEDIA-HOLD at shot 6)
stage: misc
date: 2026-12-11
surface: agent
model: claude-sonnet-5-5
feature: 029-notebook-studio
branch: crew/efmp-409-u00-teaser_clips
user: crew
command: crew job efmp-409-u00-teaser_clips
labels: [claude, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
tests:
  - none (media job)
---

## Prompt

Read .crew/brief.md and carry it out: record the owner's approval of efmp-409-ur, run teaser-clips.mjs efmp-409, review every take, advance the ledger.

## Response snapshot

Recorded script-approved. teaser-clips.mjs generated shots 1-5 (take 1 each, QG1 pass, QG2 0.93+ for shots 4-5). Shot 6 hit the gflow hourly cap of 5: MEDIA-HOLD until 2026-12-11T11:47:45Z (exit 3). No clipqa verdicts recorded yet.

## Outcome

- ✅ Impact: five takes recorded in the ledger; item at script-approved.
- 🧪 Tests: none
- 📁 Files: specs/studio/teasers/media-teasers.json
- 🔁 Next prompts: rerun teaser-clips.mjs efmp-409 after the hold, then clipqa all six shots.
- 🧠 Reflection: first run was killed at the 10 min background limit; rerun recovered it.

## Handoff (for CEO and agents)

- Shipped / changed: ledger advanced to script-approved with takes for shots 1-5.
- Decisions the team must respect: none new.
- Pending / next owner: shot 6 after 11:47Z; clipqa of every strip; advance to clips-generated and clips-qa.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: hourly gflow cap stops a 6-shot teaser after 5 clips.
- Graders run and results (PASS/FAIL): n/a
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): start the job when the hourly window is empty.
