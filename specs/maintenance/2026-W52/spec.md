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

### F6. A NotebookLM login failure inside a worker never holds the notebook lane

- **Evidence:** `laneHealthy` (`scripts/media/nlm-health.mjs:46-57`) reads only the last scheduled
  `nlm-health.mjs` run, which had passed. `reapOne` (`scripts/crew/crew.mjs:1314`) matches worker
  provider and quota text but not a worker that reports an expired `nlm` login. So
  `geng-300-u01-studio_media-r3` took three attempts, the last launched on 2026-12-26 at 15:03 PKT, and
  failed all three instead of holding the lane; `efmp-301-u01-studio_media-r1` lost four attempts
  across the 2026-12-23 and 2026-12-25 cycles before it succeeded on 2026-12-26. Digest
  2026-12-24 C2.
- **Why it matters:** the media lane stays open to jobs that can only stop and ask the owner to run
  `nlm login`, and every such launch spends an attempt. I-0058 made holds print a machine-readable
  line, but this stop does not go through a hold.

### F7. Standing checks

- **Crew tests:** `node --test tests/crew/*.test.mjs`: 388 pass, 0 fail (W51: 356).
- **Content gates:** `npm run check:content`: 14 of 14 pass. `npm run check:docs-sync` passes.
- **Skills:** `node scripts/ops/skill-stocktake.mjs --check`: 0 broken references; 5 known in the
  parked video-studio pipeline. The full stocktake ran in #1348 on 2026-12-26, so the monthly
  stocktake is current.
- **Ruling citations:** `node scripts/check-ruling-citations.mjs`: 0 findings (W51: 4 amended). The
  `studio-teaser` D-2026-0083 line was corrected.
- **ADR register:** 40 files, 133 links, none broken. ADR-0002 carries its 2026-12-24 Pagefind
  amendment and the register row records it; no ADR task is needed this week.
- **PHR hygiene:** 194 PHRs added, none missing a Handoff section. 69 duplicate numeric prefixes in
  `history/prompts/general/` (W51: 64).
- **Board:** 2746 jobs, 4 `gate_red`, 6 `queued`, 2 `running`. The four red rows are
  `maint-2026-w51-m2`, `batch-20261225-1117` and `batch-20261225-1117-cifix1` (F2 and F3) and
  `geng-300-u01-studio_media-r3` (F6).
- **Growth:** `scripts/crew/crew.mjs` is 2338 lines (+25). The biggest new module is
  `scripts/media/lecture/edit.mjs` (301 lines). Functions over 80 lines: `plan` 84,
  `launchQueued` 92, `managePrs` 95, `tick` 98, `handleCommand` 106 (`crew.mjs`); `denyArgs` 97,
  `opencodeCmd` 127 (`workers.mjs`); `mergeTrackerRows` 92 (`batch.mjs`); `applyExternal` 121
  (`decisions-sync.mjs`); `boardSignals` 164 (`intel.mjs`); `main` 307 (`render-inspect.mjs`).
- **Dead code and duplication:** every new `src/lib` module is imported (`pagefindSearch`,
  `lectureStudio`, `structuredData`, `webVitals`, `linkPrefetch`, `seoTitle`, `selfCheckGuide`,
  `authCopy`, `contact`). No new copy of a helper was found. The year-only `citedKeysFor` gap
  (`scripts/lib/review-evidence.mjs:348`) remains, but that script is a bound review input, so it
  waits for the owner's next standard change.
- **CI:** `.github/workflows/ci.yml` still does not run `npm run test:crew` (ninth week; owner-only
  file).
- **Docs drift:** `.specify/memory/agent-reference.md:231-300` still lists
  `@easyops-cn/docusaurus-search-local`, which was removed for Pagefind, and stops at the early
  features (seventh week).

### F8. Recurring signals left for a later week

- **Generated flashcards are tracked although git-ignored:** 61 files under
  `static/studio/flashcards/` are tracked against `.gitignore:152`, so every slides and flashcards
  worker regenerates and restores them (`scripts/crew/crew.mjs:1534`; digests 2026-12-23 C2,
  2026-12-24 C5, 2026-12-25 C5).
- **`repair_en` misses the same fact in a figure:** the GPKS-402 U2 repair fixed the 1875 school
  and 1877 college in the prose, MCQs and one figure, but `fig-U2-2` kept the old date
  (`scripts/crew/crew.mjs:719`; digests 2026-12-24 C7 and 2026-12-25 C6).
- **Flashcard decks have no CLI validator or Urdu-term check:** `validateDeck`
  (`scripts/build-studio-index.mjs:142-154`) is not reachable from the CLI and does not check the
  topic MDX (digests 2026-12-23 C4, 2026-12-24 C6, 2026-12-25 C8).
- **Bare URLs in Further reading:** `.claude/skills/author-unit/SKILL.md:158` still allows a bare
  link (digests 2026-12-19 C4 and 2026-12-20 C5).
- **Gemini `Helium` and the video attestation dialog:** `pickModel`
  (`scripts/media/producers/gemini-web.mjs:92`) matches only Hydrogen, Neon and Carbon, and
  `geminiTask` does not detect the attestation dialog (digests 2026-12-23 C3 and 2026-12-24 C8).
- **Stale `-cifix` and `teaser_script` jobs after resolution:** the upstream half of F3; digest
  2026-12-25 C4.
- **gflow `new-project` selector drift and a journalled credit:** an owner ops item on `davinci`
  plus a script change (digest 2026-12-22 C1).
- **External `career` decisions-sync wedges on unmerged files:** the apply script is on the host,
  not in this repository (digests 2026-12-23 C1, 2026-12-24 C3, 2026-12-25 C2).
- **Social card line starting with a Latin word:** `checkDraft`
  (`scripts/social/updates.mjs:247-267`) does not check the first strong character (digest
  2026-12-25 C7).
- **Duplicate PHR numeric prefixes:** 69, up from 64 (F7).

## Goals for this week

- **G1.** The registry records the six W51 adoptions and this week's five proposals (F1).
- **G2.** `opencode_subq` launches on a live model, and a retired-model refusal cools the worker
  and refunds the attempt (F4).
- **G3.** The harvest keeps the text of findings labelled `N<n>`, parenthetical `F<n>` and
  `LATEST REPORT` (F5).
- **G4.** `gate_red` and merged jobs give their worktrees back, so dead folders do not hold
  launches (F2).
- **G5.** A CI-fix job never outlives its PR, and a merged PR's job stops reading `gate_red` (F3).
- **G6.** An expired NotebookLM login holds the notebook lane and costs no attempt (F6).
