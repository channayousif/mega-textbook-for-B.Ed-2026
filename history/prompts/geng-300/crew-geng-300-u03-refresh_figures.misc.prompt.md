---
id: crew-geng-300-u03-refresh_figures
title: crew refresh_figures GENG-300 unit 3
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: geng-300
branch: crew/geng-300-u03-refresh_figures
user: crew
command: crew refresh_figures
labels: ["crew", "qwen", "refresh_figures"]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261349-geng-300-u03-refresh-figures.green.prompt.md
 - history/prompts/geng-300/crew-geng-300-u03-refresh_figures.misc.prompt.md
 - specs/content/geng-300/reviews/unit-03/G2/20261201T073206871Z-gates.json
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/check-bloom-bands.txt
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/check-concept-graph.txt
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/check-depth-gate.txt
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/check-docs-sync.txt
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/check-figures.txt
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/check-no-answer-keys.txt
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/check-no-em-dash.txt
 - specs/content/geng-300/reviews/unit-03/G2/logs-20261201T073206871Z/validate-content.txt
 - specs/content/geng-300/tasks.md
 - static/img/figures/geng-300/unit-03/fig-U3-1.svg
 - static/img/figures/geng-300/unit-03/fig-U3-1.dark.svg
 - static/img/figures/geng-300/unit-03/fig-U3-2.svg
 - static/img/figures/geng-300/unit-03/fig-U3-2.dark.svg
 - static/img/figures/geng-300/unit-03/fig-U3-3.svg
 - static/img/figures/geng-300/unit-03/fig-U3-3.dark.svg
 - static/img/figures/geng-300/unit-03/fig-U3-5.svg
 - static/img/figures/geng-300/unit-03/fig-U3-5.dark.svg
 - static/img/figures/geng-300/unit-03/fig-U3-6.svg
 - static/img/figures/geng-300/unit-03/fig-U3-6.dark.svg
 - static/img/figures/geng-300/unit-03/fig-U3-7.svg
 - static/img/figures/geng-300/unit-03/fig-U3-7.dark.svg
tests:
 - npm run check:content
---

## Prompt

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

Redrew all six GENG-300 Unit 3 SVG schematics to the four-layer improved standard with derived dark twins, corrected old figure/manifest drift using prose-backed labels, refreshed G2 evidence and appended a stale-G3 row, with all 14 content gates green and two commits on the branch.

## Outcome

- Impact: refresh_figures for GENG-300 Unit 3 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 24 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Redrew all six GENG-300 Unit 3 SVG schematics to the four-layer improved standard with derived dark twins, corrected old figure/manifest drift using prose-backed labels, refreshed G2 evidence and appended a stale-G3 row, with all 14 content gates green and two commits on the branch.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - GENG-300 is English-only (no .ur.svg twins, no i18n unit-03 dir); if Urdu is ever added, build the six twins from the new English geometry (mirror once; the fig-U3-2 curve keeps its left-to-right anxiety axis).
  - fresh G3 owed (▢ stale-G3 row appended; latest ⏳ CMY 2026-11-22 predates the redraw); earlier owner escalations stay open (three-vs-four-unit authority conflict, intake Partition placeholder) and fresh G3 needs owner authorisation.
  - fig-U3-8 (banner), fig-U3-9, fig-U3-10 and fig-U3-11 remain placed rasters; the redraws add no svg-style-baseline entry and the canvas stays 780x470 (pinned by the topic MDX width/height props).
  - the redraws corrected figure/manifest drift (fig-U3-1 now six principles, fig-U3-2 anxiety/performance axes, fig-U3-3 seven stages, table columns per manifest); a fresh G3 should confirm prose alignment.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
