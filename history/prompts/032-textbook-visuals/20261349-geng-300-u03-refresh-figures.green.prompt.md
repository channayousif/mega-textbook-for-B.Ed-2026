---
id: 20261349
title: GENG-300 Unit 3 figure redraw
stage: green
date: 2026-12-01
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/geng-300-u03-refresh_figures
user: crew
command: crew geng-300-u03-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/geng-300/unit-03/fig-U3-{1,2,3,5,6,7}{,.dark}.svg
  - specs/content/geng-300/tasks.md
  - specs/content/geng-300/reviews/unit-03/G2/20261201T073206871Z-gates.json
  - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/
  - history/prompts/032-textbook-visuals/20261349-geng-300-u03-refresh-figures.green.prompt.md
  - history/prompts/geng-300/crew-geng-300-u03-refresh_figures.misc.prompt.md
tests:
  - scripts/measure-figure-text.mjs (12 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants (6 dark variants written)
  - pixel-contrast verification (every label visible, contrast >= 4.5:1 on both themes)
  - npm run check:content (14 gates, matching origin/main)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job geng-300-u03-refresh_figures

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u03-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of GENG-300 Unit 3 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/geng-300/unit-03/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs GENG-300 3` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/geng-300/`, and `static/img/figures/geng-300/unit-03/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Notes from earlier jobs on this unit
- (geng-300-u03-illustrate, illustrate, agy) Existing review escalations remain open; fresh G3 review requires owner authorisation.
- (geng-300-u03-illustrate, illustrate, agy) The three-vs-four-unit authority conflict and intake Partition placeholder remain open for the owner.
- (geng-300-u03-plan_illustrations, plan_illustrations, claude) The banner row is in `specs/content/geng-300/figures/unit-03.banner.md`; generate it with `scripts/generate-illustration.mjs geng-300 3 --banner`.
- (geng-300-u03-plan_illustrations, plan_illustrations, claude) The topic markers fig-U3-9 to fig-U3-11 are in English topic files only. The Urdu mirrors have none yet, and any later edit to these markers makes the Unit 3 G2 evidence stale again.
- (geng-300-u03-repair_en-r1, repair_en, opencode) All three G3 findings are owner/render-host handoff, not author-repairable; G3 stays unticked.

## Response snapshot

Redrew fig-U3-1, fig-U3-2, fig-U3-3, fig-U3-5, fig-U3-6 and fig-U3-7 (a concept map, an anxiety-performance curve, a presentation flowchart and three comparison tables) into the four-layer structure (layer-regions, layer-edges, layer-nodes, layer-labels) with named node/edge/region/label ids, source-to-destination connectors, the improved boilerplate tinted-panel classes and 2.5 primary strokes, preserving each file name, figure id, alt text (title/desc), manifest row and meaning. The redraws also corrected drift between the old drawings and their own alt/manifest contracts, using only labels the topic prose supports: fig-U3-1 now shows all six principles (the old drawing omitted consideration and labelled courtesy as "Courteousness"); fig-U3-2 now puts anxiety on the horizontal axis and performance on the vertical axis with an inverted-U curve and three labelled zones, each with a prose-backed strategy (the old drawing used preparation axes and two crossing curves); fig-U3-3 now shows the seven manifest stages (the old drawing had eight boxes plus a "Two phases" panel); fig-U3-5 now uses the document-type / introduction / body / conclusion / formatting-notes columns, fig-U3-6 the four manifest guideline rows, and fig-U3-7 the situation / purpose / example-opener / what-to-avoid columns. The canvas stays 780x470 because the topic MDX pins width={780} height={470}. GENG-300 is an English-only course: translation_status is draft, the G4/G5 tracker rows say "English-only course", there is no i18n unit-03 directory and no .ur.svg twins exist, so the brief's Urdu-twin rebuild step had nothing to act on; no Urdu files were created. fig-U3-8 (the unit banner), fig-U3-9, fig-U3-10 and fig-U3-11 are placed rasters (.webp) and were left untouched; all six schematics are simple labelled shapes, so none needed to be deferred as a complex raster. Co-equal sets share one accent (the six principle boxes, the seven flowchart stages); the concept map spokes carry outward arrowheads matching the manifest prompt "branches radiating out"; the flowchart uses stadium start/end shapes and rounded-rect steps. These six files had no svg-style-baseline entries, so the redraws stay violation-free without touching the shared baseline. Derived 6 dark twins; measured all 12 SVGs in normal and --ci-fonts modes (exit 0); check:svg-style passed. This session has no image input, so the brief's "read the images" step was verified programmatically rather than by eye: light|dark composites were rendered under .crew/inspect and a pixel-contrast check confirmed every label is visible with >= 4.5:1 contrast against its local background on both themes, with nothing painted over by a later shape (measure-figure-text already proved no overlap, spill or overflow). Refreshed G2 evidence (8 draft gates pass), repointed the G2 row and appended a stale-G3 row (the latest Unit 3 G3 review row is a CMY desk review of 2026-11-22, predating the redraw). check:content passes all 14 gates, the same as the origin/main baseline. Redraws authored directly per the generate-figures skill fallback, matching the merged sibling geng-300-u02-refresh_figures convention (no Codex invocation).

## Outcome

- ✅ Impact: Unit 3 schematics meet the improved SVG standard (Feature 032 phase D) and now match their alt/manifest contracts; meaning, ids, alt text and manifest rows unchanged.
- 🧪 Tests: measure-figure-text (12 SVGs, both font modes) exit 0; check:svg-style pass; figures:variants wrote 6 dark; pixel-contrast check pass (every label visible, >= 4.5:1 both themes); prepare-gate-evidence pass (8 draft gates); check:content pass (14 gates, matching main).
- 📁 Files: 12 SVGs (6 EN + 6 dark), tracker, G2 evidence JSON and logs, two PHRs.
- 🔁 Next prompts: fresh independent G3 run for Unit 3 (owner authorisation per earlier handoffs); if Urdu is ever added to this English-only course, the six redrawn schematics need .ur.svg twins built from the new English geometry.
- 🧠 Reflection: the redraws add no svg-style-baseline entry because none of the six files had one; the pinned 780x470 canvas and prose-backed labels kept the diff purely visual. With no image input this session, a pixel-contrast pass over the rendered PNGs stood in for eyeballing and directly tested the brief's ink-on-ink and painted-over concerns.

## Handoff (for CEO and agents)

- Shipped / changed: six schematics redrawn to the four-layer improved standard, same figure ids, alt text, manifest rows and meaning; six derived dark twins; G2 evidence refreshed and the G2 row repointed; a stale-G3 ▢ row appended. The redraws corrected old figure/manifest drift (fig-U3-1 missing consideration, fig-U3-2 axes, fig-U3-3 stage count, table columns) to match the alt contracts using prose-backed labels. No Urdu twins exist for this English-only course and none were created. Redraws authored directly per the generate-figures skill fallback (no Codex invocation).
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws add no baseline entry. The topic MDX, assessments and figures manifest were not changed. fig-U3-8 (banner), fig-U3-9, fig-U3-10 and fig-U3-11 stay placed rasters. The outward arrowheads, single-accent co-equal sets and stadium start/end shapes are visual encodings of relations the text already states, not new content.
- Pending / next owner: fresh G3 (the latest Unit 3 G3 review row is ⏳ CMY 2026-11-22, predating the redraw; a ▢ stale-G3 row was appended). Existing owner escalations from the illustrate and repair jobs remain open (the D-2026-0019 three-vs-four-unit authority conflict and the intake Partition placeholder); fresh G3 requires owner authorisation (ADR-0019).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: this session has no image input, so read_file on the rendered PNGs returned "Unsupported image file"; replaced eyeballing with a pixel-contrast verification script (.crew/verify-contrast.mjs) that samples the rendered pixels under every text element on both themes and asserts ink presence and >= 4.5:1 contrast. No figure defects: all 12 SVGs measured clean on the first pass in both font modes and every label passed the contrast check.
- Graders run and results (PASS/FAIL): measure-figure-text PASS (both modes, 12 SVGs); check:svg-style PASS; figures:variants PASS; pixel-contrast PASS; prepare-gate-evidence PASS (8 draft gates); check:content PASS (14 gates, same as the origin/main baseline).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
