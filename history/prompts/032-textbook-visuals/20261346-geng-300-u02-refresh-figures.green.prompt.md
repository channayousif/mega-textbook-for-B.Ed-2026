---
id: 20261346
title: GENG-300 Unit 2 figure redraw
stage: green
date: 2026-12-01
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/geng-300-u02-refresh_figures
user: crew
command: crew geng-300-u02-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/geng-300/unit-02/fig-U2-{1,2,3,4,5,6}{,.dark}.svg
  - specs/content/geng-300/tasks.md
  - specs/content/geng-300/reviews/unit-02/G2/20261201T055747873Z-gates.json
  - specs/content/geng-300/reviews/unit-02/G2/logs-20261201T055747873Z/
  - history/prompts/032-textbook-visuals/20261346-geng-300-u02-refresh-figures.green.prompt.md
  - history/prompts/geng-300/crew-geng-300-u02-refresh_figures.misc.prompt.md
tests:
  - scripts/measure-figure-text.mjs (12 SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants (6 dark variants written)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job geng-300-u02-refresh_figures

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u02-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of GENG-300 Unit 2 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/geng-300/unit-02/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs GENG-300 2` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/geng-300/`, and `static/img/figures/geng-300/unit-02/`.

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
- (geng-300-u02-illustrate, illustrate, codex) Existing review escalations remain open; fresh G3 requires owner authorisation.
- (geng-300-u02-illustrate, illustrate, codex) Existing review escalations remain open; fresh G3 requires owner authorisation.
- (geng-300-u02-plan_illustrations, plan_illustrations, claude) The topic scenes say "a government school of the kind found across Sindh" because the brief requires a Sindh setting, but the topic text places these classrooms in Lahore, Peshawar and Quetta. The pictures contain no text, so they don't contradict the prose, but the illustrate job should keep it in mind.
- (geng-300-u02-plan_illustrations, plan_illustrations, claude) Once fig-U2-7 to fig-U2-10 are placed, the illustrate job must refresh the G2 evidence again (`node scripts/prepare-gate-evidence.mjs GENG-300 2` and repoint the tasks.md row).
- (geng-300-u02-repair_en-r1-conflict1, fix, codex) Existing owner escalations remain open; fresh G3 review requires owner authorisation.

## Response snapshot

Redrew fig-U2-1 to fig-U2-6 (concept map, SQ4R flowchart, listening-process diagram and three comparison tables) into the four-layer structure (layer-regions, layer-edges, layer-nodes, layer-labels) with named node/edge/region/label ids, source-to-destination connectors, the improved boilerplate tinted-panel classes and 2.5 primary strokes, preserving each figure's file name, figure id, alt text (title/desc), manifest row and meaning. The canvas stays 780x470 because the topic MDX pins width={780} height={470}. GENG-300 is an English-only course: translation_status is draft, the G4/G5 tracker rows say "English-only course", there is no i18n unit-02 directory and no .ur.svg twins exist, so the brief's Urdu-twin rebuild step had nothing to act on; no Urdu files were created. fig-U2-7 to fig-U2-10 are placed rasters (.webp) and were left untouched; all six schematics are simple labelled shapes, so none needed to be deferred as a complex raster. Co-equal sets now share one accent (the five feature boxes, the six SQ4R steps, the four listening stages, the three barrier panels); the concept map's spokes carry outward arrowheads matching the manifest prompt "branches radiating out" and the prose "the features they produce"; the flowchart uses stadium start/end shapes and rounded-rect steps. These six files had no svg-style-baseline entries, so the redraws stay violation-free without touching the shared baseline. Derived 6 dark twins; measured all 12 SVGs in normal and --ci-fonts modes (exit 0); check:svg-style passed; rendered every figure light beside dark and read all images. Refreshed G2 evidence (8 draft gates pass), repointed the G2 row and appended a stale-G3 row (the latest Unit 2 G3 row is a CMY desk review of 2026-11-08). check:content passes all 14 gates, the same as the origin/main baseline.

## Outcome

- ✅ Impact: Unit 2 schematics meet the improved SVG standard (Feature 032 phase D); meaning, ids, alt text and manifest rows unchanged.
- 🧪 Tests: measure-figure-text (12 SVGs, both font modes) exit 0; check:svg-style pass; figures:variants wrote 6 dark; prepare-gate-evidence pass (8 draft gates); check:content pass (14 gates, matching main).
- 📁 Files: 12 SVGs (6 EN + 6 dark), tracker, G2 evidence JSON and logs, two PHRs.
- 🔁 Next prompts: fresh independent G3 run for Unit 2 (owner authorisation per earlier handoffs); if Urdu is ever added to this English-only course, the six redrawn schematics need .ur.svg twins built from the new English geometry.
- 🧠 Reflection: the redraws add no svg-style-baseline entry because none of the six files had one; the pinned 780x470 canvas and the verbatim labels kept the diff purely visual. The scratch renderer needed each element screenshot resized to the 780x470 viewBox before sharp compositing, since an inline SVG with only a viewBox renders at viewport scale.

## Handoff (for CEO and agents)

- Shipped / changed: six schematics redrawn to the four-layer improved standard, same figure ids, alt text, manifest rows and meaning; six derived dark twins; G2 evidence refreshed and the G2 row repointed; a stale-G3 ▢ row appended. No Urdu twins exist for this English-only course and none were created. Redraws authored directly per the generate-figures skill fallback (no Codex invocation).
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws add no baseline entry. The topic MDX, assessments and figures manifest were not changed. fig-U2-7 to fig-U2-10 stay placed rasters. The concept map's outward arrowheads and the single-accent co-equal sets are visual encodings of relations the text already states, not new content.
- Pending / next owner: fresh G3 (the latest Unit 2 G3 row is ⏳ CMY 2026-11-08, predating the redraw; a ▢ stale-G3 row was appended). Existing owner escalations from the illustrate and repair jobs remain open; fresh G3 requires owner authorisation (ADR-0019).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the scratch renderer's first composite failed with "Image to composite must have same dimensions or smaller" because the svg element screenshot renders at viewport scale (800x482), not the 780x470 viewBox; fixed by resizing each render to 780x470 with sharp before compositing. No figure defects: all 12 SVGs measured clean on the first pass in both font modes.
- Graders run and results (PASS/FAIL): measure-figure-text PASS (both modes, 12 SVGs); check:svg-style PASS; figures:variants PASS; prepare-gate-evidence PASS (8 draft gates); check:content PASS (14 gates, same as the origin/main baseline).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.
