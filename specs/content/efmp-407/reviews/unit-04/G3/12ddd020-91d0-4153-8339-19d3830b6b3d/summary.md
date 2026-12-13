# EFMP-407 Unit 4 G3 English advisory review (cycle 2)

Disposition: **escalate**. G3 stays open. This is the second and final repair/review cycle
under ADR-0019. The reviewer is a fresh Claude Code session that did not author or translate
the unit. Report path: `specs/content/efmp-407/reviews/unit-04/G3/12ddd020-91d0-4153-8339-19d3830b6b3d.json`.
No G3 row is ticked, no reviewer initials are recorded and nothing is signed.

Reviewed inputs: commit `7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46` (current `HEAD`, equal to
`origin/main`). The prepared manifest binds 101 inputs and matches a fresh recomputation of
`inputManifest()` byte for byte. The unit's English directory differs from the previous
reviewed commit `26305ee6f` only by the placed banner figure `fig-U4-7` in `index.mdx` and
its manifest note, so this is a fresh review of changed inputs, not an unchanged-input retry.

## Previous findings, verified against the current files

- **F1 uncertain, sources: carried, unresolved.** The two cited excerpt files
  `specs/content/efmp-407/sources/texts/lim-allan-2016-futures.md` and
  `specs/content/efmp-407/sources/texts/unesco-2017-esd-objectives.md` still exist on disk
  and were read, but they are still absent from the prepared `input_manifest`.
  `citedKeysFor()` captures `lim-allan-2016` and `unesco-2017` from the source keys, so the
  filename bases `lim-allan-2016-futures` and `unesco-2017-esd-objectives` do not match and
  the excerpts stay unbound. Only `boeve-de-pauw-2015.md` binds. `scripts/lib/review-evidence.mjs`
  is unchanged since the previous reviewed commit, so no repair reached this. Consequence:
  a later edit to either excerpt would not invalidate this review, and a reader cannot rely
  on the manifest as the digest of the evidence used. Engineering owner: fix the citation-key
  extraction (or the keys) so every cited excerpt binds before this evidence is accepted.
- **F2 uncertain, accessibility: resolved.** A real rendered-page and narrow-view inspection
  was run this cycle. `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-407 4 --base
  https://textbook.com.pk --no-pdf` exited 0 with 0 defects and wrote 12 PNGs. The rendered
  input identity is the production build at deployed SHA `7e160cd0d`, which equals `HEAD`;
  `git diff --quiet 7e160cd0d HEAD -- docs/semester-3/efmp-407/unit-04
  static/img/figures/efmp-407/unit-04/` is empty. A4 print-media measurement found no clipped
  element and no clipped figure. No PDF was emitted because the crew brief specifies
  `--no-pdf`; that is a recorded limitation, not a defect.
- **F3 uncertain, provenance: carried, reduced but unresolved.** This report records a real
  reviewer run identity (`12ddd020-91d0-4153-8339-19d3830b6b3d`, the session id), the
  recorded authoring crew job `efmp-407-u04-author` at commit `5341df64f`, and the model
  label `LongCat-2.5`. The repository still records no conversation-level author identity
  and no exact backend model build, and the parent handoff is the crew brief rather than a
  digest-bearing frozen bundle. Owner / orchestrator: supply recorded run provenance.
- **F4 advisory, assessment method: resolved.** The question banks were read first and all
  MCQ answers were derived before the supplied key was read. The derived set
  1B, 2A, 3C, 4D, 5A, 6C, 7B, 8D, 9A, 10C equals the key exactly. RRQ and ERQ responses were
  derived and match the model points and mark allocations. The solve is this reviewer's own,
  not a separate blind reviewer's, which the log states plainly.

## Criterion evidence

**Authority: pass.** Guide `Scheme-and-Course-guides/extracted-text/3rd 2026.txt:353-356`
names Unit 4 (weeks 7-8) with the three leaves "Project-based and inquiry-based learning",
"Systems and futures thinking" and "Developing sustainability lesson plans". The approved
`specs/content/efmp-407/content-spec.md` Unit 4 section carries the same five-row sub-topic
checklist (U4-01 to U4-05) and the topic list. `coverage/unit-04.md` maps each leaf to a
taught section. No scope change is made or needed.

**Sources: unverified (F1).** The three consulted excerpts on disk support the claims made:
`boeve-de-pauw-2015.md` supports holistic content, pluralistic teaching and the caution
against assuming a programme label guarantees learning (Topic 4.1, Topic 4.2);
`unesco-2017-esd-objectives.md` supports the systems-thinking and anticipatory-competence
framing, the learner-centred and action-oriented methods, and the SDG 12 connection;
`lim-allan-2016-futures.md` supports conditional scenarios and uncertain futures, and is
explicitly not claimed as evidence for the Grade 6 activities. All classroom cases, counts
and sequences are disclosed as invented practice data. The two mapped readings that were not
consulted (Jones, Selby and Sterling 2010; Tilbury and Wortman 2004) are declared as not
consulted and are not used to support prose. The criterion is `unverified` only because two
of the three excerpts are outside the bound bundle (F1), so the report cannot cite them as
digest-bound evidence.

**Coverage: pass.** U4-01 and U4-02 are taught in Topic 4.1 with worked project and inquiry
examples, three retrieval checks, MCQ 1-4, RRQ 1-4 and ERQ 1. U4-03 and U4-04 are taught in
Topic 4.2 with a causal loop and three futures, three retrieval checks, MCQ 5-7, RRQ 5-7
and ERQ 2. U4-05 is taught in Topic 4.3 with a filled 35-minute plan, three retrieval
checks, MCQ 8-10, RRQ 8-10 and ERQ 3. ERQ 4 and 5 integrate all three topics. The coverage
matrix and concept graph agree with the prose.

**Assessment: pass.** The bank is 10 MCQ (Remember to Apply), 10 RRQ (Understand to Analyze)
and 5 ERQ (Analyze to Evaluate/Create), with topic spread 4/3/3 and 4/3/3, matching the
approved blueprint. Every item carries a Bloom tag. The five ERQ rubrics are analytic
five-criterion, 10-mark scales that distinguish 0/1/2 performance and cap term-only answers
at 1. The MCQ key matches an independent solve exactly; no conflicting key, ambiguous stem
or implausible distractor was found. Answers and mark schemes sit only in the bounded final
`## Answers and marking guidance` section.

**Accessibility: pass.** Render inspection at 1280x900, 360x780 and A4 print media exited 0
with 0 defects. Heading order has no skipped levels on all six pages. Every figure has
descriptive alt text, all image assets are served, and no visible image is broken. At 360px
the document does not overflow; the four wide content tables are each their own horizontal
scroller with `tabindex="0"` and an `aria-label`, so the last column is reachable by swipe
and keyboard. At A4 print width no element and no figure is clipped, and the answers section
is present. SVG text geometry is clean in both light and dark variants, and
`measure-figure-text.mjs` exits 0 with the default and `--ci-fonts` faces.

**Readability: pass.** Explanations are short-sentence, active and defined at first use, and
an HSC/intermediate graduate can follow them without specialist background. Reading minutes
are index 2, Topic 4.1 10, Topic 4.2 11, Topic 4.3 11, assessment 16 and teacher notes 3,
total 53, inside the 35-55 band.

**Pedagogy: pass.** Each topic opens with a realistic Sindh classroom situation (Hyderabad,
Sukkur, Larkana), moves through explanation and a worked example, corrects a named
misconception, sets a 20-minute low-resource collaborative activity with rotating roles,
and closes with retrieval, a self-assessment checklist, a bounded practicum suggestion and
a rubric-scored summative task. Activities use existing materials, prohibit pupil spending,
mixed-waste handling and approaches to unfamiliar adults, and embed access adaptations.

## Checks and boundaries

All seven contract commands that can run under the crew brief exited 0 with real saved logs:
`validate:content`, `check:depth-gate`, `check:figures`, `check:no-em-dash`,
`check:no-answer-keys`, `check:docs-sync` and `render-review`. `npm run check:content` ran
all 14 content gates green, and `npm run build:content-status` was refreshed immediately
before it. `prepare` produced 101 bound inputs and `input-verification` confirmed the saved
manifest equals a fresh recomputation. This branch equals `origin/main`, so `check:content`
reports no finding that `origin/main` does not also report.

The report is advisory. It does not certify the unit, tick G3, append a tracker done row,
sign evidence or register a reviewer. A separate author repairs content, a parent prepares a
new bundle and a fresh reviewer rechecks it. The one blocking evidence gap is F1; F3 is a
provenance residual for the owner.
