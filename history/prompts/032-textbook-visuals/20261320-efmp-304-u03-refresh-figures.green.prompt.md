---
id: 20261320
title: EFMP-304 Unit 3 figure redraw
stage: green
date: 2026-11-30
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-304-u03-refresh_figures
user: crew
command: crew efmp-304-u03-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-304/unit-03/fig-U3-{1,2,3,4,5,6,7,8}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-304/tasks.md
  - specs/content/efmp-304/reviews/unit-03/G2/20261130T133709274Z-gates.json
  - specs/content/efmp-304/reviews/unit-03/G2/logs-20261130T133709274Z/
tests:
  - scripts/measure-figure-text.mjs (32 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants -- --check
  - npm run check:content (14/14)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Redrew fig-U3-1 to fig-U3-8 (EN and Urdu twins) into the four-layer structure with named node/edge/region ids, source-to-destination connectors, tinted panel classes, thicker primary strokes and flowchart shape vocabulary (stadium start, decision diamonds, arrowhead markers); rebuilt each Urdu twin from the new English drawing with the prior Urdu labels and coordinate-mirrored it for RTL; derived the dark twins; rendered EN beside UR and read all eight images; refreshed G2 evidence and recorded a stale-G3 row.

## Outcome

- ✅ Impact: Unit 3 schematics meet the improved SVG standard (Feature 032 phase D).
- 🧪 Tests: measure-figure-text (both font modes) and check:svg-style pass; figures:variants --check OK; G2 evidence refreshed and all 14 content gates pass.
- 📁 Files: 32 SVGs, tracker, G2 evidence JSON and logs.
- 🔁 Next prompts: fresh independent G3 run for Unit 3 (and dependent G5).
- 🧠 Reflection: preserving each file's baselined style violations kept the svg-style ratchet green without touching the shared baseline. Unlike Unit 2, the Unit 3 Urdu files carry a baselined font-stack violation (the longer Nastaliq stack), so the redraws keep that exact stack: check-svg-style fails stale baseline entries, so "fixing" the stack to the canonical one would have turned the gate red. The fig-U3-7 label gutter was widened so the mirrored Urdu row labels stay clear of the cell rects.

## Handoff (for CEO and agents)

- Shipped / changed: eight schematics redrawn, same figure ids, alt text, manifest rows, canvas sizes and meaning. fig-U3-9 was already a placed raster (.webp), so no complex picture needed to be left as SVG. Codex quota is exhausted (until 2026-12-18 per the Unit 2 handoff), so the redraws were authored directly per the generate-figures skill fallback.
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws keep the grandfathered canvas-width (820/880) and Urdu font-stack entries. The topic MDX, assessments and manifest were not changed.
- Pending / next owner: fresh G3 (the latest Unit 3 G3 row predates the redraw); Urdu labels are carried over from the old .ur.svg and still need G5. The fig-U3-8 carrier MDX pins height 470 while the SVG canvas is 520 (a pre-existing mismatch on main, left untouched because MDX edits are out of scope).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: one Urdu geometry defect caught and fixed (fig-U3-3 Latin "(modus ponens)"/"(modus tollens)" parentheticals were middle-anchored and overflowed the right edge after mirroring; switched to an end-anchored muted class). A render-harness flex-shrink artifact clipped the Urdu panel in the first PNG pass; fixed the harness (wide viewport, flex-shrink:0), not the figures.
- Graders run and results (PASS/FAIL): measure-figure-text PASS; check:svg-style PASS; figures:variants --check PASS; check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
