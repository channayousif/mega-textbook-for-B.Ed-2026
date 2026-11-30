---
id: 20261332
title: EFMP-407 Unit 3 figure redraw
stage: green
date: 2026-12-01
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-407-u03-refresh_figures
user: crew
command: crew efmp-407-u03-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-407/unit-03/fig-U3-{1,2,3,4,5,6}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-407/tasks.md
  - specs/content/efmp-407/reviews/unit-03/G2/20261130T201949602Z-gates.json
  - specs/content/efmp-407/reviews/unit-03/G2/logs-20261130T201949602Z/
tests:
  - scripts/measure-figure-text.mjs (12 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Redrew fig-U3-1 to fig-U3-6 (EN and Urdu twins) into the four-layer structure (layer-regions, layer-edges, layer-nodes, layer-labels) with named node/edge/label ids, source-to-destination connectors and the improved boilerplate tinted-panel classes, preserving each figure's canvas, labels, alt text, manifest row and meaning. Rebuilt each Urdu twin from the new English drawing carrying the prior Urdu labels, then coordinate-mirrored it for RTL (table row-label columns and concept-map branches read right to left; the cascade keeps its top-to-bottom arrows). Added explicit text-anchor="middle" to centered tspans so the RTL mirror preserves centering instead of forcing an end anchor. Derived the dark twins; rendered EN beside UR and read all twelve images; refreshed G2 evidence and recorded a stale-G3 row.

## Outcome

- ✅ Impact: Unit 3 schematics meet the improved SVG standard (Feature 032 phase D).
- 🧪 Tests: measure-figure-text (both font modes) and check:svg-style pass; figures:variants OK; G2 evidence refreshed and the content gates pass.
- 📁 Files: 24 SVGs, tracker, G2 evidence JSON and logs.
- 🔁 Next prompts: fresh independent G3 run for Unit 3 (and dependent G5).
- 🧠 Reflection: these six files had no svg-style-baseline entries, so the redraws stay violation-free (canvas 780, canonical EN/UR font stacks, in-scale font sizes and stroke widths) without touching the shared baseline. The original Urdu twins had never been browser-validated (the manifest carried "browser geometry validation pending"); measuring them surfaced a real mirror defect - the RTL script adds text-anchor="end" to any tspan lacking an anchor, overriding a parent's middle anchor on centered multi-line labels - fixed by putting text-anchor="middle" explicitly on those tspans in the English source.

## Handoff (for CEO and agents)

- Shipped / changed: six schematics redrawn, same figure ids, alt text, manifest rows, canvas sizes and meaning. fig-U3-7 (banner) is a placed raster (.webp), so no complex picture needed to be left as SVG. The redraws were authored directly per the generate-figures skill fallback (no Codex invocation).
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws add no baseline entry. The topic MDX, assessments and figures manifest were not changed. Centered multi-line labels carry explicit text-anchor="middle" on their tspans so the RTL mirror keeps them centered.
- Pending / next owner: fresh G3 (the latest Unit 3 G3 row is ⏳ CMY 2026-11-27 and predates the redraw; a ▢ stale-G3 row was appended); Urdu labels are carried over from the old .ur.svg and still need G5. The earlier repair_en/translate handoffs (F3 render, F4 host provenance, the stale "awaiting Urdu translation" note in the EN index.mdx) remain open and out of this job's scope.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the first Urdu build shifted every label by one because the visible title moved from the document start (original) to layer-labels at the end (redraw); fixed by mapping the title explicitly by class/id. The RTL mirror then forced end anchors on centered tspans, spilling fig-U3-2.ur's gender label into the centre panel; fixed with explicit middle anchors. After both fixes all twelve SVGs measured clean in normal and --ci-fonts modes.
- Graders run and results (PASS/FAIL): measure-figure-text PASS; check:svg-style PASS; figures:variants PASS; prepare-gate-evidence PASS (8 draft gates); check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
