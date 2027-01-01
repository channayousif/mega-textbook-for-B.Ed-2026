---
id: crew-efmp-407-u03-review_en-r1
title: crew review_en EFMP-407 unit 3
stage: misc
date: 2026-12-27
surface: agent
model: claude
feature: efmp-407
branch: crew/efmp-407-u03-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude", "review_en"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1.json
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/assessment-solve.md
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/check-content.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/check-depth-gate.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/check-docs-sync.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/check-figures.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/check-no-answer-keys.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/check-no-em-dash.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/live-asset-identity.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/measure-figure-text.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/render-review.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/logs/validate-content.txt
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/manifest.json
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/crop-fig-U3-2.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/crop-fig-U3-4.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/crop-fig-U3-5.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/desktop-index.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/desktop-topic-01.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/desktop-topic-02.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/desktop-topic-03.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/desktop-unit-assessment.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/narrow360-index.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/narrow360-topic-01.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/narrow360-topic-02.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/narrow360-topic-03.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/narrow360-unit-assessment.png
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/render-inspect.json
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/render/render-inspect.log
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/sources-check.md
 - specs/content/efmp-407/reviews/unit-03/G3/crew-efmp-407-u03-review_en-r1/summary.md
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-407-u03-review_en-r1

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u03-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-407 Unit 3 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and do not edit the tracker; write the report JSON directly under specs/content/efmp-407/reviews/unit-03/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. Author provenance: the unit's last commit is commit:2170dfae7887908bee318c8e07f17e58710a1b54. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-407/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-407 3 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-407 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-03/`.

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

Added the cycle 2 independent G3 English review of EFMP-407 Unit 3 (escalate, nine blocking findings) with its evidence; no unit content or tracker rows changed.

## Outcome

- Impact: review_en for EFMP-407 Unit 3 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 30 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the cycle 2 independent G3 English review of EFMP-407 Unit 3 (escalate, nine blocking findings) with its evidence; no unit content or tracker rows changed.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - ADR-0019's two cycles are used up; the owner must authorise another repair and G3 cycle for EFMP-407 Unit 3 before any author job starts.
  - The national framework is at https://www.pc.gov.pk/uploads/report/National_SDGs_Framework_-_NEC_2018.pdf; repair Topic 3.2, MCQ 6 and RRQ 5 from it, mirror the changes in Urdu, and check Unit 7, which also lists this source.
  - The notes sources/texts/khoo-jorgensen-2021.md and akkari-maleq-2020-gce.md contain quotations not found in the real texts; sources-check.md in the report folder has working open-access links.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
