---
id: 20261319
title: Gemini Neon viability spike for pack video, images and audio
stage: misc
date: 2026-11-28
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/038-stage3-4-kit-scripts
user: M Yousif Channa
command: board-direct session (plan mode, then spike)
labels: ["board-direct", "media-studio", "content-pack", "gemini"]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/968
files:
 - specs/studio/gemini/skills/pack-lesson/SKILL.md
 - specs/studio/gemini/spike-2026-11-28.md
tests:
 - live Gemini Task (Neon) on profile 1: capability report; 60 s lesson segment rendered from our skill and NotebookLM narration (1920x1080, 30 fps, 60.03 s, -14.0 LUFS; contact sheet reviewed)
 - live Gemini chat image on profile 2: Noor three-quarter view, compared with the Meta take
---

## Prompt

try gemini, i have logged in on dava in both chrome profiles. check the video  https://www.youtube.com/watch?v=L-SakRhvz8g and skills https://drive.google.com/drive/folders/1w7GFScWVvgH9lyj1Er_6te5TY_D4Wymi follow if it is viable to create audio, videos and images

## Response snapshot

Read the video (transcript via Firecrawl) and the three skill zips (text only). They are generic agent
skills that make the host agent render motion graphics in Python over generated images, timed to an
uploaded voiceover, and they research the web, so wrote our own `pack-lesson` skill bound to the
narration and script. Drove Gemini over DevTools on davinci: Task mode offers Hydrogen, Neon and
Carbon; Neon reported Python/ffmpeg/Pillow/OpenCV, image generation and video generation, but no
text-to-speech. A 60 s segment rendered in about 6 minutes at broadcast spec with on-style scenes,
synced key terms and no visible watermark. A Gemini image of Noor matched the Meta take. Published a
report page and recorded the spike; no producer code was built.

## Outcome

- ✅ Impact: Gemini tasks are viable for lesson video assembly and images at no host cost; audio stays with NotebookLM or Flow voices.
- 🧪 Tests: live runs listed above.
- 📁 Files: listed above.
- 🔁 Next prompts: owner go or no-go on a Gemini producer; tests of a 3-5 minute run, cast reference upload, Veo in a task and the daily limit.
- 🧠 Reflection: the "free 30-minute AI video" claim is code-rendered motion graphics on Google's sandbox, not a video model; that suits a lesson well.

## Handoff (for CEO and agents)

- Shipped / changed: our Gemini skill and the spike notes; report artifact.
- Decisions the team must respect: never run third-party skill zips; Gemini skills for packs must forbid outside research (FR-011); profile 1 Chrome is shared with Meta and nlm, so check for running jobs first.
- Pending / next owner: decision on adopting Gemini as a producer (images and video assembly) and recording it like D-2026-0102.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: Gemini's "Upload files" menu does not open an interceptable file chooser (drag-and-drop over DevTools works); an async blob fetch for images returned nothing (canvas export works); `pkill -f` with a pattern in the same command line killed its own shell.
- Graders run and results (PASS/FAIL): output spec PASS; visual review PASS with one cultural check open.
- Prompt variant (if applicable): our pack-lesson skill v1.
- Next experiment (smallest change to try): a 3-minute block with Noor and Sami reference images attached.
