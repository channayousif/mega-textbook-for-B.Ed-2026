---
id: crew-efpg-402-u07-slides
title: crew slides EFPG-402 unit 7
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: efpg-402
branch: crew/efpg-402-u07-slides
user: crew
command: crew slides
labels: ["crew", "qwen", "slides"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u07-slides.misc.prompt.md
 - specs/studio/slides/efpg-402/unit-07.json
 - static/studio/slides/efpg-402/unit-07.en.pptx
 - static/studio/slides/efpg-402/unit-07.ur.pptx
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u07-slides

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u07-slides`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make the slide deck for EFPG-402 Unit 7 (Feature 032 phase B; model: specs/studio/slides/efmp-301/unit-04.json). Read every English topic file of the unit and its Urdu mirror. Write `specs/studio/slides/efpg-402/unit-07.json` with the unit title and a subtitle naming the course code and title, then 10 to 16 slides: a section slide per topic, two or three points slides per topic and one summary slide, plus a figure slide for any placed schematic that carries a topic's core idea (figure is its base path, /img/figures/<course>/unit-NN/fig-..., without .svg). Every point restates the topic's Summary or Explanation in plain words (no new facts, numbers or examples), at most 5 points of at most 110 characters; each Urdu point says what the Urdu topic says. No long dashes. Run `node scripts/build-studio-index.mjs` (it must not print "skipped slides" for this unit), then `node scripts/studio/figure-pngs.mjs <outline> /tmp/slides-png` and, for en and ur, `uv run --with python-pptx python scripts/studio/slides-pptx.py <outline> <lang> /tmp/slides-png static/studio/slides/efpg-402/unit-07.<lang>.pptx`. Commit the outline and both .pptx files. Do not edit topic MDX or any file under specs/content/.

## Scope
EFPG-402 Unit 7 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-07/`.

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
- (efpg-402-u07-review_en, review_en, claude_crew) `sources` fails, so the unit cannot be certified until the NCP assessment attribution is repaired (bind a supporting assessment source, or correct the attribution and disclose the unretrievable reliance), then a fresh bundle and reviewer.
- (efpg-402-u07-review_en, review_en, claude_crew) `render-review` is unavailable because deployed `9d45720686522bf6f9cb5678852f14e29eb5b08f` differs from HEAD `8a962478456e763a24f6cccfbc7961d0651300ae` on `index.mdx` and `fig-U7-11.webp`; visual accessibility stays unverified.
- (efpg-402-u07-review_en, review_en, claude_crew) Advisory repairs for the next author: `topic-01.mdx:43` duplicated word; MCQ key skew (B 8, D 0); `fig-U7-10` caption/alt "five" vs four rows; `fig-U7-3`/`fig-U7-8` prompt mismatches; BSCS ERIC number.
- (efpg-402-u07-illustrate, illustrate, agy) Banner illustration fig-U7-11 placed in English and Urdu unit index files with refreshed G2 gate evidence recorded.
- (efpg-402-u07-illustrate, illustrate, agy) Independent qualified G3 English review and G5 Urdu review (with 360px and A4 print layout inspection) remain open in tasks.md.


## Response snapshot

Added the EFPG-402 Unit 7 bilingual slide deck (21-slide outline plus en/ur .pptx exports, 5 core-idea figure slides) and its slides-stage PHR in two conventional commits, with all 14 content gates passing.

## Outcome

- Impact: slides for EFPG-402 Unit 7 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree (14/14 content gates) after npm run build:content-status.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: the branch had no earlier work to continue (`git log origin/main..HEAD` was empty and the tree was clean), so the deck was authored from scratch. The figure-pngs render ran through `scripts/heavy.sh` into `.crew/slides-png` rather than the `/tmp/slides-png` the task text names, because the job rules forbid `/tmp` and require scratch inside the worktree.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/slides/efpg-402/unit-07.json` (21 slides: 5 section, 10 points, 5 core-idea figure, 1 summary) and its `unit-07.en.pptx` / `unit-07.ur.pptx` exports (22 slides each: the 21 plus the title slide); no content file, tracker row or gate evidence was touched.
- Decisions the team must respect: the deck exceeds the brief's 10 to 16 slide range on purpose; for a five-topic unit the mandated structure already fills 16 slides before any figure, so the reason is recorded in the outline `note`. Chosen schematics are fig-U7-1, fig-U7-4, fig-U7-6, fig-U7-8 and fig-U7-9 (one core idea per topic); fig-U7-2, fig-U7-3, fig-U7-5 and fig-U7-7 stay in-text because they duplicate a points slide or cover only half a topic, fig-U7-10 was skipped for its known "five" vs four-row alt error, and fig-U7-11 is a webp banner with no `.svg` twin so it can never be a figure slide.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - All five topics are still `translation_status: draft` with G3 English and G5 Urdu review open in tasks.md, and the unit's blocking `sources` finding (the NCP assessment attribution) is untouched here, being out of a slides job's scope. If that review changes any Summary or Explanation wording, edit unit-07.json, re-export BOTH .pptx, then re-run build-studio-index last or the download url drops out of the index.
  - `topic-01.mdx:43` still carries the duplicated "gathering, gathering," flagged by the earlier review; the deck avoids it, but a repair job should fix the source and may want a point that quotes the corrected wording.
  - Any studio-index rebuild rewrites ~23 files under `static/studio/flashcards/`; revert that path before staging so the churn never reaches a PR.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS (14/14)
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): the brief's "10 to 16 slides" is unsatisfiable for any unit of four or more topics; a per-unit formula (`topics * 3 + 1 + figures`) in the brief text would stop each slides job from having to re-justify the range in its outline note.
