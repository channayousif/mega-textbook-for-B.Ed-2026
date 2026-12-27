---
id: crew-efmp-303-u03-review_ur
title: crew review_ur EFMP-303 unit 3
stage: misc
date: 2026-12-27
surface: agent
model: claude_crew
feature: efmp-303
branch: crew/efmp-303-u03-review_ur
user: crew
command: crew review_ur
labels: ["crew", "claude_crew", "review_ur"]
links:
  spec: specs/content/efmp-303/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efmp-303/reviews/unit-03/G5/20261227T160000Z-g5-7f3c9a1e.json
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/check-content.log
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/check-depth-gate.log
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/check-docs-sync.log
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/check-figures.log
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/check-no-answer-keys.log
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/check-no-em-dash.log
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/measure-figure-text.log
 - specs/content/efmp-303/reviews/unit-03/G5/logs-20261227T160000Z-g5-7f3c9a1e/validate-content.log
 - specs/content/efmp-303/reviews/unit-03/G5/manifest.json
 - specs/content/efmp-303/reviews/unit-03/G5/render-review.log
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/desktop-index.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/desktop-topic-01.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/desktop-topic-02.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/desktop-topic-03.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/desktop-unit-assessment.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/desktop-unit-teacher-notes.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/narrow360-index.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/narrow360-topic-01.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/narrow360-topic-02.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/narrow360-topic-03.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/narrow360-unit-assessment.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/narrow360-unit-teacher-notes.png
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/render-inspect.json
 - specs/content/efmp-303/reviews/unit-03/G5/renders-20261227T160000Z-g5-7f3c9a1e/render-inspect.log
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-303-u03-review_ur

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-303-u03-review_ur`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G5 Urdu reviewer of EFMP-303 Unit 3 (review-unit skill, .claude/agents/g5-reviewer.md). You did not translate this unit. Produce the evidence report and do not edit the tracker; write the report JSON directly under specs/content/efmp-303/reviews/unit-03/G5/ (supporting evidence may sit in a subfolder). Never tick G5, never self-sign. Translator provenance: the unit's last commit is commit:909d38028752de89fbb2ad7d10763198ea30d1c6. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> <its Urdu mirror dir> static/img/figures/efmp-303/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-303 3 --locale ur --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-303 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-303/`, and `static/img/figures/efmp-303/unit-03/`.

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

Added the independent G5 Urdu review report and full evidence bundle for EFMP-303 Unit 3, disposition revise with two blocking findings, all content gates green and production render inspection clean apart from verified false-positive geometry flags.

## Outcome

- Impact: review_ur for EFMP-303 Unit 3 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 25 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the independent G5 Urdu review report and full evidence bundle for EFMP-303 Unit 3, disposition revise with two blocking findings, all content gates green and production render inspection clean apart from verified false-positive geometry flags.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The next job must repair the Urdu content only (the two blocking findings and the advisory list), then a fresh G5 review is required; the G5 tracker row remains open.
  - Do not treat the six render-inspect wordmark flags as content defects; the check is one-sided and assumes an LTR bottom-right wordmark.
  - The planning terminology is absent from `terminology.csv`; the translator's handoff lists owner proposals, and the bank must not be changed to secure a pass.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
