---
id: 20261451
title: Teaser@5 kinetic captions and hook cues
stage: general
date: 2026-12-15
surface: agent
model: claude-sonnet-5-5
feature: 030-media-studio
branch: feat/teaser-5-kinetic
user: owner
command: board-direct session
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/notebook-studio/kinetic-captions.mjs
  - scripts/notebook-studio/assemble-teaser.mjs
  - tests/unit/kinetic-captions.test.mjs
  - .claude/skills/studio-teaser/SKILL.md
  - specs/studio/recipes/README.md
tests:
  - tests/unit/kinetic-captions.test.mjs
---

## Prompt

it's profile 1 I guess. logged in with a2ahs.alpha account. proceed to next

## Response snapshot

Built step 2 of the teaser@5 plan: word-by-word kinetic Roman Urdu captions with no box, big hook text with a flash, punch-in and impact hit, key-word ticks, a rising pad under the end card, an end card with the comment question and a subscribe button, and picture cuts at the hook sentence end and every 5.5 s. Rendered a private local sample from the EFMP-409 clips and inspected frames; QG1 numbers: 34.2 s, -16.2 LUFS, peak -3.1 dBFS, 832 MB peak.

## Outcome

- ✅ Impact: teaser@5 scripts now render with the new captions and cues; pip and screenshots remain.
- 🧪 Tests: 69 passed (17 new); crew tests 352 passed.
- 📁 Files: see front matter.
- 🔁 Next prompts: screenshot tool on davinci and the circle layout; decide when teaser@5 becomes the default.
- 🧠 Reflection: librsvg drops spaces between tspans, so each word carries an explicit dx; word times are by character weight, so sync is approximate until whisper timings are used.

## Handoff (for CEO and agents)

- Shipped / changed: kinetic captions, hook cues and end-card additions for recipes with captions.style kinetic; assemble CLI accepts --script for a local sample.
- Decisions the team must respect: CURRENT_TEASER_RECIPE is still teaser@4; do not flip it until pip is rendered and the owner agrees. Sample lives in ~/studio-media (never in git), private.
- Pending / next owner: owner watches ~/studio-media/teasers/efmp-409/ur/sample-teaser5-captions.mp4 and says whether caption timing and look are right.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: NBSP did not restore spaces between tspans (dx did); the white flash hid the hook text in frame 1 (flash now drawn under it).
- Graders run and results (PASS/FAIL): media-qa short encoded PASS; vitest PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): use Workers AI word timings for exact caption sync.
