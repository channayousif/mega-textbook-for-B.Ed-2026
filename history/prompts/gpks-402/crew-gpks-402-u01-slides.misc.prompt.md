---
id: crew-gpks-402-u01-slides
title: Slide deck for GPKS-402 Unit 1
stage: misc
date: 2027-01-02
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/gpks-402-u01-slides
user: crew
command: crew job
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/slides/gpks-402/unit-01.json
  - static/studio/slides/gpks-402/unit-01.en.pptx
  - static/studio/slides/gpks-402/unit-01.ur.pptx
  - history/prompts/gpks-402/crew-gpks-402-u01-slides.misc.prompt.md
tests:
  - node scripts/build-studio-index.mjs (no skipped slides for gpks-402/unit-01)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Wrote a 12-slide outline (2 sections, 6 points slides, 3 figure slides using fig-U1-1, fig-U1-3 and fig-U1-4, 1 summary) restating the topic Summary and Explanation text in EN and UR, and built both PPTX exports (13 slides with the title slide).

## Outcome

- Impact: GPKS-402 Unit 1 has a slide deck outline and EN/UR PPTX files.
- Tests: index build and content gates passed locally.
- Files: the outline, two PPTX files, this PHR.
- Next prompts: none.
- Reflection: figure PNGs went to .crew/slides-png instead of /tmp, per the brief's scratch rule.

## Handoff (for CEO and agents)

- Shipped / changed: outline and two PPTX files for GPKS-402 Unit 1; no topic MDX or specs/content file touched.
- Checked (local / CI / live, or "not checked"): local only; the six figure PNGs were looked at; the PPTX files and web decks were not opened; CI and live not checked, not pushed.
- Decisions the team must respect: slide points only restate topic text.
- Pending / next owner: the slides follow the current Urdu draft wording (civics = شہریت, پاکستان کے مطالعہ), which an earlier review_ur job sent to the owner for a ruling; if it changes, update this outline and rebuild the PPTX files.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: build-studio-index rewrote unrelated tracked flashcard JSON files; reverted before commit.
- Graders run and results (PASS/FAIL): check:content PASS (14 gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none.
