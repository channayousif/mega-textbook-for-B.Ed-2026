---
id: crew-gqur-301-u16-refresh_figures
title: crew refresh_figures GQUR-301 unit 16
stage: misc
date: 2026-12-24
surface: agent
model: claude
feature: gqur-301
branch: crew/gqur-301-u16-refresh_figures
user: crew
command: crew refresh_figures
labels: ["crew", "claude", "refresh_figures"]
links:
  spec: specs/content/gqur-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - static/img/figures/gqur-301/unit-16/fig-U16-{1..6}{,.ur}{,.dark}.svg
 - specs/content/svg-style-baseline.json
 - specs/content/gqur-301/reviews/unit-16/G2/20261224T005421521Z-gates.json
 - specs/content/gqur-301/reviews/unit-16/G2/logs-20261224T005421521Z/
 - specs/content/gqur-301/tasks.md
tests:
 - measure-figure-text (12 SVGs, default and --ci-fonts)
 - check:svg-style
 - check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Brief task text:

Redraw the placed SVG schematics of GQUR-301 Unit 16 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/gqur-301/unit-16/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs GQUR-301 16` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.


## Response snapshot

Redrew GQUR-301 Unit 16 fig-U16-1 to fig-U16-6 (English, Urdu, dark) as layered 780-wide SVGs with named nodes and edges, keeping labels, arrows, titles, descriptions and alt text. Step numbers became badges. Urdu twins were generated from the new drawing and mirrored. Refreshed G2 evidence and repointed the G2 row.

## Outcome

- ✅ Impact: six schematics redrawn; 12 files left the style baseline.
- 🧪 Tests: text measure (both font runs), check:svg-style and check:content passed; rendered English beside Urdu and read the images.
- 📁 Files: figures, baseline, G2 evidence, tracker.
- 🔁 Next prompts: fresh G3 run.
- 🧠 Reflection: Urdu lines with formulas need bidi isolates.

## Handoff (for CEO and agents)

- Shipped / changed: redrawn schematics on the branch, not pushed.
- Decisions the team must respect: none new.
- Pending / next owner: G3 stays open (its row already asks for a fresh run, so none was appended); Urdu labels await G5.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): check:content PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none.
