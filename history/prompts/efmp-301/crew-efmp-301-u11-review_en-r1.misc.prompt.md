---
id: crew-efmp-301-u11-review_en-r1
title: crew review_en EFMP-301 unit 11
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: efmp-301
branch: crew/efmp-301-u11-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/efmp-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213.json
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/advisory-tracker-row.md
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/assessment-solutions.md
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/limitations.md
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/make-report.mjs
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/manifest.json
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/prior-findings.md
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/summary.md
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/build-content-status.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/check-content.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/check:depth-gate.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/check:docs-sync.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/check:figures.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/check:no-answer-keys.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/check:no-em-dash.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/measure-figure-text-ci-fonts.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/measure-figure-text.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/render-review.txt
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/logs/validate:content.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/render-inspect.json
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/render-inspect.log
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/desktop-index.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/desktop-topic-01.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/desktop-topic-02.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/desktop-unit-assessment.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/desktop-unit-teacher-notes.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/narrow360-index.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/narrow360-topic-01.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/narrow360-topic-02.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/narrow360-unit-assessment.png
 - specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213/render/narrow360-unit-teacher-notes.png
 - specs/content/efmp-301/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-301-u11-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-301-u11-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-301 Unit 11 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-301/reviews/unit-11/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-301/unit-11/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-301 11 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-301 Unit 11 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-301/`, and `static/img/figures/efmp-301/unit-11/`.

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

Added a fresh advisory G3 cycle-2 review of EFMP-301 Unit 11 with disposition `pass`, verified every finding of the latest report against the current bytes, recorded the production render inspection (0 defects, 10 PNGs), and appended the advisory tracker row.

## Outcome

- Impact: review_en for EFMP-301 Unit 11 by claude_crew (attempt 1).
- Tests: `npm run check:content` (14 gates) passed; `measure-figure-text` exited 0 on all 16 SVGs with default and `--ci-fonts`; `render-inspect` exit 0; report `validate` exit 0.
- Files: 33 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added `specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213.json` (disposition `pass`, advisory) with its evidence folder, and appended the advisory Unit 11 G3 row to `specs/content/efmp-301/tasks.md`.
- Decisions the team must respect: G3 stays advisory and unticked; the reviewer is `agent:claude`; no signature, registration or certification is claimed. The latest prior report (`20261122T175629Z-g3-desk-6dad3d4a.json`) is an invalid owner-desk artifact whose findings were stale against the bytes it bound.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path); owner adjudication of the residual advisories.
- Notes for the next job on this unit:
  - This is ADR-0019 cycle 2 of 2; no third cycle. Residual items are owner/qualification handoffs: qualified subject confirmation of the clinical/referral interpretation, the commit-not-session provenance, a `who2026.md` U11-2 declaration drift, an uncited superlative at `topic-01.mdx:109-111`, and the "one-demand rule" wording.
  - G3 remains open and unsigned; the trusted signing host and owner-labelled qualification are still required before certification.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS; review-evidence validate PASS; render-inspect 0 defects
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
