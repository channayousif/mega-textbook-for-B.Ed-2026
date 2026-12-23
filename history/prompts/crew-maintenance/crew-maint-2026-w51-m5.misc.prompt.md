---
id: crew-maint-2026-w51-m5
title: crew maint_refactor MAINT unit 516
stage: misc
date: 2026-12-23
surface: agent
model: claude
feature: crew-maintenance
branch: crew/maint-2026-w51-m5
user: crew
command: crew maint_refactor
labels: ["crew", "claude", "maint_refactor"]
links:
  spec: specs/maintenance/2026-W51/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - scripts/build-g3-desk.mjs
 - scripts/crew/crew.mjs
 - scripts/crew/review-facts.mjs
 - scripts/lib/g3-desk.mjs
 - tests/crew/brief.test.mjs
 - tests/crew/planner.test.mjs
 - tests/crew/review-facts.test.mjs
tests:
 - npm run check:content
---

## Prompt

# Crew job maint-2026-w51-m5

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/maint-2026-w51-m5`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Do maintenance task M5 of 2026-W51 (weekly-maintenance skill, the section for area "code").

| ID | Area | Title | Files | Acceptance | Risk |
|---|---|---|---|---|---|
| M5 | code | Count a G3 repair only for the latest report and make the review brief match the review skill | scripts/crew/crew.mjs, scripts/crew/review-facts.mjs, scripts/lib/g3-desk.mjs, tests/crew/review-facts.test.mjs, tests/crew/planner.test.mjs | crew.mjs and g3-desk.mjs use one shared helper; a repairs applied row that names only an older report is not a repair of the latest one, and a row naming the latest report or no report is; review_en and review_ur no longer ask for a tracker row and carry the unit's last commit as author provenance, omitted when git gives none; no handoff note enters a review brief; stagesFor and awaitingG3 are unchanged; tests cover the older, latest and unnamed cases and a second-cycle revise that plans repair_en; the PR body lists any unit on main whose planned stages change; no file under .claude/ changes; a comment cites 2026-W51 M5; node --test tests/crew/*.test.mjs passes with 0 failures | medium |

The survey's spec and plan follow (they are on the survey branch `crew/maint-2026-w51-survey` and reach main with the next hourly batch):

# Maintenance spec, 2026-W51

Survey window: 2026-12-12 to 2026-12-21 (origin/main at `e99e4ad81`; this branch is cut from
`c0c449193`, and the 8 commits between them touch `scripts/build-search-index.mjs`,
`scripts/crew/owner-queue.mjs` and site search only). The survey was due on Sunday 2026-12-20 and
ran on 2026-12-21, because no worker was available.
Inputs: 457 commits on origin/main since 2026-12-12 (286 non-merge), the 2026-W50 survey,
`specs/intelligence/daily/2026-12-13.md`, `2026-12-14.md` and `2026-12-17.md` to `2026-12-20.md`
(12-15 and 12-16 are missing), `specs/intelligence/registry.md` (I-0001 to I-0056), the crew board
(`~/.crew/mega-book/board.json`, 2554 jobs), `health.json`, `cron.log`, all 39 G3 reports added
since 2026-12-12, and `references/survey-checklist.md`.

Two digest diagnoses did not survive replay and are corrected below (F3 and F5). The tasks follow
the corrected cause, not the digest text.

## Findings

### F1. Five of six W50 tasks merged on 2026-12-13; the registry still lists I-0052 to I-0055 as proposed
- **Evidence:** PRs #1193 (M1), #1194 (M2), #1196 (M3), #1197 (D1) and #1199 (A1) merged between
  10:22 and 10:30 +0500 on 2026-12-13. W50 M4 (I-0056) was closed by the owner the same day: it
  edits `scripts/check-no-answer-keys.mjs`, a bound review input, so it re-opens every unit's G2
  evidence and waits for "the next standard change" (board note on `maint-2026-w50-m4`).
- **Why it matters:** the digest measures effects by registry status; four live fixes read as unbuilt.

### F2. `render-inspect.mjs` reports healthy lazy images as broken
- **Evidence:** `scripts/render-inspect.mjs:192-214` reads `naturalWidth` right after `networkidle`
  at scroll position 0. An image below the fold with `loading="lazy"` has a layout width but no
  bytes yet, so it lands in `broken` and the run exits 1. Digests 2026-12-17 C1, 2026-12-18 C2 and
  2026-12-19 C1. In the 39 reports, thirteen record this false defect: EFMP-301 U2 and U3, EFMP-302 U2
  and U6, EFMP-304 U2, EFMP-408 U4 and U5, EFPG-402 U3, GENG-300 U3, GENT-401 U7, GICP-400 U2 and U5
  and GISS-401 U7. In five of them (EFMP-408 U4, GENG-300 U3, GICP-400 U2 and U5, GISS-401 U7) it is
  an open `uncertain` finding of an `escalate` report.
- **Why it matters:** each reviewer writes a second scroll check by hand, and a tool fault helps
  escalate units under ADR-0019's two-cycle limit.

### F3. A tracker with a shared prose line cannot be merged, even when only one side changed it
- **Evidence:** `inserts` in `mergeTrackerRows` (`scripts/crew/batch.mjs:167`) returns null when
  any plain base line is missing from a side. GUHQ-400's tracker ends in one "Reading estimates"
  paragraph that every author job rewrites. Replaying the merges on main since 2026-12-05 gives 14
  nulls in 42 tracker merges. Leaving out `652d7ebd7` (one old branch, six nulls), eight remain:
  seven GUHQ-400 and one GENT-401 (`41701103c`). **All eight fail on a prose line; none fails on a
  row key.** In six, only one side changed the line. In two (`44c0538f6`, `581acc917`) both did.
  With one-sided prose changes accepted, those six merge cleanly.
- **Correction:** digests 2026-12-13 C1 and 2026-12-14 C8 blame the same-key row guard and propose
  taking "ours". That guard (I-0035) never fired here, and weakening it would lose rows.
- **Cost:** six batch exclusions on 2026-12-12 (GUHQ-400 U2 once, U3 four times, U4 once), each
  with a merge-fix job. `ops/crew/README.md` "batch" also omits `flashcards-needed.json` from the
  files a batch can resolve (`RESOLVABLE_CONFLICT_PATHS`, `batch.mjs:84`).

### F4. Upload and Gemini holds are scored as failed work, because the brief never asks for the line the crew reads
- **Evidence:** `mediaHoldRequeue` (`scripts/crew/crew.mjs:523`) refunds the attempt only on a
  `MEDIA-HOLD:` line. `paceNlm` (`scripts/crew/media.mjs:402`) asks for one; `HOLD_STOP` (`:367`),
  `PACE_UPLOAD` (`:369`) and the "A hold is normal" sentence of `packTask` (`:528`) ask only for a
  CREW-HANDOFF line. `efmp-302-u01-studio_media-r9` lost two attempts and was moved off its worker;
  `geng-300-u01-pack_make-t03-r3` lost one. Digests 2026-12-13 C2 and C7, 2026-12-14 C1.
- **Same file:** the `media_publish` and `studio_publish` briefs still end by telling the worker to
  set the video public with `update_video`, which `PACE_PUBLISH` in the same brief forbids (Feature
  040; digest 2026-12-13 C5). Both publish workers followed the governed door and reported it.
- **Why it matters:** a correct stop costs attempts, and one brief contradicts a publication control.

### F5. The review brief asks for a tracker row the reviewer may not write, and the planner quietly depends on it
- **Evidence:** `STAGE_TASK.review_en` and `review_ur` (`scripts/crew/crew.mjs:719,721`) ask for "the
  advisory tracker row"; `.claude/skills/review-unit/SKILL.md:93-94` and AGENTS.md forbid it. Of the
  39 reports, 19 came with a `tasks.md` edit and 20 did not. Digests 2026-12-19 C3, 2026-12-20 C3.
- **Correction:** deleting the phrase alone, as the digests propose, would break the planner.
  `g3Repaired` (`crew.mjs:190`, and `g3Repaired` in `scripts/lib/g3-desk.mjs:28`) is true whenever
  the newest G3 row says "repairs applied", whichever report that row repaired. With no reviewer
  row, a second-cycle `revise` reads as already repaired and goes to the owner's desk unrepaired.
- **Already wrong today:** of the 29 units whose newest G3 row says "repairs applied", 23 name the
  latest report and six name an older one while the latest is an `escalate`: EFMP-408 U3 and U6,
  EFPG-402 U4, U6 and U7, GCCE-400 U4. Their escalations count as repaired, which would also bypass
  the I-0018 translate hold. All six already have Urdu pages, so nothing was mis-planned yet.
- **Provenance:** the same brief names no author run, so 18 of the 39 reports carry a finding about
  it. Most fall back to `commit:<sha>`; GISS-401 U7 and GNAS-301 U6 recorded it as unavailable

Follow `.claude/skills/weekly-maintenance/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The files this task names (scripts/crew/crew.mjs, scripts/crew/review-facts.mjs, scripts/lib/g3-desk.mjs, tests/crew/review-facts.test.mjs, tests/crew/planner.test.mjs) and what must change with them to stay consistent: callers, tests and docs. Nothing else.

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

A G3 "repairs applied" row now counts only for the latest report (one shared helper for planner and desk), and the review briefs forbid tracker edits and carry the unit's last commit as provenance, with no unit's planned stages changing.

## Outcome

- Impact: maint_refactor for MAINT Unit 516 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 7 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: A G3 "repairs applied" row now counts only for the latest report (one shared helper for planner and desk), and the review briefs forbid tracker edits and carry the unit's last commit as provenance, with no unit's planned stages changing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
