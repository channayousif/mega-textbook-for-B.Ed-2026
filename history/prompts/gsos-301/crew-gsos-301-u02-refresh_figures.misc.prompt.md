---
id: crew-gsos-301-u02-refresh_figures
title: crew refresh_figures GSOS-301 unit 2
stage: misc
date: 2026-12-24
surface: agent
model: claude
feature: gsos-301
branch: crew/gsos-301-u02-refresh_figures
user: crew
command: crew refresh_figures
labels: ["crew", "claude", "refresh_figures"]
links:
  spec: specs/content/gsos-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - static/img/figures/gsos-301/unit-02/fig-U2-1..4 (.svg, .ur.svg and dark twins)
 - specs/content/gsos-301/tasks.md
 - specs/content/gsos-301/reviews/unit-02/G2/20261224T052253187Z-gates.json
tests:
 - npm run check:content
---

## Prompt

Redraw the placed SVG schematics of GSOS-301 Unit 2 to the improved standard (Feature 032 phase D, D-2026-0097/0098), keeping file names, figure ids, alt text, manifest rows and meaning; rebuild each Urdu twin with the old Urdu labels and mirror it with `scripts/mirror-figure-rtl.mjs`; measure, render, repoint the G2 row, run `npm run check:content`.

## Response

Redrew fig-U2-1 (diagram), fig-U2-2 and fig-U2-3 (concept maps) and fig-U2-4 (table) with the four layer groups, `node-*` and `edge-*` ids, orthogonal or curved connectors from facing midpoints, 14px labels, and the token classes. Urdu twins rebuilt from the same geometry with the previous Urdu labels (fig-U2-4 and fig-U2-1 line breaks re-wrapped for the new column widths) and mirrored. Measured clean in normal and `--ci-fonts` modes, `check:svg-style` passes, all renders read. No figure was complex enough to need a raster.

## Handoff (for CEO and agents)

- Shipped: four Unit 2 schematics redrawn (EN, UR, dark twins); G2 evidence regenerated and the G2 row repointed; a new unticked G3 row records that the earlier review predates the redraw.
- Decisions to respect: manifest rows, alt text and topic MDX are unchanged. fig-U2-5/6/7 are rasters, untouched.
- Pending: a fresh independent G3 run (and G5) for Unit 2; owner owns it.
- Issues affected: none.
