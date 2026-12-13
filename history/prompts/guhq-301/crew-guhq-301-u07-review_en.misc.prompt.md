---
id: crew-guhq-301-u07-review_en
title: crew review_en GUHQ-301 unit 7
stage: misc
date: 2026-12-13
surface: agent
model: LongCat-2.5
feature: guhq-301
branch: crew/guhq-301-u07-review_en
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/guhq-301/crew-guhq-301-u07-review_en.misc.prompt.md
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/advisory-tracker-row.md
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/assessment-solutions.md
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/crew-guhq-301-u07-review_en.json
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/limitations.md
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/manifest.json
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/source-checks.md
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/summary.md
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/check-bloom-bands.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/check-concept-graph.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/check-depth-gate.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/check-docs-sync.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/check-figures.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/check-no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/check-no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/corpus-103-wordbyword.html
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/corpus-2-255-wordbyword.html
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/measure-figure-text-ci-fonts.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/measure-figure-text.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/quran-api-verses.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/render-inspect-run.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/logs-20261213T155501Z/validate-content.txt
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/desktop-index.png
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/desktop-topic-01.png
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/desktop-unit-assessment.png
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/narrow360-index.png
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/narrow360-topic-01.png
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/narrow360-unit-assessment.png
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/render-inspect.json
 - specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/renders/render-inspect.log
tests:
 - npm run check:content
 - node scripts/review-evidence.mjs validate specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en/crew-guhq-301-u07-review_en.json
---

## Prompt

# Crew job guhq-301-u07-review_en

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u07-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GUHQ-301 Unit 7 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/guhq-301/reviews/unit-07/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/guhq-301/unit-07/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 7 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-301 Unit 7 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-07/`.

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

Completed the independent G3 English review of GUHQ-301 Unit 7, committing a validated advisory
report with disposition pass (all seven criteria verified and satisfied, all seven required
commands exit 0 including render-review, no blocking or uncertain finding, nine advisory
findings) plus full evidence and an unticked advisory tracker row.

## Outcome

- Impact: review_en for GUHQ-301 Unit 7 by claude_crew (attempt 1).
- Tests: npm run check:content passed all 14 gates in the job worktree; review-evidence validate exit 0.
- Files: 30 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: independent G3 English review of GUHQ-301 Unit 7; validated report at
  specs/content/guhq-301/reviews/unit-07/G3/crew-guhq-301-u07-review_en.json with disposition
  pass (advisory), nine advisory findings, full source/assessment/render evidence and an
  unticked advisory tracker row.
- Decisions the team must respect: G3 stays advisory until a qualified sign-off; this job does
  not certify, tick G3, add initials or sign. The religious-content check in content-spec
  drafting note 7 still needs a qualified Islamic Studies scholar.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a
  protected path). A next author may address the advisories; any recheck needs a fresh
  manifest and a fresh independent reviewer (ADR-0019 two-cycle limit).
- Notes for the next job on this unit:
  - render-review exited 0 against production (deployed SHA 74233ba533ac6e68d5d5240a7cb154158864d294,
    unit-07 dir and figures identical to HEAD c52fe0100), so no render tool limitation this cycle.
  - advisories for the next author: sources/unit-07.md verse list and word-count claim; Further
    reading Lark title/author and Dukes pages; the 2:255 SI edition wording; bare-URL anchors;
    unlabelled Figure 7.1/7.2/7.3 references; the fay'ul measure; RRQ 7 romanization; the stale
    fig-U7-5 manifest intro; over-attribution of tajwid details and the tri-literal statistic.
  - the Urdu mirror and the Urdu figure cells remain subject to G5, which has not run.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS (14/14); review-evidence validate PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
