---
id: crew-gnas-301-u01-refresh_figures
title: crew refresh_figures GNAS-301 unit 1
stage: misc
date: 2026-12-11
surface: agent
model: claude
feature: gnas-301
branch: crew/gnas-301-u01-refresh_figures
user: crew
command: crew refresh_figures
labels: ["crew", "claude", "refresh_figures"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/gnas-301/reviews/unit-01/G2/20261211T043251029Z-gates.json
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/check-bloom-bands.txt
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/check-concept-graph.txt
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/check-depth-gate.txt
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/check-docs-sync.txt
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/check-figures.txt
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/check-no-answer-keys.txt
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/check-no-em-dash.txt
 - specs/content/gnas-301/reviews/unit-01/G2/logs-20261211T043251029Z/validate-content.txt
 - specs/content/gnas-301/tasks.md
 - static/img/figures/gnas-301/unit-01/fig-U1-1.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-1.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-1.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-1.ur.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-2.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-2.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-2.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-2.ur.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-3.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-3.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-3.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-3.ur.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-4.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-4.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-4.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-4.ur.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-5.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-5.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-5.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-5.ur.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-6.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-6.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-6.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-6.ur.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-7.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-7.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-7.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-7.ur.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-8.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-8.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-8.ur.dark.svg
 - static/img/figures/gnas-301/unit-01/fig-U1-8.ur.svg
tests:
 - npm run check:content
---

## Prompt

# Crew job gnas-301-u01-refresh_figures

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u01-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of GNAS-301 Unit 1 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/gnas-301/unit-01/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs GNAS-301 1` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GNAS-301 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gnas-301/`, and `static/img/figures/gnas-301/unit-01/`.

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
- (gnas-301-u01-illustrate, illustrate, agy) Unit 1 G3 review remains open and escalated; 10 SVG figure text geometry defects in fig-U1-2, fig-U1-3.ur, fig-U1-6, and fig-U1-8 still need fixing.
- (gnas-301-u01-illustrate, illustrate, agy) Live browser/print inspection remains pending for GNAS-301 Unit 1.
- (gnas-301-u01-plan_illustrations, plan_illustrations, claude) After the illustrate job places fig-U1-9..13, rerun `node scripts/prepare-gate-evidence.mjs GNAS-301 1` and repoint the Unit 1 G2 row in `specs/content/gnas-301/tasks.md`.
- (gnas-301-u01-plan_illustrations, plan_illustrations, claude) Check that the phone screen in fig-U1-10 is unreadable and that the bins in the banner have no labels or recycling logos.
- (gnas-301-u01-repair_en-r1, repair_en, codex) Browser/print inspection remains pending; defer the shared WHO heading until Unit 2 evidence refresh.


## Response snapshot

Redrew GNAS-301 Unit 1 fig-U1-1 to fig-U1-8 (English, Urdu and dark variants) with layered ids, grid alignment and measured text fit, repointed the G2 evidence and added a G3 re-run row.

## Outcome

- Impact: refresh_figures for GNAS-301 Unit 1 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 42 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Redrew GNAS-301 Unit 1 fig-U1-1 to fig-U1-8 (English, Urdu and dark variants) with layered ids, grid alignment and measured text fit, repointed the G2 evidence and added a G3 re-run row.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Browser and print inspection of Unit 1 is still pending, and G3 needs a fresh independent run against the redrawn figures.
  - fig-U1-7's Urdu heading "حلیہ مثال" for "Worked example" looks like a mistranslation (probably "حل شدہ مثال"). I kept the old label per the brief, so it is left for G5.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
