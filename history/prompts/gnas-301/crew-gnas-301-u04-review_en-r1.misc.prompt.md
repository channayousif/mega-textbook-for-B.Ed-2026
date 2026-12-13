---
id: crew-gnas-301-u04-review_en-r1
title: crew review_en GNAS-301 unit 4
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: gnas-301
branch: crew/gnas-301-u04-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/gnas-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gnas-301/crew-gnas-301-u04-review_en-r1.misc.prompt.md
 - specs/content/gnas-301/reviews/unit-04/G3/agent-g3-gnas301-u4-run003.json
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/advisory-tracker-row.md
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check-content.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_bloom-bands.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_concept-graph.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_depth-gate.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_docs-sync.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_figures.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_no-answer-keys.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/check_no-em-dash.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/measure-figure-text-ci-fonts.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/measure-figure-text.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/render-review.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/logs/validate_content.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/manifest.json
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-index.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-topic-01.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-topic-02.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-topic-03.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-topic-04.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-topic-05.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-topic-06.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-topic-07.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-unit-assessment.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/desktop-unit-teacher-notes.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-index.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-topic-01.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-topic-02.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-topic-03.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-topic-04.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-topic-05.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-topic-06.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-topic-07.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-unit-assessment.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/narrow360-unit-teacher-notes.png
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/render-inspect.json
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/renders/render-inspect.log
 - specs/content/gnas-301/reviews/unit-04/G3/round-03/write-report.mjs
tests:
 - npm run check:content
---

## Prompt

# Crew job gnas-301-u04-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u04-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GNAS-301 Unit 4 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/gnas-301/reviews/unit-04/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/gnas-301/unit-04/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GNAS-301 4 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GNAS-301 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gnas-301/`, and `static/img/figures/gnas-301/unit-04/`.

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

Added the cycle-3 independent G3 review of GNAS-301 Unit 4 (report `agent-g3-gnas301-u4-run003.json` plus 35-file evidence bundle), which verifies the prior repairs, closes the render gap against production, and records one new blocking sources-registration finding on `shilling` with three carried advisories.

## Outcome

- Impact: review_en for GNAS-301 Unit 4 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 39 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the cycle-3 independent G3 review of GNAS-301 Unit 4 (report `agent-g3-gnas301-u4-run003.json` plus 35-file evidence bundle), which verifies the prior repairs, closes the render gap against production, and records one new blocking sources-registration finding on `shilling` with three carried advisories.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Render input identity is deployed SHA `e67f75df8fcf227d8ba9eb164d724a2d711bc28c`; `git diff e67f75df..HEAD` over the unit English dir and its figures is empty, and render-inspect (10 pages, 21 figures, 0 defects) closes the Nov 8 uncertain render finding.
  - The single blocking finding is a governance-registration gap, not learner content: `sources/unit-04.md` omits the guide-required print reading `shilling` (cited in topic-02/03/06 Further reading; mapped at `content-spec.md:134` and `:669`) from both the sources table and `## Unverifiable sources`. Repair is to add a `shilling` row (guide-required, print, D-2026-0001) plus a declaration bullet with attempts/date/owner authorisation, then re-prepare the manifest and re-review.
  - Carried advisories for the next repair: `sources/texts/abbasi2022.md:23` and `who-hearing-2026.md:17` still carry Unit-3-scoped headings while `sources/unit-04.md:45-47` claims unit-neutral headings; `topic-07.mdx:48` needs the `2026a` letter to match `2026b` at `:50`; `sources/unit-04.md:20` overstates harrington-gill's Further-reading scope (topic-03 lists Shilling instead).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
