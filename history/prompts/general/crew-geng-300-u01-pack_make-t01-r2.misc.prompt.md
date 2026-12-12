---
id: crew-geng-300-u01-pack_make-t01-r2
title: GENG-300 U1 T1 pack_make r2: cut points confirmed, lesson assembled and framed
stage: misc
date: 2026-12-12
surface: agent
model: claude-opus-5
feature: 038-content-pack-v2
branch: crew/geng-300-u01-pack_make-t01-r2
user: crew
command: crew job geng-300-u01-pack_make-t01-r2
labels: [claude_crew, studio-pack, pack_make]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/ADR-0040
  pr: null
files:
  - specs/studio/packs/geng-300/unit-01/topic-01/cuts.json
  - specs/studio/packs/geng-300/unit-01/topic-01/highlights.json
tests:
  - npm run check:content (all 14 gates pass)
---

## Prompt

Crew brief for job geng-300-u01-pack_make-t01-r2: the owner APPROVED the Topic 1.1 cut points (web,
2026-12-10T01:31:03.759Z). Verify the sha256 of `cuts.json`, record the approval with `debrand.mjs
confirm --by "curriculum owner (web 2026-12-10)"`, then run pack_make (NotebookLM pack, long-form
lesson, Shorts) until a stage waits for the owner, the phase ends, or a producer holds.

## Response snapshot

sha256 matched `9ccebfbd...a6a73`. Recorded the owner's confirmation. Rendered `narration.mp4` (467.715 s)
from the confirmed cuts, transcribed it (Workers AI whisper, 1352 words), and corrected the transcript
against the topic page before assembly: the machine transcript had "The first people writes", "the
phrasing, not supernatural", "In fluent English, we make a mistake ... saying commit a mistake" (the
page says the opposite pair), "12 verb tenses", and filler such as "All right, let's talk about
connotation". The approved script's collocation line is "commit a mistake" as the error and "make a
mistake" as the correction, so the flipped rendering would have taught the wrong collocation.

Ran the Gemini Task (Neon, profile `gemini`) with `pack-lesson`, the trimmed narration and the four
cast reference PNGs. Gemini asked two clarifying questions mid-task (which part to render, how to use
the cast); answered "the entire 7:48 video" and "Noor and Sami as the main pair, with Zara as a pupil
and Lena on concept/error beats". It generated 16 scene illustrations, a 74-beat storyboard and a
1080p30 MP4 (467.733 s), harvested to `longform.gemini.mp4`. Framed with `frame.mjs`: logo bug,
closing card, -14 LUFS, encoded on Kaggle in 419 s. `highlights.mjs` ranked the candidates; four
planned hooks were not in the transcript (the narration paraphrases them), so their windows were placed
by hand on full sentences, giving 8 unapproved candidates. `pack.mjs sync` uploaded 31 review files for
the console.

## Outcome

- ✅ Impact: long-form lesson done and framed; 8 Short candidates waiting for the owner's approval.
- 🧪 Tests: `npm run check:content` all 14 gates pass; no finding new against origin/main.
- 📁 Files: `cuts.json` (confirmed_by), `highlights.json` (new).
- 🔁 Next prompts: owner approves Shorts on `/app/admin/content-packs`, then cut/render them, static,
  metadata.
- 🧠 Reflection: a Task that ends with "Gemini said" but no video element still holds the file; harvest
  with the chat's video element after the run goes idle.

## Handoff (for CEO and agents)

- Shipped / changed: owner's cut-point confirmation recorded; trimmed narration, Gemini lesson assembly,
  brand frame and English captions done; 8 Short candidates written unapproved.
- Decisions the team must respect: the collocation teaching point is "make a mistake" (correct) against
  "commit a mistake" (the Urdu transfer error). Do not flip it. The Task chat is
  https://gemini.google.com/app/7e16be1c37a9c21c.
- Pending / next owner: approve the 8 Short candidates (or set `"approved": true` in `highlights.json`),
  then cut and render the approved Shorts; static assets and metadata are pack_finish. The crew
  requeues the job for that.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: Gemini Task clarifying questions stall an unattended run; the task finished
  with no video element in the DOM at first poll; the NotebookLM transcript inverts the collocation pair.
- Graders run and results (PASS/FAIL): content gates PASS (14/14).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): pre-answer the Task's clarifying questions in the prompt
  text so the run never stalls.
