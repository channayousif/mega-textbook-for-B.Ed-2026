---
id: 20261320
title: Gemini app adopted as image and lesson-video producer
stage: green
date: 2026-11-28
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/038-stage3-4-kit-scripts
user: M Yousif Channa
command: board-direct session
labels: ["board-direct", "media-studio", "content-pack", "gemini", "ops"]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/968
files:
 - scripts/media/producers/gemini-web.mjs
 - scripts/media/producers/cdp-lock.mjs
 - scripts/media/producers/meta.mjs
 - scripts/media/producers/image.mjs
 - scripts/media/producers/quota.mjs
 - scripts/media/producers/index.mjs
 - scripts/media/pacing.mjs
 - scripts/media/pack/gemini-task.mjs
 - scripts/generate-illustration.mjs
 - ops/development/media-davinci/media-tunnel.service
 - .claude/skills/media-studio/SKILL.md
 - specs/decisions/log.md
 - tests/crew/gemini-producer.test.mjs
 - tests/crew/image-quota.test.mjs
 - tests/unit/media-producers.test.mjs
tests:
 - node --test tests/crew/*.test.mjs (230 pass before the new file; gemini-producer 3 pass)
 - scripts/heavy.sh npx vitest run tests/unit/media-producers.test.mjs (19 pass) and the media pack tests
 - live: generate-illustration --cast noor --producer gemini --ref <Meta image> (31 s, matched the reference; kept its front pose)
 - live: gemini-task.mjs on account 1, Neon, 3-minute segment with Noor and Sami references: 733 s, 1920x1080, 180 s, -14.0 LUFS, cast on-model in six scenes
 - ops: media-tunnel now forwards 18803 -> davinci 9223 (restarted with no crew job running)
---

## Prompt

yes, its better than others with more control

check

## Response snapshot

Recorded D-2026-0105 and built the Gemini producer: `gemini-web.mjs` (images with optional reference
images; Task runs with files dropped on the composer, Neon selected, completion by the stop button
disappearing, results fetched in chunks), a shared Chrome lock used by Meta and Gemini (`cdp-lock.mjs`),
`gemini`/`gemini2` first in the image order, pacing channels `gemini.image`, `gemini2.image`,
`gemini.task`, `gemini2.task`, `--ref` in cast mode and the `gemini-task.mjs` runner. Added the second
Chrome to the media tunnel. On "check": the first 3-minute run returned no video because profile 2
defaulted to Hydrogen, whose sandbox has no ffmpeg; fixed model selection and completion detection and
reran on account 1 with Neon: a 3-minute segment with the cast in about 12 minutes, automated.

## Outcome

- ✅ Impact: lesson segments and cast images can be produced unattended on both Gemini accounts.
- 🧪 Tests: listed above.
- 📁 Files: listed above.
- 🔁 Next prompts: measure daily task limits; Stage 9 sample pack with Gemini assembly; crew lane for Gemini.
- 🧠 Reflection: always pin the model; account defaults differ.

## Handoff (for CEO and agents)

- Shipped / changed: Gemini producer, task runner, tunnel 18803, D-2026-0105.
- Decisions the team must respect: Gemini tasks must run on Neon (or Carbon); Meta and Gemini share profile 1's Chrome through `/tmp/mega-book-cdp-18802.lock`; Gemini has no TTS.
- Pending / next owner: none required; optional owner review of the 3-minute sample on the report artifact.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: Hydrogen task sandbox lacks ffmpeg; the model button renders after the Task switch; a failed attempt still consumes the pacing gap.
- Graders run and results (PASS/FAIL): tests PASS; live video PASS.
- Prompt variant (if applicable): pack-lesson skill v1 with cast references.
- Next experiment (smallest change to try): ask for three-quarter and profile poses explicitly when a front-view reference is attached.
