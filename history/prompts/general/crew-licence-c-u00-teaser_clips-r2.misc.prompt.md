---
id: crew-licence-c-u00-teaser_clips-r2
title: crew teaser_clips LICENCE-C Urdu, shots 6 to 8
stage: misc
date: 2026-12-31
surface: agent
model: claude-sonnet-5-5
feature: 030-media-studio
branch: crew/licence-c-u00-teaser_clips-r2
user: crew
command: crew teaser_clips
labels: ["crew", "claude", "teaser_clips"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/teasers/media-teasers.json
tests:
 - none (media job; check:content run separately)
---

## Prompt

Read .crew/brief.md and carry it out: generate the LICENCE-C Urdu teaser clips with
`node scripts/media/teaser-clips.mjs licence-c`, review every take, record clipqa verdicts, retake failed
shots within the limit, and advance to clips-generated and clips-qa when every shot passes.

## Response snapshot

Ran the clip script: shots 7 and 8 take 1 generated. Shot 7 passed with notes. Shot 8 take 1 failed (drawn
REC, 8K and viewfinder marks); take 2 passed with notes. Shot 6 take 1 (earlier job) failed on uncovered
braids; take 2 failed (REC overlay plus braids); take 3 failed (uncovered braids). Retake limit reached for
shot 6, so the item was blocked for the owner.

## Outcome

- ✅ Impact: shots 1 to 5, 7 and 8 have passing takes; shot 6 has none.
- 🧪 Tests: not applicable to media takes
- 📁 Files: specs/studio/teasers/media-teasers.json
- 🔁 Next prompts: owner decides shot 6 (reword the shot or accept a take), unblock, then advance clips.
- 🧠 Reflection: Veo keeps dropping the dupatta on the close pupil in shot 6; the cast line is not holding.

## Handoff (for CEO and agents)

- Shipped / changed: takes and clipqa verdicts for shots 6 to 8 in the ledger; licence-c-ur is blocked, state still script-approved.
- Checked (local / CI / live, or "not checked"): local strips and transcripts read; CI and live not checked.
- Decisions the team must respect: no further retake of shot 6 without the owner (limit of two retakes used); nothing uploaded or public.
- Pending / next owner: owner to change shot 6 (for example boys only, or a girl seen from behind with a dupatta) or accept a take, then unblock and advance to clips-generated and clips-qa.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: uncovered girl hair, drawn camera interface (REC, 8K, brackets).
- Graders run and results (PASS/FAIL): QG1 pass and QG2 transcript pass on all takes; visual QA failed shot 6 takes 1 to 3 and shot 8 take 1.
- Prompt variant (if applicable): teaser@5
- Next experiment (smallest change to try): rewrite shot 6 so no girl pupil is in close view.
