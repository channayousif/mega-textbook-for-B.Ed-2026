---
id: crew-gnas-301-u02-slides
title: Slide deck for GNAS-301 Unit 2
stage: misc
date: 2027-01-02
surface: agent
model: longcat-2.5-preview
feature: none
branch: crew/gnas-301-u02-slides
user: crew
command: crew job
labels: [claude_crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/slides/gnas-301/unit-02.json
  - static/studio/slides/gnas-301/unit-02.en.pptx
  - static/studio/slides/gnas-301/unit-02.ur.pptx
  - history/prompts/general/crew-gnas-301-u02-slides.misc.prompt.md
tests:
  - node scripts/build-studio-index.mjs (no skipped slides for gnas-301/unit-02)
  - npm run check:content (all 14 gates pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Wrote a 14-slide outline (3 sections, 6 points slides, 4 figure slides using fig-U2-1, fig-U2-3, fig-U2-5 and fig-U2-6, 1 summary) restating the topic Summary and Explanation text in EN and UR, and built both PPTX exports.

## Outcome

- Impact: GNAS-301 Unit 2 has a slide deck outline and EN/UR PPTX files.
- Tests: index build clean for this unit; all content gates pass.
- Files: the outline, two PPTX files, this PHR.
- Next prompts: none.
- Reflection: every point stays inside the topic text; no new facts.

## Handoff (for CEO and agents)

- Shipped / changed: outline and two PPTX files for GNAS-301 Unit 2; no topic, spec, catalog or gate file touched.
- Checked (local / CI / live, or "not checked"): local checks only (build-studio-index, check:content); CI and live not checked, not pushed.
- Decisions the team must respect: points only restate topic text; add no new facts.
- Pending / next owner: none.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: build-studio-index rewrote unrelated tracked flashcard JSON files (key order only); reverted before commit.
- Graders run and results (PASS/FAIL): check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none.
