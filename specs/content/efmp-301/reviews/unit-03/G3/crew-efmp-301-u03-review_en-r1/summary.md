# EFMP-301 Unit 3 (Learning Theories) - G3 English review summary

- **Reviewer:** `agent:claude-crew` (fresh session; did not author or translate this unit)
- **Author run:** `commit:5807ffe0d6da5f111e63a9f6afff95876171bca4` (the Unit 3 authoring commit,
  PHR `history/prompts/022-author-efmp-301/0049-english-authoring-complete.misc.prompt.md`);
  later repair commits `c50d9c1b7` and `9cbc5362b` also touched the unit
- **Reviewer run:** `crew-efmp-301-u03-review_en-r1`
- **Model:** Claude Code, model identity `LongCat-2.5` (exact deployment version unavailable)
- **Reviewed inputs:** `docs/semester-1/efmp-301/unit-03/` (7 files), the Unit 3 rows under
  `specs/content/efmp-301/`, and `static/img/figures/efmp-301/unit-03/` (40 assets). Bundle
  prepared with `node scripts/review-evidence.mjs prepare EFMP-301 3 G3` over a clean tree; 116
  bound inputs.
- **Rendered input identity:** deployed SHA `e67f75df8fcf227d8ba9eb164d724a2d711bc28c`;
  `git diff --quiet e67f75df HEAD -- docs/semester-1/efmp-301/unit-03/
  static/img/figures/efmp-301/unit-03/` exits 0, so the production build at
  `https://textbook.com.pk` is the reviewed input. All 40 image assets were fetched from
  production and are byte-identical to the repository (`logs/asset-identity.txt`).
- **Disposition:** **escalate** (advisory only; G3 stays open and unsigned).

## Carry-forward audit of the latest report

Latest report audited: `specs/content/efmp-301/reviews/unit-03/G3/20261122T175629Z-g3-desk-45e354d8.json`
(disposition: revise). Its seven findings, checked against the current files:

1. **Vosniadou coverage bindings - RESOLVED.** `coverage/unit-03.md` has no Vosniadou row, and
   `sources/unit-03.md:30-36` categorises the booklet as further-reading background only.
2. **RRQ 10 model answer - SUBSTANTIVELY RESOLVED, one clause still wrong.** All four lenses are
   now conditional, carry explicit evidence checks and credit defensible alternatives; the ERQ
   word-count condition is gone. But the closing clause "copying and failed attempts are not
   stated facts in Amjad's description" contradicts `topic-04.mdx:132` ("His written answers,
   when he produces any, are copied from a neighbour"), which the repair itself introduced.
3. **ERQ rubrics word count - RESOLVED.** All five ERQ rubrics now read "Plain, accurate,
   organised writing" with no length condition (`unit-assessment.mdx:234-278`).
4. **Observational learning vs performance - RESOLVED.** `topic-03.mdx:134-142` and the
   `fig-U3-6` note distinguish attention/retention (learning) from reproduction/motivation
   (performance); `topic-01.mdx:73-79` frames the corridor silence as competing hypotheses.
5. **Render unavailable - RESOLVED.** `render-inspect` ran against the production build at
   desktop 1280, narrow 360 and A4 print 794; the single defect was the tool's lazy-load false
   positive, cleared by a scroll follow-up (`logs/render-verify.txt`).
6. **Provenance - RESOLVED as far as this session can.** The authoring commit and PHR are
   identified; the reviewer is a fresh session that did not author the bytes. Exact author
   model build is recorded from the PHR.
7. **Coverage reinforcement mislabels and index introduction - RESOLVED.** Reinforcement rows
   now map U3-4 to the Bandura sections and U3-6 to constructivism/Bruner; `index.mdx:68-70`
   correctly opens Topic 3.1 with footsteps and a star chart.

## Findings this round

- **Blocking: RRQ 10 closing clause contradicts the vignette.** `unit-assessment.mdx:226-228`
  tells the marker that "copying ... [is] not [a] stated fact[] in Amjad's description", but
  `topic-04.mdx:132` states that his written answers are copied from a neighbour (mirrored at
  `i18n/ur/.../topic-04.mdx:78`). A marker following the clause could refuse credit for the one
  described detail the case supplies. Repair: reword to "reward for copying" or "copying as a
  maintained behaviour". Introduced by repair commit `c50d9c1b7`.
- **Advisory: sources preamble overstates the booklet.** `sources/unit-03.md:7-10` says the
  teaching prose rests on the IAE/UNESCO-IBE booklet, while `:30-36` says it is background only
  and no prose cites it; `:11-12` also asserts a seifert-hk Chapter 2 equivalence the bound
  development-only excerpt does not establish.
- **Advisory: spiral curriculum and ZPD carry no bound passage.** `topic-02.mdx:118-122` and
  `topic-04.mdx:69-75` state standard Bruner/Vygotsky claims with no inline citation; the bound
  excerpts support the surrounding material but not these two passages in those words.
- **Advisory: one approved misconception is not named.** `content-spec.md:479-482` lists
  "reinforcement is bribes and should be avoided"; no topic or teacher-note names it.
- **Advisory: bare-URL link text.** All four topic Further reading lists end in raw URLs
  (`render-inspect` reports `bareUrlLinks` 2/2/1/2). Course convention elsewhere, but a
  screen-reader host text.

## What passes

- **Authority.** The guide (`1st 2026.txt:1078-1098`, CLOs at :1036-1042) allots Weeks 5-7 to
  behaviourist theories (Pavlov, Skinner), cognitive theories (Piaget, Bruner), social learning
  theory (Bandura), constructivist approaches and application activities; the content spec
  (`status: approved`) decomposes these into U3-1..U3-12 and the coverage matrix maps every row
  to a real heading.
- **Coverage.** All twelve sub-topics are taught; reading minutes 4+20+19+17+19+26+8 = 113,
  inside the 100-125 band; the 10/10/5 bank spreads 3/3/2/2 (MCQ), 3/2/3/2 (RRQ) and 1/1/1/2
  (ERQ) as approved.
- **Assessment.** All ten MCQs solved independently and match the key; RRQ/ERQ schemes are
  point-by-point, the ERQ rubrics sum to 20 and carry Analyze-or-higher; no conflicting keys.
- **Accessibility.** Production render inspected at three viewports; no heading skip, no
  missing alt, no document overflow at 360, no clipped element at A4 print, all visible images
  load after scroll; all 36 SVGs carry role/title/desc and `measure-figure-text` exits 0 in both
  font modes.
- **Readability and pedagogy.** HSC register holds; the nine-part cycle is intact in all four
  topics; activities are feasible in the stated Sindhi classrooms; five misconceptions of the
  approved six are named and corrected.

## Why escalate

This is the second and last authorised cycle (ADR-0019). The prior blocking findings were
substantively repaired, but the repair of RRQ 10 introduced a new factual error in the marking
guidance of the unit's capstone integrative item. That is a content defect with a precise,
one-clause repair, and the cycle limit is exhausted, so the disposition is `escalate` rather
than a third repair. The owner may rule on the clause (or authorise a bounded fix) and then
send the unit to a fresh independent reviewer. G3 and G5 stay open; nothing was signed,
published, tracker-edited or accepted.
