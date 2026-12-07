---
id: crew-efpg-402-u08-review_en-r1
title: crew review_en EFPG-402 unit 8 cycle 2
stage: misc
date: 2026-12-07
surface: agent
model: claude_crew
feature: efpg-402
branch: crew/efpg-402-u08-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efpg-402/crew-efpg-402-u08-review_en-r1.misc.prompt.md
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1.json
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/assessment-solutions.md
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/manifest.json
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/summary.md
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/asset-http-check.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/build-content-status.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-bloom-bands.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-concept-graph.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-content.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-depth-gate.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-docs-sync.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-figures.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-no-answer-keys.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/check-no-em-dash.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/fig-u8-10-load-check.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/measure-figure-text-ci-fonts.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/measure-figure-text.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/render-review.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/logs/validate-content.txt
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/desktop-index.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/desktop-topic-01.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/desktop-topic-02.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/desktop-topic-03.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/desktop-topic-04.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/desktop-topic-05.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/desktop-unit-assessment.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/narrow360-index.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/narrow360-topic-01.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/narrow360-topic-02.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/narrow360-topic-03.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/narrow360-topic-04.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/narrow360-topic-05.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/narrow360-unit-assessment.png
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/render-inspect.json
 - specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en-r1/renders/render-inspect.log
 - specs/content/efpg-402/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job efpg-402-u08-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u08-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFPG-402 Unit 8 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efpg-402/reviews/unit-08/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efpg-402/unit-08/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFPG-402 8 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPG-402 Unit 8 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-08/`.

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

Added the validated cycle-2 independent G3 English review of EFPG-402 Unit 8 (disposition revise; all seven criteria pass, every cycle-1 content finding verified resolved) with its manifest, command logs, production render PNGs, assessment solutions, summary, PHR and an unticked advisory tracker row, committed on `crew/efpg-402-u08-review_en-r1`.

## Outcome

- Impact: review_en for EFPG-402 Unit 8 by claude_crew (cycle 2, final).
- Tests: npm run check:content passed (14 of 14 content gates) in the job worktree; the report validates under `node scripts/review-evidence.mjs validate`.
- Files: 37 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the validated cycle-2 independent G3 English review of EFPG-402 Unit 8 (disposition revise; all seven criteria pass, every cycle-1 blocking and advisory finding verified resolved against the current bytes) with its manifest, 15 command logs, 14 production render PNGs, assessment solutions, summary, PHR and an unticked advisory tracker row, committed on `crew/efpg-402-u08-review_en-r1`.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this job does not certify anything and does not tick G3.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the branch touches a protected path).
- Notes for the next job on this unit:
  - The only blocker to a `pass` is the render tool: `scripts/render-inspect.mjs` section D should derive its geometry URL from the manifest row's real extension instead of hardcoding `.svg`. That is a repo tooling change, outside this unit's content scope.
  - The ten render defects are all `fig-U8-12..16`; do not repair content for them. The eleventh (`topic-05: visible image did not load fig-U8-10.svg`) is a lazy-load capture artifact, confirmed by a scroll-and-wait check (`logs/fig-u8-10-load-check.txt`).
  - The content-spec figure plan asks for fig-U8-10 "from a bound source"; the unit now presents the four-era periodization as its own synthesis and records the deviation in `specs/content/efpg-402/sources/unit-08.md`. A future job that can bind a periodization source may close that deviation.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS; review-evidence validate PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
