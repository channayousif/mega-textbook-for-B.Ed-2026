# Maintenance plan, 2026-W50

One approach per goal in `spec.md`. M1 to M4 touch `scripts/` (protected) and A1 touches
`history/adr/` (protected), so those PRs go to the owner. D1 (`specs/intelligence/registry.md`) is
the only task that may merge on green CI and a passing review.

**Registry ownership.** As in W44 to W49, only D1 edits `specs/intelligence/registry.md`, with the
IDs fixed in `intelligence.md` (I-0052 to I-0056). Code tasks cite their task ID (`2026-W50 Mn`) and
the digest dates in comments, not registry IDs. No task edits a file the review evidence binds
(`scripts/lib/review-evidence.mjs` and the scripts `reviewScripts` walks): not the review-unit
skill, not a gate script under `scripts/lib/`, not `scripts/lib/gates.mjs`.

**Shared files.** M1 changes `scripts/crew/review-facts.mjs` and `scripts/crew/planner.mjs`. M2
changes `scripts/notebook-studio/youtube-meta.mjs`, `scripts/media/pack/metadata.mjs` and
`scripts/notebook-studio/media-ledger.mjs`. M3 changes `scripts/crew/intel.mjs`. M4 changes
`scripts/check-no-answer-keys.mjs`. No two tasks share a file.

## G1: the registry matches what shipped (D1, risk low)

- `specs/intelligence/registry.md`: set I-0047 to I-0051 to `adopted`, slot `2026-12-07-12`. All five
  code PRs merged between 07:08:16 and 07:21:15 +0500 on 2026-12-07, and the 12:00 PKT harvest is
  the first after them (the 2026-12-08 digest reports slots `2026-12-07-00` and `2026-12-07-12`).
  Add I-0052 to I-0056 as `proposed`, exactly as `intelligence.md` lists them. Change no other row.
- Must not break `npm run check:docs-sync`. No em dash.

## G2: a stale report stops sending `repair_en` (M1, risk medium)

- `scripts/crew/review-facts.mjs` (`g3UnitChanges`, `:56-57`): drop the `pass`-only guard so the
  function returns `unitScopedChanges(report.input_manifest, inputManifest(...), unit)` for any
  report that carries an `input_manifest`. Keep the `try/catch` that reports an unbindable unit as
  unchanged.
- `scripts/crew/planner.mjs` (`stagesFor`, `:73-78`): when `unrepairedRevise` is true and
  `f.g3UnitChanges` is non-empty, plan `review_en` (a fresh report on the current bytes) instead of
  `repair_en`. A `revise` with no changes keeps the present `repair_en`. In `awaitingG3` (`:168`),
  treat a non-empty `g3UnitChanges` on any disposition as "not awaiting", the way `passStale`
  already does for a `pass`, so the desk does not offer the owner bytes the last report did not
  review.
- Tests in `tests/crew/review-facts.test.mjs` and `tests/crew/planner.test.mjs`: a `revise` with
  `g3UnitChanges` plans `review_en`; a `revise` without changes still plans `repair_en`; a
  `revise` with `g3Repaired` and a cycle left still plans `review_en`; `awaitingG3` is false for a
  non-empty `g3UnitChanges`. Every existing planner and review-facts test passes, except the one
  assertion that a bare `revise` plans `repair_en` (it stays `repair_en` because its
  `g3UnitChanges` is empty).
- Medium because it changes which stage runs for units already on main. Why it is safe: a fresh
  report is the correct response to changed bytes, `passStale` and `reReviewDue` are untouched, and
  ADR-0019's two-cycle limit is unchanged.
- Must not break: `passStale`, `reReviewDue`, the translate holds (`I-0010`, `I-0018`), the desk's
  `inputs_digest` sync, `MAX_REVIEW_CYCLES`.

## G3: the Studio payloads and ledger accept the real names and case (M2, risk low)

- `scripts/notebook-studio/youtube-meta.mjs` (`buildMeta`, `:64-65`): emit `status: 'private'`,
  `video_language: item.locale` and `tags: [...].join(', ')`, matching `teaser.mjs:274-275`.
  `scripts/media/pack/metadata.mjs` (`youtubeArgs`, `:135,141`): the same three names for both the
  longform and short payloads.
- `scripts/notebook-studio/media-ledger.mjs` (`ledgerPath`, `:51`): `String(course).toLowerCase()`;
  `loadLedger` then finds the same file for `GENG-300` and `geng-300`.
- Tests: update `tests/unit/notebook-studio-media.test.mjs` (the `privacy_status` assertion becomes
  `status`) and add a `buildMeta` assertion for the three field names; add a `media-ledger` test
  that the upper and lower case load the same ledger. Run
  `scripts/heavy.sh npx vitest run tests/unit/notebook-studio-media.test.mjs tests/unit/media-ledger.test.mjs`.
- Low risk: the teaser path already proves the field names, and every saved ledger file is already
  lowercase.
- Must not break: the teaser path, `fitDescription`, the 5000-byte limit, the ledger's `itemKey`
  and state machine.

## G4: the harvester keeps a period- or parenthetical-labelled finding (M3, risk low)

- `scripts/crew/intel.mjs` (`FINDING_LABEL`, `:135`): accept a label followed by `.` or `:` and an
  optional parenthetical or file locator, for example
  `^(?:<existing alternation>)(?:\.|:)\s+(?:\([^)]*\)\s*)?`. Keep `findingClause`'s join of the next
  clause and the existing 8-character minimum in `signal`.
- Tests in `tests/crew/intel.test.mjs`: `ASSESSMENT. `, `SOURCES. `,
  `ASSESSMENT (production data, not MDX). ` and `topic-02.mdx:` each yield the finding clause rather
  than the label alone; a message that is only a label under 8 characters is still dropped; the
  existing `F02 sources: ` and `R3, blocking, accuracy: ` forms are unchanged.
- Low risk: the helper is pure and the failure regex is unchanged.
- Must not break: `reviewSignals`, `distillDigest`, `boardSignals`, the digest's own handoff filter.

## G5: the local answer-key scan covers `static/studio` (M4, risk medium)

- `scripts/check-no-answer-keys.mjs` (`TARGETS`, `:27`): add `static/studio` to the list. Leave
  `SCAN_EXT` (`:54`) alone: figure SVGs are hand-authored and may legitimately quote the phrase, so
  scanning `.svg` needs the owner's confirmation first.
- Tests in `tests/unit/no-answer-keys.test.mjs`: a file under `static/studio` carrying a forbidden
  phrase fails the scan; the existing roots, the bounded-section exception, the review-evidence
  exclusion and the licence exception are unchanged.
- Run `scripts/heavy.sh npx vitest run tests/unit/no-answer-keys.test.mjs`.
- Medium because it extends a security gate. Why it is safe: a grep of `static/studio` today finds
  no forbidden phrase, so main stays green.
- Must not break: `BOUNDED_SRC_RE`, `BOUNDED_HTML_RE`, the `specs/content` review-evidence exclusion,
  the `style-guide.md` exclusion.

## G6: ADR-0031 records ADR-0040's amendment (A1, risk low)

- `history/adr/0031-video-studio-sub-project.md`: add an `Amended by:` line after the status recording
  that ADR-0040 amends it so the Remotion project and Kaggle render job also serve pack
  compositions. `history/adr/README.md`: set row 0031's Links cell to
  `amended by [0040](0040-content-pack-v2-supersedes-the-teaser-model.md)` and say in the media
  cluster paragraph that new video work follows ADR-0040.
- Hygiene only: no Decision, Consequences or Alternatives text changes. Every link must resolve.
- This PR goes to the owner (ADR files).
- Must not break: the register's 40 rows and 131 links; `npm run check:docs-sync`.

## Deferred to the owner or next week (no task)

- The PHR-only no-op merge fix (needs an owner decision on weakening I-0041), the self-check
  markdown importer plus the owner-run re-import, the stale quiz bank, the weak-first-G3 planner
  change, the media ledger's already-public check, the social ledger resolver, the admin-link global
  underline, the Studio report cleaner, the four amended ruling citations, the teaser QG0, the
  fresh-passage rule and the figure alt-text rule: see `spec.md`, "Not acted on".
- Course overview refresh, the `glossary.json` CI classifier, a key-spread gate, constitution
  currency in the review skill, `tick.sh` merge abort, untracking the flashcard decks, the desk
  `resolved` gap, the MCP warning filter, `parseOverview`, CI's missing `test:crew`, and the
  agent-reference staleness: owner territory or one day.
