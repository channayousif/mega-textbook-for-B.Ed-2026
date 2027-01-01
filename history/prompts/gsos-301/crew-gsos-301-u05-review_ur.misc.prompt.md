---
id: crew-gsos-301-u05-review_ur
title: crew review_ur GSOS-301 unit 5
stage: misc
date: 2026-12-27
surface: agent
model: agy2
feature: gsos-301
branch: crew/gsos-301-u05-review_ur
user: crew
command: crew review_ur
labels: ["crew", "agy2", "review_ur"]
links:
  spec: specs/content/gsos-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/gsos-301/reviews/unit-05/G5/8c25eb27-c56f-49a7-96c4-0a9244045da5.json
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/build-content-status.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/check-content.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/check-depth-gate.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/check-docs-sync.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/check-figures.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/check-no-answer-keys.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/check-no-em-dash.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/measure-figure-text-ci-fonts.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/measure-figure-text.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render-review.txt
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/desktop-index.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/desktop-topic-01.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/desktop-topic-02.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/desktop-unit-assessment.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/desktop-unit-teacher-notes.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/narrow360-index.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/narrow360-topic-01.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/narrow360-topic-02.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/narrow360-unit-assessment.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/narrow360-unit-teacher-notes.png
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/render-inspect.json
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/render/render-inspect.log
 - specs/content/gsos-301/reviews/unit-05/G5/logs-20261227T1850Z/validate-content.txt
 - specs/content/gsos-301/reviews/unit-05/G5/manifest.json
tests:
 - npm run check:content
---

## Prompt

# Crew job gsos-301-u05-review_ur

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gsos-301-u05-review_ur`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G5 Urdu reviewer of GSOS-301 Unit 5 (review-unit skill, .claude/agents/g5-reviewer.md). You did not translate this unit. Produce the evidence report and do not edit the tracker; write the report JSON directly under specs/content/gsos-301/reviews/unit-05/G5/ (supporting evidence may sit in a subfolder). Never tick G5, never self-sign. Translator provenance: the unit's last commit is commit:9a05e15d8a4f98beb75f1f3351222a7bfff5c08c. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> <its Urdu mirror dir> static/img/figures/gsos-301/unit-05/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GSOS-301 5 --locale ur --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GSOS-301 Unit 5 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gsos-301/`, and `static/img/figures/gsos-301/unit-05/`.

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

Added the validated G5 Urdu revise report and production render evidence for GSOS-301 Unit 5 on crew/gsos-301-u05-review_ur.

## Outcome

- Impact: review_ur for GSOS-301 Unit 5 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 25 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the validated G5 Urdu revise report and production render evidence for GSOS-301 Unit 5 on crew/gsos-301-u05-review_ur.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Create and verify all four Urdu schematic SVGs (fig-U5-1.ur.svg through fig-U5-4.ur.svg and .ur.dark.svg) with measure-figure-text.mjs (default and --ci-fonts).
  - Full Urdu copyedit and retranslation needed across all five unit-05 files to fix corrupted tokens (U+FFFD, آملا, نumbotron), severe mistranslations, MCQ-08 key mismatch, and missing English-in-brackets terms per style guide v4.7.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
