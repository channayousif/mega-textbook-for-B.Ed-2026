---
id: crew-maint-2026-w48-m4
title: crew maint_refactor MAINT unit 485
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: crew-maintenance
branch: crew/maint-2026-w48-m4
user: crew
command: crew maint_refactor
labels: ["crew", "qwen", "maint_refactor"]
links:
  spec: specs/maintenance/2026-W48/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - scripts/crew/batch.mjs
 - scripts/crew/crew.mjs
 - tests/crew/batch.test.mjs
 - tests/crew/worktrees.test.mjs
tests:
 - npm run check:content
---

## Prompt

# Crew job maint-2026-w48-m4

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/maint-2026-w48-m4`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Do maintenance task M4 of 2026-W48 (weekly-maintenance skill, the section for area "code").

| ID | Area | Title | Files | Acceptance | Risk |
|---|---|---|---|---|---|
| M4 | code | Resolve flashcards-needed.json conflicts by regenerating it, and end a tracker status block at its first table row | scripts/crew/batch.mjs, scripts/crew/crew.mjs, tests/crew/batch.test.mjs | resolveSharedConflicts accepts specs/studio/flashcards-needed.json, regenerates it with node scripts/build-studio-index.mjs --coverage, stages it and restores any other tracked file the generator rewrote, returning false if the generator fails; the resolvable-files decision is a pure export in batch.mjs with tests (coverage file alone, with a tracker, an unknown file rejected); trackerLines ends a status block before the first table row, and a test shows a tracker whose only level-two heading is its status block keeps both sides' new unit rows with ours' status; every existing mergeTrackerRows and mergeGlossary test passes; the W47 M4 duplicate-key conflict, the content-status branch and the five-fix ceiling are unchanged; a comment cites 2026-W48 M4 and the 2026-11-28 C4 and 2026-11-26 C1 digests; node --test tests/crew/*.test.mjs passes with 0 failures | medium |

The survey's spec and plan follow (they are on the survey branch `crew/maint-2026-w48-survey` and reach main with the next hourly batch):

# Maintenance spec, 2026-W48

Survey window: 2026-11-21 to 2026-11-29 (origin/main at `32c9baabb`). Inputs: `git log --since=2026-11-21`
on origin/main (1,937 commits, 1,324 non-merge, 57 non-merge in `scripts/`), the 2026-W47 survey
(`specs/maintenance/2026-W47/`), `specs/intelligence/daily/2026-11-22.md` through `2026-11-28.md`
(`2026-11-21.md` was read by W47 and is re-read here only where a candidate recurred),
`specs/intelligence/registry.md` (I-0001 to I-0036), the crew board (`~/.crew/mega-book/board.json` and
`BOARD.md`, generated 2026-11-28 21:01 UTC) and the standing checks in
`.claude/skills/weekly-maintenance/references/survey-checklist.md`.

## Findings

### F1. All six W47 tasks and PR #682 merged on 2026-11-22; the registry still lists I-0032 to I-0036 as proposed
- **Evidence:** PRs #689 (M1, 02:10 UTC), #690 (M2, 02:13), #692 (M3, 05:05), #693 (M4, 05:07), #694 (M5,
  05:11) and #696 (D1, 05:13) merged on 2026-11-22, that is 07:10 to 10:13 PKT. The code is live:
  `scripts/prepare-gate-evidence.mjs:150` (I-0032), `scripts/measure-figure-text.mjs:28,52` (I-0033),
  `scripts/crew/workers.mjs:170` (I-0034, `PROVIDER_RE`), `scripts/crew/batch.mjs:124` (I-0035) and
  `scripts/crew/crew.mjs:552` (I-0036). `specs/intelligence/registry.md` rows I-0032 to I-0036 still read
  `proposed` with an empty **Adopted** slot. PR #682 (`workMade` in `scripts/crew/checks.mjs:15`, a retry
  accepts the commits an earlier attempt left) merged 2026-11-22 01:26 UTC (06:26 PKT) and has no row;
  W47 F11 asked for one once it merged.
- **Why it matters:** the harvest measures only `adopted` rows, so six live fixes are unmeasured.

### F2. G3 reviews start before the deploy includes the unit, so every freshly touched unit escalates
- **Evidence:** `stagesFor` (`scripts/crew/planner.mjs:66-68`) queues `review_en` as soon as the unit is on
  main. `renderStep` (`scripts/crew/crew.mjs:550`) then tells the reviewer to record `render-review` as
  unavailable when `~/deploy/deployed-sha` differs from HEAD on the unit's directories, and an unresolved
  `uncertain` finding makes the disposition `escalate`. The CI-gated deploy runs hours behind main
  (EFMP-409 U2 was reviewed on `5533bee` at 04:09 while production was on `074ab1145` from 02:00). Dailies
  2026-11-24 C5, 2026-11-25 C2, 2026-11-26 C2, 2026-11-27 C1 and 2026-11-28 C2: 18 review reports in five
  days (GCCE-400, EFMP-301, -303, -304, -408, -409, EFPG-402, EFPC-411, GENT-401). W47 deferred the
  2026-11-16 C1 form of this ("one day; a governance call"); it is now the week's largest cluster.
- **Why it matters:** each escalate costs a review run and a re-review, and blocks translate. Waiting for
  the deploy keeps the render evidence ADR-0019 asks for; the earlier proposals (treat the gap as advisory
  in `render-inspect.mjs` or the review skill) would weaken it and change a bound review input.

### F3. Workers run the SVG check without `--ci-fonts`, so I-0033 has had no effect
- **Evidence:** the brief's common rule (`scripts/crew/brief.mjs:4`) and `STAGE_TASK.refresh_figures`
  (`scripts/crew/crew.mjs:562`) say `node scripts/measure-figure-text.mjs <svgs>` with no flag. Batch PRs #931
  and #936 passed locally and failed CI's `figure-geometry` job on EFPG-402 Units 2 and 4; two `cifix`
  jobs (`batch-20261127-1300-cifix1`, `batch-20261127-1517-cifix1`) reproduced the failure with
  `--ci-fonts`. Daily 2026-11-28 C6 and its I-0033 effect line; the class recurs from 2026-11-13 C5 and
  2026-11-19 C3.
- **Why it matters:** the flag W47 M2 built is the measurement CI makes, but no brief asks for it.

### F4. Translate jobs stale their unit's G2 evidence and lose attempt 1
- **Evidence:** `inScope` (`scripts/lib/review-evidence.mjs:301-305`) binds every course path that names the
  unit, so the `specs/content/<course>/translations/unit-NN/handoff.md` and Urdu concept labels a translate
  job writes make the G2 en-draft manifest stale. The I-0029 rule (`g2Refresh`, `scripts/crew/brief.mjs:5`)
  covers only English unit files and the figures, sources, coverage and concepts tables. Dailies 2026-11-23
  C2 (all three GCCE-400 translates failed attempt 1; 11 failures in 24 h) and 2026-11-28 C1 (EFPG-402 Units
  6, 7 and 8; 8 failures). Excluding `translations/` in `bound` would change a review-evidence library and
  stale every manifest, so the brief is the safe lever.
- **Why it matters:** one wasted attempt per translate job, every course.

### F5. A merge fix whose merge brings no work file is rejected as PHR-only
- **Evidence:** `finishSuccess` (`scripts/crew/crew.mjs:1036`) fails any job whose diff since launch has no
  work file. A merge fix on a branch that already carries main's values commits a merge with no file
  change of its own, so a correct fix reads as "the worker committed only a PHR". Dailies 2026-11-25 C5,
  2026-11-26 C4 and 2026-11-27 C5: 6 failures (`gent-401-u05-author-conflict3`,
  `efmp-407-u01-repair_en-r1-conflict1`, `social-2026-11-26-roundup-conflict1`, whose attempt 2 had to merge
  a newer main only to make a diff).
- **Why it matters:** a finished fix burns its attempts and delays the parent job's batch.

### F6. A worktree without `.crew/brief.md` pinned a finished job in reap for three days
- **Evidence:** `writePhr` (`scripts/crew/crew.mjs:914`) reads `join(j.worktree, '.crew', 'brief.md')` with no
  fallback. `gcce-400-u07-author` finished clean (3 commits, 14/14 gates) but its worktree lost `.crew/`;
  every tick threw ENOENT, and `reap` (`:1080-1089`) logs and leaves the job `running`. Dailies 2026-11-23
  C1 (22 cron errors), 2026-11-24 C1 (101) and 2026-11-25 C1 (31); cleared by hand before 2026-11-26.
- **Why it matters:** one missing file held a launch slot and a gate-green unit out of every batch for
  more than 60 hours. The code gap is still there.

### F7. `specs/studio/flashcards-needed.json` is now the top batch-conflict file
- **Evidence:** board history since 2026-11-21: 54 conflict exclusions; by day t

Follow `.claude/skills/weekly-maintenance/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The files this task names (scripts/crew/batch.mjs, scripts/crew/crew.mjs, tests/crew/batch.test.mjs) and what must change with them to stay consistent: callers, tests and docs. Nothing else.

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

Resolved flashcards-needed.json batch conflicts by regenerating the coverage report (restoring other rewritten tracked files, failing safe), ended tracker status blocks at the first table row, and added pure-decision and merge tests; all 239 crew tests and 14 content gates pass.

## Outcome

- Impact: maint_refactor for MAINT Unit 485 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 4 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Resolved flashcards-needed.json batch conflicts by regenerating the coverage report (restoring other rewritten tracked files, failing safe), ended tracker status blocks at the first table row, and added pure-decision and merge tests; all 239 crew tests and 14 content gates pass.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - tests/crew/worktrees.test.mjs changed beyond the task's Files column because its VM harness supplies resolveSharedConflicts' globals; it is within the brief's callers/tests scope.
  - scripts/ is a protected path, so this maintenance PR waits for the owner rather than auto-merging.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
