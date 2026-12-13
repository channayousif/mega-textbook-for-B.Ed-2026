---
id: crew-gicp-400-u03-review_en-r1
title: crew review_en GICP-400 unit 3 (cycle 2, final)
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: gicp-400
branch: crew/gicp-400-u03-review_en-r1
user: crew
command: crew review_en
labels: [crew, claude_crew, review_en]
links:
  spec: specs/content/gicp-400/content-spec.md
  ticket: null
  adr: history/adr/0019-independent-agents-for-g3-g5-review.md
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
 - node scripts/review-evidence.mjs validate specs/content/gicp-400/reviews/unit-03/G3/ea4c17da-f338-47eb-becb-b0b701ea2d76.json
 - scripts/heavy.sh node scripts/render-inspect.mjs GICP-400 3 --base https://textbook.com.pk --no-pdf
 - scripts/heavy.sh node scripts/measure-figure-text.mjs <unit SVGs> and --ci-fonts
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

Completed and committed the cycle-2 (final) independent G3 review of GICP-400 Unit 3 as
an advisory escalate: accessibility and provenance from cycle 1 are resolved, but the
sources criterion fails because the retrieved Abbas (2023) full text covers 1947-1956
only while the unit cites it for the 1962 Constitution and the 1969 abrogation. G3 stays
open and unsigned.

## Outcome

- Impact: review_en for GICP-400 Unit 3 by claude_crew (attempt 2 of 2).
- Tests: npm run check:content passed; the report validates under review-evidence.mjs;
  render-inspect exit 0 with 0 defects on deployed SHA 7e160cd0; measure-figure-text exit 0
  locally and with --ci-fonts.
- Files: 34 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: cycle-2 G3 advisory report, evidence, production renders, source
  audit and the G3 tracker row for GICP-400 Unit 3.
- Decisions the team must respect: G3 stays advisory and unticked; no signature, no
  certification, no publication claim. The ADR-0019 two-cycle limit is now exhausted.
- Pending / next owner: crew lead and curriculum owner. The blocking Abbas finding and the
  carried Shah/Khan/Newberg/Senate declaration need an owner decision (bounded repair and
  a fresh review, or acceptance with the limitation recorded).
- Notes for the next job on this unit:
  - The blocking finding is precise: topic-02.mdx:63 and :83 and the U3-04/U3-05/U3-06
    rows in sources/unit-03.md and coverage/unit-03.md cite Abbas (2023) for post-1958
    events its full text does not discuss. The pre-1956 citation at topic-01.mdx is fine.
  - The G6 assets tracker row is stale: it says the banner is prompt-only and Chromium
    geometry is pending, but fig-U3-5.webp is placed and the geometry checks now exit 0.
  - The render evidence was taken at deployed SHA 7e160cd0; the unit English dir and
    figures are byte-identical to HEAD, so it still applies.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none in this attempt; cycle 1 was an escalate under the old
  browser prohibition.
- Graders run and results (PASS/FAIL): check:content PASS; report validate PASS;
  render-inspect PASS (0 defects); measure-figure-text PASS (both modes).
- Prompt variant (if applicable): crew brief v1, cycle 2.
- Next experiment (smallest change to try): none.
