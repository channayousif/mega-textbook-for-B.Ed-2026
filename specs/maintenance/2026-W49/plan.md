# Maintenance plan, 2026-W49

One approach per goal in `spec.md`. M1 to M5 touch `scripts/` (protected), so those PRs go to the owner.
D1 (`specs/intelligence/registry.md`) is the only task that may merge on green CI and a passing review.

**Registry ownership.** As in W44 to W48, only D1 edits `specs/intelligence/registry.md`, with the IDs fixed
in `intelligence.md` (I-0047 to I-0051). Code tasks cite their task ID (`2026-W49 Mn`) and the digest or
cron-log dates in comments. No task edits a file the review evidence binds
(`scripts/lib/review-evidence.mjs:208-238` and the scripts `reviewScripts` walks from
`REVIEW_ENTRY_SCRIPTS`): not the review-unit skill, not a gate script, not `scripts/lib/`. `render-inspect.mjs`,
`nlm-health.mjs` and `workers.mjs` are not in that set (checked).

**Shared files.** M1 and M4 both change `scripts/crew/workers.mjs`: M1 the `STAGES.intel_distill` chain,
M4 `resetMinutes`. The hunks do not overlap and each keeps its own test file. M2 changes three files
(`intel.mjs`, `crew.mjs`, `resume.mjs`) around one helper.

## G1: the registry matches what shipped (D1, risk low)

- `specs/intelligence/registry.md`: set I-0038 to I-0042 to `adopted`, slot `2026-11-30-00` (PRs #970, #971
  and #972 merged 13:56 to 14:02 PKT on 2026-11-29; the 12:00 harvest preceded them, so the first harvest
  after is 00:00 on 11-30). Set I-0043 to I-0046 to `adopted`, slot `2026-11-30-12` (PRs #982, #983 and
  #985 merged 10:24 to 10:27 PKT on 2026-11-30, before the 12:00 harvest). Add I-0047 to I-0051 as
  `proposed`, exactly as `intelligence.md` lists them. Change no other row.
- Must not break `npm run check:docs-sync`. No em dash.

## G2: the distill can launch on `claude_crew` (M1, risk medium)

- In `scripts/crew/workers.mjs`, append `claude_crew` to the end of `STAGES.intel_distill.chain` (and, for
  the same reason, to `maint_adr` and `maint_skill`, which also return `null` today). The comment at
  `:193` says the distill leads with agy and codex so it does not spend the Claude quota the weekly survey
  needs; keep that order and add `claude_crew` only as the last resort, so the change is a fallback, not a
  reroute. This revisits the W45 M1 exclusion of `claude_crew`; the plan records why (agy retired
  2026-12-06, claude held, codex and qwen cooling, the distill unlaunchable for six days).
- Update `tests/crew/worker-chains.test.mjs`: the exact-chain assertion gains `claude_crew` for the three
  stages, and a new test asserts `pickWorker('intel_distill', ...)` returns `claude_crew` when every
  earlier chain worker is `down` or `cooling` and `claude_crew` is `ok`. The "every chain names only known
  workers" and "agy2 follows agy" tests must still pass.
- Medium because it changes a deliberate quota decision. Why it is safe: `claude_crew` is last, so a
  healthy agy/codex/qwen still wins; the distill is a short daily job; the weekly survey's own chain
  already ends with `claude_crew`.
- Must not break: the `stage-order.test.mjs` "every stage has a launch position" test, the review-family
  exclusion rules (`reviewOf`), `pickWorker`'s cooling and concurrency checks.

## G3: a non-string history entry cannot stop the harvest (M2, risk medium)

- Add a small pure helper in `scripts/crew/intel.mjs`, for example
  `export const histText = (h) => (typeof h === 'string' ? h : '');`, and use it at `boardSignals`
  (`:58-59`), `status` (`scripts/crew/crew.mjs:1880`), `digest` (`:1891`), `crew.mjs:1839` and
  `resume.mjs:12`. A non-string entry then reads as empty and is skipped by the failure regex, exactly as a
  blank line is. Do not coerce objects with `String(h)`: an `Error` stringifies to `Error: failed` and
  would become a false signal.
- Tests in `tests/crew/intel.test.mjs` and `tests/crew/resume.test.mjs`: a job whose `history` holds a
  number, an `Error` and an object does not throw in `boardSignals` or `resumeHere`, and the string entries
  are still harvested. Every existing intel and resume test passes unchanged.
- Medium because three crew files change. Why it is safe: the helper is total, the failure regex and the
  handoff filter are unchanged, and the board is clean today so no live signal changes.
- Must not break: `feedbackHead`, `logSignals`, `cronSignals`, `phrSignals`, `reviewSignals`,
  `distillDigest`, the `digest()` recent-jobs line, `BOARD.md` rendering.

## G4: nlm-health reuses the persistent tunnel (M3, risk low)

- In `scripts/media/nlm-health.mjs` (`refresh`, `:57-70`), when `p.tunnel` is set, probe whether something
  already listens on the local port and forwards to the same target (for example `ss -ltn` or a
  `127.0.0.1:18803` connect test); if it does, treat the tunnel as present and continue to `nlm login`
  instead of opening a second one. Alternatively, treat `Address already in use` from ssh as success when
  the existing forward matches `p.tunnel`. Do not kill a tunnel the script did not open.
- Tests in `tests/unit/media-health-transcribe.test.mjs` (vitest, through `scripts/heavy.sh`): a fake
  `run` that reports the port already bound makes `refresh` still call `nlm login` and return its result;
  a genuinely failed tunnel still returns the failure text. The existing `probe`/`checkAll`/`due` tests
  pass unchanged.
- Must not break: `HEALTH_FILE` shape, the once-a-day owner notify, the `--if-due` and `--no-refresh`
  flags, the first profile's refresh.

## G5: `resetMinutes` parses dated resets (M4, risk low)

- In `scripts/crew/workers.mjs` (`resetMinutes`, `:271-276`), add two dated forms after the existing
  relative parse: `try again at <Mon> <D>(st|nd|rd|th), <YYYY> <h:mm> AM|PM` and
  `resets <Mon> <D>, <h>(am|pm) (Etc/GMT±N)`, converted to minutes from `Date.now()` and capped at 30
  days (21600 minutes is already the one-week cap; keep `Math.min`). A date in the past returns `null` so
  strike backoff applies.
- Tests in `tests/crew/workers.test.mjs`: the two dated forms return the expected minutes, a past date
  returns `null`, and the existing relative and clock-time cases pass unchanged.
- Must not break: `cool`'s `Math.max(COOLDOWN_MIN[...], resetMinutes(...) ?? 0)`, the `QUOTA_RE` and
  `PROVIDER_RE` detectors, `imageQuotaReset`.

## G6: render-inspect skips illustration figures (M5, risk low)

- In `scripts/render-inspect.mjs`, export a pure helper next to `unitFigures()` (`:107`), for example
  `export const probeFigures = (figures) => figures.filter((f) => f.kind !== 'illustration');`, and use
  it for the Section D loop (`:306`). An illustration has no `.svg` text geometry to measure; its `.webp`
  is already checked by section A. Do not change sections A to C, the `--base` rule or the defect text.
- A test (a new `tests/crew/render-inspect.test.mjs` or a unit test) asserts the helper keeps a `diagram`
  and drops an `illustration`, and that an empty list is empty. If the script's top-level run makes a test
  hard, export the helper only and test that.
- Must not break: the CLI flags, `unitRoute`, `unitPages`, the A4 print section, the `defect` counters, the
  exit code for real defects.

## Deferred to the owner or next week (no task)

- Course overview refresh, the `glossary.json` CI classifier, a key-spread gate and the bloom-band
  defaults, constitution currency in the review skill, the ADR-0031 back-link (next `maint_adr`), the
  distill chain's quota trade-off if the owner prefers a manual launch, the desk `resolved` gap, the MCP
  warning filter, `parseOverview`, `tick.sh` merge abort, untracking the flashcard decks: see `spec.md`,
  "Not acted on".
