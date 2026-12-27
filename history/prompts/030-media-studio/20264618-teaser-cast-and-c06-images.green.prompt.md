---
id: 20264618
title: Same teacher in every Short shot, and the six C06-1 pictures
stage: green
date: 2026-12-27
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: fix/teaser6-cast-c06-pictures
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/recipes.mjs
  - scripts/media/producers/gemini-web.mjs
  - scripts/media/lecture/script.mjs
  - specs/studio/recipes/teaser@6.json
  - specs/studio/recipe.schema.json
  - specs/studio/teaser-script.schema.json
  - specs/studio/teasers/
  - specs/studio/lectures/c06-1/script.json
  - video-studio/remotion/src/lecture/
  - .claude/skills/studio-teaser/SKILL.md
  - .claude/skills/studio-lecture/SKILL.md
  - .claude/skills/youtube-performance/SKILL.md
tests:
  - tests/unit/teaser-recipe-v6.test.mjs
  - tests/crew/gemini-producer.test.mjs
---

## Prompt

> Check this, I have made some changes: (a claude.ai share link, which could not be opened from the server)

> Yes it is about this pr

> Yes to 1 and 2, our aim is more efficient process, and quality output Wich is viewed on YouTube

(1: hold the clips, describe the teacher in every shot, add a check, approve the scripts again. 2: smooth the end of a
picture and make the six C06-1 pictures.)

## Response snapshot

Reviewed PR #1356. The video model got the teacher's dress in shots 1 and 8 only, so LICENCE-A shot 2 came back
bareheaded. Scripts now hold `scene.cast`, the builder repeats it, and QG0 refuses a teacher without it. Made and
checked the six lecture pictures, and fixed two faults found on the way.

## Outcome

- ✅ Impact: 21 shots still to be made (about 210 credits) no longer start from a prompt that loses the teacher.
- 🧪 Tests: see Checked below.
- 📁 Files: listed above.
- 🔁 Next prompts: approve the three Shorts; approve C06-1 on the page.
- 🧠 Reflection: the Gemini producer saved an uploaded reference as its result. Only looking at the picture showed it;
  the run had printed a tick and a hash.

## Handoff (for CEO and agents)

- Shipped / changed: `scene.cast` and its check in teaser@6; the Gemini producer reads only Gemini's answer and refuses a
  copy of a reference; a lecture picture fades over the returning presenter instead of to an empty screen; labels can
  sit left (`place`); six pictures with their hashes in the C06-1 script. The takes of `crew/licence-a-u00-teaser_clips`
  are merged into this branch.
- Checked (local / CI / live, or "not checked"): local unit, crew and video-studio tests, script checks, and test frames of
  every picture. CI runs on the PR. No new clip was made, so the effect of `scene.cast` on Flow is not checked.
- Decisions the team must respect: the approvals of LICENCE-A, B and C are withdrawn because the scripts changed; the
  narration did not. Make two shots first and check them before the rest.
- Pending / next owner: the owner approves the three scripts and C06-1. LICENCE-A shot 1 is good, shot 3 passed with
  notes (light blue dress, lips moving), shot 2 needs a retake.
- Clip hold: `gflow.video` and `gflow2.video` are held in `~/.cache/mega-book/media-quota.json` until 2026-12-28 15:48 UTC.
  After that the missing script approvals keep the three Shorts from being made.
- Pictures live in `~/studio-media/lectures/c06-1/pictures/`, first versions in `originals/`. `tea.png` had one small
  forehead mark retouched; `hand-up.png` was made twice because one pupil's hand was down.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a person described in one shot only; a reference image returned as the result.
- Graders run and results (PASS/FAIL): QG0 PASS x3; C06-1 script check PASS.
- Prompt variant (if applicable): teaser@6 with `scene.cast`
- Next experiment (smallest change to try): LICENCE-A shots 2 and 4 with the new prompt, before the other shots.
