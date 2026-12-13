# run003 recheck of the carried findings

Prior reports: `../agent-g3-efmp301-u12-run001.json` (run001, revise, 14 findings) and
`../agent-codex-g3-u12-run002.json` (run002, escalate, 7 findings). Every finding below
was checked against the current committed files and, for the two visual findings, against
a fresh production render at the deployed SHA. Numbering follows the prior reports.

## run001 findings

1. **Assessment blueprint (MCQ 5/3/2, RRQ 5/3/2, no Analyze) - RESOLVED.**
   Derived spreads are MCQ 4/3/3 and RRQ 3/4/3 (`blind-derivation.md`), matching
   content-spec.md:1405-1406. RRQ2 is Analyze.
2. **Guide misattribution in teacher notes - RESOLVED.** unit-teacher-notes.mdx:83-89 now
   calls the task "the unit's instantiation of the guide's course-generic Practical Work
   list" and separates case study analysis as the guide's fifth teaching strategy, which
   matches the guide (1st 2026.txt:1173-1191). sources/unit-12.md:25-26 agrees.
3. **fig-U12-3 fifth-row overprint - RESOLVED (now visually verified).** The rendered
   production figure (renders-claude-crew-run003/fig-U12-3-full.png, fig-U12-3-fifthrow.png)
   shows the fifth row clean. Measured glyph boxes: column 2 ends at x=359.5 and column 3
   starts at x=452 (92.5px clearance), no text-on-text overprint in the file, and the row
   text ends at y=405.2, above the panel's bottom edge at y=424. Evidence:
   figure-overprint-audit.log (and -ci-fonts).
4. **Wrong Unit 3 attribution for analogy - RESOLVED.** topic-03.mdx:84-85 and the RRQ 9
   model answer (unit-assessment.mdx:214-216) both say Unit 4, and bound seifert2009
   Chapter 9 supports analogy. No Unit 3 attribution remains.
5. **seifert2009 registry overstatement - RESOLVED.** sources/unit-12.md:17 now declares
   Chapters 1 and 8 as Further Reading, not bound support, and names only the Chapter 2
   excerpt as bound for U12-6. One residue is carried as advisory A1 below (the bound
   excerpt's own "Used for" sentence still carries the pre-repair finding label).
6. **fig-U12-1 dashed link and label - PARTLY RESOLVED, carried as advisory A2.** The
   label "often one programme in school" is now present (fig-U12-1.svg,
   id="label-one-programme"), but the rendered production figure
   (renders-claude-crew-run003/fig-U12-1-full.png, fig-U12-1-dashlink.png) shows the dashed
   path ending at (270,360), short of the counseling box's left edge at x=270 only at its
   own endpoint, and the label sitting isolated at the lower-left (x 20-224, y 390-401),
   far from the path. Meaning is recoverable from the caption and the prose, so this is
   advisory, not blocking.
7. **MCQ key clustering - RESOLVED.** Derived key b,a,b,d,c,a,b,d,c,c: a=2, b=3, c=3, d=2.
8. **MCQ 2/9 demand labels - RESOLVED.** Both are new instances (fee concession; private
   quiz practice) requiring mechanism-to-case classification. Apply is defensible.
9. **Running question only in captions - RESOLVED.** topic-03.mdx:67-69 states it in
   learner prose ("Why does this pupil bother, and what will help?") and the teacher notes
   repeat it. The topic-03 checklist item 4 is now answerable from the prose.
10. **Worked examples missing - RESOLVED.** topic-01.mdx:84-92 (Hyderabad week) and
    102-109 (floods referral) deliver U12-2 and U12-3.
11. **Source usage lists - RESOLVED.** who2026.md:25-27 and vosniadou2001.md:30-33 record
    Unit 12; khizar2019.md:24-26 already did.
12. **Bare-URL Further Reading - RESOLVED for the book links.** All three Seifert blocks use
    "The book at the Open Textbook Library". The WHO, ERIC and UNESCO URLs remain as link
    text; the render records these as advisory bare-URL links (render-review.log).
13. **Input drift - RESOLVED for this attempt.** A fresh manifest was prepared and verified
    (crew-run003/manifest.json, manifest-verification.log); 108 inputs, no drift.
14. **Glossary links - RESOLVED.** topic-02.mdx:43 and topic-03.mdx:62 link Professional
    Ethics at first use; topic-01 links Guidance and Counseling.

## run002 findings

- **R002-F1 render inspection unavailable - RESOLVED.** This run inspected the production
  build with `scripts/render-inspect.mjs EFMP-301 12 --base https://textbook.com.pk --no-pdf`
  (render-review.log, 0 defects, 12 page screenshots). The unit's English directory and
  figure directory are byte-identical to the deployed SHA 24220b9f, so the live site is
  this exact input.
- **R002-F2 modelling claim - RESOLVED.** topic-03.mdx:90-96 now distinguishes recorded
  human models (observational learning, vicarious reinforcement) from the device's
  inability to provide responsive relational judgement, and RRQ10's scheme
  (unit-assessment.mdx:217-222) does not credit a claim that recorded modelling is
  impossible. The bound Chapter 2 excerpt supports this without a live-only restriction.
- **R002-F3 tablet case status - RESOLVED.** topic-03.mdx:26 labels it "a constructed
  illustrative case, not a report of an evaluated project"; the teacher notes:46-47 and
  sources/unit-12.md:28-33 repeat it; no evaluation claim remains.
- **R002-F4 provenance - CARRIED as uncertain U1.** The repair record
  (20261110-repair-notes.md) is explicit that no exact repair-session run ID or
  parent-attested identity bundle exists, and this reviewer cannot verify a session
  identity it did not observe. Recorded honestly rather than invented.
- **R002-F5 running question - RESOLVED** (see run001 finding 9).
- **R002-F6 ERQ word limits - RESOLVED.** unit-assessment.mdx:226-227 states there is no
  word limit and directs markers not to penalise length; all five writing rows score
  "Plain, accurate, organised writing" (4 marks), and each rubric sums to 20.
- **R002-F7 partial credit - RESOLVED.** RRQ2 accepts plausible mappings with reasons;
  RRQ4 gives 0.5 per part; RRQ5 gives 0.5 per pair plus 0.5 for the observation link;
  the ERQ preamble gives shared partial-performance anchors.

## New observations in this run

- **A1 (advisory, sources).** sources/texts/seifert2009.md:132-133 still labels Unit 12's
  support as `the "the device is not a model" finding (U12-6)`, the pre-repair wording.
  The unit's prose and sources/unit-12.md:17 now use "the device alone cannot provide
  responsive relational judgement". The support itself (Chapter 2 observational
  learning) is correctly bound, so this is a stale label, not an unsupported claim.
- **A2 (advisory, accessibility).** fig-U12-1's dashed link endpoint and its label are
  still not visually joined (see run001 finding 6).
- **A3 (advisory, accessibility).** The WHO, ERIC and UNESCO Further Reading URLs remain
  as link text on all three topics (render-review.log records one bare-URL link per
  topic page). Purpose is recoverable from the citation context.
