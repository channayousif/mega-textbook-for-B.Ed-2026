---
id: crew-efmp-304-u02-review_ur
title: crew review_ur EFMP-304 unit 2
stage: misc
date: 2026-12-27
surface: agent
model: agy2
feature: efmp-304
branch: crew/efmp-304-u02-review_ur
user: crew
command: crew review_ur
labels: ["crew", "agy2", "review_ur"]
links:
  spec: specs/content/efmp-304/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efmp-304/reviews/unit-02/G5/agent-g5-efmp-304-u2-runc456b60d.json
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/build-content-status.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/check-content.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/check-depth-gate.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/check-docs-sync.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/check-figures.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/check-no-answer-keys.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/check-no-em-dash.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/render-review.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/logs/validate-content.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/manifest.json
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/desktop-index.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/desktop-topic-01.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/desktop-topic-02.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/desktop-topic-03.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/desktop-topic-04.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/desktop-unit-assessment.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/narrow360-index.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/narrow360-topic-01.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/narrow360-topic-02.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/narrow360-topic-03.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/narrow360-topic-04.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/narrow360-unit-assessment.png
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/render-inspect.json
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/renders/render-inspect.log
 - specs/content/efmp-304/reviews/unit-02/G5/run-c456b60d/summary.md
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-304-u02-review_ur

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-304-u02-review_ur`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G5 Urdu reviewer of EFMP-304 Unit 2 (review-unit skill, .claude/agents/g5-reviewer.md). You did not translate this unit. Produce the evidence report and do not edit the tracker; write the report JSON directly under specs/content/efmp-304/reviews/unit-02/G5/ (supporting evidence may sit in a subfolder). Never tick G5, never self-sign. Translator provenance: the unit's last commit is commit:7370a61df5c0b586c399531dcee2ae6e9d78f90c. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> <its Urdu mirror dir> static/img/figures/efmp-304/unit-02/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-304 2 --locale ur --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-304 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-304/`, and `static/img/figures/efmp-304/unit-02/`.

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

Completed independent G5 Urdu review of EFMP-304 Unit 2 with disposition revise, committing the validated evidence report, production Urdu render inspection, and gate logs.

## Outcome

- Impact: review_ur for EFMP-304 Unit 2 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 26 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Completed independent G5 Urdu review of EFMP-304 Unit 2 with disposition revise, committing the validated evidence report, production Urdu render inspection, and gate logs.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Repair `fig-U2-4.ur`, `fig-U2-6.ur`, and `fig-U2-8.ur` (light + dark) wordmark overlaps and re-verify with `measure-figure-text.mjs` (default and `--ci-fonts`).
  - Update EFMP-304 Unit 2 Urdu prose to style guide v4.7 everyday Urdu (bracketed English on first use per topic, `سکتا/سکتی ہوں` or neutral checklists, simplify literary phrasing like `قرأت`).
  - Note that G3 report `specs/content/efmp-304/reviews/unit-02/G3/20261227T142212Z-g3-desk-c4e28119.json` matches all 129 shared input digests at HEAD but is unsigned (`CONTENT_REVIEW_PUBLIC_KEY` not provisioned).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
