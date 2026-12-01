---
id: crew-efmp-301-u08-slides
title: crew slides EFMP-301 unit 8
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efmp-301
branch: crew/efmp-301-u08-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efmp-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-301/crew-efmp-301-u08-slides.misc.prompt.md
 - specs/studio/slides/efmp-301/unit-08.json
 - static/studio/slides/efmp-301/unit-08.en.pptx
 - static/studio/slides/efmp-301/unit-08.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-301-u08-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-301-u08-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFMP-301 Unit 8 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efmp-301/unit-08.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efmp-301/unit-08.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFMP-301 Unit 8 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-301/`, and `static/img/figures/efmp-301/unit-08/`.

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
- (efmp-301-u08-flashcards-conflict2, fix, claude_crew) `flashcards-needed.json` now lists `efpg-402/1` (new main unit, no deck) and keeps `efpc-411/2`/`efpc-411/3`; the standing fix is rerun `build-studio-index.mjs --coverage` then `git checkout -- static/studio/`.
- (efmp-301-u08-flashcards-conflict2, fix, claude_crew) `build-studio-index.mjs` rewrites tracked files under `static/studio/flashcards/` for other courses; restore them before committing.
- (efmp-301-u08-flashcards-conflict2, fix, claude_crew) Known leftovers for a G5/translation job: topics 8.1-8.3 use "کاؤنٹرائزنگ" for "management", and fig-U8-1/fig-U8-2 retain the Urdu label typos.
- (efmp-301-u08-flashcards-conflict1, fix, claude_crew) A fresh `node scripts/build-studio-index.mjs --coverage` would also add `efpc-411/2` and `efpc-411/3` to `specs/studio/flashcards-needed.json`; the merge deliberately kept the diff minimal, so they are still absent.
- (efmp-301-u08-flashcards-conflict1, fix, claude_crew) `build-studio-index.mjs` rewrites tracked files under `static/studio/flashcards/` for other courses; restore with `git checkout -- static/studio/` before committing.


## Response snapshot

Wrote `specs/studio/slides/efmp-301/unit-08.json` (13 slides: 3 section, 6 points, 3 figure, 1 summary) and exported `unit-08.en.pptx` and `unit-08.ur.pptx`, 14 slide parts and 3 embedded figure PNGs each. `validateOutline` returns no errors; `build-studio-index.mjs` printed no "skipped slides" for this unit and, re-run after the export, attaches the `.pptx` download url to all three topic slots in both locales. Figure captions were checked programmatically against the unit MDX `alt` attributes and match verbatim in English and Urdu.

## Outcome

- Impact: slides for EFMP-301 Unit 8 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened (14/14 content gates, including check:pipeline-gate, check:figures and check:no-em-dash).
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: the EFMP-301 Unit 8 bilingual slide deck (outline, English and Urdu .pptx, this PHR), committed as `feat(studio): add EFMP-301 Unit 8 slide deck` then `docs(phr): crew efmp-301-u08-slides`.
- Decisions the team must respect: figure slides carry exactly one core-idea schematic per topic, and each caption is the published MDX `alt` verbatim. fig-U8-2, fig-U8-4 and fig-U8-6 were rejected as comparison tables whose rows the topic's points slide already restates, and fig-U8-2 additionally because its published Urdu alt reads "چار کاؤنٹرائزنگ اصولوں کا جدول", so a verbatim Urdu caption would inherit that defect. fig-U8-7 to fig-U8-10 are webp-only illustrations with no `.svg`/`.ur.svg` pair, so the PNG renderer cannot use them at all. The Urdu points use the glossary pair جماعتی انتظام rather than the defective transliteration that still stands in the topic mirrors.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The Urdu label defects the earlier fix job flagged are still open and are now visible inside this deck's embedded figures: fig-U8-1.ur reads "تعلمی وقت، تحفظ، شراکت" and "استقلال" where the topic prose says "تعلیمی وقت، حفاظت، شرکت" and "تسلسل"; fig-U8-3.ur names the centre zone "تاثرات" where the topic says "بازخورد"; fig-U8-5.ur titles the ladder "عروج کی سیڑھ" (missing the final ہ/ی of سیڑھی) and uses "سرپٹی" for the slip. A refresh_figures or G5 job owns these; a slides job must not edit them.
  - If any review changes a Summary or Explanation, edit `unit-08.json`, re-export BOTH `.pptx`, then re-run `build-studio-index.mjs` last, or the download url drops out of the index.
  - `node scripts/build-studio-index.mjs` dirties 23 tracked files under `static/studio/flashcards/` for other courses; `git checkout -- static/studio/flashcards/` before staging. Scratch PNGs went to `.crew/slides-png` (git-ignored), never `/tmp`, per the brief's host rule over the `/tmp/slides-png` example in its own Task line.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
