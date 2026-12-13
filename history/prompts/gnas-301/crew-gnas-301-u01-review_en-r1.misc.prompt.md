---
id: crew-gnas-301-u01-review_en-r1
title: crew review_en GNAS-301 unit 1
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u01-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/general/20261442-gnas-301-unit-01-g3-cycle2.general.prompt.md
 - specs/content/gnas-301/reviews/unit-01/G3/1b3dc918-b59d-43b0-8266-083cb8949364.json
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/build-content-status.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/check-content.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/check-depth-gate.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/check-docs-sync.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/check-figures.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/check-no-answer-keys.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/check-no-em-dash.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/measure-figure-text-ci-fonts.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/measure-figure-text.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/prepare-manifest.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/render-review.log
 - specs/content/gnas-301/reviews/unit-01/G3/logs-1b3dc918/validate-content.log
 - specs/content/gnas-301/reviews/unit-01/G3/round-03/independent-assessment-derivation.md
 - specs/content/gnas-301/reviews/unit-01/G3/round-03/manifest.json
 - specs/content/gnas-301/reviews/unit-01/G3/round-03/summary.md
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/desktop-index.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/desktop-topic-01.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/desktop-topic-02.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/desktop-topic-03.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/desktop-topic-04.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/desktop-unit-assessment.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/desktop-unit-teacher-notes.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/narrow360-index.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/narrow360-topic-01.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/narrow360-topic-02.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/narrow360-topic-03.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/narrow360-topic-04.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/narrow360-unit-assessment.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/narrow360-unit-teacher-notes.png
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/render-inspect.json
 - specs/content/gnas-301/reviews/unit-01/renders-20261213T054341Z/render-inspect.log
 - specs/content/gnas-301/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job gnas-301-u01-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u01-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GNAS-301 Unit 1 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/gnas-301/reviews/unit-01/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/gnas-301/unit-01/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GNAS-301 1 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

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


## Response snapshot

Added the independent advisory G3 pass report, evidence bundle and open tracker row for GNAS-301 Unit 1, verifying the prior report's findings and closing the render and figure-geometry uncertainties.

## Outcome

- Impact: review_en for GNAS-301 Unit 1 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 34 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the independent advisory G3 pass report, evidence bundle and open tracker row for GNAS-301 Unit 1, verifying the prior report's findings and closing the render and figure-geometry uncertainties.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - G3 remains open/unsigned; the report is advisory and does not certify Unit 1. Four advisories carried (who-water-2023 heading shared with Unit 2 evidence, course-overview book list, ERQ-3 tag, abbas2012 wording).
  - No bound unit input changed, so the G2 row still points at `20261211T043251029Z-gates.json`; `check:pipeline-gate` re-validated it. Rendered input identity is deployed SHA `e67f75df8fcf227d8ba9eb164d724a2d711bc28c`.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
