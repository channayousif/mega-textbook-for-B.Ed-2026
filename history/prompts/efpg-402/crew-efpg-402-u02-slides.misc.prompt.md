---
id: crew-efpg-402-u02-slides
title: crew slides EFPG-402 unit 2
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u02-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u02-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-02.json
 - static/studio/slides/efpg-402/unit-02.en.pptx
 - static/studio/slides/efpg-402/unit-02.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u02-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u02-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 2 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-02.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-02.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-02/`.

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
- (efpg-402-u02-review_en-r1, review_en, claude_crew) ADR-0019's two-cycle limit for this submission is reached; the two blocking repairs are precise and actionable, but any further repair-and-review cycle needs owner authorization in `specs/decisions/log.md`.
- (efpg-402-u02-review_en-r1, review_en, claude_crew) G5 must check `i18n/ur/.../efpg-402/unit-02/topic-03.mdx:54`, which still cites `S-08-A-14` for the Grade 7 transport-system outcome.
- (efpg-402-u02-review_en-r1, review_en, claude_crew) `render-inspect` section D still requests `.svg` variants for the five WebP illustrations, so it will exit 1 for this unit even when the deployed SHA matches.
- (efpg-402-u02-repair_en, repair_en, claude) Not flagged by G3 but worth checking: Topic 2.2's "thicker textbook" note says the NCP measures textbook quality, which looks unsupported.
- (efpg-402-u02-repair_en, repair_en, claude) The Topic 2.3 activity asks groups to trace the water cycle at Grades 4, 6 and 8, but I only saw a Grade 4 SLO; fig-U2-5's Grade 8 matter wording is also unchecked against the NCP.

## Response snapshot

Added the EFPG-402 Unit 2 bilingual slide deck outline (19 slides over the unit's five topics: a section slide and two points slides each, three core-idea schematics fig-U2-1, fig-U2-5 and fig-U2-9, and one summary) plus its English and Urdu .pptx exports and the job PHR, committed on crew/efpg-402-u02-slides with all 14 content gates passing.

## Outcome

- Impact: slides for EFPG-402 Unit 2 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree (14 gates green, no new finding versus origin/main).
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: The unit's Studio slide deck at specs/studio/slides/efpg-402/unit-02.json with unit-02.en.pptx and unit-02.ur.pptx beside it; the web .html decks and static/studio-index.json stay git-ignored and are rebuilt by build-studio-index.mjs.
- Decisions the team must respect: every point restates the topic Summary or Explanation in EN and UR, with no new facts, numbers or examples, so a later content revision of a topic must be mirrored into the deck; the deck runs 19 slides because five topics already fill sixteen before any figure slide; no G3/G5 status, tracker row or review evidence was touched, and Studio files stay outside every review manifest.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Unused core-idea candidates are fig-U2-4 (curriculum to classroom chain) and fig-U2-7 (six-criterion table); fig-U2-11 and fig-U2-12 to fig-U2-16 are .webp only with no .svg twin, so they can never be figure slides.
  - If the deck is ever re-exported, run scripts/build-studio-index.mjs again AFTER the .pptx files exist, because readSlides only attaches the download url when the file is already on disk, and restore static/studio/flashcards/ afterwards (the rebuild dirties 23 tracked files there).
  - The unit's open G3/G5 items are unchanged by this job: ADR-0019's two-cycle limit for this submission is reached, and i18n/ur/.../efpg-402/unit-02/topic-03.mdx:54 still cites S-08-A-14 for the Grade 7 transport-system outcome.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
