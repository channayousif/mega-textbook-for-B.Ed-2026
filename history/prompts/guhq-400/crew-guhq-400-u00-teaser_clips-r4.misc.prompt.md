---
id: crew-guhq-400-u00-teaser_clips-r4
title: crew teaser_clips GUHQ-400 unit 0 (r4)
stage: misc
date: 2027-01-02
surface: agent
model: claude
feature: guhq-400
branch: crew/guhq-400-u00-teaser_clips-r4
user: crew
command: crew teaser_clips
labels: ["crew", "claude", "teaser_clips"]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/guhq-400/crew-guhq-400-u00-teaser_clips-r4.misc.prompt.md
 - specs/studio/teasers/media-teasers.json
tests:
 - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task. (Brief: generate and QA the GUHQ-400 teaser clips after the owner's script approval; stop on MEDIA-HOLD; earlier notes say shots 4, 5 and 7 wait until `prompt.voice_over` in `teaser@5.json` stops asking for a woman narrator.)

## Response snapshot

The hourly gflow cap had lifted, so shot 6 take 3 was made. It passed QG1 and QG2 (score 1.0) and the strip was clean, so I recorded a pass. Shots 4, 5 and 7 were not generated because `teaser@5.json` `prompt.voice_over` still asks for a woman narrator. The ledger item stays `script-approved`.

## Outcome

- Impact: shots 1, 2, 3, 6, 8 and 9 now have passing takes; 4, 5 and 7 have none.
- Tests: check:content status is in the final report.
- Files: listed above.
- Next prompts: change the recipe voice wording (lead or owner), then `node scripts/media/teaser-clips.mjs guhq-400 --shots 4,5,7`.
- Reflection: none.

## Handoff (for CEO and agents)

- Shipped / changed: shot 6 take 3 passing verdict recorded; nothing uploaded or published.
- Decisions the team must respect: no generation of shots 4, 5, 7 until the recipe voice_over wording is changed; G3/G5 untouched.
- Pending / next owner: crew lead or owner to change `prompt.voice_over` in `specs/studio/recipes/teaser@5.json`; then a teaser_clips job for shots 4, 5, 7, then advance to clips-generated and clips-qa.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): see final report
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
