---
id: 20264681
title: GENG-300 U1 studio media r3 - t3 four-cast video remade and held at YouTube upload pacing
stage: implement
date: 2027-01-02
surface: agent
model: longcat-2.5-preview
feature: 029-notebook-studio
branch: crew/geng-300-u01-studio_media-r3
user: crew
command: crew studio_media
labels: [claude_crew]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/geng-300/media-unit-01.json
  - history/prompts/029-notebook-studio/20264681-geng-300-u01-studio-media-r3-t3-video-remake-r4.implement.prompt.md
tests:
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
  - media-qa.mjs --kind video --stage source (pass)
  - media-qa.mjs --kind video --stage encoded (pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

The only item the owner asked to remake is `t3-en-video` ("Redo all videos according to new
instructions, debranding and character cast."). It is `placed` and public on YouTube
(`XEeyIya0_1I`), and the ledger cannot move a placed item back, so the replacement stays
`t3-en-video-p2` from the previous attempt.

- Unblocked `t3-en-video-p2`. The previous attempt had blocked it at the Gemini "creating videos"
  attestation dialog; that dialog is gone and a Task run on the first Gemini account worked again.
- Rebuilt the assembly to use the topic-3 scoped, owner-cut narration from the Content Pack v2 run
  of the same topic (`~/studio-media/packs/geng-300/unit-01/topic-03/narration.mp4`, 492 s, cuts
  confirmed by the owner on 2026-12-10) instead of the earlier whole-unit narration, which did not
  stay on topic 3.
- Used a four-cast edition of the pack-lesson skill (Noor, Sami, Lena, Zara, pasted from
  `specs/studio/characters/*/prompt-block.txt`) with the four front-view references and an English
  prompt that names the allowed on-screen words, the 29 s opener, the top-right logo zone and a
  per-character scene plan. Gemini Task (Neon) returned an 1920x1080 MP4 of 492.1 s.
- Inspected frames across the video: all four characters appear on-model, the text is English and
  legible, there are no logos, no numbered placeholders and no stray generated text. QG1 passed on
  the raw render (no silence over 4 s, no black run over 2 s).
- Framed the render with `scripts/media/pack/frame.mjs` (logo bug, 3 s closer, -14 LUFS, encoded on
  Kaggle CPU), then encoded with `audio-to-video.mjs` for the final file and the thumbnail.
  QG1 on the encoded file passed (-16 LUFS, -4.2 dBTP, 495.3 s).
- QG2 by transcript (`media/transcribe.mjs`, Workers AI): the content covers the whole topic with
  no wrong facts and no answer keys; noted transcript artifacts and three small on-screen wording
  points for the owner.
- The private upload could not start: `youtube.mjs upload-intent` returned a pacing hold on
  `youtube.upload` (the channel's hourly cap of 1 reached, next allowed 2027-01-01T20:11:34Z).
  The item stays at `qa2-pass`; nothing was uploaded.

## Outcome

- ✅ Impact: the t3 replacement is fully made and checked through QG2, ready for its private upload;
  the old public video is untouched.
- 🧪 Tests: `npm run build:content-status` then `npm run check:content` (14 gates) all PASS; QG1
  source and encoded both pass; QG2 transcript check pass-with-notes.
- 📁 Files: the ledger only; media stays under `~/studio-media/geng-300/unit-01/topic-03/p2/`.
- 🔁 Next prompts: resume after 2027-01-01T20:11:34Z, run `upload-intent` again, upload private,
  QG3, then the owner sheet.
- 🧠 Reflection: the committed prompt file (`video-debranded-cast.md`) and the four-cast recipe are
  now proven on a real unit; the earlier whole-unit narration was the main risk and is avoided.

## Handoff (for CEO and agents)

- Shipped / changed: `t3-en-video-p2` advanced `qa1-pass -> encoded -> qa2-pass` with the raw render,
  the framed/encoded file, the thumbnail and both QG1 gate records in the ledger; `t3-en-video`
  remains blocked with the owner's words and the old public video unchanged.
- Checked (local / CI / live): local QG1 and QG2 pass; the content gates pass; nothing was uploaded,
  so no live check was possible.
- Decisions the team must respect: the remake uses the topic-3 Content Pack narration, not the
  regenerated whole-unit narration; the final picture is the four-cast Gemini render, debranded of
  NotebookLM frames and framed with our own logo bug and closer.
- Pending / next owner: after the YouTube upload pacing resets (2027-01-01T20:11:34Z), the next job
  uploads `t3-en-video-p2` private, runs QG3 and the owner sheet. When it is published, the old
  `t3-en-video` manifest row and its public video `XEeyIya0_1I` should be replaced or unlisted so
  the topic does not show two videos. The p2 manifest row is `part: 2`, so `place-media.mjs` would
  append it beside the old unparted row.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a Gemini task can take about 20 minutes for an 8-minute lesson, so the
  job holds the producer well past a short command window; the upload pacing is shared with other
  jobs and can hold a finished item for nearly an hour.
- Graders run and results (PASS/FAIL): content gates PASS; media-qa source PASS; media-qa encoded
  PASS; QG2 PASS with notes.
- Prompt variant (if applicable): the four-cast edition of `specs/studio/gemini/skills/pack-lesson`.
- Next experiment (smallest change to try): keep the per-character scene plan and the allowed-word
  list, but ask the renderer to keep the opener title exactly "Sounds of English" and to title the
  th diagram "TH substitution".
