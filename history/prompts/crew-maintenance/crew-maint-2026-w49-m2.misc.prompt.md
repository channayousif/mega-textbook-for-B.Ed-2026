---
id: crew-maint-2026-w49-m2
title: crew maint_refactor MAINT unit 493
stage: misc
date: 2026-12-06
surface: agent
model: claude_crew
feature: crew-maintenance
branch: crew/maint-2026-w49-m2
user: crew
command: crew maint_refactor
labels: ["crew", "claude_crew", "maint_refactor"]
links:
  spec: specs/maintenance/2026-W49/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - scripts/crew/crew.mjs
 - scripts/crew/intel.mjs
 - scripts/crew/resume.mjs
 - tests/crew/intel.test.mjs
 - tests/crew/resume.test.mjs
tests:
 - npm run check:content
---

## Prompt

# Crew job maint-2026-w49-m2

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/maint-2026-w49-m2`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Do maintenance task M2 of 2026-W49 (weekly-maintenance skill, the section for area "code").

| ID | Area | Title | Files | Acceptance | Risk |
|---|---|---|---|---|---|
| M2 | code | Coerce a non-string board history entry before slicing | scripts/crew/intel.mjs, scripts/crew/crew.mjs, scripts/crew/resume.mjs, tests/crew/intel.test.mjs, tests/crew/resume.test.mjs | a pure exported helper returns the entry only when it is a string and the empty string otherwise; boardSignals, status, digest and resumeHere use it, so a job whose history holds a number, an Error or an object does not throw and its string entries are still harvested; tests cover the non-string cases for boardSignals and resumeHere and every existing intel and resume test passes unchanged; feedbackHead, logSignals, cronSignals, phrSignals, reviewSignals and distillDigest are unchanged; a comment cites 2026-W49 M2 and the cron.log stack traces at intel.mjs:59 and crew.mjs:1880 and :1891; node --test tests/crew/*.test.mjs passes with 0 failures | medium |

The survey's spec and plan follow (they are on the survey branch `crew/maint-2026-w49-survey` and reach main with the next hourly batch):

# Maintenance spec, 2026-W49

Survey window: 2026-11-28 to 2026-12-07 (origin/main at `2af64274e`). Inputs: `git log --since=2026-11-28`
on origin/main (736 commits, 501 non-merge, 29 non-merge in `scripts/`), the 2026-W48 survey
(`specs/maintenance/2026-W48/`), `specs/intelligence/daily/2026-11-29.md` and `2026-12-01.md` (the only
digests written since the W48 window; 12-02 to 12-06 are missing, F2 and F3), `specs/intelligence/registry.md`
(I-0001 to I-0046), the crew board (`~/.crew/mega-book/board.json` and `BOARD.md`, written 2026-12-07 01:46
PKT), `cron.log`, `health.json`, and the standing checks in
`.claude/skills/weekly-maintenance/references/survey-checklist.md`.

## Findings

### F1. All six W48 tasks merged on 2026-11-29/30; the registry still lists I-0038 to I-0046 as proposed
- **Evidence:** PR #971 (M1) merged 2026-11-29 13:56 PKT, #970 (M2) 13:57, #972 (M3) 14:02, #982 (M4)
  2026-11-30 10:24, #983 (D1) 10:25 and #985 (S1) 10:27. The code is live: `scripts/crew/planner.mjs:64`
  (`reviewHold`), `scripts/crew/crew.mjs:163` (`deployPending`), `scripts/crew/brief.mjs:4` (the
  `--ci-fonts` run and the wider `g2Refresh`), `scripts/crew/checks.mjs:16` (`mergedMainWithoutWork`)
  and `:25` (`readBrief`), `scripts/crew/batch.mjs:74` (`FLASHCARDS_NEEDED`) and `:102`
  (`trackerLines`), `.claude/skills/author-unit/SKILL.md:174` (MCQ key spread) and `:83` (Constitution
  currency). `specs/intelligence/registry.md` rows I-0038 to I-0046 still read `proposed` with an empty
  **Adopted** slot. `npm run check:docs-sync` passes.
- **Why it matters:** the harvest measures only `adopted` rows, so nine live fixes are unmeasured.

### F2. The daily intelligence distill has been queued since 2026-12-01 and cannot launch: its worker chain has no `claude_crew`
- **Evidence:** board job `intel-2026-12-02-distill` is `queued`, `attempts: 0`, `createdAt:
  2026-12-01T22:00:19.931Z`, and `distillDue` (`scripts/crew/crew.mjs:2013`) queues no later distill
  while one is queued, so 12-03 to 12-06 were never queued and `specs/intelligence/daily/` has no file
  after `2026-12-01.md`. `pickWorker('intel_distill', { health, running: [] })` returns `null` on the
  live `health.json`: the chain (`scripts/crew/workers.mjs:194`) is `agy, agy2, codex, claude,
  agy_claude, agy2_claude, qwen`, and agy/agy2/claude/agy_claude/agy2_claude are `down`, codex is cooling
  to 2026-12-18T15:11Z and qwen to 2026-12-30T16:00Z; `claude_crew` is `ok` but absent from the chain.
  `maint_adr` and `maint_skill` return `null` for the same reason. The chain isn't starved by
  `queueOrder` (the job sorts at index 1 of 24 today); it is skipped silently because a text job with no
  eligible worker records no wait (`scripts/crew/crew.mjs:905`).
- **Why it matters:** one unlaunchable job silently blocks the whole intelligence pipeline, and the weekly
  survey loses its daily inputs. The chain deliberately excludes `claude_crew` (the W45 M1 decision,
  enforced by `tests/crew/worker-chains.test.mjs`), which was right while agy and qwen were healthy and is
  now wrong after the owner retired agy on 2026-12-06 and held claude.

### F3. The harvest and digest crashed for about 2.5 days on a non-string board history entry; the code is still unguarded
- **Evidence:** `cron.log` carries `intel: TypeError: h.slice is not a function` at
  `scripts/crew/intel.mjs:59` (`boardSignals`), `TypeError: ((intermediate value) || "").slice is not a
  function` at `scripts/crew/crew.mjs:1880` (`status`), and the same at `scripts/crew/crew.mjs:1891`
  (`digest`). `board.intel.slots` jumps from `2026-12-04-12` to `2026-12-07-00`, so the 12-05-00 to
  12-06-12 harvests never ran. The board is clean at survey time (all 8,828 `history` entries are
  strings), so the offending entry was repaired out of band, but `intel.mjs:58-59`, `crew.mjs:1839`,
  `:1880`, `:1891` and `scripts/crew/resume.mjs:12` still call `.slice` on every entry.
- **Why it matters:** the next non-string entry stops the 12-hourly harvest and the owner digest again.
  The fix is a coercion at four sites plus a test.

### F4. nlm-health's second-profile refresh collides with the persistent media tunnel, so the second NotebookLM lane is idle
- **Evidence:** `scripts/media/nlm-health.mjs:61` opens `ssh -L 127.0.0.1:18803:127.0.0.1:9223 davinci`
  with `ExitOnForwardFailure=yes`; the persistent media tunnel (up since 2026-11-28 21:37) already
  forwards 18803, so the bind fails. `cron.log` carries 98 lines naming 18803, for example `nlm second:
  FAILING (login expired; failed: tunnel failed: bind [127.0.0.1]:18803: Address already in use`; the
  2026-12-01 digest counts 13 signals in 24 h. `efmp-302-u01-studio_media-r1` rebuilt its notebook on the
  default account because the original lives on the signed-out second account.
- **Why it matters:** the second profile is never refreshed, the `notebook2` lane stays idle and the owner
  is notified every day.

### F5. Dated provider resets are still ignored; codex is at 46 strikes
- **Evidence:** `resetMinutes` (`scripts/crew/workers.mjs:271-276`) parses only `resets in NhNm`. Codex
  prints `try again at Dec 18th, 2026 8:11 PM`; `health.json` shows codex at 46 strikes (24 on 11-27, 36
  on 11-29, 39 on 12-01), cooling to 2026-12-18T15:11Z after the lead pinned it by hand on 2026-12-06.
  Digests 2026-11-27 C2, 2026-11-29 C6 and 2026-12-01 C3.
- **Why it matters:** every wake-up re-dispatches a worker whose quota is days away, and the hand pin
  expires while the code still misses the dated form.

### F6. render-inspect probes `.svg` URLs for placed `.webp` illustrations, so reviews exit 1 on a tool limitation
- **Evidence:** `scripts/render-inspect.mjs:308` builds `${fig.id}${v}.svg` for every placed figure;
  `unitFigures()` (`:107`) returns `{ id, kind }` from the manifest. `specs/content/guhq-301/reviews/
  unit-04/G3/crew-guhq-301-u04-review_en/limitations.md` records that fig-U4-8/9/10 are placed `.webp`
  illustrations, so the probes 404 

Follow `.claude/skills/weekly-maintenance/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The files this task names (scripts/crew/intel.mjs, scripts/crew/crew.mjs, scripts/crew/resume.mjs, tests/crew/intel.test.mjs, tests/crew/resume.test.mjs) and what must change with them to stay consistent: callers, tests and docs. Nothing else.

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

Added a pure `historyEntry` coercion in `scripts/crew/intel.mjs` and used it in `boardSignals`, crew `status`, crew `digest` and `resumeHere`, so non-string board history entries are skipped instead of crashing the harvest and digest, with tests for the non-string cases.

## Outcome

- Impact: maint_refactor for MAINT Unit 493 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 5 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added a pure `historyEntry` coercion in `scripts/crew/intel.mjs` and used it in `boardSignals`, crew `status`, crew `digest` and `resumeHere`, so non-string board history entries are skipped instead of crashing the harvest and digest, with tests for the non-string cases.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - `scripts/crew/crew.mjs:1160` (`reap`) still calls `j.history?.at(-1)?.slice(25)` and would throw on a non-string entry; it is outside this task's named consumers, so a follow-up job could route it through `historyEntry` too.
  - `scripts/crew/crew.mjs:1334` reads `j.history?.at(-1) || ''` into a regex test, which coerces rather than throws, but is the same pattern if you want the file fully uniform.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
