---
id: crew-gnas-301-u06-slides
title: Slide deck for GNAS-301 Unit 6
stage: misc
date: 2027-01-02
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/gnas-301-u06-slides
user: crew
command: crew job
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/slides/gnas-301/unit-06.json
  - static/studio/slides/gnas-301/unit-06.en.pptx
  - static/studio/slides/gnas-301/unit-06.ur.pptx
  - history/prompts/general/crew-gnas-301-u06-slides.misc.prompt.md
tests:
  - validateOutline (no errors)
  - node scripts/build-studio-index.mjs (no skipped slides for gnas-301/unit-06)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Wrote a 25-slide outline (6 sections, 12 points slides, 6 figure slides using fig-U6-1, 4, 6, 7, 9 and 11, 1 summary) restating the topic Summary and Explanation text in EN and UR, and built both PPTX exports (26 slides with the title slide).

## Outcome

- Impact: GNAS-301 Unit 6 has a slide deck outline and EN/UR PPTX files.
- Tests: outline validation, index build and content gates run locally.
- Files: the outline, two PPTX files, this PHR.
- Next prompts: none.
- Reflection: the brief's 10 to 16 slide range cannot hold six sections, twelve or more points slides and a summary; the per-topic structure was kept, within the validator's limit of 30.

## Handoff (for CEO and agents)

- Shipped / changed: outline and two PPTX files for GNAS-301 Unit 6; no topic, spec, catalog or gate file touched.
- Checked (local / CI / live, or "not checked"): local only; the six figures were rendered and looked at in EN and UR; the PPTX files were not opened; CI and live not checked, not pushed.
- Decisions the team must respect: points only restate topic text; add no new facts.
- Pending / next owner: content jobs to check (1) topic 6.5 "cold-air lid" against fig-U6-9 "warm lid"; (2) Urdu 6.5 contains the Cyrillic word "плюс"; (3) Urdu 6.4 gives ice loss as "کھربوں ٹن" where English says hundreds of billions; (4) fig-U6-6 shows x1, x10, x100 while the topic 6.3 activity works out 25 times.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: build-studio-index rewrote unrelated tracked flashcard JSON files; reverted before commit.
- Graders run and results (PASS/FAIL): check:content PASS (all 14 content gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): scale the brief's slide range with the topic count.
