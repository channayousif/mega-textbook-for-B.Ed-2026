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
  illustrations, so the probes 404 by construction and the script exits 1. Digests 2026-11-29 C4 and
  2026-12-01 C4 (GUHQ-301 U4/U5, EFPG-402 U8).
- **Why it matters:** a false exit 1 is recorded as a review limitation and can escalate or block a
  review whose render evidence ADR-0019 treats as bound.

### F7. Standing checks
- **Crew tests:** `node --test tests/crew/*.test.mjs`: 255 pass, 0 fail (W48: 227).
- **Growth:** `scripts/crew/crew.mjs` is 2,159 lines (W48: 2,067); `scripts/crew/*.mjs` total 5,396. Functions
  over 80 lines in it: `tick` (92), `managePrs` (91), `handleCommand` (89), `launchQueued` (83), `plan`
  (81). The week's growth is in `scripts/media/pack/*` (Feature 038), which has tests
  (`tests/crew/media-pack-*.test.mjs`).
- **Red jobs:** 0 on the board; 2 running (`maint-2026-w49-survey`, `efmp-409-u03-repair_en-r1`).
- **PHR hygiene:** 891 PHRs added since 2026-11-29; none lacks a Handoff section. 60 duplicate `2026NNNN`
  prefixes remain in `history/prompts/general/` (`get_next_id` scans only 4-digit names; one day, recorded
  again).
- **Agent reference:** `.specify/memory/agent-reference.md` "Active Technologies" still ends at 017 and
  "Recent Changes" lists only 001; Features 029 to 038 and ADR-0036 to 0040 are absent (fourth week).
- **CI:** `.github/workflows/ci.yml:218-221` runs `npm test` and `npm run test:review`, not
  `npm run test:crew` (`package.json:42`). Seventh week; owner-only file.
- **ADR register:** 40 files, 40 rows; every link checked resolves. ADR-0031's status line still does not
  record ADR-0040's amendment (W48 F10).
- **Backlog and gaps:** not re-audited this week.

### Not acted on this week (owner territory or one day)
- **Course overviews still introduce only Unit 1** (owner timing; an `overview_refresh` stage re-opens
  every unit's G2 and any accepted G3).
- **`glossary.json` makes content PRs run RLS and e2e** (2026-11-25 C3): the `content` classifier at
  `.github/workflows/ci.yml:62` omits it; CI is owner-only.
- **MCQ key spread as a gate, check-bloom-bands skipping 7 courses** (2026-11-27 C3): gate scripts are
  bound review inputs; an edit re-opens corpus G2. Owner decision.
- **Constitution currency in the review skill**: bound G3 input (F9 of W48).
- **`tick.sh` leaves conflict markers when the control checkout cannot merge main** (2026-11-25 C4,
  `scripts/crew/tick.sh:16`): one day, but it halts the crew when it happens. Recheck.
- **61 git-ignored flashcard decks are still tracked** (2026-11-28 C3, `.gitignore:152`): one day; low
  risk to untrack once it recurs.
- **`parseOverview` accepts one heading** (2026-11-24 C2, 2026-11-27 C7, 2026-12-01 C6;
  `scripts/notebook-studio/describe.mjs:53`): three days, but ADR-0040 (2026-11-28) moves new video work to
  content packs, so the teaser flow it serves is being replaced. First in line if a pack script trips it.
- **Desk inheritance carries `resolved: false` forward** (2026-11-29 C2, repeating 2026-11-24 C4;
  `scripts/lib/g3-desk.mjs`): the planner keeps scheduling `repair_en` on already-fixed content. Recheck.
- **MCP startup warnings flood the harvest** (2026-12-01 C1, 44 signals in 24 h): the owner's
  `~/.qwen/settings.json` points `vercel` at a web page; the `LOG_NOISE` filter is the crew half.
- **qwen's per-turn tool-call cap halts long studio_media turns** (2026-12-01 C5), **the deck builder does
  not warn on an absent headword** (2026-12-01 C7), **crew PR reviewers need a diff-from-base rule**
  (2026-12-01 C8), **a brief-mandated NLM auth stop is scored as a failure** (2026-11-29 C5): one day each.
- **ADR suggestions:** the review-cycle re-authorisation protocol and the G3/G5 signing runner (carried
  from W46), plus holding reviews for the deploy if the owner wants it recorded beyond the planner.

## Goals for this week

- **G1.** The registry records W48's adoptions and this week's proposals (F1).
- **G2.** The daily distill and the owner-gated maintenance stages can launch on `claude_crew` (F2).
- **G3.** A non-string board history entry cannot stop the harvest or the digest (F3).
- **G4.** nlm-health reuses the persistent media tunnel (F4).
- **G5.** `resetMinutes` parses dated provider resets (F5).
- **G6.** render-inspect skips illustration figures (F6).
