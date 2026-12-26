---
id: crew-maint-2026-w52-m1-revise1
title: crew maint revise1 M1 PROVIDER_RE spelling
stage: misc
date: 2026-12-27
surface: agent
model: claude_crew
feature: crew-maintenance
branch: crew/maint-2026-w52-m1
user: crew
command: crew maint_refactor
labels: ["crew", "claude_crew", "maint_refactor"]
links:
  spec: specs/maintenance/2026-W52/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - scripts/crew/workers.mjs
 - tests/crew/worker-chains.test.mjs
tests:
 - node --test tests/crew/*.test.mjs
 - npm run check:content
---

## Prompt

# Crew job maint-2026-w52-m1-revise1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/maint-2026-w52-m1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
An independent reviewer (agy2, google) asked for changes to maintenance PR #1351:

PROVIDER_RE in scripts/crew/workers.mjs misspells ProviderModelNotFoundError as providermodelfounderror and tests/crew/worker-chains.test.mjs masks it by pairing both phrases in one fixture.
Fix `providermodelfounderror` to `providermodelnotfounderror` in `PROVIDER_RE` at scripts/crew/workers.mjs:312 and add a `limitHit` test case in tests/crew/worker-chains.test.mjs that passes `ProviderModelNotFoundError` without `Model not found:`.

Make exactly those changes and nothing else, within the original task:

Do maintenance task M1 of 2026-W52 (weekly-maintenance skill, the section for area "code").

| ID | Area | Title | Files | Acceptance | Risk |
|---|---|---|---|---|---|
| M1 | code | Replace the retired opencode_subq model and cool a retired-model refusal | scripts/crew/workers.mjs, tests/crew/worker-chains.test.mjs | OPENCODE_SUBQ_MODEL defaults to opencode/hy4-flash-free, which is in OPENCODE_ALLOWED, and the retired subq-savant-1.4-free id is gone from both; PROVIDER_RE matches ProviderModelNotFoundError and Model not found:; limitHit returns provider true and refunds for a fixture tail carrying either phrase, while a run that exited 0 with its own CREW-SUMMARY and quotes the phrase still does not count; tests cover both error forms and the passing-run case; env overrides, QUOTA_RE precedence and the opencode stage chains are unchanged; a comment cites 2026-W52 M1 and the 2026-12-25 C1 digest; node --test tests/crew/*.test.mjs passes with 0 failures | low |

The survey's spec and plan follow (they are on the survey branch `crew/maint-2026-w52-survey` and reach main with the next hourly batch):

# Maintenance spec, 2026-W52

Survey window: 2026-12-19 to 2026-12-26 (origin/main at `844de9c33`; the survey ran on Sunday
2026-12-27, when it was due). The 2026-W51 survey covered 2026-12-12 to 2026-12-21 and every one of
its six tasks merged, so the overlap to 2026-12-21 is read only to place the new work. Inputs:
338 non-merge commits and 36 new G3 reports on origin/main since the 2026-12-18 tip `fdb9c21b`,
194 new PHRs, `specs/intelligence/daily/2026-12-19.md`, `2026-12-20.md` and `2026-12-22.md` to
`2026-12-25.md` (2026-12-21 and 2026-12-26 are missing: the distill had no worker), the registry
(I-0001 to I-0061), the board (`~/.crew/mega-book/board.json`, 2746 jobs), `cron.log`, the
skill-stocktake, the ruling-citation check, `npm run check:docs-sync`, `node --test
tests/crew/*.test.mjs`, and `references/survey-checklist.md`.

The week's shape: Lecture Studio (Feature 041, the edit engine, admin page, teleprompter and
migration 0065) landed; the site gained Pagefind search, a contact form, page-weight budgets and
accessibility sweeps; the standards batch (D-2026-0120) moved the style guide to v4.7 and the
constitution to 5.1.0 with four stricter checks; everyday Urdu (D-2026-0119) reached EFMP-301
Topic 4.1; ADR-0002 was amended for Pagefind (D-2026-0116); and the skills stocktake parked the
unfinished video-studio pipeline (#1348).

## Findings

### F1. All six W51 tasks merged and the standards batch adopted I-0056, but the registry still says proposed

- **Evidence:** PRs #1260 (M1), #1278 (M2), #1282 (M3), #1284 (M4), #1285 (M5) and #1267 (D1)
  merged between 2026-12-21 23:58 and 2026-12-24 11:14 +0500. I-0056 landed in the standards batch
  (`d8e9d7d81`, PR #1324 merged 2026-12-24 23:19): `scripts/check-no-answer-keys.mjs:29` now scans
  `static/studio`. The registry rows at `specs/intelligence/registry.md:77-82` all still say
  `proposed`, with no Adopted slot.
- **Why it matters:** the 12-hourly digest measures every adopted item's effect by registry status
  and slot. Six live fixes currently read as unbuilt, the same first-week defect W51 F1 recorded
  for the W50 batch.

### F2. Gate_red and merged worktrees still hold launches; W51 M4 does not cover them

- **Evidence:** `dropWaitingWorktrees` (`scripts/crew/crew.mjs:1400-1419`) considers only `ready`,
  `batched`, `closed`, `queued` and `blocked`; `gate_red` and `merged` are not eligible. `cleanup`
  (`:1384-1387`) returns early for a job with a `parent`, so a merged review child keeps its folder
  too. On 2026-12-27 `/home/a2ahs/crew-wt` held five such folders at 2.3 to 2.5 GB each, about
  12.2 GB: `maint-2026-w51-m2` (gate_red, PR #1278 already merged), `batch-20261225-1117` (gate_red,
  PR #1347 already merged), `geng-300-u01-studio_media-r3` (gate_red), `efmp-301-u05-review_en-r1`
  (queued) and `maint-2026-w51-m5-review2` (merged child). `df` showed 11 GB free and `cron.log`
  logged `launches held 0m (disk: 6.6 GB free, floor 8 GB); not launching` the same day.
- **Why it matters:** W51 F6 found launches held for 24 hours by idle folders and M4 (I-0061) was
  the fix. It ended the `closed`/`queued` class but not the `gate_red` and merged-child class, so
  the launch floor is reached again three days after the fix.

### F3. A CI-fix job launched for a merged PR pushes to a deleted branch until it burns every attempt

- **Evidence:** `managePrs` (`scripts/crew/crew.mjs:1693`) only watches `pr_open` jobs.
  `queueCiFixes` (`:1475-1479`) sets the parent to `gate_red` and queues a `-cifix` child. When the
  PR merges later, nothing marks the parent or closes the child. `finishSuccess` pushes with
  `--force-with-lease` (`:1243`), so the child's push fails. `maint-2026-w51-m2-cifix1` logged 20
  `! [rejected] HEAD -> crew/maint-2026-w51-m2 (stale info)` failures in `cron.log` after PR #1278
  merged on 2026-12-23 16:27 and was still `running` at attempt 3 on 2026-12-26;
  `batch-20261225-1117-cifix1` failed three times on merged PR #1347. Both parent jobs still read
  `gate_red`.
- **Why it matters:** a correct, merged PR leaves a red row and a job that can never land, and each
  failed attempt is charged to a worker. Digests 2026-12-24 C1 and 2026-12-25 C4 saw the leading
  edge of this but blamed only the flaky `rls` timeout and the stale queue.

### F4. The opencode_subq worker's model was retired and the refusal is not cooled or refunded

- **Evidence:** `OPENCODE_SUBQ_MODEL` (`scripts/crew/workers.mjs:191`) still defaults to
  `opencode/subq-savant-1.4-free`; Opencode now answers
  `ProviderModelNotFoundError: Model not found: opencode/subq-savant-1.4-free`. `PROVIDER_RE`
  (`:307`) does not match either phrase, so `limitHit` (`:325`) returns `provider: false`.
  `efmp-304-u04-slides` and `efmp-304-u05-slides` each lost an attempt to it (digest 2026-12-25 C1).
- **Why it matters:** every launch on the second opencode lane fails; the attempt is spent and the
  worker is not cooled. It is also the last `opencode_subq` route for flashcards, slides,
  social_roundup, intel_distill and maint_docs.

### F5. `FINDING_LABEL` still collapses the newest G3 label forms

- **Evidence:** `FINDING_LABEL` (`scripts/crew/intel.mjs:141`) matches `F`, `P`, `R` and `A-`
  numbers, but not `N1 sources:`, `F04 (carried, now confirmed against the originals) sources:` or
  `LATEST REPORT (b150e2a1), NOT FULLY REPAIRED:`. Digest 2026-12-25 C3 counted 19 review signals
  in 24 hours folded into `nn sources`, `latest report (<sha>), not fully repaired` and
  `fn (carried...)`; the reports are GPKS-402 U2 and U6 and GENT-401 U7. Digests 2026-12-23 C4 and
  2026-12-24 C4 repeat it. W51 deferred this as its first choice for the next survey.
- **Why it matters:** the harvest cannot group unrelated findings, so the weekly survey and the
  owner see label-only clusters instead of the defects. I-0023, I-0028 and I-0055 are adopted but
  no longer hold for these forms.

### F6. A NotebookLM login failure inside a worker never holds the notebook l

## Scope
The files this task names (scripts/crew/workers.mjs, tests/crew/worker-chains.test.mjs) and what must change with them to stay consistent: callers, tests and docs. Nothing else.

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

Fixed the misspelled PROVIDER_RE alternative `providermodelfounderror` to
`providermodelnotfounderror` at scripts/crew/workers.mjs:312, so the regex matches
`ProviderModelNotFoundError` on its own. Added a limitHit case in
tests/crew/worker-chains.test.mjs that passes `ProviderModelNotFoundError` without the
`Model not found:` clause, which the previous combined fixture had masked. No other change.

## Outcome

- ✅ Impact: the retired-model refusal is still cooled and refunded, and the class-name form
  now matches even if Opencode drops the trailing clause.
- 🧪 Tests: `node --test tests/crew/*.test.mjs` 390 pass, 0 fail; `npm run check:content` all 14
  gates pass after `npm run build:content-status`.
- 📁 Files: scripts/crew/workers.mjs (1 line), tests/crew/worker-chains.test.mjs (4 lines).
- 🔁 Next prompts: none; the review can re-check PR #1351.
- 🧠 Reflection: the reviewer was right that one fixture carrying both phrases hid the typo.

## Handoff (for CEO and agents)

- Shipped / changed: PROVIDER_RE spelling fix and the isolated limitHit regression case.
- Checked (local / CI / live, or "not checked"): local node --test and content gates pass; CI not
  checked (no push); live not checked.
- Decisions the team must respect: none beyond the existing 2026-W52 M1 change.
- Pending / next owner: the review job re-checks PR #1351.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a combined fixture masked a regex typo; keep one isolated case per
  alternative.
- Graders run and results (PASS/FAIL): node --test PASS; check:content PASS.
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): n/a
