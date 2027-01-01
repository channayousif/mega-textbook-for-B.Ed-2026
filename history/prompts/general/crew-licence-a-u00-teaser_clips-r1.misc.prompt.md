---
id: crew-licence-a-u00-teaser_clips-r1
title: LICENCE-A teaser clips generated and checked, ledger at clips-qa
stage: misc
date: 2026-12-28
surface: agent
model: claude-sonnet-5-5
feature: none
branch: crew/licence-a-u00-teaser_clips-r1
user: crew
command: studio-teaser
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/general/crew-licence-a-u00-teaser_clips-r1.misc.prompt.md
tests:
  - node scripts/media/teaser-clips.mjs licence-a (QG1 and QG2 on every take)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

The ledger item was already script-approved. `teaser-clips.mjs licence-a` made shots 5 to 8 (shot 2 retake and shots 1, 3, 4 were already recorded). I read every strip and transcript (8 frames for shots 6 to 8) and recorded: shots 5, 7, 8 pass; shot 6 pass-with-notes (two boys, teacher lips move on a voice-over shot); shot 2 take 2 pass-with-notes (take 1 failed for bareheaded teacher). Head covering checked on every frame read. Advanced to clips-generated, then clips-qa. No upload, nothing public.

## Outcome

- Impact: licence-a-ur is at clips-qa with 8 passing takes (10 credits each, 90 in total with the shot 2 retake).
- Files: ledger item licence-a-ur only, this PHR. Media stays in ~/studio-media.
- Next: assemble (assemble-teaser.mjs licence-a ur) with the chosen takes.

## Handoff (for CEO and agents)

- Shipped / changed: all 8 LICENCE-A clips generated and QA-passed; ledger state clips-qa.
- Decisions the team must respect: the owner publishes; assembly and upload stay private.
- Pending / next owner: assemble stage. Shot 3 has on-camera lip movement (voice-over intended) and shot 2 starts with the cloth hiding the teacher for about 4 s, so trim the head when assembling.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: shot 2 take 1 bareheaded teacher (fixed by retake); shot 6 shows two boys.
- Graders run and results (PASS/FAIL): QG1 and QG2 pass on all chosen takes.
- Next experiment: none.
