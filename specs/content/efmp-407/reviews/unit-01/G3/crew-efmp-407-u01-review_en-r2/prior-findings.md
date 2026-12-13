# Prior findings carried forward - EFMP-407 Unit 1 G3 (cycle 2)

Prior report: `specs/content/efmp-407/reviews/unit-01/G3/20261127T192818Z-g3-desk-4cebdc22.json`
(disposition `revise`). Repairs were applied by commit `1ae3a5103`
("fix(efmp-407): apply Unit 1 G3 desk report findings") and the figures were redrawn under
Feature 032 (`ebc4ae6d2`). Each prior finding was checked against the current files.

| # | Prior finding | Severity | Current state |
|---|---|---|---|
| 1 | Orr attribution lacks learner-facing disclosure of unverified primary text (`topic-01.mdx:61`). | blocking | **Resolved.** `topic-01.mdx:61` now reads "Secondary accounts of Orr (1992) describe his concept of ecological literacy ... (the original book was not directly consulted for this unit)." The `sources/unit-01.md` `## Unverifiable sources` declaration matches. |
| 2 | RRQ-09 guidance loses the IUCN 2003 causal uncertainty (`unit-assessment.mdx:148`). | blocking | **Resolved.** `unit-assessment.mdx:148` now attributes the IUCN Pakistan (2003) study, keeps the expert framing, and states "though exact reasons for mangrove disappearance remain uncertain", and the scheme credits a qualified answer. |
| 3 | No actual browser, narrow-screen or A4 print inspection. | uncertain | **Resolved.** `render-review` ran against the production build at deployed SHA `245ed1349b4010c06f2fabf575be43a924e50537` and exited 0 with 0 defects: desktop 1280x900, narrow 360x780, A4 print 794px, plus SVG geometry. See `logs/render-review.txt` and `renders/`. |
| 4 | Exact author conversation identity, parent frozen handoff and model build unavailable. | uncertain | **Resolved for this run.** The authoring record names crew job `efmp-407-u01-author`; the reviewed prose last changed in commit `1ae3a5103`; the reviewer run is `crew-efmp-407-u01-review_en-r2` with model identity LongCat-2.5. The manifest was prepared locally over a clean tree and re-verified (106 inputs, 0 missing/extra/changed/dirty). |
| 5 | Purvis, Ilyas and World Bank excerpts absent from the prepared `input_manifest`; external retrieval attempts failed. | uncertain | **Resolved.** The three excerpt files exist in the course tree and were read; all three publishers returned HTTP 200 to this host on 2026-12-13 and the retrieved passages confirm the unit's claims (source-verification.md). The manifest still omits them because of the `citedKeysFor` key-truncation disclosed there; that is a protected-script limitation, not a content defect. |
| 6 | Supplied answers exposed before independent solving; fresh withheld-guidance solve required. | uncertain | **Resolved.** The bank was solved from the prompts (assessment-solutions.md); the derived MCQ key matches the supplied key 10/10 and the RRQ derivations match the schemes. |
| 7 | RRQ-03 "Analyze" label exceeds the minimum demand of reproducing taught reasons. | advisory | **Resolved.** `unit-assessment.mdx:102` now tags RRQ-03 `*(Understand)*`. |
| 8 | Topic 1.3 activity requests affordability without a budget. | advisory | **Resolved.** `topic-03.mdx:79` now says "(Assume a tight emergency budget that covers only two of the three proposals, or state your group's own financial constraints and assumptions.)" |

No prior finding remains unresolved. New observations are in `summary.md`.
