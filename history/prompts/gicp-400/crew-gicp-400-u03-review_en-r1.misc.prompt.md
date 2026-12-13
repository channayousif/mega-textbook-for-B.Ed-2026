---
id: crew-gicp-400-u03-review_en-r1
title: crew review_en GICP-400 unit 3
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: gicp-400
branch: crew/gicp-400-u03-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/gicp-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/gicp-400/crew-gicp-400-u03-review_en-r1.misc.prompt.md
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76.json
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/bundle/manifest.json
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/abbas-2023-fulltext-excerpt.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/accessibility.md
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/assessment.md
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-bloom-bands.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-concept-graph.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-content.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-depth-gate.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-docs-sync.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-figures.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-no-answer-keys.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/check-no-em-dash.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/input-verification.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/manifest-recompute.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/measure-figure-text-ci-fonts.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/measure-figure-text.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/render-input-identity.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/shah-2026-publisher-excerpt.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/sources.md
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/evidence/validate-content.txt
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/desktop-index.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/desktop-topic-01.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/desktop-topic-02.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/desktop-unit-assessment.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/narrow360-index.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/narrow360-topic-01.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/narrow360-topic-02.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/narrow360-unit-assessment.png
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/render-inspect.json
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/renders/render-inspect.log
 - specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76/summary.md
 - specs/content/gicp-400/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job gicp-400-u03-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gicp-400-u03-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GICP-400 Unit 3 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/gicp-400/reviews/unit-03/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/gicp-400/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GICP-400 3 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GICP-400 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gicp-400/`, and `static/img/figures/gicp-400/unit-03/`.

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

Committed the cycle-2 G3 advisory review of GICP-400 Unit 3 (report, hashed evidence, production renders, source audit, tracker row and PHR), which resolves the cycle-1 accessibility and provenance findings but escalates on a blocking Abbas (2023) source-support defect.

## Outcome

- Impact: review_en for GICP-400 Unit 3 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 34 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Committed the cycle-2 G3 advisory review of GICP-400 Unit 3 (report, hashed evidence, production renders, source audit, tracker row and PHR), which resolves the cycle-1 accessibility and provenance findings but escalates on a blocking Abbas (2023) source-support defect.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Blocking: Abbas (2023) full text covers 1947–1956 only, so topic-02.mdx:63,83 and the U3-04/U3-05/U3-06 rows in sources/unit-03.md and coverage/unit-03.md need a bounded repair plus a fresh review; the ADR-0019 two-cycle limit is exhausted, so the owner must authorise.
  - The G6 assets tracker row is stale: fig-U3-5.webp is placed and Chromium geometry now exits 0, but the row still says "banner prompt-only" and "Chromium geometry validation pending".
  - Render evidence is bound to deployed SHA 7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46; the unit English dir and figures are byte-identical to HEAD, so it still applies.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
