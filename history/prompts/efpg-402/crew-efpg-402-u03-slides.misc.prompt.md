---
id: crew-efpg-402-u03-slides
title: crew slides EFPG-402 unit 3
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u03-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u03-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-03.json
 - static/studio/slides/efpg-402/unit-03.en.pptx
 - static/studio/slides/efpg-402/unit-03.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u03-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u03-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 3 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-03.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-03.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-03/`.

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
- (efpg-402-u03-translate, translate, agy2) Unit 3 Urdu mirror (9 files) and 14 localized `.ur.svg` figures are drafted with translation_status draft; G3 English review and independent G5 Urdu review remain pending.
- (efpg-402-u03-translate, translate, agy2) G2 en-draft gate evidence was refreshed at specs/content/efpg-402/reviews/unit-03/G2/20261127T170751869Z-gates.json and all 14 content gates pass cleanly.
- (efpg-402-u03-review_en, review_en, agy2) All content criteria pass; visual rendering remains unverified because deployed SHA differs from HEAD on unit index and banner illustration; report disposition is advisory escalate.
- (efpg-402-u03-review_en, review_en, agy2) Advisory tracker row prepared in specs/content/efpg-402/reviews/unit-03/G3/agy-run1-20261127/advisory-tracker-row.md; G3 stage row in tasks.md remains open for parent integration.
- (efpg-402-u03-illustrate, illustrate, agy) English G3 review and Urdu mirror (G4/G5) remain open; Urdu translation job will need to translate topic files and create the 14 `.ur.svg` twins.


## Response snapshot

Added the EFPG-402 Unit 3 bilingual slide deck outline (29 slides over seven topics, one core-idea
figure slide each: fig-U3-1/4/6/7/9/11/13) with its English and Urdu .pptx exports and this PHR,
committed on `crew/efpg-402-u03-slides`.

## Outcome

- Impact: slides for EFPG-402 Unit 3 by qwen (attempt 1).
- Tests: `validateOutline` returns no errors for the outline; both .pptx exports carry 30 slides
  (29 outline slides + title) and 7 embedded media each; `build-studio-index.mjs` printed no
  "skipped slides" line and gives all 7 topics, both locales, a deck entry with a .pptx url.
  `npm run build:content-status` then `npm run check:content`: all 14 content gates PASS, exit 0,
  so this job introduced no finding that origin/main does not also report.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: the brief's `figure-pngs.mjs <outline> /tmp/slides-png` and the same `/tmp` path in
  the pptx command conflict with the brief header's "never use /tmp"; the header won and PNGs went
  to `.crew/slides-png/`, which is scratch and stays uncommitted. No SVG was added or edited, so
  `measure-figure-text.mjs` did not apply.

## Handoff (for CEO and agents)

- Shipped / changed: the Unit 3 deck outline plus both locale exports, nothing else; no topic MDX,
  no file under `specs/content/`, and no figure SVG was touched, so no G2 evidence re-run and no
  tracker row change applies (studio decks sit outside every review manifest).
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this job does not
  certify anything. Deck content restates only what the topic files already say (EN and UR).
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The deck is 29 slides. Seven topics make the brief's "10 to 16 slides" unreachable: a section
    slide, two points slides and one figure slide per topic plus one summary = 7*4+1 = 29, and
    `validateOutline` caps a deck at 30, so there is only ONE slide of headroom. To add a figure
    slide (fig-U3-2/3/5/8/10/12/14 are the remaining placed schematics), first drop one points slide.
  - fig-U3-15 is the unit banner, .webp only with no .svg twin, so it can never be a figure slide.
  - Rebuilding a deck: `node scripts/build-studio-index.mjs` BEFORE and AFTER the .pptx export (the
    url only attaches when the file already exists on disk), then `git checkout --
    static/studio/flashcards/` (23 tracked files churn on every rebuild) before staging.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: one. A hand-written `"ur "` key (missing colon) in the topic 6 points
  slide broke JSON parsing; `JSON.parse` plus `validateOutline` caught it before any export ran, so
  no bad artifact reached `static/`.
- Graders run and results (PASS/FAIL): validateOutline PASS (0 errors, 0 over-limit titles/points,
  no long dash); check:content result recorded in Outcome above.
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): have the brief state the scratch PNG dir as `.crew/`
  so the /tmp conflict never reaches a worker.
