---
id: 20261329
title: EFMP-305 Unit 3 figure redraw
stage: green
date: 2026-11-30
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-305-u03-refresh_figures
user: crew
command: crew efmp-305-u03-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-305/unit-03/fig-U3-{1,2,3,4,5,6}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-305/tasks.md
  - specs/content/efmp-305/reviews/unit-03/G2/20261130T183530802Z-gates.json
  - specs/content/efmp-305/reviews/unit-03/G2/logs-20261130T183530802Z/
tests:
  - scripts/measure-figure-text.mjs (12 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Redrew fig-U3-1 to fig-U3-6 (EN and Urdu twins) into the four-layer structure with named node/edge/region/label ids, source-to-destination connectors at facing midpoints, tinted panel classes and a stadium start/end plus decision diamonds for the flowcharts; the concept-map's structures branch now uses real structure-to-problem arrows instead of inline arrow glyphs. Rebuilt each Urdu twin from the new English drawing with the prior Urdu labels and coordinate-mirrored it for RTL (flowchart branch order, table row-label columns and concept-map branches all read right to left; the planning-cycle return loop moves to the right). Derived the dark twins; rendered EN beside UR and read all twelve images; refreshed G2 evidence and recorded a stale-G3 row.

## Outcome

- ✅ Impact: Unit 3 schematics meet the improved SVG standard (Feature 032 phase D).
- 🧪 Tests: measure-figure-text (both font modes) and check:svg-style pass; figures:variants OK; G2 evidence refreshed and the content gates pass.
- 📁 Files: 24 SVGs, tracker, G2 evidence JSON and logs.
- 🔁 Next prompts: fresh independent G3 run for Unit 3 (and dependent G5).
- 🧠 Reflection: preserving each file's baselined style violations (canvas widths 1100/1200/1000/1200/820/1200, the EN font-stack, font-size:22 and font-size:19, and an empty-class body label) kept the svg-style ratchet green without touching the shared baseline, and matched the fixed width/height props in the topic MDX that the brief forbids editing. The Urdu files carry no font-stack baseline entry, so they use the canonical short Nastaliq stack.

## Handoff (for CEO and agents)

- Shipped / changed: six schematics redrawn, same figure ids, alt text, manifest rows, canvas sizes and meaning. fig-U3-7 (banner), fig-U3-8 and fig-U3-9 are already placed rasters (.webp), so no complex picture needed to be left as SVG. Codex was quota-exhausted (until 2026-12-18, per the Unit 1 handoff), so the redraws were authored directly per the generate-figures skill fallback.
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws keep the grandfathered canvas-width, font-stack, font-size:22/19 and empty-class entries. The topic MDX, assessments and manifest were not changed. The fig-U3-3 structures region was shortened 20px (height 620) in both locales so the Urdu wordmark clears it.
- Pending / next owner: fresh G3 (the latest Unit 3 G3 row is ⏳ CMY 2026-11-22 and predates the redraw); Urdu labels are carried over from the old .ur.svg and still need G5. The Urdu alt/desc for fig-U3-4 carries a pre-existing translation artifact ("مmatched") and fig-U3-3 ("پانښ") in both the MDX alt and the SVG desc; kept verbatim because the brief forbids editing the MDX - flag for the G5 translator.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: one cosmetic wordmark/panel overlap in fig-U3-3.ur.svg on the first measure (reported-not-failed); fixed by shortening the structures region 20px in both locales, after which all twelve SVGs measured clean in both font modes.
- Graders run and results (PASS/FAIL): measure-figure-text PASS; check:svg-style PASS; figures:variants PASS; prepare-gate-evidence PASS (8 draft gates); check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
