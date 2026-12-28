---
id: crew-guhq-400-u02-review_en
title: crew review_en GUHQ-400 unit 2
stage: misc
date: 2026-12-28
surface: agent
model: claude
feature: guhq-400
branch: crew/guhq-400-u02-review_en
user: crew
command: crew review_en
labels: ["crew", "claude", "review_en"]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en.json
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/check-depth-gate.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/check-docs-sync.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/check-figures.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/check-no-answer-keys.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/check-no-em-dash.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/measure-figure-text.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/render-review.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/logs/validate-content.txt
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/manifest.json
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/desktop-index.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/desktop-topic-01.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/desktop-topic-02.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/desktop-topic-03.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/desktop-unit-assessment.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-1.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-10.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-2.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-3.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-4.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-5.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-6.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-7.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-8.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/figure-fig-U2-9.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/narrow360-index.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/narrow360-topic-01.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/narrow360-topic-02.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/narrow360-topic-03.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/narrow360-unit-assessment.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/print794-topic-01.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/print794-topic-02.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/print794-topic-03.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/print794-unit-assessment.png
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/render-inspect.json
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/renders/render-inspect.log
 - specs/content/guhq-400/reviews/unit-02/G3/crew-guhq-400-u02-review_en/summary.md
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-400-u02-review_en

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-400-u02-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GUHQ-400 Unit 2 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and do not edit the tracker; write the report JSON directly under specs/content/guhq-400/reviews/unit-02/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. Author provenance: the unit's last commit is commit:2005622ae558a9dbc625f86fceee24cd6419e278. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/guhq-400/unit-02/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-400 2 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-400 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-400/`, and `static/img/figures/guhq-400/unit-02/`.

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

Added the independent G3 English review report and evidence for GUHQ-400 Unit 2, disposition revise, with 21 blocking and 11 advisory findings.

## Outcome

- Impact: review_en for GUHQ-400 Unit 2 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 37 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added the independent G3 English review report and evidence for GUHQ-400 Unit 2, disposition revise, with 21 blocking and 11 advisory findings.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Fix the 4:94 misquotation (added wāw) in Topic 2.3 first, in both `docs/` and `i18n/ur/`; the Urdu mirror was translated from this text, so check it for the other errors too.
  - All six schematics (fig-U2-1 to fig-U2-6) need correcting with their dark and Urdu variants; `measure-figure-text` passes them because it does not check meaning, box borders or connector lines.
  - Verse references appear on the wrong side of Arabic quotations on the live site; Units 1, 3 and 4 use the same pattern, so a shared fix is better than unit edits.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
