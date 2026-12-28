---
id: crew-licence-a-u00-media_assemble
title: LICENCE-A teaser assembled, not uploaded, end card clips the page address
stage: green
date: 2026-12-28
surface: agent
model: claude-sonnet-5-6
feature: 029-notebook-studio
branch: crew/licence-a-u00-media_assemble
user: M Yousif Channa
command: none
labels: [claude, crew, teaser, licence-a]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - history/prompts/029-notebook-studio/crew-licence-a-u00-media_assemble.green.prompt.md
tests:
  - media-qa.mjs short encoded (QG1) pass, 46.2 s, -15.7 LUFS, peak -1.9 dBFS
  - visual check of cut frames, end card and thumbnail (end card FAIL)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Assembled the licence-a-ur Short from the ledger's chosen takes (shot 2 take 2, take 1 for the rest)
to `~/studio-media/teasers/licence-a/ur/teaser.mp4` and advanced the item to `assembled`. No pip
shots, so no page screenshots. Stopped there: the end card clips the page address. Nothing was
uploaded and no upload intent was recorded.

## Outcome

- ✅ Impact: the cut exists and passes QG1 technical checks; it is not ready to upload.
- 🧪 Tests: QG1 encoded pass; end card visual check fail.
- 📁 Files: teaser ledger item and this PHR. Media stays outside git.
- 🔁 Next prompts: fix `endCardSvg` so a long path fits, re-assemble, then QG1, upload private, QG3.
- 🧠 Reflection: QG1 is technical only; the end card and backgrounds need eyes.

## Handoff (for CEO and agents)

- Shipped / changed: ledger `licence-a-ur` is `assembled` (not `qa-pass`).
- Checked (local / CI / live, or "not checked"): local as above; CI not checked; live not checked.
- Decisions the team must respect: do not upload this cut. An upload is recorded per item and is never repeated.
- Pending / next owner:
  - Lead or a code job: `scripts/notebook-studio/assemble-teaser.mjs` `endCardSvg` draws the 50-character path
    `/ur/licence/pedagogy/a-methods-and-foundations/` wider than its box, so both ends are cut. It also
    shortens the headline and the comment question with an ellipsis (the question loses "teen seconds").
    This is outside this job's teaser-only scope.
  - After re-assembly the generated thumbnail badge runs off the frame again. This job rebuilt it by
    calling `buildThumbnail` with badge `Licence · تدریسی طریقے`, frames from shot 1.
  - Owner: shot 5 has a small green plaque with invented Arabic-style lettering on the back wall
    (missed by the take check; a retake of shot 5 is take 2 and costs 10 credits). Shot 2 hides the
    teacher's face for about 4 s; it was not trimmed because the narration runs from 0 to about 7.6 s.
    Shot 3 (light blue, lip movement) and shot 6 (two boys) stand as noted by the take check.
  - `youtube.upload` was paced until 2026-12-28T02:47:28Z when checked.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: long licence route overflows the end card; long badge overflows the thumbnail.
- Graders run and results (PASS/FAIL): QG1 encoded PASS; end card visual FAIL.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): scale the end-card path font by its length.
