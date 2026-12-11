---
id: crew-efpg-402-u05-refresh_figures
title: crew refresh_figures EFPG-402 unit 5
stage: misc
date: 2026-12-11
surface: agent
model: claude
feature: efpg-402
branch: crew/efpg-402-u05-refresh_figures
user: crew
command: crew refresh_figures
labels: ["crew", "claude", "refresh_figures"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efpg-402/reviews/unit-05/G2/20261210T235452365Z-gates.json
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/check-bloom-bands.txt
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/check-concept-graph.txt
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/check-depth-gate.txt
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/check-docs-sync.txt
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/check-figures.txt
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/check-no-answer-keys.txt
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/check-no-em-dash.txt
 - specs/content/efpg-402/reviews/unit-05/G2/logs-20261210T235452365Z/validate-content.txt
 - specs/content/efpg-402/tasks.md
 - static/img/figures/efpg-402/unit-05/fig-U5-10.dark.svg
 - static/img/figures/efpg-402/unit-05/fig-U5-10.svg
 - static/img/figures/efpg-402/unit-05/fig-U5-10.ur.dark.svg
 - static/img/figures/efpg-402/unit-05/fig-U5-10.ur.svg
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u05-refresh_figures

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u05-refresh_figures`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Redraw the placed SVG schematics of EFPG-402 Unit 5 to the improved standard (Feature 032 phase D, D-2026-0097/0098; owner, 2026-11-23: "we can rewrite existing figures and diagrams to improved versions"). Read `.claude/skills/generate-figures/references/svg-authoring.md` (structure layers and ids, connectors, grid, flowchart shapes, the self-check) and `references/bilingual-figures.md`. For every `static/img/figures/efpg-402/unit-05/fig-*.svg` without `id="layer-nodes"`: redraw it as the same figure, keeping its file name, figure id, alt text, manifest row and meaning (a visual redraw, never a content change: no new facts, labels or arrows the text does not support). A complex picture (people, rooms, objects, dense pictograms) is not redrawn as SVG: leave it and say so in your handoff, since D-2026-0098 makes it a raster for the owner to schedule. Rebuild each Urdu twin from the new English drawing with the Urdu labels of the old `.ur.svg`, then `node scripts/mirror-figure-rtl.mjs <file.ur.svg>` (never a whole-drawing transform); number lines, charts and curves keep their left-to-right axes. Run `npm run figures:variants`, `node scripts/measure-figure-text.mjs <every changed svg>` and again with `--ci-fonts` until both exit 0, and `npm run check:svg-style`. Render every changed figure, English beside Urdu, with `scripts/heavy.sh` and read the images: every label visible (no text on a dark shape drawn ink on ink, nothing painted over by a later shape), nothing clipped, Urdu right to left. Commit, then `scripts/heavy.sh node scripts/prepare-gate-evidence.mjs EFPG-402 5` (repoint the G2 row) and `npm run check:content`. If the unit's latest G3 row is ⏳ or carries an agent report, append a ▢ G3 row: "figures redrawn (Feature 032); the review above predates it; needs a fresh G3 run". Do not edit topic MDX, assessments or any other unit.

Follow `.claude/skills/generate-figures/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPG-402 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-05/`.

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
- (efpg-402-u05-slides, slides, qwen) fig-U5-4 (EN+UR) still omits the fifth Herbartian step, so it has no figure slide here; once repaired, adding it keeps the deck at 24 of the 30-slide cap.
- (efpg-402-u05-slides, slides, qwen) the deck restates the draft Summary/Explanation text of both languages as written; any future G3/G5 topic repair (e.g. the 7-minute clean-up buffer check) must be mirrored into unit-05.json and both .pptx re-exported (figure PNGs are re-renderable from `.crew/`-dir command in the outline note flow).
- (efpg-402-u05-slides, slides, qwen) unit 5's G3 blocker remains the `render-inspect.mjs` section D `.webp` tooling bug for fig-U5-12..16; untouched here, it is repo tooling outside this unit's scope.
- (efpg-402-u05-repair_en-r1, repair_en, claude_crew) `scripts/render-inspect.mjs` section D still builds `.svg` geometry URLs for the `.webp` illustrations (fig-U5-12..16); that repo tooling fix is outside this unit's content scope and is the report's only unresolved finding.
- (efpg-402-u05-repair_en-r1, repair_en, claude_crew) the clean-up buffer was standardized on 7 minutes (fig-U5-9 and the Topic 5.5 timetable were the majority value; the activity and ERQ 5 rubric moved from 5), so a fresh review should check that value against the course guide.


## Response snapshot

Redrew EFPG-402 Unit 5 fig-U5-10 (EN, UR, dark variants) with layers and ids, passing all measure, style and content gates, repointed the G2 evidence, and added a ▢ G3 re-run row.

## Outcome

- Impact: refresh_figures for EFPG-402 Unit 5 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 14 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Redrew EFPG-402 Unit 5 fig-U5-10 (EN, UR, dark variants) with layers and ids, passing all measure, style and content gates, repointed the G2 evidence, and added a ▢ G3 re-run row.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - fig-U5-12..16 are still raster `.webp`, and the `render-inspect.mjs` section D tooling bug for them (it builds `.svg` geometry URLs) is still open and outside this unit.
  - the Urdu twin of fig-U5-10 uses LRM marks around the digit ranges (1-3, 4-6, 1-4) so they render left to right; check them in the G5 review.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
