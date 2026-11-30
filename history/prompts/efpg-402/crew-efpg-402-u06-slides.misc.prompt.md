---
id: crew-efpg-402-u06-slides
title: crew slides EFPG-402 unit 6
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u06-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u06-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-06.json
 - static/studio/slides/efpg-402/unit-06.en.pptx
 - static/studio/slides/efpg-402/unit-06.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u06-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u06-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 6 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-06.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-06.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 6 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-06/`.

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
- (efpg-402-u06-review_en, review_en, claude_crew) Blocking `sources` finding - `sources/unit-06.md:3,7,14` and `coverage/unit-06.md:7-25` ground U6-01..U6-09 in `ncp-science-2022`, but its bound excerpt and full 74-page PDF contain no laboratory layout, storage, GHS labelling, inventory, disposal, eyewash or PPE content, and the approved content-spec maps that source to Units 1,2,3,4,5,7,8 only (not 6).
- (efpg-402-u06-review_en, review_en, claude_crew) `cpsc-niosh-2006` is a public-domain PDF confirmed HTTP 200, so a bound excerpt can likely be committed to corroborate the storage/labelling/first-aid claims; `minhas-2025-lab` and `kochhar-science` stay unretrievable under D-2026-0001.
- (efpg-402-u06-review_en, review_en, claude_crew) `render-review` is unavailable because deployed SHA `fb0d3899` differs from reviewed HEAD `d103b2448` on all seven unit MDX files and seven new WebPs; re-check the diff after the next deploy before attempting rendered evidence.
- (efpg-402-u06-illustrate, illustrate, agy) Banner fig-U6-13 and topic illustrations fig-U6-14..19 are placed in English and Urdu files with refreshed G2 gate evidence passing all content gates.
- (efpg-402-u06-illustrate, illustrate, agy) Independent qualified G3 English review and G5 Urdu review (with 360px and A4 print layout inspection) remain open in tasks.md.

## Response snapshot

Added the EFPG-402 Unit 6 bilingual slide deck (27 slides: 6 section, 12 points, 8 core-idea figure, 1 summary) with en/ur .pptx exports and the slides-stage PHR, committed in two conventional commits with all 14 content gates passing.

## Outcome

- Impact: slides for EFPG-402 Unit 6 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree (14/14 gates, no finding).
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/slides/efpg-402/unit-06.json plus unit-06.en.pptx and unit-06.ur.pptx (28 slide parts each = 27 outline slides + title; 8 ppt/media parts = the 8 figure slides). No topic MDX or specs/content file was touched.
- Decisions the team must respect: the deck is 27, not 10 to 16, because a six-topic unit's mandated structure (section + 2 points per topic + summary) is already 19 before any figure; validateOutline's real ceiling is 30. Topics 6.1 and 6.3 carry two figure slides each (two clusters); fig-U6-4, fig-U6-7, fig-U6-10 and fig-U6-12 stay in-text for the reasons recorded in the outline note. G3/G5 stay advisory; this records no certification.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The deck restates the draft Summary/Explanation text of both languages as written (translation_status: draft on all six topics). If the pending G3 English or G5 Urdu review changes that wording, unit-06.json must be edited and BOTH .pptx re-exported, then build-studio-index re-run after the export or the download url drops out of static/studio-index.json.
  - The unit's open blocking finding is in specs/content/efpg-402/sources/unit-06.md and coverage/unit-06.md (ncp-science-2022 grounding of U6-01..U6-09); it is untouched here and out of a slides job's scope.
  - Any studio-index rebuild dirties ~23 tracked files under static/studio/flashcards/ from unrelated nondeterminism; revert that path before staging (git checkout -- static/studio/flashcards/).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: the brief's figure-pngs and slides-pptx output path is /tmp/slides-png, which its own preamble forbids ("never use /tmp"); used .crew/slides-png instead, as units 1 to 5 did.
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to ask of the dispatcher): state the scratch PNG directory as .crew/slides-png in the slides brief so it does not contradict the no-/tmp rule.
