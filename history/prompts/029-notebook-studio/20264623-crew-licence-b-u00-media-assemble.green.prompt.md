---
id: 20264623
title: Crew licence-b teaser assembled and blocked before upload
stage: green
date: 2026-12-29
surface: agent
model: claude-sonnet-5-6
feature: 029-notebook-studio
branch: crew/licence-b-u00-media_assemble
user: a2ahs
command: crew media_assemble
labels: [claude]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
tests:
  - "media-qa --kind short --stage encoded: pass (45.6 s, -15.7 LUFS)"
  - "visual check of frames, end card and thumbnail: fail"
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Assembled the licence-b-ur Short from the chosen takes (shot 1 take 3, shots 2 to 8 take 1). The numeric
QA passed, but the visual check failed, so the item is recorded as `assembled`, blocked, and not uploaded.

## Outcome

- ✅ Impact: a Short with cut-off text did not reach YouTube.
- 🧪 Tests: encoded QA pass; visual check fail.
- 📁 Files: the licence-b-ur ledger item and this PHR; media stays in ~/studio-media.
- 🔁 Next prompts: fix the assembler text layout, then re-assemble licence-a-ur and licence-b-ur.
- 🧠 Reflection: the numeric QA cannot see clipped text; the frames have to be read.

## Handoff (for CEO and agents)

- Shipped / changed: nothing published or uploaded. `licence-b-ur` is `assembled` and blocked.
- Checked (local / CI / live, or "not checked"): local encoded QA and visual check; CI not checked; live not checked (nothing uploaded).
- Decisions the team must respect: none new. The approved script was not edited.
- Pending / next owner: a code job (lead) fixes (1) `hookSvg` in `scripts/notebook-studio/kinetic-captions.mjs`, where this hook wraps to 4 lines, taller than `HOOK_BAND.h`; (2) `endCardSvg` and `questionSvg` in `scripts/notebook-studio/assemble-teaser.mjs`, which clip the page path and ellipsize the headline and question; (3) the badge width in `scripts/notebook-studio/thumbnail.mjs`, which overflows on a long licence title. Then re-assemble, `teaser.mjs thumb` if rebuilt, `teaser.mjs unblock licence-b-ur`, and resume at QG1. No new Flow clips are needed. Spot-check "Step four" in shot 7.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: long licence titles and addresses overflow fixed-size text boxes.
- Graders run and results (PASS/FAIL): media-qa PASS; visual check FAIL.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): a unit test that every script's hook, end card and badge text fits its box.
