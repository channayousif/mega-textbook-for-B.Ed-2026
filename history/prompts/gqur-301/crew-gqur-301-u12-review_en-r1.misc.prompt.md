---
id: crew-gqur-301-u12-review_en-r1
title: crew review_en GQUR-301 unit 12
stage: misc
date: 2026-12-24
surface: agent
model: agy2
feature: gqur-301
branch: crew/gqur-301-u12-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "agy2", "review_en"]
links:
  spec: specs/content/gqur-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850.json
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850.md
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/build-content-status.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/check-content.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/check-depth-gate.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/check-docs-sync.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/check-figures.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/check-no-answer-keys.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/check-no-em-dash.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/manifest.json
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/measure-figure-text-ci.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/measure-figure-text.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/render-review.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/desktop-index.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/desktop-topic-01.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/desktop-topic-02.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/desktop-unit-assessment.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/narrow360-index.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/narrow360-topic-01.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/narrow360-topic-02.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/narrow360-unit-assessment.png
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/render-inspect.json
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/renders/render-inspect.log
 - specs/content/gqur-301/reviews/unit-12/G3/85285d84-ca7c-468e-bbce-eed9b3cd5850/validate-content.log
 - specs/content/gqur-301/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job gqur-301-u12-review_en-r1

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gqur-301-u12-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GQUR-301 Unit 12 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/gqur-301/reviews/unit-12/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/gqur-301/unit-12/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GQUR-301 12 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GQUR-301 Unit 12 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gqur-301/`, and `static/img/figures/gqur-301/unit-12/`.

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

Completed the cycle-2 independent G3 English review of GQUR-301 Unit 12, verified all prior content/figure/render findings resolved, and committed the validated `escalate` report, live render evidence, and advisory tracker row.

## Outcome

- Impact: review_en for GQUR-301 Unit 12 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 25 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Completed the cycle-2 independent G3 English review of GQUR-301 Unit 12, verified all prior content/figure/render findings resolved, and committed the validated `escalate` report, live render evidence, and advisory tracker row.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Unit 12 content, assessment, SVG geometry, and live production renders are clean, but G3 remains escalated until G1 intake re-evaluation (D-2026-0070) is closed and Lane Ch. 4 / OpenStax Ch. 12 source excerpts are bound in `specs/content/gqur-301/sources/texts/`.
  - Minor advisory in `unit-assessment.mdx` ERQ 1 rubric Band 3: it mentions "D/E being near the class-size extremes", whereas school J has the smallest class size (15) and D has 20 (second smallest).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
