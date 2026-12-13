# GNAS-301 Unit 2 - G3 English review, round 3

Report: `agent-g3-gnas301-u2-round003.json` (disposition: **revise**, advisory).
Reviewer: `agent:g3-reviewer`. Model: LongCat-2.5. Reviewed inputs: the deployed production
build at SHA `e67f75df8fcf227d8ba9eb164d724a2d711bc28c`, byte-identical to HEAD
`f0b5147c88ea4bd4340735fbcab402ae4830e4c0` over the unit's English directory, its Urdu mirror
and its figure assets. Bundle: `round-03/manifest.json`, 109 entries, prepared at HEAD and
digest-complete against a fresh recomputation.

This is the re-opened cycle after D-2026-0098 (figures) and the owner's 2026-11-08 desk
decision. It verifies the repairs applied in commit `1bd1008ef` against report
`20261102T212207Z-g3-desk-bc87d518` and the desk restatement
`20261108T203238Z-g3-desk-1425bad4`, which repeat the same 21 findings verbatim against the
post-repair bytes.

## Verdict

All seven criteria pass. Every blocking finding from the prior cycles is repaired and verified
in the current bytes. What remains is four uncertain findings (governance, provenance, render
boundary and blind-solve provenance) and four advisories. No finding is a content defect that
blocks; the disposition is `revise` rather than `pass` because unresolved uncertain findings
forbid a pass under the contract.

## Repaired and verified this cycle

- **CONTENT-01 (was blocking).** Topic 2.2's misconception no longer conflates boiling with
  treatment. It separates the microbial hazard from the chemical one and requires testing and
  treatment for metals and nitrate (`topic-02.mdx:104-110`).
- **CONTENT-02 (was blocking).** The unsupported ranking of sweeper, waste picker and nurse is
  gone; the risk statement now names only what the WHO excerpt says (`topic-03.mdx:91-93`,
  `who-healthcare-waste-2024.md:31-34`).
- **SOURCE-01.** The NEQS yardstick sentence is now grounded in a bound primary passage,
  `pakepa-neqs-2000`, including the chromium 1.0 mg/L row and the no-dilution note
  (`pakepa-neqs-2000.md:15-26`).
- **PED-01.** The learner-facing bin audit now carries the same safety exclusions as the teacher
  notes, including the visual-audit fallback (`topic-03.mdx:117-125`).
- **MAP-01.** The concept graph's derived item links are re-derived and are now defensible;
  the two loose links are recorded as an advisory.
- **FIG-01.** `fig-U2-6`'s industrial handling cell now ends "record its route until treated or
  disposed of", a complete instruction, and all twenty SVGs pass glyph geometry with and
  without the CI fallback face.
- The blueprint and mark-scheme blockings (ERQ 3 comparison, RRQ 2 arithmetic) are retained.

## What remains

- **GOV-01.** Third recorded G3 cycle for this submission. The owner's desk decision and
  D-2026-0098 are read as the authorisation for the re-opened cycle; the owner should confirm
  before any further cycle.
- **EVID-01.** No author-session identity was supplied; the author run is recorded as the repair
  commit, not a session.
- **RENDER-01.** Inspection used the permitted live-host render path only; no build, server or
  Playwright run was performed. The rendered input identity was proved by digest, not assumed.
- **ASSESS-01.** The MCQ key was derived independently before reading; prior cycles' blind-solve
  evidence is not claimed.
- Four advisories: the MCQ 3 Bloom label, the deferred handling-rule specifics, the unsourced
  generational comparison in Topic 2.1, and the missing "as of 2021" date on the WHO water-stress
  figure.

## Evidence

`round-03/logs/` holds every command log. `round-03/renders/` holds the desktop, narrow and A4
print artefacts, including the six print PDFs and the derived crops used for direct visual
inspection. Every file is hashed in the report's `evidence_manifest`.

G3 stays unticked. This report is advisory and unsigned; it certifies nothing and satisfies no
gate on its own.
