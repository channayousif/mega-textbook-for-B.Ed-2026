---
id: 20264621
title: Presenter in a small circle, and C06-1 at 1.15 speed
stage: green
date: 2026-12-28
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: media/c06-first-recording
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: 1339
  adr: null
  pr: 1362
files:
  - video-studio/remotion/src/lecture/Lecture.tsx
  - video-studio/remotion/src/lecture/Shows.tsx
  - video-studio/remotion/src/lecture/theme.ts
  - scripts/media/lecture/edit.mjs
  - scripts/media/lecture/props.mjs
  - scripts/media/lecture/script.mjs
  - scripts/media/lecture/sound.mjs
  - src/pages/app/admin/lecture-studio.tsx
  - specs/041-lecture-studio/spec.md
  - specs/studio/lectures/c06-1/edit.json
  - .claude/skills/studio-lecture/SKILL.md
tests:
  - tests/unit/media-lecture-edit.test.mjs
---

## Prompt

> when vide enlarged, it gets distorted, either minimize into tiny circle or hide most of the time. its ok for some imperfections for now.

> also increase speed 15%

## Response snapshot

The presenter is now always a small circle at the lower left and hidden behind full-screen pictures. Slides use the free
space, and their first item shows at once. `speed` in `edit.json` plays voice and picture faster together, pitch kept.

## Outcome

- ✅ Impact: the soft enlarged picture is gone; C06-1 is shorter and faster.
- 🧪 Tests: see Checked below.
- 📁 Files: listed above.
- 🔁 Next prompts: the owner watches the second version.
- 🧠 Reflection: this replaces the split screen (`stand` above 0.4) made earlier the same day.

## Handoff (for CEO and agents)

- Shipped / changed: circle layout for every lecture, `speed` (1 to 1.25), page and shooting sheet texts, spec FR-5.
- Checked (local / CI / live, or "not checked"): 915 unit tests, 33 video-studio tests, typecheck, no-media; faster voice transcribed again and compared; stills of every slide and frames of the full render read; Kaggle holds no copy. CI runs on the PR. Nobody has listened by ear; the admin page texts were not opened in a browser.
- Decisions the team must respect: never enlarge the presenter's video. `speed` only at the owner's word; C06-1 is 1.15.
- Pending / next owner: owner watches the video. Line 29 is still without "یا design"; the owner accepts some
  imperfections for now, and has not said whether that one stays.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a 720p webcam picture looks soft at half a screen.
- Graders run and results (PASS/FAIL): unit tests PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): ask for a slightly quicker delivery, and compare with the speed-up.
