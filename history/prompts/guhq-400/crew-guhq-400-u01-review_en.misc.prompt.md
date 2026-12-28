---
id: crew-guhq-400-u01-review_en
title: crew review_en GUHQ-400 unit 1
stage: misc
date: 2026-12-28
surface: agent
model: agy2
feature: guhq-400
branch: crew/guhq-400-u01-review_en
user: crew
command: crew review_en
labels: ["crew", "agy2", "review_en"]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/guhq-400/reviews/unit-01/G3/48e8ddaa-3fb7-47c8-bc09-90edca81e2f8.json
 - specs/content/guhq-400/reviews/unit-01/G3/48e8ddaa-3fb7-47c8-bc09-90edca81e2f8.md
 - specs/content/guhq-400/reviews/unit-01/G3/logs/build-content-status.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/check-content.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/check-depth-gate.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/check-docs-sync.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/check-figures.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/check-no-answer-keys.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/check-no-em-dash.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/measure-figure-text-ci.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/measure-figure-text.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/render-review.log
 - specs/content/guhq-400/reviews/unit-01/G3/logs/validate-content.log
 - specs/content/guhq-400/reviews/unit-01/G3/manifest.json
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-400-u01-review_en

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-400-u01-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GUHQ-400 Unit 1 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and do not edit the tracker; write the report JSON directly under specs/content/guhq-400/reviews/unit-01/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. Author provenance: the unit's last commit is commit:9573f6ee1bd3e0d0829104d577e06451b2d37827. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/guhq-400/unit-01/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-400 1 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-400 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-400/`, and `static/img/figures/guhq-400/unit-01/`.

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

Completed the independent G3 English review of GUHQ-400 Unit 1, recording an escalate report with logs and manifest under specs/content/guhq-400/reviews/unit-01/G3/ due to unavailable render-review and three blocking content/citation defects.

## Outcome

- Impact: review_en for GUHQ-400 Unit 1 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 14 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Completed the independent G3 English review of GUHQ-400 Unit 1, recording an escalate report with logs and manifest under specs/content/guhq-400/reviews/unit-01/G3/ due to unavailable render-review and three blocking content/citation defects.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Fix blocking defects in topic-02.mdx:55 (6:103 not 2:255), topic-01.mdx:53 (nun drops in subjunctive/jussive not waqf), and topic-03.mdx:39-43 (kasra vs fatha mismatch in prohibition table) before re-review.
  - Live site (8e76a0df4f08034c5fb010dccda44af21eb69be8) differs from HEAD (f951b2444b0cf461ba5f5c416daaf985d768ceca), so render-review could not run against textbook.com.pk and accessibility remains unverified.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
