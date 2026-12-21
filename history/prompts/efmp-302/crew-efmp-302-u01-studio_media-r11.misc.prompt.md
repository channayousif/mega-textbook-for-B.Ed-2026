---
id: crew-efmp-302-u01-studio_media-r11
title: EFMP-302 Unit 1 Studio, upload the Urdu Topic 3 audio brief
stage: misc
date: 2026-12-21
surface: agent
model: claude-sonnet-5-5
feature: efmp-302
branch: crew/efmp-302-u01-studio_media-r11
user: crew
command: none
labels: [claude, crew, studio_media]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/efmp-302/media-unit-01.json
  - history/prompts/efmp-302/crew-efmp-302-u01-studio_media-r11.misc.prompt.md
tests:
  - npm run check:content (pass)
  - node scripts/check-studio-manifest.mjs (pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Uploaded t3-ur-audio-p1 private (CBogVQgu9sA), set playlist, thumbnail and synthetic media disclosure, rewrote the full description with yt-describe.mjs, and advanced it to qa3-pass. The next upload is held by the hourly cap until 2026-12-21T17:24:21Z.

## Outcome

- ✅ Impact: one more audio brief is private and checked; two remain.
- 🧪 Tests: content gates and studio manifest check pass.
- 📁 Files: the media ledger and this record.
- 🔁 Next prompts: resume the job after the upload hold.
- 🧠 Reflection: the hourly upload cap allows one item per run.

## Handoff (for CEO and agents)

- Shipped / changed: t3-ur-audio-p1 at qa3-pass, private, https://youtu.be/CBogVQgu9sA
- Decisions the team must respect: uploads stay private until the owner approves (FR-013).
- Pending / next owner: crew uploads t4-en then t4-ur, one per hour, then runs `sheet EFMP-302 1` for the owner.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS, check-studio-manifest PASS
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
