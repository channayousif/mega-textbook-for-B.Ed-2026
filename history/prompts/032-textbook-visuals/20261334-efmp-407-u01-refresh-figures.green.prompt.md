---
id: 20261334
title: EFMP-407 Unit 1 figure redraw
stage: green
date: 2026-12-01
surface: agent
model: qwen-code
feature: 032-textbook-visuals
branch: crew/efmp-407-u01-refresh_figures
user: crew
command: crew efmp-407-u01-refresh_figures
labels: [qwen, crew]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - static/img/figures/efmp-407/unit-01/fig-U1-{1,2,3,4,5,6}{,.ur,.dark,.ur.dark}.svg
  - specs/content/efmp-407/tasks.md
  - specs/content/efmp-407/reviews/unit-01/G2/20261130T225130311Z-gates.json
  - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/
  - history/prompts/032-textbook-visuals/20261334-efmp-407-u01-refresh-figures.green.prompt.md
  - history/prompts/efmp-407/crew-efmp-407-u01-refresh_figures.misc.prompt.md
tests:
  - scripts/measure-figure-text.mjs (12 light SVGs, normal and --ci-fonts, exit 0)
  - npm run check:svg-style
  - npm run figures:variants (--check OK)
  - npm run check:content
---

## Prompt

# Crew job efmp-407-u01-refresh_figures

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u01-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of EFMP-407 Unit 1 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/efmp-407/unit-01/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs EFMP-407 1` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-407 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-01/`.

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
- (efmp-407-u01-flashcards, flashcards, qwen) The unit's Urdu mirror stops at topic-01, so 18 of the 27 Urdu headwords (all of topics 1.2 and 1.3) are proposals from `concepts/unit-01.md` Label UR and other EFMP-407 Urdu units, not mirror text or bank terms; the G4 job must reconcile them, starting with جہت (deck/concept graph) against پہلو (this unit's own Urdu index).
- (efmp-407-u01-flashcards, flashcards, qwen) terminology.csv's only pair this deck hits is Development = نشوونما, deliberately not used: this unit's Urdu reserves نشوونما for growth and writes ترقی for development. Do not "correct" the deck to the bank.
- (efmp-407-u01-flashcards, flashcards, qwen) Unit 1 G3 is still unticked pending a fresh independent review (open owner action from the brief notes); if any repair rewords a quoted English sentence, mirror it into this deck.
- (efmp-407-u01-repair_en-r1-conflict1, fix, claude_crew) Unit 1 G3 is still unticked by design; the tracker row records the 3d3228c6 repairs as "already resolved on main", so a fresh independent G3 run is still the open owner action.
- (efmp-407-u01-repair_en-r1-conflict1, fix, claude_crew) The merged `tasks.md` still carries main's legacy duplicate-structure rows (Unit 5/8 multiple G3 rows); left as-is since main has them.

## Response snapshot

Redrew fig-U1-1 to fig-U1-6 (English) into the four-layer structure (layer-regions, layer-edges, layer-nodes, layer-labels) with named node/edge/label ids, source-to-destination connectors and the improved boilerplate tinted-panel classes, preserving each figure's file name, figure id, alt text, manifest row and meaning. Unit 1 had NO prior `.ur.svg` twins (the Urdu mirror stops at topic-01 and referenced missing fig-U1-1/2.ur.svg), so all six Urdu twins were newly authored from the unit's Urdu register (UR topic-01 and index, concepts/unit-01.md Label UR, and sibling EFMP-407 Urdu units), then coordinate-mirrored for RTL. The dated timeline (fig-U1-3) keeps its left-to-right axis in Urdu per the brief's number-line rule (the mirror was applied twice, net identity, so the date order 1972 to 2012 stays LTR while Urdu labels read RTL). Added explicit text-anchor="middle" to centered tspans so the RTL mirror preserves centering. Grew the canvas height of figs 2/4/6 by 10px in both locales to clear the bottom-left wordmark from the tall Urdu panels. Derived the dark twins; rendered EN beside UR (plus dark twins) and read all images; refreshed G2 evidence and recorded a stale-G3 row.

## Outcome

- ✅ Impact: Unit 1 schematics meet the improved SVG standard (Feature 032 phase D); the two broken Urdu figure references in UR topic-01 now resolve.
- 🧪 Tests: measure-figure-text (both font modes) exit 0; check:svg-style pass; figures:variants --check OK; G2 evidence refreshed (8 draft gates pass); check:content run.
- 📁 Files: 24 SVGs (6 EN + 6 UR + 12 dark), tracker, G2 evidence JSON and logs, two PHRs.
- 🔁 Next prompts: fresh independent G3 run for Unit 1; G4/G5 to reconcile the newly authored Urdu figure labels (especially پہلو vs جہت for "dimension").
- 🧠 Reflection: these six files had no svg-style-baseline entries, so the redraws stay violation-free (canvas 780, canonical EN/UR font stacks, in-scale font sizes and stroke widths) without touching the shared baseline. Because no old Urdu twins existed, the Urdu labels are authored proposals pending G5, not carried-over reviewed text.

## Handoff (for CEO and agents)

- Shipped / changed: six schematics redrawn, same figure ids, alt text, manifest rows and meaning; six Urdu twins newly authored (none existed before) with derived dark twins. fig-U1-7 (banner) is a placed raster (.webp), left untouched; no complex picture needed to be left as SVG. Redraws authored directly per the generate-figures skill fallback (no Codex invocation).
- Decisions the team must respect: svg-style-baseline.json was NOT edited; the redraws add no baseline entry. The topic MDX, assessments and figures manifest were not changed. Centered multi-line labels carry explicit text-anchor="middle" on their tspans. The fig-U1-3 timeline keeps a left-to-right axis in Urdu (brief number-line rule); the other Urdu figures mirror RTL (table row-label columns right, concept-map and Venn branches flipped).
- Pending / next owner: fresh G3 (the latest Unit 1 G3 row is ⏳ CMY 2026-11-27 and predates the redraw; a ▢ stale-G3 row was appended). The six Urdu twins are newly authored from the unit's Urdu register and need G4/G5 reconciliation; "dimension" is rendered پہلو (this unit's own Urdu index) not جہت (concept graph). Urdu figure labels for topics 1.2/1.3 (milestones, Pakistani examples) are authored proposals, not mirror text. The earlier repair_en handoffs (browser/print inspection, reviewer provenance) remain open and out of this job's scope.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the first measure pass reported three cosmetic 1px wordmark/panel collisions in the Urdu tables (figs 2/4/6), the documented bottom-left wordmark overlap; fixed by growing the canvas height 10px in BOTH locales so EN/UR geometry stays identical. After the fix all 12 light SVGs measured clean in normal and --ci-fonts modes with no collisions.
- Graders run and results (PASS/FAIL): measure-figure-text PASS (both modes); check:svg-style PASS; figures:variants --check PASS; prepare-gate-evidence PASS (8 draft gates); check:content run.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none.