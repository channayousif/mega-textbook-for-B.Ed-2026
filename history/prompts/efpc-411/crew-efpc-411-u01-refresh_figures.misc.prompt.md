---
id: crew-efpc-411-u01-refresh_figures
title: crew refresh_figures EFPC-411 unit 1
stage: misc
date: 2026-12-10
surface: agent
model: claude
feature: efpc-411
branch: crew/efpc-411-u01-refresh_figures
user: crew
command: crew refresh_figures
labels: ["crew", "claude", "refresh_figures"]
links:
  spec: specs/content/efpc-411/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efpc-411/reviews/unit-01/G2/20261210T223014110Z-gates.json
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/check-bloom-bands.txt
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/check-concept-graph.txt
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/check-depth-gate.txt
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/check-docs-sync.txt
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/check-figures.txt
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/check-no-answer-keys.txt
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/check-no-em-dash.txt
 - specs/content/efpc-411/reviews/unit-01/G2/logs-20261210T223014110Z/validate-content.txt
 - specs/content/efpc-411/tasks.md
 - static/img/figures/efpc-411/unit-01/fig-U1-1.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-1.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-1.ur.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-1.ur.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-4.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-4.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-4.ur.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-4.ur.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-5.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-5.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-5.ur.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-5.ur.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-6.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-6.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-6.ur.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-6.ur.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-7.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-7.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-7.ur.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-7.ur.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-8.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-8.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-8.ur.dark.svg
 - static/img/figures/efpc-411/unit-01/fig-U1-8.ur.svg
tests:
 - npm run check:content
---

## Prompt

# Crew job efpc-411-u01-refresh_figures

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpc-411-u01-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of EFPC-411 Unit 1 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/efpc-411/unit-01/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs EFPC-411 1` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPC-411 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpc-411/`, and `static/img/figures/efpc-411/unit-01/`.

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
- (efpc-411-u01-repair_en-r1, repair_en, claude) `unit-01/topic-03.mdx:51` cites Molina et al. for a "high-inference vs low-inference notes" distinction; the manual only asks for descriptive notes (p. 13), so the next review should check it. A further G3 cycle needs owner authorisation (ADR-0019).
- (efpc-411-u01-repair_en-r1, repair_en, claude) `unit-02/topic-02.mdx:44` credits the HEC handbook with "three to four lessons using proformas", but a text search of the PDF finds neither phrase; Unit 2's signed G3 also predates the rewritten notes.
- (efpc-411-u01-repair_en-r1, repair_en, claude) The render check for Unit 1 is still pending a deploy; `schon-1983` stays unverifiable until someone reads the book.
- (efpc-411-u01-review_en-r1, review_en, claude) Fixing F11 means rewriting two bound source notes and the U1-04 row of the coverage matrix (or recording the ethics section as author guidance); after that, regenerate the G2 evidence and get your authorisation for a third G3 cycle under ADR-0019.
- (efpc-411-u01-review_en-r1, review_en, claude) render-review is still missing: once a deploy includes commit edaed1188, run `scripts/render-inspect.mjs EFPC-411 1 --base https://textbook.com.pk` in a fresh review.


## Response snapshot

Redrew EFPC-411 Unit 1's six SVG schematics (fig-U1-1, 4, 5, 6, 7, 8) with layered ids and structured tables and flowcharts, rebuilt their mirrored Urdu twins and dark variants, repointed the G2 evidence, added a ▢ G3 row, and `check:content` passes.

## Outcome

- Impact: refresh_figures for EFPC-411 Unit 1 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 34 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Redrew EFPC-411 Unit 1's six SVG schematics (fig-U1-1, 4, 5, 6, 7, 8) with layered ids and structured tables and flowcharts, rebuilt their mirrored Urdu twins and dark variants, repointed the G2 evidence, added a ▢ G3 row, and `check:content` passes.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The Urdu labels were carried over unchanged from the old twins; some read oddly (for example "غیر مہدید", "رویہ دار تالی"), so G5 should check them.
  - For fig-U1-5 and 7, the Urdu wraps nothing; if a G5 reviewer lengthens any Urdu bullet, re-run `measure-figure-text.mjs --ci-fonts`, since the fallback face is wider.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
