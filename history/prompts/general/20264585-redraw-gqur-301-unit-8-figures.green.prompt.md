---
id: 20264585
title: Redraw GQUR-301 Unit 8 SVG figures
stage: green
date: 2026-12-23
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/gqur-301-u08-refresh_figures
user: crew
command: none
labels: ["claude", "crew", "figures"]
links:
  spec: specs/032-textbook-visuals
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/gqur-301/unit-08/fig-U8-1..6 (.svg, .ur.svg, dark twins)
  - specs/content/svg-style-baseline.json
  - specs/content/gqur-301/tasks.md
  - specs/content/gqur-301/reviews/unit-08/G2/20261223T123001445Z-gates.json
tests:
  - measure-figure-text (default and --ci-fonts)
  - check:svg-style
  - prepare-gate-evidence GQUR-301 8
  - check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Redrew the six Unit 8 SVG schematics with the four layer groups, named nodes and connectors, and
rebuilt their Urdu twins with the old Urdu labels, mirrored right to left. Canvas sizes are unchanged.

## Outcome

- ✅ Impact: six figures (EN and UR) meet the current drawing standard.
- 🧪 Tests: text geometry and style gates pass; G2 evidence regenerated.
- 📁 Files: Unit 8 figures, SVG style baseline, Unit 8 tracker rows, G2 evidence.
- 🔁 Next prompts: fresh G3 run for Unit 8; Urdu wording fixes at G5.
- 🧠 Reflection: keeping the old canvas sizes avoids stale width and height on the topic pages.

## Handoff (for CEO and agents)

- Shipped / changed: fig-U8-1 to fig-U8-6 redrawn. Visible "Caption:" prefixes dropped from the English drawings.
- Decisions the team must respect: the four raster illustrations were not touched (D-2026-0098).
- Pending / next owner: fresh G3 run. Urdu defects left for G5: "متنازرین" in fig-U8-6; "طلب علم" and "چار" (should be six) in the fig-U8-3 Urdu alt text and desc.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: old Urdu legends named Urdu letters that the drawings did not show (fig-U8-1, fig-U8-3); corrected to the Latin letters in the boxes. Formulas inside Urdu labels need bidi isolates.
- Graders run and results (PASS/FAIL): measure-figure-text PASS, check:svg-style PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none.
