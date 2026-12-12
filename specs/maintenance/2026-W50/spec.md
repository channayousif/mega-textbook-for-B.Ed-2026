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
  (`.github/workflows/ci.yml:240`) catch it. PR #1076 failed the build job on exactly this
  (digest 2026-12-10 C2). A grep of `static/studio` today finds 0 files carrying the forbidden
  phrases, so adding it will not fail main.
- **Why it matters:** an answer key can reach a published study guide with the local gate green.

### F7. ADR-0031's status line does not record ADR-0040's amendment, and its register row's Links cell is "None"
- **Evidence:** `history/adr/0031-video-studio-sub-project.md:5-6` has no amendment in its status;
  `history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md:8-11` amends ADR-0031 so its
  Remotion project and Kaggle render job also serve pack compositions. `history/adr/README.md:75`
  (row 0031) says "None" in Links while row 0040 says "amends 0031, 0037". Carried from W48 F10 and
  W49 F7. The rest of the register is clean: 40 ADR files, 40 rows, 131 links, 0 broken.
- **Why it matters:** a reader opening ADR-0031 sees no hint that ADR-0040 moves new video work to
  content packs.

### F8. Standing checks
- **Crew tests:** `node --test tests/crew/*.test.mjs`: 343 pass, 0 fail (W49: 255).
- **Growth:** net growth in `scripts/` since 2026-12-05 is led by `scripts/social/crossposts.mjs`
  (+257, new), `scripts/media/playlists.mjs` (+184), `scripts/media/youtube.mjs` (+171),
  `scripts/media/kaggle-encode.mjs` (+170, new), `scripts/crew/doctor.mjs` (+152) and
  `scripts/crew/crew.mjs` (+145, now 2,304 lines). Functions over 80 lines in `crew.mjs`:
  `handleCommand` (102, `:1801`), `managePrs` (87, `:1657`), `launchQueued` (81, `:944`). The
  week's growth is Feature 038 media and Feature 040 process automation, which carry tests
  (`tests/crew/media-*.test.mjs`, `gate-ramp.test.mjs`, `metrics.test.mjs`, `idle.test.mjs`).
- **Red jobs:** 0 `gate_red` on the board at survey time; 2399 jobs, 2332 `merged`, 56 `closed`,
  7 `queued`, 2 `ready`, 2 `running`.
- **PHR hygiene:** 776 PHRs added since 2026-12-05; none lacks a Handoff section. 60 duplicate
  `2026NNNN` prefixes remain in `history/prompts/general/` (`get_next_id` scans only 4-digit names;
  recurring, one day).
- **Agent reference:** `.specify/memory/agent-reference.md` "Active Technologies" still ends at 017
  and "Recent Changes" lists only 001; Features 029 to 040 and ADR-0036 to 0040 are absent (fifth
  week).
- **CI:** `.github/workflows/ci.yml:218-221` runs `npm test` and `npm run test:review`, not
  `npm run test:crew` (`package.json:42`). Eighth week; owner-only file.
- **ADR register:** 40 files, 40 rows, 131 links, 0 broken. ADR-0031's status line still does not
  record ADR-0040's amendment (F7).
- **Ruling citations:** `node scripts/check-ruling-citations.mjs` reports 4 `amended` findings:
  `.claude/skills/generate-figures/SKILL.md:190` (D-2026-0085 amended by D-2026-0094),
  `.claude/skills/media-studio/SKILL.md:116` (D-2026-0100 amended by D-2026-0101),
  `.claude/skills/studio-teaser/SKILL.md:4` (D-2026-0082 amended by D-2026-0085 and D-2026-0104)
  and `:31` (D-2026-0083 amended by D-2026-0104). The `studio-teaser:31` text presents D-2026-0083
  (Urdu-only teasers) as binding without noting D-2026-0104's reversal for new work.
- **Backlog and gaps:** not re-audited this week.

### Not acted on this week (owner territory, already fixed, or one day)
- **Already fixed between the last digest and the survey:** the pack and studio hold requeues
  (`fc9518e9e`, `da7791e51`, `38b4f37ba`, `2d6dab343`, 2026-12-12) address the 2026-12-11 C3 and
  2026-12-10 C1 hold-stop half; `6fed6a93d` (D-2026-0110) moves long encodes to Kaggle CPU and so
  removes the known cause of the 2026-12-10 C5 / 2026-12-11 C1 OOM kills.
- **The PHR-only detector still rejects a no-op merge fix** (2026-12-09 C1, 2026-12-10 C1,
  `scripts/crew/checks.mjs:16-20` requires `!mainInStart`). The media-hold half is addressed; the
  merge-fix half needs a owner decision on weakening I-0041. Recheck next week.
- **The live self-check renders raw markdown asterisks** (2026-12-12 C1, 4 of 4 GUHQ-301 units;
  `scripts/quiz/import-assessment-mcq.mjs:47-54` copies stems and options verbatim). The code half
  is small, but the live rows need the owner-run re-import, so propose the two together.
- **The live quiz serves the pre-repair bank** (2026-12-11 C2): no deploy or CI step re-runs
  `import-assessment-mcq.mjs --apply`; the owner runs it.
- **A weak first G3 spends the cycle** (2026-12-11 C6): qwen's first pass missed faults claude found
  in the same text; ADR-0019 stops at two cycles, so four GUHQ-301 units wait on the owner.
- **The media ledger does not notice videos that are already public** (2026-12-11 C7, 2026-12-12
  recurrence): publish jobs re-publish them and date them late.
- **The shared social ledger is a batch-conflict file with no resolver** (2026-12-12 C5, 2
  conflicts): `RESOLVABLE_CONFLICT_PATHS` (`scripts/crew/batch.mjs:88`) omits
  `specs/social/updates.json`.
- **Admin inline links fail axe `link-in-text-block`** (2026-12-10 C4, 3 cifix jobs): Infima sets
  `--ifm-link-decoration: none`, so each new inline link needs its own underline style; one global
  rule in `src/css/custom.css` would cover future links.
- **The Studio report cleaner drops fenced content and misses inline answer-key phrases**
  (2026-12-10 C3, `scripts/notebook-studio/postprocess-report.mjs:15-52`).
- **Skill candidates:** teaser QG0 cannot see disconnected shots (2026-12-12 C2, 3 owner rejections);
  assessment items reuse passages the topics already work through (2026-12-12 C3, 3 of 4 units);
  figure alt text names a table but omits its content (2026-12-12 C4, 3 findings in 2 units); the 4
  amended ruling citations (F8).
- **Owner territory carried from earlier weeks:** course overviews introduce only Unit 1;
  `glossary.json` makes content PRs run RLS and e2e (owner-only `ci.yml` classifier); an MCQ
  key-spread gate and `check-bloom-bands` skipping 7 courses; Constitution currency in the review
  skill; `tick.sh` leaves conflict markers when the control checkout cannot merge main; 61
  git-ignored flashcard decks still tracked; `parseOverview` accepts one heading; desk inheritance
  carries `resolved: false` forward; MCP startup warnings flood the harvest; qwen's per-turn
  tool-call cap; the deck builder's missing headword warning; a crew PR diff-from-base rule; a
  brief-mandated NLM auth stop scored as a failure.
- **ADR suggestions:** the review-cycle re-authorisation protocol and the G3/G5 signing runner
  (carried from W46), plus holding reviews for the deploy if the owner wants it recorded beyond the
  planner.

## Goals for this week

- **G1.** The registry records W49's adoptions and this week's proposals (F1).
- **G2.** A stale report's unit changes stop sending `repair_en` after already-fixed findings (F2).
- **G3.** The Studio upload payloads use the MCP's real field names and the ledger accepts the
  brief's course case (F3, F4).
- **G4.** The harvester keeps a finding whose label ends in a period or carries a parenthetical (F5).
- **G5.** The local answer-key scan covers `static/studio` (F6).
- **G6.** ADR-0031 records ADR-0040's amendment and the register back-links it (F7).
