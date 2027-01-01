---
id: crew-maint-2026-w52-survey
title: crew maint_survey MAINT unit 520
stage: misc
date: 2026-12-26
surface: agent
model: claude_crew
feature: crew-maintenance
branch: crew/maint-2026-w52-survey
user: crew
command: crew maint_survey
labels: ["crew", "claude_crew", "maint_survey"]
links:
  spec: specs/maintenance/2026-W52/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/maintenance/2026-W52/intelligence.md
 - specs/maintenance/2026-W52/plan.md
 - specs/maintenance/2026-W52/spec.md
 - specs/maintenance/2026-W52/tasks.md
tests:
 - npm run check:content
---

## Prompt

# Crew job maint-2026-w52-survey

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/maint-2026-w52-survey`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Run the 2026-W52 maintenance survey (weekly-maintenance skill, "Survey"). Look at what changed since 2026-12-19 and at this week's intelligence (`specs/intelligence/daily/`, `specs/intelligence/registry.md`), and write `specs/maintenance/2026-W52/spec.md`, `plan.md`, `tasks.md` and `intelligence.md`.

Follow `.claude/skills/weekly-maintenance/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/maintenance/2026-W52/` only: the survey writes its four files and changes nothing else.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. The acceptance checks in your task pass; `npm run check:content` reports nothing new against origin/main;
   any `node --test tests/crew/*.test.mjs` or unit tests covering what you changed pass.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.


## Response snapshot

Added `specs/maintenance/2026-W52/{spec,plan,tasks,intelligence}.md` with eight evidenced findings, six ranked tasks (D1 plus M1 to M5) and five registry proposals.

## Outcome

- Impact: maint_survey for MAINT Unit 520 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added `specs/maintenance/2026-W52/{spec,plan,tasks,intelligence}.md` with eight evidenced findings, six ranked tasks (D1 plus M1 to M5) and five registry proposals.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - the board still holds a wedged `maint-2026-w51-m2-cifix1` (20 `force-with-lease` rejections after PR #1278 merged) and five idle worktrees of about 12 GB; M3 and M4 are the code fixes, but the owner may want to clear the stale job and folders sooner.
  - all six W51 tasks merged, so start W52 tasks from main and rebase in the plan's shared-file order (M3, then M4, then M5 on `scripts/crew/crew.mjs`).
  - `citedKeysFor` (yearless and suffixed source keys) and the keyless assessment extract remain bound-input items for the owner's next standard change.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
