---
id: crew-gnas-301-u01-slides
title: Slide deck for GNAS-301 Unit 1
stage: misc
date: 2027-01-02
surface: agent
model: claude-sonnet-5-5
feature: none
branch: crew/gnas-301-u01-slides
user: crew
command: crew job
labels: [claude_crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/slides/gnas-301/unit-01.json
  - static/studio/slides/gnas-301/unit-01.en.pptx
  - static/studio/slides/gnas-301/unit-01.ur.pptx
  - history/prompts/general/crew-gnas-301-u01-slides.misc.prompt.md
tests:
  - node scripts/build-studio-index.mjs (no skipped slides for gnas-301/unit-01)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Wrote a 15-slide outline (4 sections, 3 figure slides using fig-U1-1, fig-U1-3, fig-U1-7, 7 points slides, 1 summary) restating the topic Summary and Explanation text in EN and UR, and built both PPTX exports.

## Outcome

- Impact: GNAS-301 Unit 1 has a slide deck outline and EN/UR PPTX files.
- Tests: index build clean for this unit; check:content see the commit log.
- Files: the outline, two PPTX files, this PHR.

## Handoff (for CEO and agents)

- Shipped / changed: outline and two PPTX files for GNAS-301 Unit 1; no topic or spec files touched.
- Checked (local / CI / live, or "not checked"): local only; CI and live not checked (not pushed).
- Decisions the team must respect: points only restate topic text; add no new facts.
- Pending / next owner: none.
- Paperclip issues affected: none.
