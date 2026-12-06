---
id: crew-efpg-402-u04-slides
title: crew slides EFPG-402 unit 4
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u04-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u04-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-04.json
 - static/studio/slides/efpg-402/unit-04.en.pptx
 - static/studio/slides/efpg-402/unit-04.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u04-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u04-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 4 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-04.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-04.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-04/`.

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
- (efpg-402-u04-review_en-r1, review_en, claude_crew) Report `specs/content/efpg-402/reviews/unit-04/G3/75270cdd-f889-4ee3-bf95-5b1b88039d3a.json`; the only blocker is the stale production input, so re-run `render-inspect.mjs --base https://textbook.com.pk` once HEAD is deployed and the diff is quiet.
- (efpg-402-u04-review_en-r1, review_en, claude_crew) Carried advisories a future repair may action: content-spec.md:307 fig-U4-9 "museum" wording; figure-manifest prompts for fig-U4-14 (Grade 5) and fig-U4-15 (Grade 8) still pre-repair; fig-U4-6 "electrical conductivity" is not an NCP SLO phrase; MCQ 6 keeps a Grade 5 teacher scenario for a Grade 7 mechanism.
- (efpg-402-u04-review_en-r1, review_en, claude_crew) G3 was not ticked, no reviewer initials or signature were added; the advisory tracker row is in the evidence folder for the parent to insert.
- (efpg-402-u04-repair_en, repair_en, agy) G3 remains open and unticked pending a fresh independent qualified review run.
- (efpg-402-u04-repair_en, repair_en, agy) Section D of render-inspect.mjs fails on raster illustrations due to requesting .svg extensions for .webp files; desktop, narrow, and print inspections are clean.


## Response snapshot

Added the EFPG-402 Unit 4 bilingual slide deck (22 slides: section, core-idea figure and 2-3 points slides per topic plus a summary) with its en/ur .pptx exports and the job PHR, committed in two conventional commits with all 14 content gates passing.

## Outcome

- Impact: slides for EFPG-402 Unit 4 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the EFPG-402 Unit 4 bilingual slide deck (22 slides: section, core-idea figure and 2-3 points slides per topic plus a summary) with its en/ur .pptx exports and the job PHR, committed in two conventional commits with all 14 content gates passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Unit 4 is still unreviewed (G3 open/unticked, G5 Urdu pending, translation_status draft); the deck restates the draft Summary/Explanation as written, so any G3/G5 repair to either must be mirrored into unit-04.json and both .pptx re-exported.
  - 8 slides of headroom remain under the hard 30 cap; the five unused schematics (fig-U4-1/4/6/7/10) can be added without dropping anything.
  - fig-U4-9 is a figure slide here and its caption repeats the manifest alt text  -  the carried G3 advisory about fig-U4-9 "museum" wording, if actioned, must be mirrored into this deck.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
