---
id: crew-guhq-301-u07-review_ur
title: crew review_ur GUHQ-301 unit 7
stage: misc
date: 2026-12-27
surface: agent
model: claude_crew
feature: guhq-301
branch: crew/guhq-301-u07-review_ur
user: crew
command: crew review_ur
labels: ["crew", "claude_crew", "review_ur"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/guhq-301/reviews/unit-07/G5/assessment-solutions.md
 - specs/content/guhq-301/reviews/unit-07/G5/crew-guhq-301-u07-review_ur.json
 - specs/content/guhq-301/reviews/unit-07/G5/limitations.md
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/build-content-status.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/check-content.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/check:depth-gate.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/check:docs-sync.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/check:figures.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/check:no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/check:no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/measure-figure-text-ci-fonts.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/measure-figure-text.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/render-inspect-run-2.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/render-inspect-run.txt
 - specs/content/guhq-301/reviews/unit-07/G5/logs-20261227T175057Z/validate:content.txt
 - specs/content/guhq-301/reviews/unit-07/G5/manifest.json
 - specs/content/guhq-301/reviews/unit-07/G5/paired-passages.md
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/desktop-index.png
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/desktop-topic-01.png
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/desktop-unit-assessment.png
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/narrow360-index.png
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/narrow360-topic-01.png
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/narrow360-unit-assessment.png
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/render-inspect.json
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T175057Z/render-inspect.log
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T180124Z/render-inspect.json
 - specs/content/guhq-301/reviews/unit-07/G5/renders-20261227T180124Z/render-inspect.log
 - specs/content/guhq-301/reviews/unit-07/G5/source-checks.md
 - specs/content/guhq-301/reviews/unit-07/G5/summary.md
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u07-review_ur

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u07-review_ur`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G5 Urdu reviewer of GUHQ-301 Unit 7 (review-unit skill, .claude/agents/g5-reviewer.md). You did not translate this unit. Produce the evidence report and do not edit the tracker; write the report JSON directly under specs/content/guhq-301/reviews/unit-07/G5/ (supporting evidence may sit in a subfolder). Never tick G5, never self-sign. Translator provenance: the unit's last commit is commit:c52fe010040dca0684985b5bbd668b2c68c39f72. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> <its Urdu mirror dir> static/img/figures/guhq-301/unit-07/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 7 --locale ur --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-301 Unit 7 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-07/`.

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

Added the independent G5 Urdu review evidence for GUHQ-301 Unit 7 (report, manifest, gate logs, production renders, paired passages, assessment solutions and source checks) under `specs/content/guhq-301/reviews/unit-07/G5/`, with a pass disposition and 11 advisory findings.

## Outcome

- Impact: review_ur for GUHQ-301 Unit 7 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 29 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the independent G5 Urdu review evidence for GUHQ-301 Unit 7 (report, manifest, gate logs, production renders, paired passages, assessment solutions and source checks) under `specs/content/guhq-301/reviews/unit-07/G5/`, with a pass disposition and 11 advisory findings.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The report is advisory; G5 is not ticked. The G3 dependency is the human desk review `20261227T142212Z-g3-desk-5aa393f7.json` (CMY), unsigned; automatic acceptance needs a fresh signed G3 report.
  - Two platform-level render findings are outside the unit's content scope: the SelfCheck widget's literal asterisks (shared with English) and the Urdu option-key wrap at 360px (fix with `flex: none` or `white-space: nowrap` on `.self-check__key`).
  - The 11 advisory content findings are listed in `summary.md` and `paired-passages.md` for the next author; none changes an answer, mark or central claim.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
