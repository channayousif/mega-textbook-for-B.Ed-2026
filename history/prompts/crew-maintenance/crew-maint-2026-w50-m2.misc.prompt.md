---
id: crew-maint-2026-w50-m2
title: crew maint_refactor MAINT unit 503
stage: misc
date: 2026-12-12
surface: agent
model: claude_crew
feature: crew-maintenance
branch: crew/maint-2026-w50-m2
user: crew
command: crew maint_refactor
labels: ["crew", "claude_crew", "maint_refactor"]
links:
  spec: specs/maintenance/2026-W50/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - scripts/media/pack/metadata.mjs
 - scripts/notebook-studio/media-ledger.mjs
 - scripts/notebook-studio/youtube-meta.mjs
 - tests/unit/media-pack-scripts.test.mjs
 - tests/unit/notebook-studio-media.test.mjs
tests:
 - npm run check:content
---

## Prompt

# Crew job maint-2026-w50-m2

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/maint-2026-w50-m2`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Do maintenance task M2 of 2026-W50 (weekly-maintenance skill, the section for area "code").

| ID | Area | Title | Files | Acceptance | Risk |
|---|---|---|---|---|---|
| M2 | code | Emit the youtube-uploader field names and normalise the media ledger's course code | scripts/notebook-studio/youtube-meta.mjs, scripts/media/pack/metadata.mjs, scripts/notebook-studio/media-ledger.mjs, tests/unit/notebook-studio-media.test.mjs, tests/unit/media-ledger.test.mjs | buildMeta and youtubeArgs emit status: 'private', video_language and a comma-joined tags string, matching teaser.mjs:274-275; ledgerPath lowercases the course so GENG-300 and geng-300 load the same ledger; the teaser path and the saved ledger files are unchanged; tests assert the new field names and both course cases, and the existing notebook-studio-media and media-ledger tests pass; a comment cites 2026-W50 M2 and the 2026-12-09 C3 and C4 and 2026-11-28 C8 digests; scripts/heavy.sh npx vitest run tests/unit/notebook-studio-media.test.mjs tests/unit/media-ledger.test.mjs passes | low |

The survey's spec and plan follow (they are on the survey branch `crew/maint-2026-w50-survey` and reach main with the next hourly batch):

# Maintenance spec, 2026-W50

Survey window: 2026-12-05 to 2026-12-13 (origin/main at `12c977f34`, 2026-12-13 02:47 +0500).
Inputs: `git log --since=2026-12-05` on origin/main (741 commits, 460 non-merge, 38 non-merge in
`scripts/`), the 2026-W49 survey (`specs/maintenance/2026-W49/`), `specs/intelligence/daily/
2026-12-08.md` to `2026-12-12.md` (the only digests written since 2026-12-05; 12-03 to 12-07 are
missing), `specs/intelligence/registry.md` (I-0001 to I-0051), the crew board (`~/.crew/mega-book/
board.json`, 2399 jobs), `health.json`, `cron.log`, and the standing checks in
`.claude/skills/weekly-maintenance/references/survey-checklist.md`.

A reading caution: the crew landed several fixes between the last digest (12-12) and this survey
(12-13), so four digest candidates are already closed and are recorded under "Not acted on" rather
than promoted: the pack and studio hold requeues (`fc9518e9e`, `da7791e51`, `38b4f37ba`,
`2d6dab343`, all 2026-12-12) and the Kaggle CPU encode that removes the OOM cause
(`6fed6a93d`, D-2026-0110, 2026-12-12).

## Findings

### F1. All six W49 tasks merged on 2026-12-07; the registry still lists I-0047 to I-0051 as proposed
- **Evidence:** PR #1047 (M2) merged 2026-12-07 07:08:16 +0500, #1048 (M1) 07:11:03, #1049 (M3)
  07:15:00, #1050 (M4) 07:18:39, #1051 (M5) 07:21:15 and #1053 (D1) 07:22:19. The code is live:
  `scripts/crew/workers.mjs:215-219` (the `claude_crew` fallback on `intel_distill`, `maint_adr`
  and `maint_skill`), `scripts/crew/intel.mjs:62` (`historyEntry`), `scripts/media/nlm-health.mjs`,
  `scripts/crew/workers.mjs:363-370` (`resetMinutes` now calls `datedResetMinutes`), and
  `scripts/render-inspect.mjs` (`probeFigures`). The distill resumed: board jobs
  `intel-2026-12-08-distill` to `intel-2026-12-12-distill` are all `merged`.
  `specs/intelligence/registry.md` rows I-0047 to I-0051 still read `proposed` with an empty
  **Adopted** slot. `npm run check:docs-sync` passes.
- **Why it matters:** the harvest measures only `adopted` rows, so five live fixes are unmeasured.

### F2. The planner plans `repair_en` from a G3 report whose bound inputs are already stale
- **Evidence:** `scripts/crew/review-facts.mjs:56-57` returns `[]` unless
  `report.disposition === 'pass'`, and `scripts/crew/planner.mjs:73,77` plans `repair_en` for any
  unrepaired `revise`; `passStale` (`:153`) and `awaitingG3` (`:168`) treat only a `pass` as stale.
  A `revise` whose unit files changed after the report was written therefore sends a repair job
  after findings a later commit may already have fixed. Digests 2026-12-08 C3 (11 handoffs across
  eight courses), 2026-11-24 C4 and 2026-11-29 C2; the desk side is 2026-12-11 C8. Named handoffs:
  `gent-401-u01-u04-u05-u06-u07-repair_en-r1`, `geng-301-u04-repair_en-r1`,
  `gqur-301-u15-repair_en-r1`, `efpc-411-u03-repair_en-r1`, `efpg-402-u07-repair_en-r1`,
  `gcce-400-u05-repair_en-r1`, `gent-401-u07-repair_en-r1-conflict1`.
- **Why it matters:** the repair job re-verifies findings the current bytes already resolved, then
  appends a tracker row and a PHR. The loop has recurred for three weeks.

### F3. The Studio upload metadata uses the wrong MCP field names, so every upload needs a paid repair
- **Evidence:** `scripts/notebook-studio/youtube-meta.mjs:64-65` emits a `tags` array,
  `default_language` and `privacy_status`; the teaser path already uses the youtube-uploader's real
  names at `scripts/notebook-studio/teaser.mjs:274-275` (`tags.join(',')`, `video_language`,
  `status`). `scripts/media/pack/metadata.mjs:135,141` emits the same wrong names for pack uploads.
  Digests 2026-12-09 C3 and 2026-11-28 C8; the GENG-300 r2 PHR says it "recurred on every upload";
  each repair costs 50 quota units against a daily cap. `health.json` shows codex cooling to
  2026-12-18 and qwen to 2026-12-30, so quota is scarce.
- **Why it matters:** a wrong field name is rewritten by a paid `yt-describe` call on every item.

### F4. `media-ledger.mjs` returns an empty ledger for an uppercase course code
- **Evidence:** `scripts/notebook-studio/media-ledger.mjs:51-56` builds
  `specs/studio/<course>/media-unit-NN.json` from the argument unchanged and `loadLedger` returns an
  empty item list when the path does not exist. Every studio brief passes the uppercase course
  (`scripts/crew/media.mjs:350`), so `status GENG-300 1` and `sheet GENG-300 1` return `[]`.
  Digests 2026-12-09 C4 (efmp-301 u4 and geng-300 u1). This is the inverse of I-0032 (adopted
  2026-11-22), which made `prepare-gate-evidence` accept a lowercase course.
- **Why it matters:** a worker can read a healthy unit as empty and redo work.

### F5. The harvester collapses findings whose label ends in a period or carries a parenthetical
- **Evidence:** `scripts/crew/intel.mjs:135` (`FINDING_LABEL`) strips a label only before a colon;
  `findingClause` (`:138-142`) then returns the label alone when nothing follows. The 2026-12-10
  reports write `ASSESSMENT. `, `SOURCES. ` and `ASSESSMENT (production data, not MDX). `, so
  `SOURCES` (under the 8-character minimum in `signal`) is dropped and 17 open findings never reach
  a cluster. Digests 2026-12-11 C5 (31 of the brief's review signals carry only a label) and
  2026-12-12 (recurrence raised). I-0028 and I-0023 (adopted) are not holding for these forms.
- **Why it matters:** the weekly survey's own input loses findings, and the digest counts are wrong.

### F6. The local answer-key scan misses `static/studio`, so a leak passes locally and only CI's built copy catches it
- **Evidence:** `scripts/check-no-answer-keys.mjs:27` sets `TARGETS` to `CONTENT_ROOTS` plus
  `i18n`, `build` and `specs/content`; `static/studio` is absent, and `SCAN_EXT` (`:54`) excludes
  `.svg`. A study guide placed under `static/studio/...` passes `npm run check:content` locally;
  only after a build does it land in `build/studio/...` and CI's post-build run
  (`.github/workflows/ci.yml:240`) catch it. PR #1076 failed the build job on exact

Follow `.claude/skills/weekly-maintenance/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The files this task names (scripts/notebook-studio/youtube-meta.mjs, scripts/media/pack/metadata.mjs, scripts/notebook-studio/media-ledger.mjs, tests/unit/notebook-studio-media.test.mjs, tests/unit/media-ledger.test.mjs) and what must change with them to stay consistent: callers, tests and docs. Nothing else.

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

Emitted the youtube-uploader MCP's real field names (`status`, `video_language`, comma-joined `tags`) in `buildMeta`/`youtubeArgs` and lowercased the ledger course in `ledgerPath`, with tests updated and all gates green.

## Outcome

- Impact: maint_refactor for MAINT Unit 503 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 5 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Emitted the youtube-uploader MCP's real field names (`status`, `video_language`, comma-joined `tags`) in `buildMeta`/`youtubeArgs` and lowercased the ledger course in `ledgerPath`, with tests updated and all gates green.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - `.claude/skills/studio-media/SKILL.md:44`, `.claude/skills/media-studio/SKILL.md:47,156` and the `scripts/crew/media.mjs` brief strings (:317, :350, :399) still tell workers to pass `privacy_status`; they are now stale against the MCP's real `status` field and were left alone as protected paths outside this task.
  - the plan said `tags.join(', ')` (space), but the acceptance says match `teaser.mjs:274-275`, which uses `join(',')`; the implementation and tests follow the teaser exactly.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
