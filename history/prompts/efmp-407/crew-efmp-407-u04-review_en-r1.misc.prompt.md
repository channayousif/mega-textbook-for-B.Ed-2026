---
id: crew-efmp-407-u04-review_en-r1
title: crew review_en r1 EFMP-407 unit 4
stage: misc
date: 2026-12-13
surface: agent
model: claude
feature: efmp-407
branch: crew/efmp-407-u04-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-407/crew-efmp-407-u04-review_en-r1.misc.prompt.md
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d.json
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/manifest.json
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/summary.md
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/commands.json
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/prepare.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/input-verification.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/assessment-independent-solve.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/check-content.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/check-content-after-tracker.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/validate-content.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/check-depth-gate.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/check-figures.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/check-no-em-dash.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/check-no-answer-keys.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/check-docs-sync.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/measure-figure-text.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/measure-figure-text-ci-fonts.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/logs/render-inspect.txt
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/renders-12ddd020/render-inspect.log
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/renders-12ddd020/render-inspect.json
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/renders-12ddd020/desktop-index.png
 - specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d/renders-12ddd020/narrow360-index.png
 - specs/content/efmp-407/tasks.md
tests:
 - npm run check:content
 - node scripts/review-evidence.mjs validate specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d.json
---

## Prompt

# Crew job efmp-407-u04-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u04-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-407 Unit 4 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-407/reviews/unit-04/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-407/unit-04/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-407 4 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-407 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-04/`.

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

Recorded an independent advisory G3 cycle-2 escalation for EFMP-407 Unit 4 with a validated report, real render evidence from the production build, an independent assessment solve and an open advisory tracker row.

## Outcome

- Impact: review_en r1 for EFMP-407 Unit 4 by claude_crew (cycle 2, ADR-0019).
- Tests: `npm run check:content` passed all 14 gates; `node scripts/review-evidence.mjs validate` returned structurally valid (escalate); `render-inspect` exited 0 with 0 defects; `measure-figure-text.mjs` exited 0 with default and `--ci-fonts` faces.
- Files: 30 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: independent advisory G3 cycle-2 escalation report at `specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d.json`, with summary, commands, logs and 12 rendered PNGs; one advisory Unit 4 G3 tracker row added to `specs/content/efmp-407/tasks.md`.
- Decisions the team must respect: G3 stays advisory and open; nothing is ticked, signed or certified. The report disposition is `escalate` because F1 and F3 remain unresolved uncertain findings.
- Pending / next owner: engineering owner must fix `citedKeysFor()` (or the source keys) so `lim-allan-2016-futures.md` and `unesco-2017-esd-objectives.md` bind to Unit 4 before the evidence can support acceptance; owner/orchestrator must supply conversation-level run provenance.
- Notes for the next job on this unit:
  - F2 is resolved: render inspection ran at production (deployed SHA `7e160cd0d`, equal to `HEAD`, empty unit diff), 0 defects, 12 PNGs; A4 print-media measurements show no clipping; no PDF was emitted because the brief specifies `--no-pdf`.
  - F4 is resolved: MCQ answers were derived before reading the key and match it exactly; RRQ/ERQ responses match the model points.
  - F5 advisory: the unit's key technical terms are defined inline but are absent from `glossary.json`; `concepts/unit-04.md` already flags this for a glossary maintainer.
- Paperclip issues affected: none (work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS (14/14); review-evidence validate PASS; render-inspect PASS (0 defects); measure-figure-text PASS (default and ci-fonts)
- Prompt variant (if applicable): crew brief v1, cycle 2
- Next experiment (smallest change to try): none
