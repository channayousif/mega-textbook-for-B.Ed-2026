---
id: crew-geng-300-u03-review_en-r1
title: crew review_en GENG-300 unit 3
stage: misc
date: 2026-12-16
surface: agent
model: agy2
feature: geng-300
branch: crew/geng-300-u03-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "agy2", "review_en"]
links:
  spec: specs/content/geng-300/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8.json
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/check-content.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/check-depth-gate.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/check-docs-sync.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/check-figures.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/check-no-answer-keys.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/check-no-em-dash.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/manifest.json
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/measure-figure-text-ci-fonts.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/measure-figure-text.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/render-inspect.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/desktop-index.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/desktop-topic-01.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/desktop-topic-02.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/desktop-topic-03.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/desktop-unit-assessment.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/desktop-unit-teacher-notes.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/narrow360-index.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/narrow360-topic-01.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/narrow360-topic-02.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/narrow360-topic-03.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/narrow360-unit-assessment.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/narrow360-unit-teacher-notes.png
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/render-inspect.json
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/renders/render-inspect.log
 - specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8/validate-content.log
tests:
 - npm run check:content
---

## Prompt

# Crew job geng-300-u03-review_en-r1

You are the agy2 worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/geng-300-u03-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GENG-300 Unit 3 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/geng-300/reviews/unit-03/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/geng-300/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GENG-300 3 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GENG-300 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/geng-300/`, and `static/img/figures/geng-300/unit-03/`.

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

Completed independent G3 English review (cycle 2) for GENG-300 Unit 3 with disposition escalate, logging assessment defects (RRQ 1 mark total, RRQ 7 mismatched key), carried D-2026-0019 authority conflict, and production render/gate evidence in specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8.json.

## Outcome

- Impact: review_en for GENG-300 Unit 3 by agy2 (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 26 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Completed independent G3 English review (cycle 2) for GENG-300 Unit 3 with disposition escalate, logging assessment defects (RRQ 1 mark total, RRQ 7 mismatched key), carried D-2026-0019 authority conflict, and production render/gate evidence in specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8.json.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Assessment fixes needed in docs/semester-1/geng-300/unit-03/unit-assessment.mdx: RRQ 1 mark total (6 vs 12) and RRQ 7 model answer (currently ERQ 3's answer); also advisory fig-U3-6 cross-reference in topic-02.mdx:53.
  - Owner decision needed on duplicate D-2026-0019 in specs/decisions/log.md:676/:767 (three-vs-four-unit partition) and D-2026-00XX placeholder in specs/content/geng-300/intake/evaluation.md:31.
  - Suggested advisory tracker row (not written per AGENTS.md): | Unit 3 | G3 en-review | ▣ | agent:agy2 | advisory: escalate (cycle 2/2, ADR-0019); RRQ 1 mark total, RRQ 7 mismatched answer, D-2026-0019 conflict; report specs/content/geng-300/reviews/unit-03/G3/daf5f137-9fd7-431d-9e03-1baa84f39fa8.json |
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
