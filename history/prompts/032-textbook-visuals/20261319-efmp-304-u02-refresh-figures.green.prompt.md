---
id: 20261319
title: EFMP-304 Unit 2 figure redraw
stage: green
date: 2026-11-30
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-304-u02-refresh_figures
user: crew
command: crew efmp-304-u02-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-304/unit-02/fig-U2-{1,2,3,4,5,6,7,8}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-304/tasks.md
  - specs/content/efmp-304/reviews/unit-02/G2/20261130T115043337Z-gates.json
  - specs/content/efmp-304/reviews/unit-02/G2/logs-20261130T115043337Z/
tests:
  - scripts/measure-figure-text.mjs (16 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants -- --check
  - npm run check:content (14/14)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

## Response snapshot

Redrew fig-U2-1 to fig-U2-8 (EN and Urdu twins) into the four-layer structure with named node/edge/region ids, source-to-destination connectors, tinted panel classes, thicker primary strokes and flowchart shape vocabulary; rebuilt each Urdu twin from the new English drawing with the prior Urdu labels and coordinate-mirrored it for RTL; derived the dark twins; rendered EN beside UR and read all eight images; refreshed G2 evidence and recorded a stale-G3 row.

## Outcome

- ✅ Impact: Unit 2 schematics meet the improved SVG standard (Feature 032 phase D).
- 🧪 Tests: measure-figure-text (both font modes) and check:svg-style pass; figures:variants --check OK; G2 evidence refreshed and all 14 content gates pass.
- 📁 Files: 32 SVGs, tracker, G2 evidence JSON and logs.
- 🔁 Next prompts: fresh independent G3 run for Unit 2 (and dependent G5).
- 🧠 Reflection: preserving each file's baselined style violations (canvas widths 820/880/900 and the fig-U2-2 inference-bar stroke-width:4) kept the svg-style ratchet green without touching the shared baseline, and matched the fixed width/height props in the topic MDX that the brief forbids editing.

## Handoff (for CEO and agents)

- Shipped / changed: eight schematics redrawn, same figure ids, alt text, manifest rows, canvas sizes and meaning. fig-U2-9 was already a placed raster (.webp), so no complex picture needed to be left as SVG. Codex was quota-exhausted (until 2026-12-18), so the redraws were authored directly per the generate-figures skill fallback.
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws keep the grandfathered canvas-width and stroke-width:4 entries. The topic MDX, assessments and manifest were not changed.
- Pending / next owner: fresh G3 (the latest Unit 2 G3 row predates the redraw); Urdu labels are carried over from the old .ur.svg and still need G5. Course owner still owes the overview 60/40 vs 30/70 weighting resolution and the Unit 3 shared-source audit (outside this unit).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none new; all 16 SVGs measured clean on the first pass in both font modes. Three cosmetic panel/wordmark overlaps in the Urdu twins are reported-not-failed by measure-figure-text (wordmark drawn last, stays visible).
- Graders run and results (PASS/FAIL): measure-figure-text PASS; check:svg-style PASS; figures:variants --check PASS; check:content PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
