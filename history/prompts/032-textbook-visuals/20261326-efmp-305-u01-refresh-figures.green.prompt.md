---
id: 20261326
title: EFMP-305 Unit 1 figure redraw
stage: green
date: 2026-11-30
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-305-u01-refresh_figures
user: crew
command: crew efmp-305-u01-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-305/unit-01/fig-U1-{1,2,3,4}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-305/tasks.md
  - specs/content/efmp-305/reviews/unit-01/G2/20261130T160615323Z-gates.json
  - specs/content/efmp-305/reviews/unit-01/G2/logs-20261130T160615323Z/
tests:
  - scripts/measure-figure-text.mjs (8 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants -- --check
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Redrew fig-U1-1 to fig-U1-4 (EN and Urdu twins) into the four-layer structure with named node/edge/region/label ids, source-to-destination connectors at facing midpoints on the 20px grid, tinted panel classes and a faint table grid; rebuilt each Urdu twin from the new English drawing with the prior Urdu labels and coordinate-mirrored it for RTL (spectrum, table column order, concept-map columns and cycle direction all read right to left); derived the dark twins; rendered EN beside UR and read all eight images; refreshed G2 evidence and recorded a stale-G3 row.

## Outcome

- ✅ Impact: Unit 1 schematics meet the improved SVG standard (Feature 032 phase D).
- 🧪 Tests: measure-figure-text (both font modes) and check:svg-style pass; figures:variants --check OK; G2 evidence refreshed and the content gates pass.
- 📁 Files: 16 SVGs, tracker, G2 evidence JSON and logs.
- 🔁 Next prompts: fresh independent G3 run for Unit 1 (and dependent G5).
- 🧠 Reflection: preserving each file's baselined style violations (canvas widths 960/1080/1000/960, the EN font-stack, a font-size:23 title and an empty-class body label) kept the svg-style ratchet green without touching the shared baseline, and matched the fixed width/height props in the topic MDX that the brief forbids editing.

## Handoff (for CEO and agents)

- Shipped / changed: four schematics redrawn, same figure ids, alt text, manifest rows, canvas sizes and meaning. fig-U1-5 (banner), fig-U1-6 and fig-U1-7 are already placed rasters (.webp), so no complex picture needed to be left as SVG. Codex was quota-exhausted (until 2026-12-18), so the redraws were authored directly per the generate-figures skill fallback.
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws keep the grandfathered canvas-width, font-stack, font-size:23 and empty-class entries. The topic MDX, assessments and manifest were not changed. The fig-U1-4 summary bar was raised 10px (y=550) in both locales so the Urdu wordmark clears it.
- Pending / next owner: fresh G3 (the latest Unit 1 G3 row predates the redraw); Urdu labels are carried over from the old .ur.svg and still need G5. The ERQ Bloom-label blueprint discrepancy noted by the earlier repair_en job remains with the curriculum owner (outside this redraw).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: one cosmetic wordmark/bar overlap in fig-U1-4.ur.svg on the first measure (reported-not-failed); fixed by raising the summary bar 10px in both locales, after which all eight SVGs measured clean in both font modes.
- Graders run and results (PASS/FAIL): measure-figure-text PASS; check:svg-style PASS; figures:variants --check PASS; prepare-gate-evidence PASS (8 draft gates); check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.