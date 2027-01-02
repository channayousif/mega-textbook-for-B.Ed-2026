---
id: 20261476
title: GENG-300 U1 studio media r3 - t3 video remake blocked at the Gemini attestation
stage: implement
date: 2026-12-26
surface: agent
model: claude-sonnet-5-6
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
  - specs/studio/prompts/video-debranded-cast.md
  - history/prompts/029-notebook-studio/20261476-geng-300-u01-studio-media-r3-t3-video-remake.implement.prompt.md
tests:
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

The only item the owner asked to remake is `t3-en-video`. It is `placed` and public on YouTube
(`XEeyIya0_1I`), and the ledger cannot move a placed item back, so it was blocked with the owner's
words and a replacement, `t3-en-video-p2`, was planned.

- Blocked `t3-en-video` with the owner's note ("Redo all videos according to new instructions,
  debranding and character cast.") and planned `t3-en-video-p2` (`video`, topic 3, English, part 2)
  with the new prompt file `specs/studio/prompts/video-debranded-cast.md` v1, which records that the
  NotebookLM narration is debranded with `debrand.mjs` and assembled with the four-character cast.
- NotebookLM made a new explainer narration (artifact `7cc747f8-6ece-4387-b4b8-8e08f355edd3`,
  508.8 s) and it passed QG1 (`media-qa.mjs`, no finding over the bounds).
- The NotebookLM outro logo card was found (`debrand.mjs detect`: no logo intro, title card to
  32.5 s, outro from 505.842 s) and trimmed on Kaggle CPU to `p2/narration.mp4` (505.842 s).
- The regenerated narration is a whole-unit overview (register, collocation, word formation and the
  sound system) rather than topic 3 only; the topic-3 narration from the Content Pack v2 run of the
  same topic is kept beside it as `p2/narration-pack.mp4`.
- The four cast front views (Noor, Sami, Lena, Zara) and the assembly prompt are staged, but the
  Gemini Task render stopped at the account's "A reminder about creating videos" attestation dialog
  on send. The crew must not accept it, so `t3-en-video-p2` is blocked at `qa1-pass` with that
  reason, as the GNAS-301 Unit 3 remake runs recorded. No video was rendered, uploaded or published.

## Outcome

- Impact: the t3 remake is prepared (narration, debrand trim, cast references, prompt) and waits on
  the owner's one-time Gemini attestation; the old public video is untouched.
- Tests: `npm run build:content-status` then `npm run check:content` (14 gates) all PASS.
- Files: the ledger and the new prompt file; media stays under `~/studio-media/geng-300/unit-01/topic-03/p2/`.
- Next prompts: owner accepts the dialog once, then the crew unblocks `t3-en-video-p2` and runs the
  assembly, frame, QG2, private upload and QG3.
- Reflection: the narration regeneration is a second pricey step that did not change the outcome;
  the pack narration was already topic-scoped and debranded.

## Handoff (for CEO and agents)

- Shipped / changed: `t3-en-video` blocked with the owner's words; `t3-en-video-p2` at `qa1-pass`
  with its QG1 evidence and the debranded narration; new prompt `video-debranded-cast.md` v1.
- Decisions the team must respect: agents do not accept the Gemini "creating videos" attestation.
  The p2 narration is a unit overview; the topic-3 pack narration is kept at
  `p2/narration-pack.mp4` if a topic-scoped cut is preferred.
- Pending / next owner: accept the dialog once on the davinci Gemini (first account), then the next
  job runs `.crew/assemble-p2.mjs` (or the equivalent with the committed producer), frames with
  `scripts/media/pack/frame.mjs`, QG2 checks the transcript, uploads private and runs QG3.
- Note: `debrand.mjs confirm` was recorded by the crew worker against the owner's debranding note,
  because the owner asked for debranding in the brief; confirm or redo it if that is not wanted.
- Paperclip issues affected: none.
