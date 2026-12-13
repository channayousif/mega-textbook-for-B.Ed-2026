---
id: crew-efmp-305-u03-review_en-r1
title: crew review_en EFMP-305 unit 3
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: efmp-305
branch: crew/efmp-305-u03-review_en
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/efmp-305/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-305/crew-efmp-305-u03-review_en-r1.misc.prompt.md
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1.json
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/advisory-tracker-row.md
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/assessment-solutions.md
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/limitations.md
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/manifest.json
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/make-report.mjs
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/source-verification.md
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/summary.md
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check-content.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:bloom-bands.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:concept-graph.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:depth-gate.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:docs-sync.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:figures.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:no-answer-keys.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:no-em-dash.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:source-floor.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/check:svg-style.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/measure-figure-text-ci-fonts.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/measure-figure-text.log
 - specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1/logs/validate:content.log
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/render-inspect.json
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/render-inspect.log
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/desktop-index.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/desktop-topic-01.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/desktop-topic-02.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/desktop-topic-03.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/desktop-unit-assessment.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/desktop-unit-teacher-notes.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/narrow360-index.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/narrow360-topic-01.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/narrow360-topic-02.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/narrow360-topic-03.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/narrow360-unit-assessment.png
 - specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/narrow360-unit-teacher-notes.png
tests:
 - npm run check:content
 - node scripts/review-evidence.mjs validate specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1.json
---

## Prompt

# Crew job efmp-305-u03-review_en

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-305-u03-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-305 Unit 3 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-305/reviews/unit-03/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-305/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-305 3 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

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

Added an independent, evidence-backed G3 advisory review of EFMP-305 Unit 3 (report JSON, logs, production renders at 1280/360/A4, glyph evidence, source verification, assessment solve, advisory tracker row and PHR) returning `pass` with four advisory findings; G3 stays unticked and unsigned.

## Outcome

- Impact: review_en for EFMP-305 Unit 3 by claude_crew (attempt 1, second and final ADR-0019 cycle).
- Tests: npm run check:content passed (14/14 gates); report validated with `node scripts/review-evidence.mjs validate` and accepted by `acceptProvisionalReport`.
- Files: 47 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added an independent, evidence-backed G3 advisory review of EFMP-305 Unit 3 (report JSON plus logs, production renders, glyph and source evidence, assessment solve, advisory tracker row and PHR) returning `pass`; prior blocking, uncertain and advisory findings verified resolved, four new advisories recorded.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this report does not certify the unit, sign anything, append a tracker row, change `translation_status`, merge or publish.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path); the parent/owner owns inserting the advisory tracker row and any bounded repair.
- Notes for the next job on this unit:
  - The report is `specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1.json`; the proposed row is in its `advisory-tracker-row.md`. G3 stays open and unticked.
  - Advisories for a bounded repair if the owner wants one: 50-vs-51 class size (topic-03.mdx:147,149; fig-U3-6.svg; figures/unit-03.md:15; unit-assessment.mdx:45,175); 25/3-vs-20/5 planning cost (topic-01.mdx:255-259 vs topic-03.mdx:175-176 and unit-assessment.mdx:47-48,197-199); the 4-of-29 vignette sum (topic-02.mdx:36, unit-assessment.mdx:33-34); content-spec.md:422 mapped-readings U3-3 vs U3-4; the stale serman2026 excerpt note; bare-URL Further reading links.
  - No dev server was started and none is left running; `static/content-status.json` was regenerated before `check:content` and is git-ignored; branch has exactly one commit and is not pushed.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS (14/14); review-evidence validate PASS; acceptProvisionalReport PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
