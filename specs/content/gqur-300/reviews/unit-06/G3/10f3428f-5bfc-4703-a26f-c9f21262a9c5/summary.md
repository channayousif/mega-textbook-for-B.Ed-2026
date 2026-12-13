# GQUR-300 Unit 6 G3 English advisory review (cycle 2)

Disposition: **pass**, advisory only. G3 stays open. This is the second and final
repair/review cycle under ADR-0019. The reviewer is a fresh Claude Code session
(`agent:claude-crew`) that did not author, translate or repair the unit. Report path:
`specs/content/gqur-300/reviews/unit-06/G3/10f3428f-5bfc-4703-a26f-c9f21262a9c5.json`.
No G3 row is ticked, no reviewer initials are recorded and nothing is signed.

Reviewed inputs: commit `7dceeac73f4ae2ab4fcdcb9aff26179b2f380267` (current `HEAD`, equal to
`origin/main`). A fresh `prepare` produced 104 bound inputs and `input-verification` confirmed
the saved manifest equals a recomputation of `inputManifest()` exactly (104/104, 0 mismatches,
skill digest `eccc4074…`). Rendered input identity: the production build at deployed SHA
`74233ba533ac6e68d5d5240a7cb154158864d294`; `git diff --quiet 74233ba53… HEAD --
docs/semester-1/gqur-300/unit-06 static/img/figures/gqur-300/unit-06/` is empty, so the live
pages are the reviewed bytes (see `logs/rendered-input-identity.txt`).

## Previous findings, verified against the current files

The latest report in the folder is the owner sign-off desk report
`20261122T175629Z-g3-desk-a4fe2886.json` (2026-11-22). Its finding set is the union of the
earlier `agent-g3-gqur300-u6-run001.json` and `codex-cycle2-20261028.json` findings, so each
entry below verifies that whole lineage. One bundle note: the desk report's `input_manifest`
carries `topic-03.mdx = e4fa6c52…`, which is the digest of the original authoring commit
`2a2240240`, not the current `bbb33fca…`; its S2 and S4 statements therefore describe a
superseded topic-03. This report binds the current bytes.

- **A1 blocking, assessment: resolved.** The ERQ-3 / Summative mini-rubric arithmetic is now
  `100/4: two teachers become four` (topic-03.mdx:140-142), so 100 pupils at ratio 50 become
  ratio 25. `100/4 = 25` is true.
- **S1 blocking, sources: resolved.** topic-02.mdx:74-77 names Tout (2020) and ties it to the
  task-construction point; tout2020 also appears in topic-02's Further reading (line 142).
- **S2 blocking, sources: resolved.** The U6-05 section `Decision-making using quantitative
  data` now carries a McClure (2020) citation (topic-03.mdx:50-52), matching
  `coverage/unit-06.md` row U6-05 → mcclure2020.
- **S3 advisory, sources: resolved.** `sources/unit-06.md:10` now marks the PBS row
  `curated-supplementary`, matching content-spec.md:102.
- **S4 blocking, sources: resolved.** The overclaim that McClure "built the unit around
  exactly this skill" is gone from U6-06. The remaining U6-05 sentence is a record-level
  paraphrase of `sources/texts/mcclure2020.md` ("continuing professional development … as a
  foundation for data-informed decision-making"). Advisory residual N6 below.
- **A2 blocking, assessment: resolved.** RRQ-09 model now reads "one class of 60 and three of
  20 ((60 + 3 x 20) / 4 = 30)" (unit-assessment.mdx:186-188); `(60+60)/4 = 30` is true.
- **A3 advisory, assessment: resolved.** The MCQ key is now d,b,c,a,a,d,c,c,a,b: a=3, b=2,
  c=3, d=2. The seven-b concentration is gone.
- **R1 advisory, readability: resolved.** topic-01.mdx:142-144 and unit-assessment.mdx:26 both
  give income, fixed costs, savings (before spending), variable costs, review.
- **F1 advisory, figures: resolved.** `figures/unit-06.md` fig-U6-1 prompt and the SVG both
  read income, fixed costs, savings, variable costs, review, matching the prose. The approved
  content-spec Figure plan still carries the older order; see N3.
- **AU1 advisory, authority: partly resolved, carried.** Markup and discount are now taught and
  defined inline (topic-01.mdx:54-56) and Claim is glossary-linked (topic-02.mdx:28).
  `glossary.json` still has no Markup, Discount or Evidence entry, and Evidence is not taught
  as a distinct term. See N1.
- **P1 advisory, pedagogy: resolved.** The "interest only ever helps the saver" misconception
  is in topic-01.mdx:108-110 and in teacher-notes misconception 2.
- **C1 advisory, concept graph: resolved.** `concepts/unit-06.md` maps CON:GQUR-300-6-2 to
  RRQ-01, ERQ-01 and ERQ-04.
- **PR1 advisory, process: carried, unresolved.** The fresh 104-input manifest still omits
  `sources/texts/pbs.md`: `citedKeysFor()` only recognises keys containing a four-digit year,
  so `pbs` never binds. The excerpt was read from disk and supports the quoted figures, but a
  later edit to it would not invalidate this review. See N2.
- **PR2 advisory, process: resolved.** A real rendered-page, narrow-view and A4 print inspection
  was run this cycle (see accessibility).
- **S5 blocking, sources: resolved.** All three Steen (2001) attributions (topic-01.mdx:56-60,
  83-85; topic-02.mdx:34-37) now carry the point-of-use disclosure "cited at bibliographic level
  under D-2026-0001; claims uncorroborated by local full text", and steen2001 is declared under
  `## Unverifiable sources` with attempts, date and owner ruling.
- **E1 uncertain, accessibility: resolved.** Render inspection ran and exited 0 with 0 defects.
- **E2 uncertain, provenance: carried as advisory.** This report records a real reviewer run id
  and a real authoring commit; the repository still has no conversation-level author identity
  and no exact backend model build. See N4.
- **E3 uncertain, assessment method: resolved as advisory.** All 25 items were recomputed; the
  supplied answers were already visible during file inspection, so the log states plainly that
  this is a recomputation, not a blind pre-key solve.
- **E4 uncertain, sources: carried as advisory.** PBS was read at full-text level from the bound
  excerpt; Steen (2001) and Tout (2020) remain bibliographic/record-level and are declared as
  such. See N5.

## Criterion evidence

**Authority: pass.** The guide (`Scheme-and-Course-guides/extracted-text/1st 2026.txt:629-636`)
names Unit 6 with four leaves: financial literacy (profit, loss, interest, budgeting);
quantitative reasoning in media and advertisements; decision-making using quantitative data;
interpreting quantitative information in education and society. The approved
`specs/content/gqur-300/content-spec.md` Unit 6 subsection splits them into U6-01…U6-06 and the
three topic files teach every leaf. CLO refs 2, 4, 5 match the spec and the course overview.
G1 approval (D-2026-0042) and the approved content-spec are recorded in the tracker.

**Sources: pass.** Four keys are cited, each in prose and in a per-topic Further reading
section, and each coverage row resolves to a listed key. PBS is verified at full-text level
(`sources/texts/pbs.md`): literacy 10+ 57.54 percent (male 64.23, female 50.21, the 14-point
gap), out-of-school 5-16 46.29 percent. tout2020 is supported at record level for "what counts
as numerate depends on the tasks asked" and "cross-comparing numbers without reading their
construction misleads" (topic-02.mdx:74-77). mcclure2020 is supported at record level for
continuing professional development in quantitative literacy as a foundation for data-informed
decision-making (topic-03.mdx:50-52). steen2001 is declared under `## Unverifiable sources`
with attempts, date and D-2026-0001, and every prose attribution carries the point-of-use
uncorroborated disclosure. No invented reference, no URL-only support and no undisclosed
reliance on an unretrievable source was found. Residuals N2, N5, N6 are advisory.

**Coverage: pass.** U6-01/02/03 are taught in Topic 6.1 (profit/loss, interest, budgeting) with
worked examples, a misconception block, five retrieval checks and a summative task. U6-04 is
taught in Topic 6.2 (four persuasion moves, hidden rate) and U6-05/U6-06 in Topic 6.3 (decision
loop, five indicators). The coverage matrix and the concept graph agree with the prose and with
the assessment bank.

**Assessment: pass.** The bank is 10 MCQ (Remember-Understand-Apply), 10 RRQ
(Understand-Apply-Analyze) and 5 ERQ (Analyze-Evaluate), 4/3/3 MCQ and 4/3/3 RRQ per topic,
matching content-spec.md:553-556. Every item carries a Bloom tag and every ERQ rubric demands
Analyze or higher. All 25 items were recomputed independently: the derived MCQ key equals the
supplied key, and every RRQ/ERQ model and mark allocation is arithmetically sound. No
conflicting key, ambiguous stem or implausible distractor was found. Answers sit only in the
bounded final `## Answers and marking guidance` section.

**Accessibility: pass.** `scripts/heavy.sh node scripts/render-inspect.mjs GQUR-300 6 --base
https://textbook.com.pk --no-pdf` exited 0 with 0 defects and wrote 12 PNGs at 1280x900,
360x780 and A4 print width. Heading order has no skipped levels on all six pages; every figure
has descriptive alt text; no visible image is broken and no asset 404s; the document does not
overflow at 360px; no element and no figure is clipped at A4. `measure-figure-text.mjs` exits 0
on all 24 unit SVGs with the default and `--ci-fonts` faces, so no glyph overflows its viewBox
or overprints the wordmark.

**Readability: pass.** Explanations are short-sentence and active, terms are defined at first
use, and an HSC/intermediate graduate can follow them without specialist background. Reading
minutes are index 5, Topic 6.1 15, Topic 6.2 13, Topic 6.3 15, assessment 12 and teacher notes
6, total 66, inside the 55-70 depth-budget band.

**Pedagogy: pass.** Each topic opens with a realistic Sindh situation (school fair, toothpaste
advertisement, Naushahro Feroze school choice), moves through explanation and a worked example,
corrects named misconceptions, sets a roughly 25-minute low-resource group or pair activity with
usable materials, and closes with retrieval, a self-assessment checklist, a practicum task and
a rubric-scored summative task. Teacher notes sequence the topics, probe five misconceptions and
explain group variation.

## Checks and boundaries

All seven contract commands exited 0 with real saved logs: `validate:content`,
`check:depth-gate`, `check:figures`, `check:no-em-dash`, `check:no-answer-keys`,
`check:docs-sync` and `render-review`. `npm run build:content-status` was refreshed immediately
before `npm run check:content`, which reports no finding that `origin/main` does not also
report. `prepare` bound 104 inputs and `input-verification` confirmed the saved manifest equals
a fresh recomputation.

The report is advisory. It does not certify the unit, tick G3, append a tracker done row, sign
evidence, register a reviewer or publish. A separate author repairs content, a parent prepares
a new bundle and a fresh reviewer rechecks it. No blocking or uncertain finding remains
unresolved; N1-N8 are advisory residuals for the owner and the next cycle.

## Advisory residuals

- **N1 (AU1).** `glossary.json` has no Markup, Discount or Evidence entry, and Evidence is not
  taught as a distinct term. content-spec.md:493 still declares all three as Unit 6 key terms.
- **N2 (PR1).** `sources/texts/pbs.md` is outside the bound manifest because `citedKeysFor()`
  only recognises keys containing a four-digit year. Engineering owner: widen the key derivation
  or rename the key, so every cited excerpt binds.
- **N3 (F1 residual).** The approved content-spec Figure plan (content-spec.md:540-541) still
  lists fig-U6-1 as "income to fixed costs to variable costs to savings to review"; the
  manifest, the SVG and the prose use income, fixed costs, savings, variable costs, review.
  Protected file; owner reconcile.
- **N4 (E2).** Provenance is partly recorded (reviewer run id, authoring commit `2a2240240`,
  model label LongCat-2.5). No conversation-level author identity and no exact backend build
  are available, and the parent handoff is the crew brief rather than a digest-bearing bundle.
- **N5 (E4).** Steen (2001) full text and Tout (2020) publisher full text were not inspectable
  from this host; both are declared at bibliographic/record level and their prose use stays
  within those declarations.
- **N6 (new, sources/readability).** fig-U6-6's pupil-teacher-ratio cell says "a good average can
  hide a class of 80 and three of 20" (average 35), while topic-03 and RRQ-09 teach the ratio-30
  example as one class of 60 and three of 20. Both are arithmetically valid, but the unit now
  carries two different class-size examples for one idea; align them for the next revision.
- **N7 (new, pedagogy).** teacher-notes.mdx:73 says "MCQ-02 and RRQ-04 punish the
  takings-is-profit error"; MCQ-02 is the percentage-base item, and MCQ-01 is the
  takings-is-profit trap. Minor label slip.
- **N8 (new, process).** The latest desk report's `input_manifest` binds `topic-03.mdx` to the
  original authoring commit `2a2240240`, not the current bytes, so its S2/S4 text describes a
  superseded file. This report binds the current bytes.
