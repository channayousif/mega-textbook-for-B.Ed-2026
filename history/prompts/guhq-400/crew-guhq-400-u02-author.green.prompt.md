---
id: crew-guhq-400-u02-author
title: crew author GUHQ-400 unit 2
stage: misc
date: 2026-12-12
surface: agent
model: claude_crew
feature: guhq-400
branch: crew/guhq-400-u02-author
user: crew
command: crew author
labels: ["crew", "claude_crew", "author"]
links:
  spec: specs/content/guhq-400/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-4/guhq-400/unit-02/index.mdx
 - docs/semester-4/guhq-400/unit-02/topic-01.mdx
 - docs/semester-4/guhq-400/unit-02/topic-02.mdx
 - docs/semester-4/guhq-400/unit-02/topic-03.mdx
 - docs/semester-4/guhq-400/unit-02/unit-assessment.mdx
 - history/prompts/guhq-400/crew-guhq-400-u02-author.green.prompt.md
 - specs/content/guhq-400/concepts/unit-02.md
 - specs/content/guhq-400/coverage/unit-02.md
 - specs/content/guhq-400/figures/unit-02.md
 - specs/content/guhq-400/reviews/unit-02/G2/20261212T152823185Z-gates.json
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/check-bloom-bands.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/check-concept-graph.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/check-depth-gate.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/check-docs-sync.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/check-figures.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/check-no-answer-keys.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/check-no-em-dash.txt
 - specs/content/guhq-400/reviews/unit-02/G2/logs-20261212T152823185Z/validate-content.txt
 - specs/content/guhq-400/sources/unit-02.md
 - specs/content/guhq-400/tasks.md
 - specs/content/guhq-400/translations/unit-02/handoff.md
 - static/img/figures/guhq-400/unit-02/fig-U2-1.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-1.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-2.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-2.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-3.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-3.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-4.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-4.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-5.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-5.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-6.dark.svg
 - static/img/figures/guhq-400/unit-02/fig-U2-6.svg
tests:
 - npm run check:content
 - scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/guhq-400/unit-02/*.svg
 - scripts/heavy.sh node scripts/measure-figure-text.mjs --ci-fonts static/img/figures/guhq-400/unit-02/*.svg
---

## Prompt

# Crew job guhq-400-u02-author

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-400-u02-author`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author GUHQ-400 Unit 2 from its approved content-spec, following the author-unit skill end to end (English only; the Urdu mirror is a separate job). Topic titles read "Topic N.M - Title" (validate:content checks it).

Follow `.claude/skills/author-unit/SKILL.md` exactly; read it and every file it references before starting.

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

Authored GUHQ-400 Unit 2 end to end (three topic cycles, the 10/10/5 assessment, coverage/sources/concepts/figure governance, six placed SVGs, the Urdu handoff and refreshed G2 gate evidence), with all 14 content gates green.

## Outcome

- ✅ Impact: author for GUHQ-400 Unit 2 by claude_crew (attempt 1).
- 🧪 Tests: `npm run check:content` passed in the job worktree; `scripts/heavy.sh node scripts/measure-figure-text.mjs` passed on all six SVGs, plain and `--ci-fonts`.
- 📁 Files: 32 file(s), listed above.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Authored GUHQ-400 Unit 2 (Past Tense and Complex Structures) from the approved content-spec, with three per-topic cycles, the 10/10/5 unit assessment, the four governance files, six placed schematic SVGs with dark variants, the Urdu translation handoff and refreshed G2 gate evidence.
- Decisions the team must respect: the figures are `placed`, not prompt-only, because `check:figures` requires two rendered figures per topic and a placed schematic per unit; the Urdu `.ur.svg` mirrors, G3 and G4/G5 remain open for the translation job. The two print readings (`muallim-ul-quran`, `badawi-abdelhaleem-2008`) are declared unverifiable in `sources/unit-02.md`.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: the G2 evidence input manifest binds `specs/content/guhq-400/translations/unit-02/handoff.md`, so editing that file after the evidence is prepared leaves the tracker row stale. The handoff now names the evidence by the tracker row rather than by a commit SHA, so the loop closes.
- Graders run and results (PASS/FAIL): check:content PASS; measure-figure-text PASS (plain and --ci-fonts).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
