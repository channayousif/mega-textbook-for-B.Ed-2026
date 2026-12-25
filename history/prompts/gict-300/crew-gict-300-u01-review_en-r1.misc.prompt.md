---
id: crew-gict-300-u01-review_en-r1
title: crew review_en GICT-300 unit 1
stage: misc
date: 2026-12-25
surface: agent
model: agy2
feature: gict-300
branch: crew/gict-300-u01-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "agy2", "review_en"]
links:
  spec: specs/content/gict-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225.json
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/assessment-solutions.md
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/build-content-status.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/check-content.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/check-depth-gate.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/check-docs-sync.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/check-figures.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/check-no-answer-keys.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/check-no-em-dash.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/measure-figure-text-ci-fonts.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/measure-figure-text.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/render-review.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/logs/validate-content.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/make-report.mjs
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/manifest.json
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/desktop-index.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/desktop-topic-01.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/desktop-topic-02.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/desktop-topic-03.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/desktop-topic-04.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/desktop-unit-assessment.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/desktop-unit-teacher-notes.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/narrow360-index.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/narrow360-topic-01.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/narrow360-topic-02.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/narrow360-topic-03.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/narrow360-topic-04.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/narrow360-unit-assessment.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/narrow360-unit-teacher-notes.png
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/render-inspect.json
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/render-inspect/render-inspect.log
 - specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225/summary.md
tests:
 - npm run check:content
---

## Prompt

# Crew job gict-300-u01-review_en-r1

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gict-300-u01-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GICT-300 Unit 1 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and do not edit the tracker; write the report JSON directly under specs/content/gict-300/reviews/unit-01/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. Author provenance: the unit's last commit is commit:fff432dd51f6206e07fdc30b95e3c0e5fff6a0e6. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/gict-300/unit-01/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GICT-300 1 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GICT-300 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gict-300/`, and `static/img/figures/gict-300/unit-01/`.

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

Completed and committed the validated advisory G3 English pass review and production render-inspection evidence for GICT-300 Unit 1 at specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225.json.

## Outcome

- Impact: review_en for GICT-300 Unit 1 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 32 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Completed and committed the validated advisory G3 English pass review and production render-inspection evidence for GICT-300 Unit 1 at specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225.json.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Advisory G3 report at specs/content/gict-300/reviews/unit-01/G3/agy2-cycle2-20261225.json (disposition pass; two non-blocking advisories: bare Further reading URLs and 6/10 MCQ key skew toward option b); tracker and signing remain with the protected host/owner.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
