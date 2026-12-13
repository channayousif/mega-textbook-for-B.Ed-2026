# G3 English review - EFMP-301 Unit 11 - cycle 2

Report: `specs/content/efmp-301/reviews/unit-11/G3/crew-cycle2-20261213.json`
Disposition: **pass** (advisory; no certification, no signature, G3 stays open).

## What was reviewed

The current English unit at HEAD `24220b9f7`
(`docs/semester-1/efmp-301/unit-11/`), its governance rows under
`specs/content/efmp-301/`, and its figure assets. This is the second and last
ADR-0019 cycle. The latest report
(`20261122T175629Z-g3-desk-6dad3d4a.json`) is an owner sign-off desk artifact,
not an independent review: it is invalid under the contract (no `author_run_id`,
`reviewer_run_id`, `model`, `skill_digest` or `evidence_manifest`), and its
findings are a stale re-report of the 2026-11-08 desk findings.

## Result

All seven criteria pass from the bound bytes and the rendered evidence:
authority, sources, coverage, assessment, accessibility, readability and
pedagogy.

Every finding of the latest report was verified against the current files. The
blocking source-support gap is resolved: `who2000.md` now binds the observable
signs, the lasting/worsening rule, the rapid-change passage and the referral
route, and `sources/unit-11.md` maps U11-2 and U11-4 to it. The advisory
findings on bare URLs, the talking-plants-the-idea correction, the banked-versus-
authored terminology, the ERQ word count and the coverage duplicates were
already satisfied in the bytes the prior report bound. The render limitation is
resolved: the production build at deployed SHA `f0b5147c…` matches HEAD on the
unit and figures, and `render-inspect` returned 0 defects with 10 PNGs.

The mandatory deterministic checks all exit 0: `validate:content`,
`check:depth-gate`, `check:figures`, `check:no-em-dash`, `check:no-answer-keys`,
`check:docs-sync`, `render-review`, the full `npm run check:content` suite (14
gates), and `measure-figure-text` on all 16 SVGs with default and `--ci-fonts`.

## What remains

Advisory only: the provenance limitation (commit identity, not an author session
ID), the second-and-final-cycle rule, a minor `who2026.md` declaration drift on
U11-2, an uncited superlative at `topic-01.mdx:109-111`, the "one-demand rule"
wording, and the qualified subject/owner confirmation of the clinical and
referral interpretation. None is an identified content defect, and none blocks
a pass.

## Handoff

G3 remains open and unsigned. The owner or a permitted host should record the
disposition and, if accepted, take the unit to the trusted signing host; the
residual advisories are owner adjudications. No third ADR-0019 cycle is
permitted.
