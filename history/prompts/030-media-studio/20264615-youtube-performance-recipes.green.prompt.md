---
id: 20264615
title: Skills, recipe and lecture pictures aimed at YouTube performance
stage: green
date: 2026-12-27
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: feat/youtube-performance-recipes
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - .claude/skills/youtube-performance/SKILL.md
  - .claude/skills/studio-teaser/SKILL.md
  - .claude/skills/studio-pack/SKILL.md
  - .claude/skills/studio-lecture/SKILL.md
  - .claude/skills/media-studio/SKILL.md
  - AGENTS.md
  - specs/studio/recipes/teaser@6.json
  - specs/studio/recipe.schema.json
  - specs/studio/teaser-script.schema.json
  - specs/studio/prompts/pack/
  - specs/041-lecture-studio/
  - scripts/media/recipes.mjs
  - scripts/media/lecture/
  - scripts/generate-illustration.mjs
  - src/lib/lectureStudio.ts
  - video-studio/remotion/src/lecture/
tests:
  - tests/unit/teaser-recipe-v6.test.mjs
  - tests/unit/media-lecture-edit.test.mjs
---

## Prompt

> Check the video and evaluate it for our video generation skills for studio in mega textbook repo: https://youtu.be/8DVWyRjdcXA?si=x_0aQ2HVO6EGN3jK

> Also check lecture studio, we can apply the knowledge for creation of full screen illustrations instead of text only to enrich the viewing experience.

> Work on creating or updating existing skills, recipes, and processes to improve the quality of output and efficiency. By the quality I mean how well it performs on YouTube.

## Response snapshot

Read the video's transcript and prompt document, then our own view counts and take ledger. The two most watched
Shorts tell one story around one object in one place; shots that name sheets, sticky notes, posters or cards failed
14 of 32 takes against 20 of 139 for the rest. Built the candidate recipe teaser@6 from that, a youtube-performance
skill used by all three video skills, and full-screen pictures for Lecture Studio.

## Outcome

- ✅ Impact: topic, title, hook and review rules in one place; fewer paid takes expected; lectures can show scenes instead of words.
- 🧪 Tests: 909 unit tests pass; video-studio typecheck passes; a 10-second picture sample was rendered and its frames read.
- 📁 Files: listed above.
- 🔁 Next prompts: approve a teaser@6 comparison batch; approve pictures for C06-1 before recording.
- 🧠 Reflection: teaser@4 and teaser@5 share the same prompt wording, so the failures came from what the scenes contained.

## Handoff (for CEO and agents)

- Shipped / changed: teaser@6 (candidate), youtube-performance skill, picture layout with its checks and image mode (FR-13).
- Checked (local / CI / live, or "not checked"): local unit tests, typecheck, no-media, no-em-dash, docs-sync and one sample render. CI not checked. No image producer, Kaggle render, Flow clip or live page was run.
- Decisions the team must respect: teaser@5 stays the default (D-2026-0115). The Higgsfield and Muse Video 2 route from the video is not adopted: it is a paid service, Urdu speech is unproven, and Meta is approved for images only (D-2026-0102).
- Pending / next owner: the owner decides the teaser@6 comparison and the C06-1 pictures. Adding a recipe and editing the skills restarts the teaser and pack script approval streaks in scripts/crew/gate-ramp.mjs, by design.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the first guess blamed prompt wording; comparing the recipes disproved it. The first label position covered the car in the sample and was moved.
- Graders run and results (PASS/FAIL): unit tests PASS; typecheck PASS; sample frames read PASS.
- Prompt variant (if applicable): teaser@6
- Next experiment (smallest change to try): three teaser@6 Shorts beside three teaser@5 ones; compare failed takes at once and views, average viewed and retention after 7 days.
