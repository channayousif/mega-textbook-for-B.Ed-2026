---
id: crew-efmp-305-u03-review_ur
title: crew review_ur EFMP-305 unit 3
stage: misc
date: 2026-12-27
surface: agent
model: agy2
feature: efmp-305
branch: crew/efmp-305-u03-review_ur
user: crew
command: crew review_ur
labels: ["crew", "agy2", "review_ur"]
links:
  spec: specs/content/efmp-305/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur.json
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur.summary.md
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/build-content-status.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/check-content.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/check-depth-gate.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/check-docs-sync.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/check-figures.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/check-no-answer-keys.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/check-no-em-dash.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render-inspect.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/desktop-index.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/desktop-topic-01.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/desktop-topic-02.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/desktop-topic-03.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/desktop-unit-assessment.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/desktop-unit-teacher-notes.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/narrow360-index.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/narrow360-topic-01.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/narrow360-topic-02.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/narrow360-topic-03.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/narrow360-unit-assessment.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/narrow360-unit-teacher-notes.png
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/render-inspect.json
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/render/render-inspect.log
 - specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur/validate-content.log
 - specs/content/efmp-305/reviews/unit-03/G5/manifest.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-305-u03-review_ur

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-305-u03-review_ur`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G5 Urdu reviewer of EFMP-305 Unit 3 (review-unit skill, .claude/agents/g5-reviewer.md). You did not translate this unit. Produce the evidence report and do not edit the tracker; write the report JSON directly under specs/content/efmp-305/reviews/unit-03/G5/ (supporting evidence may sit in a subfolder). Never tick G5, never self-sign. Translator provenance: the unit's last commit is commit:2ae0681460063f11b34e7694b551d6d61cefa60b. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> <its Urdu mirror dir> static/img/figures/efmp-305/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-305 3 --locale ur --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-305 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-305/`, and `static/img/figures/efmp-305/unit-03/`.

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

Produced and validated the independent G5 Urdu review report (`revise`) and live render/gate evidence for EFMP-305 Unit 3 under `specs/content/efmp-305/reviews/unit-03/G5/` without modifying the tracker or unit prose.

## Outcome

- Impact: review_ur for EFMP-305 Unit 3 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 26 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Produced and validated the independent G5 Urdu review report (`revise`) and live render/gate evidence for EFMP-305 Unit 3 under `specs/content/efmp-305/reviews/unit-03/G5/` without modifying the tracker or unit prose.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The G4 Urdu translation of EFMP-305 Unit 3 needs a full revision pass to fix the ERQ 2 negation reversal, 42-vs-32 and Sunday-vs-Monday errors, corrupted characters, prose-vs-SVG term drift, and missing v4.7 English-in-brackets glosses.
  - The referenced G3 report (crew-efmp-305-u03-review_en-r1.json) matches all 6 English unit file hashes, but its overall input_manifest is stale against current repo-wide governance/validator files and it is unsigned, so a fresh G3 report will be needed for provisional or certified G5 acceptance.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
