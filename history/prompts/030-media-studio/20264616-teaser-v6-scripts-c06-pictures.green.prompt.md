---
id: 20264616
title: Three teaser@6 scripts and the C06-1 pictures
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
  pr: 1356
files:
  - specs/studio/teasers/licence-a.json
  - specs/studio/teasers/licence-b.json
  - specs/studio/teasers/licence-c.json
  - specs/studio/teasers/media-teasers.json
  - specs/studio/lectures/c06-1/script.json
  - scripts/media/lecture/
  - specs/decisions/log.md
tests:
  - tests/unit/media-lecture-edit.test.mjs
  - tests/unit/lectureStudio.test.mjs
---

## Prompt

> Yes

(In answer to: "Should I draft three `teaser@6` scripts to compare with three `teaser@5` Shorts?" and "Should I add the
picture scenes to the `c06-1` script?")

## Response snapshot

Rewrote LICENCE-A (wait time, a wet cloth), LICENCE-B (failure avoidance, a school bag) and LICENCE-C (routines, a brass
bell) as one connected story each. Added six described pictures to C06-1. Lines 12 to 14 in a row would have hidden the
presenter for about 50 seconds, so a picture can now end on given words (`until`) and the presenter returns with the card.

## Outcome

- ✅ Impact: the comparison batch and the first illustrated lecture script are ready for the owner to read.
- 🧪 Tests: 910 unit tests pass; QG0 passes for the three scripts; the C06-1 draft check passes; line 12 was rendered and read.
- 📁 Files: listed above.
- 🔁 Next prompts: approve the three scripts; make the six C06-1 pictures on davinci.
- 🧠 Reflection: the 20-second rule caught a plan that looked good in a table.

## Handoff (for CEO and agents)

- Shipped / changed: three scripts at `scripted` (rehashed), C06-1 draft with pictures, `until` in the lecture engine, `check --draft`, D-2026-0121.
- Checked (local / CI / live, or "not checked"): local tests, typecheck and one render. CI runs on the PR. No image, clip or live page was made.
- Decisions the team must respect: D-2026-0121. Generate nothing for the three Shorts before the owner approves each script.
- Pending / next owner: the owner approves the scripts and must not record the old C06-1. The crew makes the pictures in media hours, starting with noise.png, tea.png and signal.png; dashboard.png and gear-hand.png take signal.png as `--ref`, hand-up.png takes noise.png. Then record each sha256 and push the script.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: four narration lines ran one or two words over budget and were cut.
- Graders run and results (PASS/FAIL): QG0 PASS x3; unit tests PASS; C06-1 full check NOT READY by design (no images yet).
- Prompt variant (if applicable): teaser@6
- Next experiment (smallest change to try): the three-against-three comparison of D-2026-0121.
