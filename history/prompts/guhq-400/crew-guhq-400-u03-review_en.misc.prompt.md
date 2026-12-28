---
id: crew-guhq-400-u03-review_en
title: crew review_en GUHQ-400 unit 3
stage: misc
date: 2026-12-28
surface: agent
model: agy2
feature: guhq-400
branch: crew/guhq-400-u03-review_en
user: crew
command: crew review_en
labels: ["crew", "agy2", "review_en"]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/general/20264616-guhq-400-u03-g3-review.general.prompt.md
 - specs/content/guhq-400/reviews/unit-03/G3/2620db26-148b-4b4c-8e70-6f2f54077547-summary.md
 - specs/content/guhq-400/reviews/unit-03/G3/2620db26-148b-4b4c-8e70-6f2f54077547.json
 - specs/content/guhq-400/reviews/unit-03/G3/logs/check-depth-gate.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/check-docs-sync.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/check-figures.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/check-no-answer-keys.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/check-no-em-dash.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/measure-figure-text-ci-fonts.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/measure-figure-text.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/render-inspect.log
 - specs/content/guhq-400/reviews/unit-03/G3/logs/validate-content.log
 - specs/content/guhq-400/reviews/unit-03/G3/manifest.json
 - specs/content/guhq-400/reviews/unit-03/G3/render/desktop-index.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/desktop-topic-01.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/desktop-topic-02.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/desktop-topic-03.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/desktop-topic-04.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/desktop-unit-assessment.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/narrow360-index.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/narrow360-topic-01.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/narrow360-topic-02.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/narrow360-topic-03.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/narrow360-topic-04.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/narrow360-unit-assessment.png
 - specs/content/guhq-400/reviews/unit-03/G3/render/render-inspect.json
 - specs/content/guhq-400/reviews/unit-03/G3/render/render-inspect.log
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-400-u03-review_en

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-400-u03-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GUHQ-400 Unit 3 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and do not edit the tracker; write the report JSON directly under specs/content/guhq-400/reviews/unit-03/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. Author provenance: the unit's last commit is commit:3d776fdbf028f5b77a1fd58742ee892ee43ceace. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/guhq-400/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-400 3 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-400 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-400/`, and `static/img/figures/guhq-400/unit-03/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.


## Response snapshot

Completed the independent G3 English review of GUHQ-400 Unit 3 with disposition revise and committed the validated report, logs, live render-inspect PNGs, and PHR under specs/content/guhq-400/reviews/unit-03/G3/.

## Outcome

- Impact: review_en for GUHQ-400 Unit 3 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 27 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Completed the independent G3 English review of GUHQ-400 Unit 3 with disposition revise and committed the validated report, logs, live render-inspect PNGs, and PHR under specs/content/guhq-400/reviews/unit-03/G3/.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Fix the 5 blocking defects in topic-01.mdx (Form IV passive), topic-02.mdx + fig-U3-3.svg + RRQ 4 (59:18 cited as 2:283, imperative formation rule, missing initial alif), topic-04.mdx (al-ma'ruf in 2:83), and fig-U3-8.svg (Maududi consultation claim), then prepare a fresh G3 review.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
