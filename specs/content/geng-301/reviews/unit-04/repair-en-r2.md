# Unit 4 English repair handoff (round 2)

Report addressed: `specs/content/geng-301/reviews/unit-04/G3/20261202T210304Z-g3-desk-59357fd1.json`
(disposition: revise). This is an author repair record, not an independent review or a
certification. No reviewer identity is claimed and no gate is signed.

## The report reviewed pre-repair bytes

The report's `input_manifest` pins these hashes:

| File | Report hash | Repaired by |
|---|---|---|
| `topic-01.mdx` | `e312d105ea…` | `c557821ca` (2026-11-28) |
| `topic-02.mdx` | `3547745fa7…` | `c557821ca` |
| `topic-03.mdx` | `3cb7097a6c…` | `c557821ca` |
| `unit-assessment.mdx` | `239541aadd…` | `c557821ca` |
| `figures/unit-04.md` | `9bdf0d2e79…` | already current |

Commit `c557821ca` ("fix(geng-301): apply G3 review repairs for unit 4") landed on main
before the report was generated, so most findings describe bytes the report did not read.
The G2 evidence at `G2/20261127T222455890Z-gates.json` is bound to `c557821ca`.

## Findings verified already resolved on the current bytes

1. **Blocking, sources declaration.** `sources/unit-04.md` `## Unverifiable sources` records a
   dated retrieval attempt (2026-11-28, Open Library search API, access fields quoted per key),
   the date, and owner authorisation under `D-2026-0001` (confirmed 2026-09-19, corpus-wide).
   It states the limits of the attempt and does not claim verification.
2. **Blocking, chapter-level prose.** Topics 4.1-4.3 Further reading no longer assert chapter
   numbers or chapter-level content. `grep -riE 'chapter [0-9]'` over the unit returns nothing;
   each entry is now a course-guide reading suggestion.
3. **Blocking, RRQ 9 arithmetic.** `unit-assessment.mdx:195` reads
   `**Marks (2):** 1 - goal stated; 1 - steps in order.` The components sum to 2.
4. **Advisory, figure manifest Alt.** All six schematic manifest rows now equal their carrier
   alt and the SVG `<desc>`; all ten placed figures match.
5. **Advisory, open-access mapping.** `sources/unit-04.md` carries an `## Open-access binding
   note` recording `UNESCO2022` and `openstax2021` section 11.3 as mapped readings and
   `writing2015` chapter 10 as the unit's open-access floor, bound to U4-03..U4-06.
6. **Advisory, MCQ 6.** The stem now cites a concrete instance (Government Primary School
   Mirpur, one water cooler for two hundred pupils) rather than the generalisation, and the key
   explains the concept rather than the signal phrase.

## Repair applied in this round

**Advisory, residual MCQ option-length cue.** The report measured the keyed option as uniquely
longest in items 4, 7 and 9 and tied longest in item 2. `c557821ca` rebalanced 4, 7 and 9, and
the current bytes confirm none of those three still cues. Item 2 still tied: the key
`C) Process analysis` and the distractor `B) Cause and effect` were both 16 characters.

`unit-assessment.mdx` item 2 option B now reads `Causes and effects` (18 characters). The key
stays C, the option still names the same expository type, and no other option changed. A
re-measurement of all ten items shows no item whose key is the longest or tied-longest option.

## Not repaired, by design

- **Frozen content-spec divergence.** `content-spec.md` is `status: approved`. Its Unit 4 topic
  list and figure plan still name only the six schematics; the four placed illustrations
  (`fig-U4-7` banner, `fig-U4-8..10`) are recorded in the figure manifest and banner sidecar but
  not in the spec. The brief forbids editing an approved content-spec, and the report itself
  calls alignment an owner decision. Not edited.
- **Render and A4-print evidence.** Unavailable: the brief forbids a local build, dev server or
  browser run, and `render-inspect.mjs` may only be pointed at the deployed site, which lags
  HEAD. Recorded as unverified, a tooling limitation, not a content defect.
- **Fresh independent G3 cycle.** ADR-0019 caps cycles and forbids self-certification. Not run.

No Urdu or licence Unit 4 mirror exists; this course is English-only under its approved spec, so
no translation was invented. Topic headings and self-assessment checklist positions and counts are
unchanged. No figure asset was added or edited, so no SVG measurement was required.

## Validation

`npm run check:content` passes all 14 gates. The G2 evidence for Unit 4 was refreshed to
`G2/20261206T215945958Z-gates.json` (bound to this repair commit) and the G2 tracker row points at
it. G3 is not certified and the tracker row is unticked.
