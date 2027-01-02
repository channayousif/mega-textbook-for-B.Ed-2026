---
id: crew-gpks-402-u02-slides
title: Slide deck for GPKS-402 Unit 2
stage: misc
date: 2027-01-02
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/gpks-402-u02-slides
user: crew
command: crew job
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/slides/gpks-402/unit-02.json
  - static/studio/slides/gpks-402/unit-02.en.pptx
  - static/studio/slides/gpks-402/unit-02.ur.pptx
  - history/prompts/general/crew-gpks-402-u02-slides.misc.prompt.md
tests:
  - node scripts/build-studio-index.mjs (no skipped slides)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Wrote an 11-slide outline (2 sections, 6 points slides, 2 figure slides using fig-U2-1 and fig-U2-4,
1 summary) restating the two topics in EN and UR, and built both PPTX exports (12 slides with the
title slide). Figure PNGs went to `.crew/slides-png` instead of `/tmp`, which the crew rules forbid.

## Outcome

- Impact: GPKS-402 Unit 2 has a slide deck outline and EN/UR PPTX files.
- Tests: index build (no skipped slides) and all 14 content gates passed locally.
- Files: the outline, two PPTX files, this PHR.
- Next prompts: none.
- Reflection: the unit's open G3 findings affect some topic statements, so the points leave out the
  disputed ones (seat percentages, the oath date, the "parting of the ways" order, the three-phase scheme).

## Handoff (for CEO and agents)

- Shipped / changed: outline and two PPTX files for GPKS-402 Unit 2; no topic, figure, spec or gate file touched.
- Checked (local / CI / live, or "not checked"): local only; fig-U2-1 (EN) and fig-U2-4 (UR) PNGs were
  looked at; the PPTX files were not opened; CI and live not checked, not pushed.
- Decisions the team must respect: G3 for this unit is still open (ADR-0019 cycle limit, owner's call).
- Pending / next owner: owner or a repair job. The fig-U2-4 slide shows "90.1%" of provincial Muslim
  seats, which the G3 review found no source for; if the unit is repaired, edit the outline if needed
  and rebuild both PPTX files. fig-U2-2 was left out because it dates MAO College to 1875.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: build-studio-index rewrote unrelated tracked flashcard JSON files; reverted before commit.
- Graders run and results (PASS/FAIL): check:content PASS (all 14 content gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have the slides brief list a unit's open review findings.
