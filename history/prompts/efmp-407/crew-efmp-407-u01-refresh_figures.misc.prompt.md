---
id: crew-efmp-407-u01-refresh_figures
title: crew refresh_figures EFMP-407 unit 1
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-407
branch: crew/efmp-407-u01-refresh_figures
user: crew
command: crew refresh_figures
labels: ["crew", "qwen", "refresh_figures"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/032-textbook-visuals/20261334-efmp-407-u01-refresh-figures.green.prompt.md
 - history/prompts/efmp-407/crew-efmp-407-u01-refresh_figures.misc.prompt.md
 - specs/content/efmp-407/reviews/unit-01/G2/20261130T225130311Z-gates.json
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/check-bloom-bands.txt
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/check-concept-graph.txt
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/check-depth-gate.txt
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/check-docs-sync.txt
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/check-figures.txt
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/check-no-answer-keys.txt
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/check-no-em-dash.txt
 - specs/content/efmp-407/reviews/unit-01/G2/logs-20261130T225130311Z/validate-content.txt
 - specs/content/efmp-407/tasks.md
 - static/img/figures/efmp-407/unit-01/fig-U1-1.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-1.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-1.ur.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-1.ur.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-2.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-2.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-2.ur.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-2.ur.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-3.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-3.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-3.ur.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-3.ur.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-4.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-4.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-4.ur.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-4.ur.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-5.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-5.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-5.ur.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-5.ur.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-6.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-6.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-6.ur.dark.svg
 - static/img/figures/efmp-407/unit-01/fig-U1-6.ur.svg
tests:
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

Redrew EFMP-407 Unit 1's six placed SVG schematics to the four-layer improved standard, newly authored six Urdu twins (none existed before) with RTL mirroring and derived dark twins, refreshed G2 evidence and logged a stale-G3 row, with the content gates passing.

## Outcome

- Impact: refresh_figures for EFMP-407 Unit 1 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 36 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Redrew EFMP-407 Unit 1's six placed SVG schematics to the four-layer improved standard, newly authored six Urdu twins (none existed before) with RTL mirroring and derived dark twins, refreshed G2 evidence and logged a stale-G3 row, with the content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Fresh independent G3 needed for Unit 1 (latest ⏳ CMY 2026-11-27 predates the redraw; stale-G3 ▢ row appended).
  - Unit 1 had no prior .ur.svg twins; the six Urdu twins are newly authored from the unit's Urdu register and need G4/G5 reconciliation. "Dimension" is rendered پہلو (this unit's own Urdu index), not جہت (concept graph). Topics 1.2/1.3 figure labels are authored proposals, not mirror text.
  - The fig-U1-3 timeline keeps a left-to-right dated axis in Urdu (brief number-line rule); the other Urdu figures mirror RTL. Centered multi-line labels carry explicit text-anchor="middle" on their tspans - keep this when editing these figures, or the RTL mirror forces end anchors and spills labels.
  - Earlier repair_en handoffs (browser/print inspection, reviewer provenance) remain open and were out of this job's scope.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: three cosmetic 1px wordmark/panel collisions in the Urdu tables on the first measure pass; fixed by growing canvas height 10px in both locales.
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none