# Intelligence decisions, 2026-W50

Read: `specs/intelligence/daily/2026-12-08.md` to `2026-12-12.md`, the only digests written since
the brief's 2026-12-05 date (12-03 to 12-07 are missing), plus the operational record (the board,
`health.json`, `cron.log`) and `specs/intelligence/registry.md` (I-0001 to I-0051). A candidate is
promoted only with recurrence on two or more days or a strong new platform defect, and only to a home
that is not a bound review input (`scripts/lib/review-evidence.mjs`). Registry changes below are made
by task D1 alone, with IDs fixed here. This survey edits nothing outside
`specs/maintenance/2026-W50/`.

A second caution: the crew landed five fixes between the last digest (12-12) and this survey
(12-13). The pack and studio hold requeues (`fc9518e9e`, `da7791e51`, `38b4f37ba`, `2d6dab343`)
closed the 2026-12-11 C3 and 2026-12-10 C1 hold-stop half, and `6fed6a93d` (D-2026-0110) moved long
encodes to Kaggle CPU, removing the known cause of the 2026-12-10 C5 / 2026-12-11 C1 OOM kills. They
are not re-proposed.

## Promoted

| Candidate (digests) | Task | Registry row D1 adds (status `proposed`) |
|---|---|---|
| The planner plans `repair_en` from a report whose unit inputs are already stale (2026-12-08 C3, 2026-12-11 C8; repeats 2026-11-24 C4 and 2026-11-29 C2) | M1 | I-0052 "Plan a fresh review when a G3 report's unit inputs changed", kind planner fix, home `scripts/crew/review-facts.mjs` (`g3UnitChanges`), `scripts/crew/planner.mjs` (`stagesFor`, `awaitingG3`), signature `the report re-states the <sha> findings against bytes <sha> already repaired, so a fresh gn run will likely re-derive the same stale findings`, evidence "2026-W50 M1; 2026-12-08 C3 (11 handoffs, eight courses), 2026-12-11 C8, 2026-11-24 C4 and 2026-11-29 C2" |
| The Studio upload metadata uses the wrong MCP field names, so every upload needs a paid repair (2026-12-09 C3; repeats 2026-11-28 C8) | M2 | I-0053 "Emit the youtube-uploader field names in Studio uploads", kind crew fix, home `scripts/notebook-studio/youtube-meta.mjs` (`buildMeta`), `scripts/media/pack/metadata.mjs` (`youtubeArgs`), signature `next experiment (smallest change to try): have <code> emit the mcp's real field names (<code>, <code>, comma-joined <code>) so the upload call needs no translat`, evidence "2026-W50 M2; 2026-12-09 C3 and 2026-11-28 C8; the GENG-300 r2 PHR says every upload; 50 quota units per repair" |
| `media-ledger.mjs` returns an empty ledger for an uppercase course code (2026-12-09 C4) | M2 | I-0054 "Normalise the media ledger's course code", kind crew fix, home `scripts/notebook-studio/media-ledger.mjs` (`ledgerPath`), signature `no <course> video playlist exists on the channel, so the three videos went up without one; <code> needs the lowercase course (<code>, uppercase returns an empty`, evidence "2026-W50 M2; 2026-12-09 C4; efmp-301 u4 and geng-300 u1; the inverse of I-0032" |
| The harvester collapses findings whose label ends in a period or carries a parenthetical (2026-12-11 C5; recurrence raised 2026-12-12) | M3 | I-0055 "Harvest findings whose label ends in a period or carries a parenthetical", kind crew fix, home `scripts/crew/intel.mjs` (`FINDING_LABEL`, `findingClause`), signature `assessment`, evidence "2026-W50 M3; 2026-12-11 C5 and 2026-12-12; 31 label-only review signals and 17 open findings dropped; I-0028 and I-0023 not holding" |
| The local answer-key scan misses `static/studio`, so a leak passes locally (2026-12-10 C2) | M4 | I-0056 "Scan static/studio in the local answer-key check", kind gate or check, home `scripts/check-no-answer-keys.mjs` (`TARGETS`), signature `ci's build job must re-run and confirm on pr #n; the local <code> does not scan <code>, so it passes even on the unfixed file, and only the built copy ci scans`, evidence "2026-W50 M4; 2026-12-10 C2; PR #1076 failed CI on a placed study guide" |

## Registry status changes (D1)

Slot is the first harvest (`00` or `12`, Asia/Karachi) after the change was live; the crew's tick
pulls main every 15 minutes. All five W49 code PRs merged between 07:08:16 and 07:21:15 +0500 on
2026-12-07, before the 12:00 harvest.

| Row | Change | Slot | Basis |
|---|---|---|---|
| I-0047 | `proposed` to `adopted` | 2026-12-07-12 | #1048 merged 2026-12-07 07:11:03 +0500 |
| I-0048 | `proposed` to `adopted` | 2026-12-07-12 | #1047 merged 2026-12-07 07:08:16 +0500 |
| I-0049 | `proposed` to `adopted` | 2026-12-07-12 | #1049 merged 2026-12-07 07:15:00 +0500 |
| I-0050 | `proposed` to `adopted` | 2026-12-07-12 | #1050 merged 2026-12-07 07:18:39 +0500 |
| I-0051 | `proposed` to `adopted` | 2026-12-07-12 | #1051 merged 2026-12-07 07:21:15 +0500 |
| I-0052 to I-0056 | new, `proposed` | | exactly as the Promoted table lists them |

## Deferred

- **The PHR-only detector still rejects a no-op merge fix** (2026-12-09 C1, 2026-12-10 C1,
  `scripts/crew/checks.mjs:16-20`): the media-hold half is closed by the 2026-12-12 requeue fixes;
  the merge-fix half weakens I-0041 and needs the owner. Recheck next week.
- **The live self-check renders raw markdown asterisks** (2026-12-12 C1, 4 of 4 GUHQ-301 units): the
  importer fix is small, but the live rows need the owner-run re-import; propose the two together.
- **The live quiz serves the pre-repair bank** (2026-12-11 C2): no deploy or CI step re-runs the
  importer; the owner runs it. Needs the service key and writes production.
- **A weak first G3 spends the cycle** (2026-12-11 C6): changing `STAGES.review_en` to hold the first
  review for the strongest independent family is an ADR-0019 planner change; the owner decides.
- **The media ledger does not notice already-public videos** (2026-12-11 C7, 2026-12-12 recurrence):
  a `studio_publish` brief change plus a live `list_videos` pre-flight; one more unit of evidence
  would help.
- **The shared social ledger is a batch-conflict file with no resolver** (2026-12-12 C5, 2
  conflicts): add `specs/social/updates.json` to `RESOLVABLE_CONFLICT_PATHS`; small, but two
  conflicts only.
- **Admin inline links fail axe `link-in-text-block`** (2026-12-10 C4, 3 cifix jobs): one global
  underline rule in `src/css/custom.css`; not proposed because `src/` is outside the maintenance
  survey's usual crew-code home and the owner may prefer the per-anchor style.
- **The Studio report cleaner drops fenced content and misses inline answer-key phrases**
  (2026-12-10 C3): one job, but a real EN/UR parity break; a content repair is also owed.
- **Skill candidates:** teaser QG0 cannot see disconnected shots (2026-12-12 C2, 3 owner rejections);
  assessment items reuse passages the topics already work through (2026-12-12 C3, 3 of 4 units);
  figure alt text names a table but omits its content (2026-12-12 C4, 3 findings in 2 units); the 4
  amended ruling citations (`generate-figures:190`, `media-studio:116`, `studio-teaser:4` and
  `:31`). The skill slot is full this week.
- **The crew slice OOM-killed six EFMP-301 jobs on 2026-12-10** (2026-12-10 C5, 2026-12-11 C1):
  D-2026-0110 moved long encodes to Kaggle CPU on 2026-12-12, which removes the known cause. Recheck
  before proposing a per-worker scope.
- **Owner territory carried:** course overviews introduce only Unit 1; `glossary.json` runs RLS and
  e2e on content PRs; an MCQ key-spread gate and `check-bloom-bands` skipping 7 courses;
  Constitution currency in the review skill; `tick.sh` leaves conflict markers on a failed merge;
  61 git-ignored flashcard decks still tracked; `parseOverview` accepts one heading; desk
  inheritance carries `resolved: false` forward; MCP startup warnings flood the harvest; qwen's
  per-turn tool-call cap; the deck builder's missing headword warning; a crew PR diff-from-base
  rule; a brief-mandated NLM auth stop scored as a failure; the agent-reference staleness (fifth
  week); CI does not run `npm run test:crew` (eighth week).
- **ADR suggestions:** the review-cycle re-authorisation protocol and the G3/G5 signing runner
  (carried from W46), plus holding reviews for the deploy if the owner wants it recorded beyond the
  planner.

## Rejected

- **The pack and studio hold requeues** (2026-12-11 C3, 2026-12-10 C1): fixed on 2026-12-12
  (`fc9518e9e`, `da7791e51`, `38b4f37ba`, `2d6dab343`); no task.
- **The crew-slice OOM kills** (2026-12-10 C5, 2026-12-11 C1): the known cause is fixed by
  `6fed6a93d` (D-2026-0110); recheck.
- **`decisions-fast failed`** (2026-12-11): a false alarm fixed by `838d11ca7` (PR #1085).
- **Owner gates and pacing holds** (the script-approval gate, `youtube.upload` 4/4 and one-per-hour,
  `nlm.studio` caps, the six-item owner spot-check, `studio_publish` approval): normal Media Studio
  state; the planner already withholds a pack whose first open stage is `waiting-owner`.
- **Unit-specific findings** (GUHQ-301 verse wording, grammar, ERQs, Bloom labels and `fig-U2-*`;
  GENG-300's collocation line; EFMP-302's study-guide parity; EFMP-409/EFPC-411/EFPG-402 content):
  repair-cycle and owner-ruling matters, not a systemic cause.
- **The GENG-300 video-playlist gap and the t1 items already PUBLIC while the ledger is `qa3-pass`**:
  channel state the owner controls; the missing `crew approve-studio` is an approval, not a code
  defect.
- **The invented "abbreviation" mistake in the first GENG-300 pack script draft:** self-corrected
  before commit; the brief already requires every claim to trace to the page.
- **The mid-task `system_info` block asking for `SUPABASE_SERVICE_ROLE_KEY`:** the worker treated it
  as untrusted and printed nothing; AGENTS.md already forbids secrets in logs.
- **Owner approval pending** (efmp-408-ur, efmp-409-ur, efpc-411-ur): the FR-012 gate working as
  designed.

## Effects of adopted items

- **I-0047** (distill and owner-gated stages fall back to `claude_crew`): the distill resumed;
  board jobs `intel-2026-12-08-distill` to `intel-2026-12-12-distill` are all `merged`. Worked.
- **I-0048** (coerce a non-string board history entry): the 2026-12-10 digest reports 0 `slice`
  signals. Worked for its three named consumers; `reap` at `scripts/crew/crew.mjs:1262` still slices
  raw (2026-12-08 C1), so the measurement is inflated by `cronSignals` re-reading `cron.log`.
- **I-0049** (reuse the media tunnel in nlm-health): the 2026-12-09 digest records the gnas-301 r4
  refresh of both profiles through `nlm-health.mjs`, the 2026-12-10 digest the EFMP-302 r6 refresh,
  and 2026-12-12 has no `nlm second` signal. Worked.
- **I-0050** (parse dated provider resets): `resetMinutes` now calls `datedResetMinutes`
  (`scripts/crew/workers.mjs:363-370`), but `health.json` still shows codex at 46 strikes cooling to
  2026-12-18 and qwen to 2026-12-30, both hand-pinned. Too early to measure; recheck.
- **I-0051** (skip illustration figures in render-inspect): the 2026-12-10 digest reports 0
  render-inspect handoffs and the 2026-12-12 digest reports exits 0 with no WebP false positives.
  Worked.
- **I-0038** (hold G3/G5 until the deploy includes the unit): 2026-12-11 reports none of the four
  reviews blocked by deploy lag. Holding for reviews; the repair and translate half (2026-12-08 C7)
  is deferred.
- **I-0041** (accept a merge fix that merged main): 2026-12-08 C9, 2026-12-09 C1, 2026-12-10 C1 and
  2026-12-11 C3 keep the signature hot; the 2026-12-12 requeue fixes closed the media-hold half.
  Not fully worked; recheck.
- **I-0028 / I-0023** (harvest past labels): 2026-12-11 C5 and 2026-12-12 report label-only collapse
  on the new `ASSESSMENT. ` forms. Not holding; promoted as I-0055.
- **I-0032** (accept a lowercase course): quiet, but the inverse normalisation is still owed in
  `media-ledger.mjs`; promoted as I-0054.
- **I-0013** (cool until the provider reset): relative resets still work; the dated form is now
  parsed (I-0050 live).
- **I-0019** (harvester drops passing notices): the WhatsApp line is not a passing notice, so
  `LOG_NOISE` cannot clear it (2026-12-08 C2 and C6). Deferred.
- **I-0033 / I-0039** (CI-font SVG check): 2026-12-10 and 2026-12-12 report clean measure-figure-text
  logs. Worked.
- **I-0029 / I-0040** (G2 refresh after English edits): 0 pipeline-gate failures in the digests.
  Worked.
- **I-0007 / I-0009 / I-0011** (content-status generation): 0 signals. Worked.
- **I-0021 / I-0026 / I-0035 / I-0044** (tracker conflict merging): 2026-12-08 reports 2 exclusions
  naming `specs/content/gent-401/tasks.md`, a repair and its merge fix, not a row-key failure.
  Worked for rows.
- **I-0043** (regenerate flashcards-needed.json): no new flashcards exclusion. Worked.
- **I-0045** (author skill spreads MCQ keys): 2026-12-12 reports no clustering signal; the option-length
  cue persists as the residual half. Inconclusive.
- **I-0046** (author skill cites the Constitution's current text): no effect line yet. Too early.
- **I-0031** (image-quota PHR-only rejection): 2026-12-10 reports 0 PHR-only illustrate jobs and the
  EFMP-408 U5 illustrate job merged. Worked.
- **I-0034** (refund on a provider config or auth failure): 0 new model or auth exit-1 in the
  digests. Worked for its signature.
- **I-0018** (hold on an unrepaired escalate): 2026-12-11 reports no translate job followed the four
  escalates. Holding.
- **I-0030** (read review reports one folder below the gate directory): the desk now reads the nested
  report; resolution is still inherited without re-checking (2026-12-08 C8). Deferred.

## Retirement

- None. Every adopted row's signal is either gone with its home still needed, or still being
  measured; I-0012 and I-0015 were retired in earlier weeks.
