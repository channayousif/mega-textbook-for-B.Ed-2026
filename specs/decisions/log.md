## D-2026-0001 - Unretrievable sources may be flagged and passed

- **Status:** confirmed
- **Gate:** G3 (English review), `sources` criterion
- **Scope:** corpus-wide
- **Decided by:** curriculum owner, 2026-09-19
- **Decision:** A source whose text cannot be obtained may be flagged "Could not be retrieved on
  \<date\>" and the work proceeds, rather than blocking the gate indefinitely.
- **Basis:** Four independent G3 reviews of EFMP-302 Units 3-6 (run 002, reports under
  `specs/content/efmp-302/reviews/unit-0N/G3/`) all returned `escalate`, and all four concluded
  independently that the surviving `sources` findings could not be closed by further authoring:
  the publishers do not serve the text to this host. Re-attempts during review reproduced
  itacec.org HTTP 401/403, nacte.org.pk HTTP 404, unesdoc HTTP 403 and ScienceDirect HTTP 403,
  while ERIC and Crossref answered normally in the same sessions.
- **Applied in:** the `## Unverifiable sources` declarations across
  `specs/content/efmp-302/sources/unit-0{1..6}.md` (24 keys), and the rubric amendment in
  `.claude/skills/review-unit/references/g3.md` plus `.claude/skills/review-unit/SKILL.md` without
  which the declaration alone would still force an escalate.
- **Limits:** The source remains unverified; the declaration is not a substitute for reading it.
  A reviewer still fails `sources` where prose relies on such a source for a claim it does not
  disclose as uncorroborated, or states more than the declaration supports.


---

## D-2026-0002 - EFMP-302 Unit 6 activity design: the one-page plan

- **Status:** confirmed
- **Gate:** G1 (unit-spec)
- **Scope:** EFMP-302, Unit 6
- **Decided by:** curriculum owner, 2026-09-19
- **Decision:** Unit 6's worked-example activity is the **one-page** development plan, built in
  about twenty minutes and reviewed at a named date, carrying the six blocks of Topic 6.4. The
  competing one-term design, which named one activity from each "ways to continue developing"
  category, is superseded.
- **Basis:** The G3 run-003 review of Unit 6 found `content-spec.md` "## Unit 6" stating both
  designs in the same subsection with no amendment note, which is a contradiction in the G1
  authority itself rather than a defect the author could resolve. `topic-04.mdx:131-143` follows
  the one-page design and `:77-79` argues directly against building a plan from one activity per
  category, so the authored unit already embodies the decision. Escalated because a reviewer
  cannot choose between two readings of an approved spec; that is a scope decision under
  Constitution Art. II.3 and Art. VII.1.
- **Applied in:** `specs/content/efmp-302/content-spec.md` "## Unit 6", both the
  `**Worked-example / activity concepts**` bullet and the `**Worked-examples plan**` paragraph,
  the superseded wording recorded rather than silently deleted.
- **Limits:** Settles Unit 6 only. It does not change the assessment blueprint, the sub-topic
  checklist, or any other unit's activity design.

---


---

## D-2026-0003 - `.specify/Course_guides_and_Scheme/` is a superseded departmental variant set

- **Status:** confirmed
- **Gate:** G0 (course intake), `identity` criterion
- **Scope:** corpus-wide, all eight files in that folder
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** the guides in `.specify/Course_guides_and_Scheme/` are a **superseded departmental
  variant set** issued by the Department of Early Childhood and Elementary Education, Elsa Qazi
  Campus. They are retained for provenance only. Where one conflicts with a Faculty course guide
  or with the revised board Scheme, it does **not** govern. Credit hours for EFMP-301 and
  EFMP-302 stand at **`3 (3-0)`**, as `catalog/courses.json` already records, and the CLO
  numbering of the Faculty guides governs the SLO traces in both courses' specs.
- **Basis:** the first intake evaluation (Art. VII.8) found that two documents both present as the
  EFMP-302 course guide and disagree on credit hours, the `Major:` line and the order of CLOs 1
  and 2. Tracing the pattern found EFMP-301 in the same position. Where a file exists in that
  folder it states `(0-3)`; the Faculty guides and the revised Scheme state `(3-0)`. G-2026-05
  already held that credit-hour values are a property of the degree-awarding scheme.
- **Limits:** settles precedence for that folder. It does not revise any unit's content, and it
  does not pre-decide a future conflict on something other than credit hours or CLO order; those
  are still decided on their merits under Art. II.3.
- **Applied in:** `specs/gaps.md` G-2026-07 resolved; a provenance README added to the folder so
  the question cannot recur silently.


---

## D-2026-0004 - `D-2026-0002` extends beyond Unit 6

- **Status:** confirmed
- **Gate:** G1 (unit-spec)
- **Scope:** EFMP-302, course-wide
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** the one-page development plan settled by `D-2026-0002` is the course's design
  wherever that activity appears, not only in Unit 6. The *One-term PD plan* practicum item in
  `content-spec.md` "## Course review plan" is corrected to the one-page design, with the
  superseded wording recorded rather than deleted.
- **Basis:** Unit 6's G3 run-007 review found the superseded design alive one section outside
  `D-2026-0002`'s declared "Unit 6 only" scope, and the first intake evaluation found it
  independently. Same design, same course, same reasoning; a student following the practicum
  would have built the plan Topic 6.4 argues against.
- **Limits:** settles EFMP-302 only. It does not change the assessment blueprint or any other
  course's activity design.


---

## D-2026-0005 - No blanket waiver of ADR-0019's two-cycle repair limit

- **Status:** confirmed
- **Gate:** G3 (English review)
- **Scope:** corpus-wide
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** ADR-0019 section 2's limit of two repair-and-review cycles per stage stands. The
  EFMP-302 units that exceeded it (Unit 3 at six cycles, Unit 4 at seven, Units 5 and 6 at four)
  are **not** granted a retrospective waiver and are **not** authorised for further cycles. Their
  open findings route to the content-improvement loop.
- **Basis:** cycles five through seven on this course did not converge. They were not one defect
  resisting repair; each surfaced new defects, several introduced by the preceding repair. Raising
  the limit would have bought more of the same. The provisional publication tier already lets a
  unit be visible and honest with open findings recorded, which is the intended relief.
- **Limits:** a specific unit may still be granted a specific additional cycle by the owner. This
  refuses the blanket waiver, not every future exception.

---


---

## D-2026-0006 - EFMP-304 course identity and the six-unit partition, including the guide's repeated 5.4

- **Status:** pending-owner-review
- **Gate:** G0 intake
- **Scope:** EFMP-304 only. Settles the course's identity fields and the top-level unit partition,
  including how the guide's duplicated sub-topic number is carried. Settles nothing about the
  calendar, the reading list or any assessment blueprint.
- **Decided by:** agent:evaluator, 2026-09-20
- **Decision:**
  1. **Identity.** EFMP-304, "Critical Thinking and Reflective Practices", **3 (3-0)** credit
     hours, Semester 2, category "Major: Professional", as `catalog/courses.json:86-92` already
     records. No change to the catalog is required and none is made.
  2. **Partition.** The course is the guide's **six numbered units**, with the guide's own titles:
     1 Understanding Critical Thinking, 2 Recognizing and Analyzing Arguments, 3 Basic Logic
     Concepts and Analyzing the Argument, 4 Becoming a Reflective Teacher, 5 Engaging in Reflective
     Practice, 6 Creating and Maintaining Reflective Journals.
  3. **The repeated 5.4.** The guide numbers **5.4 twice**, at
     `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:709` ("Knowing ourselves as a
     practitioner") and `:710` ("Frameworks/Models for Reflection"). Both lines carry distinct
     content and neither may be dropped without losing guide scope. The second is carried as a
     distinct sub-topic under the synthetic guide ref **`5.4b`**, exactly as
     `specs/content/efmp-304/content-spec.md:647` records it. This is a **within-guide numbering
     slip**: only one document is involved, no board Scheme or second guide is in conflict, and
     nothing about course scope changes. The evaluator skill's `partition` criterion permits an
     evaluator to resolve exactly this case under a `D-` code, and this is that case, stated
     explicitly as the criterion requires.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt`, the EFMP-304 block at
  `:609-756`. Code `:613`, title `:616` (the guide's ampersand against the Scheme's "and" is
  typographic, not a discrepancy), credit hours `:621` ("3", stated with no theory/practical
  split), semester `:623`. Unit headings at `:677`, `:686`, `:692`, `:697`, `:704`, `:712`. The
  duplicate at `:709-710`.

  The revised board Scheme, the owner's designated final authority, gives
  `EFMP-304 / Critical Thinking and Reflective Practices / 3 (3-0)` at
  `Scheme-and-Course-guides/extracted-text/B.Ed 4 Year 2026 revised after board.txt:154-160`, in
  its Semester II block. **There is no Article II.3 conflict to escalate**: the guide states a
  credit-hour total and no split, so it does not contradict the Scheme's `(3-0)`; the Scheme
  supplies the split, which is the posture G-2026-02 and G-2026-05 already established for exactly
  this pattern. `.specify/Course_guides_and_Scheme/` contains **no EFMP-304 file**, verified
  against the bound manifest's own path list, so `D-2026-0003` has nothing to act on here and the
  spec's precedence note at `content-spec.md:24-28` is correct.

  Note for the record: `content-spec.md:622-623` and `:815` both cite the duplicate 5.4 as being
  at guide lines "714 and 716". Those lines are guide 6.1 and 6.3. The duplication is real and is
  at `:709-710`. This decision rests on the verified lines, not on the spec's citation of them.
- **Bound to:** `specs/content/efmp-304/intake/manifest.json`, manifest digest
  `94eee898b92dc0c1bc9845fc06afe60629456bd35c0ff667ac04bfb142efd769`, 56 inputs at commit
  `778b76e`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs`; every path and every digest matched, with no extra and no
  missing entry. **Any change to a bound input voids this approval** (Art. VII.8.5).
  **Recording this decision itself changes two bound inputs** (`specs/decisions/log.md` and
  `specs/gaps.md`), because `bound()` excludes `/intake/` but not the two registers an
  evaluator is required to write to. The digest above is the state this judgement rested on,
  at commit `778b76e`; see `G-2026-15`. Freshness under Art. VII.8.5 should be read against
  the other 54 inputs.
- **Limits:** Does **not** settle the week schedule or the term length: those are escalated as
  `G-2026-13` and the calendar is expressly outside this decision. Does **not** settle the reading
  list (`G-2026-14`). Does **not** approve any unit's assessment blueprint. Does **not** authorise
  authoring: `content-spec.md` remains at `status: draft`. Certifies no content, qualifies no
  reviewer, authorises no publication.


---

## D-2026-0007 - EFMP-304 sub-topic coverage, outcome traces, structure and decision residue

- **Status:** pending-owner-review
- **Gate:** G1 unit-spec
- **Scope:** EFMP-304, the six `### Sub-topic checklist` and `### Topic list` tables, the
  CLO/SLO traces, and structural conformance to the bound style guide and contracts. Excludes the
  reading list, the week schedule, and Unit 1's unit-end assessment blueprint.
- **Decided by:** agent:evaluator, 2026-09-20
- **Decision:**
  1. **Coverage is complete and adds nothing.** The guide enumerates **32** numbered items across
     the six units (8 + 5 + 4 + 5 + 5 + 5). The spec's checklists carry **44** rows
     (14 + 8 + 4 + 7 + 5 + 6). Every one of the 32 guide items appears, and **every one of the 12
     extra rows is a decomposition of a compound bullet the guide's own text spells out**:
     `1.1:678` two sentences to 2 rows; `1.4:681` "Classroom, Workplace and Life" to 3;
     `1.6:683` "Statements, Claims, Issues and Arguments" to 4; `2.1:687` two sentences to 2;
     `2.2:688` two items to 2; `2.4:690` "Premises and Conclusions" to 2; `4.1:699` three named
     terms to 3; `6.2:715` "create and maintain" to 2. That is 12 exactly. **No row sits under a
     bare guide heading with no textual ancestor**, which is what distinguishes this course from
     the EFMP-302 finding recorded as `G-2026-08`.
  2. **The outcome traces hold.** The guide's six course outcomes at `:651-675` are paraphrased
     faithfully at `content-spec.md:32-43`. Each of the six has at least one unit whose *guide
     topics* actually deliver it: CLO 1 to Units 1 and 4, CLO 2 to Units 1 to 3, CLO 3 to Unit 4
     (guide `4.2:700`), CLO 4 to Unit 5 (guide `5.2:707` and `5.4b:710`), CLO 5 to Units 5 and 6,
     CLO 6 to Unit 6 (guide `6.1-6.4:714-717`). **No SLO lacks a guide ancestor and no CLO is
     orphaned**, so the EFMP-302 `G-2026-10` failure mode is absent here.
  3. **Structure conforms.** Front matter validates against
     `contracts/content-spec-frontmatter.schema.json`. All seven required course-level sections are
     present, and all ten required per-unit blocks are present in all six units. The
     checklist-to-topic partition is **total and disjoint in every unit**, every checklist `Topic`
     cell equals its `### Topic list` row label, and every `**Depth budget**` sub-topic and topic
     count matches its tables. Every topic plans at least two figure carriers and every unit plans
     at least one concept-map, flowchart or timeline (Art. III.10, `style-guide.md:493-495`).
  4. **No decision residue.** All five confirmed entries above were swept against the **whole**
     spec, not only the sections they name. `D-2026-0001` is invoked at `content-spec.md:104-109`
     within its Limits. `D-2026-0002` and `D-2026-0004`'s superseded one-term / one-activity-per-
     category design appears **nowhere**, including in `## Course review plan` (`:165-198`), which
     is where it survived on EFMP-302; the single cross-reference at `:158` names the one-page
     design, which is the post-`D-2026-0004` state. `D-2026-0003` is correctly applied.
     `D-2026-0005` is not evaded: no additional review cycles are assumed anywhere.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:677-718` for the unit outline
  and `:651-675` for the outcomes; `specs/content/style-guide.md` v4.5 for the structural rules;
  `specs/content/efmp-304/content-spec.md` throughout. The guide determines items 1 and 2 directly,
  because both are a reading of the guide's own enumerated text against the spec's tables. Items 3
  and 4 are determined by bound repository rules rather than by the guide, and are approved on that
  footing.

  Deterministic checks actually run at HEAD `f0ccbe9`, with real exit codes:
  `npm run check:no-em-dash` **0**; `npm run validate:content` **0**; `npm run check:bloom-bands`
  **0**; `npm run check:concept-graph` **0**; `npm run check:depth-gate` **0**;
  `npm run check:pipeline-gate` **1** (10 findings, **all EFMP-302**, none touching EFMP-304).
  `check:depth-gate`'s exit 0 is **vacuous for this course**: `scripts/check-unit-depth.mjs:63`
  walks `docs/` and EFMP-304 has no authored unit, so the gate never parsed these tables. The
  partition, `Topic`-column and `**Depth budget**` invariants above were therefore replayed
  directly against the bound spec using the gate's own parsers (`unitSectionLines`,
  `parseTopicList`, `parsePipeTable`, `tableAfterHeading`), reproducing
  `scripts/lib/unit-depth.mjs:300-314`. They passed for all six units.
- **Bound to:** `specs/content/efmp-304/intake/manifest.json`, manifest digest
  `94eee898b92dc0c1bc9845fc06afe60629456bd35c0ff667ac04bfb142efd769`, 56 inputs at commit
  `778b76e`, independently recomputed and matched. **Any change to a bound input voids this
  approval** (Art. VII.8.5).
  **Recording this decision itself changes two bound inputs** (`specs/decisions/log.md` and
  `specs/gaps.md`), because `bound()` excludes `/intake/` but not the two registers an
  evaluator is required to write to. The digest above is the state this judgement rested on,
  at commit `778b76e`; see `G-2026-15`. Freshness under Art. VII.8.5 should be read against
  the other 54 inputs.
- **Limits and what remains blocked:**
  - **Criterion 5 `readings` is not approved.** `G-2026-14`. `## Reading list` and every unit's
    `**Mapped readings**` line are blocked.
  - **Criterion 6 `blueprint` failed for Unit 1 and is not approved for it.**
    `content-spec.md:317-320` sets "ERQs (5) ... one per topic plus one integrative". Unit 1 has
    **five** topics, so its own floor demands **six** ERQs against a bank
    `specs/content/style-guide.md:229` fixes at **exactly 5**. Units 2 to 6 have four topics each
    and their floors resolve to exactly 5, so only Unit 1 is affected. Unit 1's MCQ and RRQ floors
    (two per topic across five topics) land on exactly 10 of 10, leaving no headroom for an
    integrative item in either band. **Unit 1's `**Unit-end assessment blueprint**` is blocked**
    until the line is corrected; this is a repair against the bound style guide, not a question
    for the owner. Units 2 to 6 blueprints are approved.
  - **The week schedule is not approved.** `G-2026-13`. The "Weeks N-M" line opening each unit
    subsection is blocked with it.
  - **The formative/summative attribution is not settled.** The guide's marks table at `:743-756`
    is guide-given and is approved as transcribed at `content-spec.md:50-57`. The spec's reading of
    it as "30 formative / 70 summative", which places attendance and the reflection file on the
    formative side, is a bucketing judgement the guide does not state. No gate depends on it.
  - Reported for repair, needing no owner decision: the guide-line citations at
    `content-spec.md:30` (course outcomes are at `:651-675`, not `:646-663`), `:88` (the reading
    list begins at `:721`, not `:724`), and `:622` and `:815` (the duplicate 5.4 is at `:709-710`,
    not `:714` and `:716`); the "one row per leaf bullet" derivation note repeated in all six unit
    preambles, which describes a transcription where the spec performs a documented decomposition;
    and the `### Curated-supplementary` heading, which drops the "(open access)" that
    `specs/007-content-depth-standard/contracts/content-spec-v2.md:32` specifies.
  - `status` stays **`draft`**. Authoring remains blocked under Spec 006 FR-002. This decision
    certifies no content, qualifies no reviewer and authorises no publication (Art. VII.8.4).

---


---

## D-2026-0008 - EFMP-301 Unit 1's one-directional source gap is accepted as disclosed

- **Status:** confirmed
- **Gate:** G3 (English review), `sources` criterion
- **Scope:** EFMP-301 Unit 1, topic-02
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** the absence of an open-access source for what school practice contributes *back* to
  psychology is **accepted as disclosed**. The prose already states the limit, keeps the claim
  short and uncontroversial, and attributes it to the guide bullet rather than to a source.
- **Basis:** the direction psychology to education is well served (Seifert & Sutton 2009); the
  reverse has no introductory-level open-access treatment that could be verified from this host.
  Inventing a citation is the failure mode this pipeline exists to prevent, and dropping the guide
  bullet would silently narrow approved scope.
- **Limits:** settles this passage only. If an open-access treatment is found, the improvement loop
  should cite it. Resolves `G-2026-06`.


---

## D-2026-0009 - EFMP-302 Unit 4's five authored sub-topics are confirmed

- **Status:** confirmed
- **Gate:** G1 (unit-spec)
- **Scope:** EFMP-302 Unit 4
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** rows `U4-08` to `U4-12` are confirmed as **authored decompositions** of guide
  sections 4.3 and 4.4, on the same footing as the confirmations already recorded for Units 2 and
  5. Unit 4's checklist preamble now carries the same "expansion, not a transcription" disclosure.
- **Basis:** the guide gives 4.3 ("Applying standards in Practice to guide self-evaluation") and
  4.4 ("Linking standards to the teacher licensing, certification, and appraisal") as **bare
  headings with no bullets at all**, so there was nothing to transcribe. The unit could not be
  authored without decomposing them.
- **Applied in:** `content-spec.md` Unit 4 `### Sub-topic checklist` preamble. The same false
  "one row per leaf bullet" claim was corrected in Units 1, 3 and 6, which are decompositions too;
  those are authoring corrections and needed no decision.
- **Limits:** settles Unit 4's five rows. Resolves `G-2026-08`.


---

## D-2026-0010 - EFMP-302 reading list: `kwakman2003` re-filed, `icka2024` recorded unresolvable

- **Status:** confirmed
- **Gate:** G0/G1, `readings`
- **Scope:** EFMP-302 course reading list
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** `kwakman2003` moves from `### Guide-required` to `### Curated-supplementary`,
  because it appears in neither the Faculty guide nor the departmental variant and was therefore
  never guide-required. `icka2024` stays guide-required, with its **locator recorded as
  unresolvable** in the manner `G-2026-06` uses: cited at bibliographic level only, with the limit
  stated at the point of use.
- **Basis:** a source filed as guide-required that no guide lists misrepresents the approved
  reading list. A guide-listed source with no resolvable locator is the D-2026-0001 situation and
  is handled the same way: flag and proceed.
- **Limits:** settles these two keys. Resolves `G-2026-09`.


---

## D-2026-0011 - EFMP-302 CLO 4 is a guide drafting artefact

- **Status:** confirmed
- **Gate:** G0 (course intake), `outcomes`
- **Scope:** EFMP-302
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** CLO 4 ("Develop skills to plan, implement, and evaluate teaching strategies for
  diverse learners") is recorded as a **drafting artefact in the guide**. **No content is invented
  for it.** The CLO list now says so, and states that Units 5 and 6 tracing to CLO 4 by number is
  **not** evidence the outcome is covered.
- **Basis:** the guide's own unit outline lists no topic that teaches planning, implementing or
  evaluating teaching strategies. Authoring content the guide does not list would silently widen
  approved scope; leaving the numeric traces unannotated would let a reader infer coverage that
  does not exist. If the outcome is owed to the programme, a methods course discharges it.
- **Limits:** settles EFMP-302 only. Resolves `G-2026-10`.


---

## D-2026-0012 - A guide-silent course may record `## Week schedule` as guide-silent

- **Status:** confirmed
- **Gate:** G0/G1 contract
- **Scope:** corpus-wide
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** the **contract is amended, not the spec**.
  `specs/007-content-depth-standard/contracts/content-spec-v2.md` now permits a course whose guide
  carries no week table to record the section as guide-silent, or to record a derived distribution
  **clearly labelled as derived with its basis stated**, for an evaluator to approve or escalate.
  What a spec must not do is present an invented calendar as though the guide supplied it.
- **Basis:** requiring a section the guide cannot supply forces invention, which is the failure the
  contract exists to prevent. EFMP-304's guide has no week table; neither do GENG-300's or
  GENG-301's, which give numbered syllabus sections and no calendar at all. So this is a contract
  defect affecting at least three courses, not a defect in any one spec.
- **Applied in:** the contract; EFMP-304's existing derived-and-labelled schedule now conforms
  without change. Resolves `G-2026-13`.
- **Limits:** relaxes *how* the section may be satisfied, never *whether* a course's teaching
  sequence is recorded.


---

## D-2026-0013 - EFMP-304 authors against a binding open-access floor

- **Status:** confirmed
- **Gate:** G0 (course intake), `readings`
- **Scope:** EFMP-304
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** the G2 open-access floor written into EFMP-304's spec is **binding**: at least two
  verifiable open-access sources bound per unit for Units 1 to 3, at least one for Units 4 to 6,
  resolved through a named registry and recorded with the date of verification. The seven guide
  monographs are cited at **title and bibliographic level only**, with that limit stated at the
  point of use. `pendrey2022` is used **method-only**, since it is explicitly early-years against a
  guide that twice states the course is for secondary teachers. Failure to meet a unit's floor is
  an escalation, never a reason to lean harder on an unopened book.
- **Basis:** all seven readings are print-only with no DOI, and Units 1 to 3 need a named list of
  critical-thinking standards and a formal definition of validity, which title-level support cannot
  carry. This is the exact condition that cost EFMP-302 seven review cycles. The owner has elected
  to author now rather than block on obtaining texts; if copies are obtained, the improvement loop
  deepens the sourcing.
- **Limits:** settles EFMP-304. It does not set a corpus-wide floor, though it is the obvious
  precedent for any other course whose guide list is print-only. Resolves `G-2026-14`.


---

## D-2026-0014 - Standing authorisation to publish gate-checked units

- **Status:** confirmed
- **Gate:** G7 (publish)
- **Scope:** the **15 catalogued courses** in `catalog/courses.json` as of 2026-09-20. Courses
  added later, including any from semesters 3, 5, 6, 7 and 8, are **not** covered and need their
  own authorisation.
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** units of these courses MAY be published in the **gate-checked** tier of
  Constitution Art. VII.7(a) - deterministic gates passed, no reviewer has read them - under the
  "Draft - expert review pending" notice, without a further per-unit decision from the owner.
- **Basis:** Art. VII.1 reserves publication authority to the owner and Art. VII.7(a) requires a
  standing authorisation naming its courses, precisely so the tooling cannot authorise its own
  publications. This supplies it once for the build-out rather than ~90 times. The reasoning is
  ADR-0026's: on the measured EFMP-302 record one unit in six reached a passing review, at four
  to seven cycles each, so the old bar produced review debt rather than a corpus.
- **Limits.** This authorises publication, nothing else. It does not certify content, qualify a
  reviewer, discharge the practicing-teacher gate, or waive any Article VI.1 obligation. It does
  not authorise publishing a unit whose G2 evidence is stale or whose review row is present but
  invalid. It lapses with Art. VII.7's exit condition: when these 15 courses are authored, the
  owner decides again.
- **Known cost, accepted:** G2 proves shape, not truth. Reviews of this course caught a
  fabricated attribution, a false accreditation claim, a fabricated sample size and a figure
  teaching the wrong answer to its own question, and **all four passed the gates**. Publishing
  before review means defects of that class reach readers first, with the notice as the only
  mitigation.



---

## D-2026-0015 - EFMP-304 intake: identity, the six-unit partition, guide coverage and outcome traces

- **Status:** pending-owner-review
- **Gate:** G0 intake
- **Scope:** EFMP-304 only. Settles the identity fields, the six-unit partition including the
  guide's duplicated sub-topic number, the sub-topic coverage of all six checklists, and the
  CLO/SLO traces. Settles nothing about the calendar (`G-2026-16`) and nothing about whether the
  reading floor is enforceable (`G-2026-17`).
- **Decided by:** agent:evaluator, 2026-09-20 (run `agent-evaluator-efmp304-002`)
- **Decision:**
  1. **Identity.** EFMP-304, "Critical Thinking and Reflective Practices", **3 (3-0)** credit
     hours, Semester 2, as `catalog/courses.json:87-92` records. The guide states a credit-hour
     total of 3 with no theory/practical split (`2nd 2026.txt:619-621`); the revised board Scheme
     supplies the split as `3 (3-0)` (`B.Ed 4 Year 2026 revised after board.txt:154-160`). A total
     and a split of that total do not contradict each other, so **there is no Article II.3
     conflict to escalate**, which is the posture G-2026-02 and G-2026-05 already established.
     The guide's ampersand against the Scheme's "and" is typographic. No catalog change is made.
     `.specify/Course_guides_and_Scheme/` contains **no EFMP-304 file**, verified against the
     bound manifest's own path list, so `D-2026-0003` has nothing to act on and the spec's
     precedence note at `content-spec.md:24-28` is correct.
  2. **Partition.** The course is the guide's **six numbered units** under the guide's own titles,
     at `2nd 2026.txt:677`, `:686`, `:692`, `:697`, `:704`, `:712`. The guide gives numbered units,
     not a week table, so the partition is guide-determined and is approved as such.
  3. **The repeated 5.4.** The guide numbers **5.4 twice**, at `2nd 2026.txt:709` ("Knowing
     ourselves as a practitioner") and `:710` ("Frameworks/Models for Reflection"). Both lines
     carry distinct content and neither may be dropped without losing guide scope. The second is
     carried as `U5-05` under the synthetic ref `5.4b` (`content-spec.md:655`). **This is a
     within-guide numbering slip, not an Article II.3 discrepancy**: only one document is
     involved, no board Scheme and no second guide is in conflict, and course scope is unchanged.
     The `partition` criterion permits an evaluator to resolve exactly this case under a `D-` code,
     and this is that case, stated explicitly as the criterion requires.
  4. **Coverage is complete and adds nothing.** The guide enumerates **32** numbered items across
     the six units (8 + 5 + 4 + 5 + 5 + 5, at `:678-685`, `:687-691`, `:693-696`, `:699-703`,
     `:706-710`, `:714-718`). The spec's six checklists carry **44** rows (14 + 8 + 4 + 7 + 5 + 6).
     Every one of the 32 appears exactly once, and every one of the 12 extra rows decomposes a
     compound bullet the guide's own text spells out: `1.1:678` two sentences to 2 rows;
     `1.4:681` "Classroom, Workplace and Life" to 3; `1.6:683` "Statements, Claims, Issues and
     Arguments" to 4; `2.1:687` to 2; `2.2:688` to 2; `2.4:690` "Premises and Conclusions" to 2;
     `4.1:699` three named terms to 3; `6.2:715` "create and maintain" to 2. That is 12 exactly.
     **No row sits under a bare guide heading with no textual ancestor**, which is what
     distinguishes this course from the EFMP-302 finding recorded as `G-2026-08`. Verified
     mechanically: 32 distinct guide refs across the six checklists, 44 rows, no addition.
  5. **The outcome traces hold.** The guide's six course outcomes at `:651-675` are paraphrased
     faithfully at `content-spec.md:32-45`. Each has at least one unit whose *guide topics*
     deliver it: CLO 1 to Units 1 and 4; CLO 2 to Units 1 to 3; CLO 3 to Unit 4 (guide `4.2:700`);
     CLO 4 to Unit 5 (guide `5.2:707`, `5.4b:710`); CLO 5 to Units 5 and 6; CLO 6 to Unit 6 (guide
     `6.1-6.4:714-717`). **No SLO lacks a guide ancestor and no CLO is orphaned**, so the EFMP-302
     `G-2026-10` failure mode is absent.
  6. **The reading list is present and every entry resolves to a real work** (guide `:720-741`,
     seven monographs). Its *usability* was escalated as `G-2026-14` and settled by the owner in
     **`D-2026-0013`**; this decision does not reopen it. Verified that the spec now expresses that
     ruling: the floor is stated as binding at `content-spec.md:117-128` (at least two verified
     open-access sources per unit for Units 1 to 3, at least one for Units 4 to 6, through a named
     registry - Crossref, OpenAlex, ERIC or DOAJ - recorded with the date of verification);
     `pendrey2022` is method-only at `:99`, `:576` and `:773`; the title-level limit on the
     monographs is stated at `:104-109`. The guide's "Thousand Oaks, CA: Crown" for `osterman2004`
     and `taggart2005` is a guide-side publisher slip, correctly corrected to Corwin Press at
     `:101-102` with the correction disclosed rather than made silently.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt`, the EFMP-304 block at
  `:609-756`: code `:613`, title `:616`, credit hours `:621`, semester `:623`, outcomes `:651-675`,
  unit outline `:677-718`, readings `:720-741`, marks table `:743-756`. The revised board Scheme at
  `B.Ed 4 Year 2026 revised after board.txt:154-160`. Items 1 to 5 are determined by the guide
  directly, because each is a reading of the guide's own enumerated text against the spec's tables.
  Item 6 rests on the guide for presence and on the owner's confirmed `D-2026-0013` for usability.
- **Bound to:** `specs/content/efmp-304/intake/manifest.json`, manifest digest
  `95b496c8e70cba5742cde60143dcf103b8a52dc8bd67e83b5ee7bb7bf5e7f32f`, **54 inputs** at commit
  `df6e6d3f100b473ef4e75878387485f88ecf974c`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same root set `prepare-intake-evidence.mjs` uses:
  every path and every digest matched, with no extra and no missing entry, and the recorded
  `manifest_digest` reproduced from both the file's map and a fresh read from disk. The `registers`
  field also matched. **Any change to a bound input voids this approval** (Art. VII.8.5). Per the
  `G-2026-15` fix, `specs/decisions/log.md` and `specs/gaps.md` are recorded in `registers` and are
  deliberately **not** freshness-bearing, so recording this decision does not void it.
- **Limits:** Does **not** settle the week schedule or the term length (`G-2026-16`). Does **not**
  settle whether the `D-2026-0013` floor is enforceable (`G-2026-17`). Does **not** approve any
  unit's assessment blueprint or structural conformance; those are `D-2026-0016`. Certifies no
  content, qualifies no reviewer, authorises no publication (Art. VII.8.4).


---

## D-2026-0016 - EFMP-304 unit-spec: assessment blueprints, structural conformance, no decision residue

- **Status:** pending-owner-review
- **Gate:** G1 unit-spec
- **Scope:** EFMP-304, the six `### Sub-topic checklist` and `### Topic list` tables as structures,
  the six `**Unit-end assessment blueprint**` blocks, the `**Depth budget**` and `**Figure plan**`
  lines, and conformance to the bound style guide and contracts. Excludes the week schedule
  (`G-2026-16`) and the enforceability of the reading floor (`G-2026-17`).
- **Decided by:** agent:evaluator, 2026-09-20 (run `agent-evaluator-efmp304-002`)
- **Decision:**
  1. **All six assessment blueprints are internally consistent and consistent with the style
     guide.** `specs/content/style-guide.md:227-230` fixes the bank at exactly 10 MCQs, 10 RRQs
     and 5 ERQs per `###` band, with at least one ERQ rubric demanding Analyze-or-higher. The
     arithmetic was checked on **all six units**, not only the one previously at fault:
     - **Unit 1** has **five** topics. Its ERQ line at `content-spec.md:320-326` now reads
       "exactly one per topic across 1.1 to 1.5", with the Topic 1.5 item doubling as the
       integrative one. Five topics at one each is **5**, which matches the fixed bank. The
       previous "one per topic plus one integrative" demanded six against a bank of five and was
       the blocker at run 001; it is repaired. The spec also states correctly at `:327-328` that
       Unit 1's MCQ and RRQ floors (two per topic across five topics) land on exactly 10 of 10, so
       both bands are saturated and no item may be spent on a topic twice.
     - **Units 2 to 6** each have **four** topics, so "one per topic plus one integrative"
       resolves to 4 + 1 = **5**, and their MCQ/RRQ floors of two per topic resolve to 8 of 10,
       leaving headroom. Checked at `:416-422`, `:516-521`, `:610-615`, `:709-715`, `:810-816`.
     - Bloom bands match the style guide in every unit (MCQ Remember to Apply, RRQ Understand to
       Analyze, ERQ Analyze to Evaluate/Create), and every unit carries the Analyze-or-higher ERQ
       requirement. The `## Course review plan` bank of ~15/~10/~5 at `:183-185` is permitted:
       `style-guide.md:234-235` fixes **no** count for `course-review.mdx`.
     No floor the spec sets would be breached by its own items in any unit.
  2. **Structure conforms.** Front matter (`course_code: EFMP-304`, `status: draft`) validates
     against `contracts/content-spec-frontmatter.schema.json`. Every required course-level section
     is present and in contract order: `## Course-wide items`, `## Course Description`,
     `## Reading list` with both `### Guide-required` and `### Curated-supplementary (open access)`,
     `## Week schedule`, `## Standards & frameworks anchors`, and the v3 addition
     `## Course review plan`. Each of the six unit subsections carries its full block set. Every
     topic plans at least two figure carriers and every unit plans at least one concept-map,
     flowchart or timeline (Art. III.10). `## Week schedule` conforms to the contract **as amended
     by `D-2026-0012`**: it is a derived distribution, clearly labelled derived at
     `content-spec.md:132-135` with its basis stated. Conformance of form is all that is decided
     here; the distribution itself is escalated as `G-2026-16`, which is the second of the two
     dispositions `D-2026-0012` reserved to the evaluator.
  3. **No decision residue.** All twelve `confirmed` entries were swept against the **whole**
     spec, not only the sections their scope lines name. `D-2026-0001` is invoked at `:104-109`
     within its Limits. `D-2026-0002` and `D-2026-0004`'s superseded EFMP-302 activity design
     appears **nowhere**, including in `## Course review plan` (`:165-197`), which is the section
     one away from the declared scope where it survived on EFMP-302; the five practicum briefs are
     all EFMP-304's own, and the single cross-reference at `:158-159` names the one-page design,
     which is the post-`D-2026-0004` state. `D-2026-0003` is correctly applied and correctly found
     inapplicable. `D-2026-0005` is not evaded: no additional review cycle is assumed anywhere.
     `D-2026-0012` and `D-2026-0013` are both reflected in the body, not only in the closing
     section. `D-2026-0014` introduces no superseded design into this spec.
- **Basis:** `specs/content/style-guide.md` for the bank, Bloom bands and visual density;
  `specs/007-content-depth-standard/contracts/content-spec-v2.md` and
  `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md` for the section set and the per-unit
  tables; `contracts/content-spec-frontmatter.schema.json` for the front matter;
  `specs/decisions/log.md` for the residue sweep. These are determined by bound repository rules
  rather than by the course guide, and are approved on that footing, as the `structure` criterion
  contemplates.

  **Deterministic checks actually run at HEAD `ea9f565`, with real exit codes:**
  `npm run check:no-em-dash` **0**; `npm run validate:content` **0**; `npm run check:bloom-bands`
  **0**; `npm run check:concept-graph` **0**; `npm run check:depth-gate` **0**;
  `npm run check:figures` **0**; `npm run check:no-answer-keys` **0**; `npm run check:docs-sync`
  **0**; `npm run check:pipeline-gate` **0** (2 certified, 5 gate-checked, all EFMP-302).
  **Every one of these is vacuous for EFMP-304**, because each walks `docs/` and this course has
  no authored unit. A green gate here is evidence of nothing about this spec, and is recorded as
  such rather than cited as a pass. The spec-side invariants were therefore replayed directly
  against the bound spec using the gate's own parsers (`unitSectionLines`, `parseTopicList`,
  `parsePipeTable`, `tableAfterHeading`), reproducing `scripts/lib/unit-depth.mjs:283-314`. For all
  six units: the `Sub-topic IDs` cells form a **total, disjoint partition** of the checklist (no
  unassigned ID, no ID in two rows, no ID assigned that is not in the checklist); every checklist
  `Topic` cell equals its `### Topic list` row label; every `**Depth budget**` sub-topic and topic
  count matches its own tables; every topic carries two figure IDs and every unit at least one
  concept-map, flowchart or timeline. Zero failures across all six.
- **Bound to:** `specs/content/efmp-304/intake/manifest.json`, manifest digest
  `95b496c8e70cba5742cde60143dcf103b8a52dc8bd67e83b5ee7bb7bf5e7f32f`, **54 inputs** at commit
  `df6e6d3f100b473ef4e75878387485f88ecf974c`, independently recomputed with `manifestFor()` and
  matched path for path and digest for digest. **Any change to a bound input voids this approval**
  (Art. VII.8.5). The two registers are in `registers`, not `input_manifest`, per the `G-2026-15`
  fix, so recording this decision does not void it.
- **Effect on `status`:** with `D-2026-0015`, all eight criteria pass, so
  `specs/content/efmp-304/content-spec.md` is set to **`status: approved`**. That releases
  authoring under Spec 006 FR-002 and, separately, makes units publish-eligible under
  `check-pipeline-gate.mjs` FR-016b. **This is not an authorisation to publish.** Publication
  authority is the owner's and was given in `D-2026-0014`; Art. VII.8.4 withholds it from an
  evaluator. See `G-2026-17` for the one condition an owner should weigh before an EFMP-304 unit
  is published in the Art. VII.7(a) gate-checked tier.
- **Limits and what remains open:**
  - **The week schedule is approved as to form only.** The 16-week term and the 3/2/3/3/2/3
    distribution are **not** approved: `G-2026-16`. The `## Week schedule` table and the
    "Weeks N-M" line opening each of the six unit subsections (`:201`, `:332`, `:426`, `:525`,
    `:619`, `:719`) are blocked with it. Nothing else is: authoring does not depend on them and no
    gate reads them.
  - **The `D-2026-0013` reading floor is not enforceable by anything in the repository:**
    `G-2026-17`. This does not reopen `D-2026-0013` and does not block authoring. It is raised
    because approval is what puts these units on the publish path.
  - Reported for repair, needing no owner decision, none blocking:
    (a) `content-spec.md:820` states "All three items below now carry **owner rulings**". Items 1
    and 3 do (`D-2026-0012`, `D-2026-0013`, both `confirmed`). Item 2 cites `D-2026-0006`, which is
    an **evaluator** decision at `pending-owner-review`, not an owner ruling; `:828` attributes it
    correctly but the heading at `:820` overstates it. The repeated 5.4 is re-decided here on the
    guide text under `D-2026-0015.3` and does not depend on `D-2026-0006`.
    (b) `content-spec.md:117-121` requires the registry and the date of verification to be recorded
    in `sources/unit-NN.md`, but `specs/007-content-depth-standard/contracts/sources-consulted.md`
    defines only `Key | Citation | URL/DOI | Supports | Kind` and has **no column for either**.
    The instruction has nowhere to land. See `G-2026-17`.
    (c) `D-2026-0013` requires the title-level limit to be "stated at the point of use". The spec
    states the limit at `:104-109` but carries no instruction to disclose it at the point of use,
    as it does for `pendrey2022` at `:99`. The ruling binds authoring regardless, since
    `specs/decisions/log.md` is a bound G3 input, but the spec would be safer if it said so.
    (d) `content-spec.md:111`'s heading appends " - to be bound at G2, not asserted here" to the
    contract's `### Curated-supplementary (open access)`. No gate parses it; cosmetic only.
    (e) `content-spec.md:225-229`'s decomposition note gives the course-wide totals (32 guide items
    to 44 rows) inside Unit 1's section, whose own figures are 8 to 14. Both numbers are correct;
    the scoping of the sentence is loose.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0017 - EFMP-302 Unit 2 is granted one additional G3 cycle

- **Status:** confirmed
- **Gate:** G3 (English review)
- **Scope:** EFMP-302 Unit 2 only
- **Decided by:** curriculum owner, 2026-09-20
- **Decision:** Unit 2 is authorised for a third G3 review cycle, under the exception
  `D-2026-0005` reserves ("a specific unit may still be granted a specific additional cycle by
  the owner"). This is a single-unit exception and grants nothing to Units 3 to 6, whose refusal
  of further cycles stands.
- **Basis:** this cycle is not needed because the content is defective, which is what separates
  it from the cycles `D-2026-0005` refused. Cycle 2 passed all seven criteria on 2026-09-20.
  What invalidated it was `fac210b`, the `G-2026-19` fix to `review-evidence.mjs`: that script is
  itself a bound input via `reviewScripts()`, so changing the binding rule changed every manifest
  computed under the old one. The bound **file set** for Unit 2's G3 is identical to the one the
  cycle-2 reviewer inspected (0 added, 0 removed); the only differing digest is the evidence
  script's own. Cycles 5 to 7 elsewhere on this course kept surfacing new defects, several
  introduced by the preceding repair. This cycle re-confirms an unchanged unit against a corrected
  rule, which is the opposite situation.
- **Limits:** the cycle must be run by a reviewer independent of the sessions that authored the
  content, performed the repair, and wrote the `G-2026-19` fix. A `pass` restores the provisional
  tier only; it does not certify, because `acceptProvisionalReport` still skips the signed
  reviewer registry. An `escalate` sends Unit 2 to the content-improvement loop with no further
  cycle.

---


---

## D-2026-0018 - EED-313 intake: identity, coverage, outcome traces, blueprint, structure, no decision residue

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EED-313 only. Settles identity, the sub-topic coverage of all four checklists, the
  CLO traces, the assessment blueprints, structural conformance, and the absence of decision
  residue. Does **not** settle the four-unit partition (`G-2026-20`) or the reading list (`G-2026-21`).
- **Decided by:** agent:evaluator, 2026-09-20
- **Decision:**
  1. **Identity.** EED-313, "Classroom Management", **3 (3-0)** credit hours, in the licence track
     (`catalog/courses.json:148-164`, `tracks[0]`). The guide gives the title as "CLASSROOM
     MANAGEMENT" (`ClassroomMgmt_Sept13.txt:107-108`) and the credit total as "3 credits"
     (`:115`). The `(3-0)` split is the catalogue expression of the same total; the guide states no
     split, so there is **no Article II.3 conflict**. The 2026 revision restructured the course away
     with no successor (`licence-blueprint.md:97`), which is why it is authored from the licence
     track; that placement context is consistent with the catalogue and the licence-blueprint.
  2. **Coverage is complete and adds nothing.** Verified against the guide's unit outlines
     (`ClassroomMgmt_Sept13.txt:168-189`, `:193-201`, `:207-216`, `:219-238`):
     - **Unit 1** (weeks 1-4) → 19 rows `U1-01..U1-19` (`content-spec.md:103-121`): the opening
       question, the three learning theories, management-as-maximising-learning, the philosophy
       question, the well-managed-classroom question, the observation week (W2), the physical and
       social features, the discipline/management distinction, the environment-choice question, and
       the four W4 design bullets each appear once. The two W4 bullets "Employ physical
       facilities..." and "Build the social environment" are merged into `U1-19`, a faithful
       reading of a single design act rather than an omission.
     - **Unit 2** (weeks 5-8) → 9 rows `U2-01..U2-09` (`:191-200`): curriculum-as-management, the
       philosophy-consistent plan, the four-stage cycle (split into `U2-03..U2-06`), and
       differentiation / multigrade / overcrowding each once.
     - **Unit 3** (weeks 9-11) → 9 rows `U3-01..U3-09` (`:245-253`): routines defined, time bought,
       multigrade and special-needs routines, the three subject-specific routines, and
       co-operation/collaboration each once.
     - **Unit 4** (weeks 12-15) → 12 rows `U4-01..U4-12` (`:299-310`): community defined,
       participation and its practices, involvement (including the multigrade variant), the ethic
       of care with its two sub-bullets, and accountability / breakdown / unexpected events each
       once.
     **No row sits under a heading with no guide ancestor**, and every guide weekly theme appears
     exactly once.
  3. **The outcome traces hold.** The guide's six course outcomes at
     `ClassroomMgmt_Sept13.txt:148-155` are reproduced verbatim at `content-spec.md:39-44`. Each has
     at least one unit whose guide topics deliver it (Unit 1 → outcomes 1, 2; Unit 2 → 3, 4;
     Unit 3 → 5; Unit 4 → 6, at `:80`, `:178`, `:231`, `:284`). No outcome is orphaned and no
     outcome lacks a guide ancestor.
  4. **All four assessment blueprints are internally consistent and consistent with the style
     guide.** `specs/content/style-guide.md` fixes the bank at exactly 10 MCQs, 10 RRQs and 5 ERQs
     per unit. Every unit uses that bank (`:161-167`, `:224-225`, `:277-278`, `:335-336`), with
     MCQ Remember-to-Apply, RRQ Understand-to-Analyze, ERQ Analyze-to-Evaluate/Create, and an
     Analyze-or-higher integrative ERQ. Per-topic MCQ/RRQ floors (two per topic) are saturated
     where the topic count makes them exact and leave headroom where it does not. The guide gives
     no course-specific weighting, so the fallback to the Constitution Art. III.7 default
     (60/40) at `:48-49` is correct.
  5. **Structure conforms.** Front matter (`course_code: EED-313`, `status: draft`) validates
     against `contracts/content-spec-frontmatter.schema.json`. Each of the four unit subsections
     carries the full contract-required block set. The spec-side invariants were replayed directly
     (the deterministic gates walk `docs/`, which has no authored EED-313 unit yet, so they are
     vacuous for this spec): for every unit the `Sub-topic IDs` cells form a total, disjoint
     partition of the checklist (no unassigned ID, no ID in two rows, no ID assigned that is not
     in the checklist); every checklist `Topic` cell equals its `### Topic list` row label; every
     `**Depth budget**` sub-topic and topic count matches its own tables; every topic carries two
     figure IDs and every unit at least one concept-map, flowchart or timeline (Art. III.10).
     Zero failures across all four units.
  6. **No decision residue.** The spec was swept for superseded designs: no EFMP-302/304 activity
     patterns, no `D-2026-0002`/`D-2026-0004` superseded practicum design, no `D-2026-0003`
     inapplicability (the spec cites the extracted-text guide, not the `.specify/` tree). The only
     cross-course mention is the licence-blueprint reference (`:17`), which names a project
     document, not a superseded design. `D-2026-0013` is EFMP-304-specific and does not apply.
- **Basis:**
  `Scheme-and-Course-guides/extracted-text/course-guides-2025/ClassroomMgmt_Sept13.txt`: title
  `:107-108`, credits `:115`, prerequisites `:117`, outcomes `:148-155`, unit outlines
  `:168-238`, suggested resources `:250-274`, Unit 5 `:244-248`. `catalog/courses.json:148-164`
  for code/title/track. `specs/content/licence-blueprint.md:97` for the 2026 absence. Items 1 and 3
  are determined by the guide directly; items 2, 4, 5, 6 rest on the guide for content and on the
  bound style guide and contracts for form.
- **Bound to:** `specs/content/eed-313/intake/manifest.json`, manifest digest
  `f72884a17c9228d448a945e478caa2ca53bd5f3ea5e6fc909076ab6c0180de25`, **54 inputs** at commit
  `45fafa8c72ae14b920ed35d685e884ffceaf7b10`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same `intakeRoots('eed-313')` root set the prepare
  script uses (root `.`, repo-relative paths): every path and every digest matched, with no extra
  and no missing entry, and the recorded `manifest_digest` reproduced. The `registers` field also
  matched. **Any change to a bound input voids this approval** (Art. VII.8.5). The two registers
  are in `registers`, not `input_manifest`, so recording this decision does not void it.
- **Limits and what remains open:**
  - **The four-unit partition is not approved.** The guide numbers **five** units; the spec drops
    Unit 5 "Course review" (`G-2026-20`). The partition criterion is therefore blocked.
  - **The reading list is not approved.** The guide lists six suggested resources; the spec lists
    three and omits Evertson & Emmer 2009, Henley 2009, Marzano 2003 and Vincent (`G-2026-21`).
    `D-2026-0001` governs unretrievable sources.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no content,
    qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0019 - GENG-300 intake: identity, partition, coverage, outcomes, readings, blueprint, structure, no decision residue

- **Status:** pending-owner-review
- **Superseded in part:** the three-unit partition (Scope and items 2 to 4) is replaced by the
  four-unit partition in `D-2026-0114` (owner, 2026-12-16). The rest of this entry is unchanged.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GENG-300 only. Settles identity, the three-unit partition, the sub-topic coverage of all
  three checklists, the CLO traces, the reading list, the assessment blueprints, structural
  conformance, and the absence of decision residue.
- **Decided by:** agent:evaluator, 2026-09-22
- **Decision:**
  1. **Identity.** GENG-300, "Functional English", **3 (3-0)** credit hours, General Education,
     bilingual: false. Matches `catalog/courses.json:8-14` and `1st 2026.txt:1-3`. No Article II.3
     conflict.
  2. **Partition follows the guide.** The guide numbers three syllabus sections (`1st 2026.txt:33-56`);
     the spec maps them 1:1 to three units (Foundations; Comprehension and Analysis; Effective
     Communication).
  3. **Coverage is complete and adds nothing.** Verified against the guide's three sections
     (`1st 2026.txt:33-56`): Section 1 → U1-01..U1-07, Section 2 → U2-01..U2-04, Section 3 →
     U3-01..U3-07. Every guide sub-topic appears exactly once; the spec introduces no sub-topic the
     guide lacks.
  4. **Outcomes traced.** The four CLOs are reproduced verbatim from the guide (`1st 2026.txt:19-32`).
     Unit 1 → CLO 1, 3; Unit 2 → CLO 2; Unit 3 → CLO 3, 4.
  5. **Readings present.** The guide lists 10 suggested readings (`1st 2026.txt:63-72`); the spec
     reproduces all 10. All are real, published works.
  6. **Blueprints consistent.** Each unit carries a 10/10/5 bank with MCQ Remember-Apply, RRQ
     Understand-Analyze, ERQ Analyze-Evaluate/Create, and per-topic minimums. Consistent with the
     style guide.
  7. **Structure conforms.** The spec carries the full contract-required block set. Deterministic
     checks pass. The `check:source-floor` failure is expected at intake (sources are authored with
     units, not at intake); non-blocking.
  8. **No decision residue.** D-2026-0012 (guide-silent week schedule) is applied correctly. No
     other confirmed decisions touch GENG-300.
- **Basis:**
  `Scheme-and-Course-guides/extracted-text/1st 2026.txt`: title `:1-3`, CLOs `:19-32`, syllabus
  `:33-56`, readings `:63-72`. `catalog/courses.json:8-14` for code/title/credits/track.
  `specs/content/geng-300/content-spec.md` for the full unit breakdown, checklists, topic lists,
  depth budgets, figure plans, and assessment blueprints.
- **Bound to:** `specs/content/geng-300/intake/manifest.json`, manifest digest
  `c1e8972a645d3db867f277ad539d87b42fc2f48bde56a8f0f01b140392c66f674`
- **Limits:** does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no
  content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0020 - GNAS-301 intake: identity, coverage, outcome traces, blueprint, structure, no decision residue

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GNAS-301 only. Settles the identity fields, the sub-topic coverage of all six
  checklists, the CLO traces, the assessment blueprints, structural conformance, and the absence
  of decision residue. Does **not** settle the six-unit partition (`G-2026-22`) or the reading
  list's usability and open-access floor (`G-2026-23`).
- **Decided by:** agent:evaluator, 2026-09-23
- **Decision:**
  1. **Identity.** GNAS-301, "Environmental Science", **3 (2-1)** credit hours, Semester 1,
     General Education, bilingual (the catalog carries no `bilingual` flag for this course; in
     Semester 1 only GENG-300 carries `false`, so the bilingual default holds). Matches
     `catalog/courses.json` (`semesters[0].courses[1]`) and the guide header
     (`1st 2026.txt:143-150`: code `:143`, title `:146`, "Credit Hours 3" `:148`, "1st Semester"
     `:149-150`; the dash inside the guide's "GNAS- 301" is typographic). **No Article II.3
     conflict remains to adjudicate**: `G-2026-02` (resolved, owner, 2026-09-10) already settled
     this course's code (GNAS-301 from the guide, over the scheme's GNAS-401) and credit
     reconciliation (guide total 3, scheme split `3 (2-1)`, catalog resolved to `3 (2-1)`), and
     that decision binds. A total and a split of that total do not contradict each other, the
     posture `G-2026-02`/`G-2026-05` established. Unlike EFMP-304,
     `.specify/Course_guides_and_Scheme/` **does** contain a file for this course
     (`GNAS-401_Environmental_Science.docx`); `D-2026-0003` (confirmed, corpus-wide) governs it:
     that folder is a superseded departmental variant set retained for provenance only. The
     spec cites the Faculty guide only, so `D-2026-0003` is applied, not evaded, and the code
     question it might raise is already `G-2026-02`'s settled ground.
  2. **Coverage is complete and adds nothing.** The guide numbers its outline by week
     (`1st 2026.txt:193-318`): 53 numbered items, of which `7.1 Mid Term Examination` (`:252`)
     and `16.2 Final Term Examination` (`:318`) are examinations, leaving **52 teaching
     sub-topics** (1.1 through 16.1). The spec's six checklists carry exactly **52 rows**
     (7 + 5 + 6 + 15 + 7 + 12). Verified mechanically: every guide teaching ref appears in the
     spec exactly once, no row lacks a guide ancestor, no ref is duplicated, and each unit's
     refs are contiguous and ascending (no guide topic reordered, no week split across units).
     The two examinations are carried as calendar rows in `## Week schedule`, not as
     sub-topics, which is the correct reading of what they are. Transcription normalisations
     are within-guide slips, disclosed by the spec: "responsivities" (`:225`) transcribed as
     "responsibilities" (U1-07); "bio-magnificatio" (`:308`) transcribed as
     "bio-magnification" (U6-09).
  3. **The outcome traces hold.** The guide's five CLOs (`:171-191`) are transcribed verbatim at
     `content-spec.md:42-54`, the single normalisation (CLO 1's "human-environment" en dash to a
     plain hyphen) disclosed at `:36-38`. Every CLO is delivered by at least one unit whose
     guide topics carry it: CLO 1 by Unit 1 (guide 1.1-2.2); CLO 2 by Units 1, 2, 3 and 6
     (guide 1.4, 3.2, 5.1, 16.1); CLO 3 by Units 3, 4, 5 and 6 (guide 6.2, 8.1-8.2, 11.1,
     13.1-13.5); CLO 4 by Units 2, 3, 4 and 5 (guide 3.3-4.2, 5.1, 6.4, 8.3-10.8, 11.4); CLO 5
     by Units 1, 5 and 6 (guide 2.3, 12.2, 16.1). No SLO lacks a guide ancestor and no CLO is
     orphaned, so the EFMP-302 `G-2026-10` failure mode is absent.
  4. **All six assessment blueprints are internally consistent and consistent with the style
     guide.** Every unit carries the fixed 10 MCQ / 10 RRQ / 5 ERQ bank with the style guide's
     bands (MCQ Remember-Apply, RRQ Understand-Analyze, ERQ Analyze-Evaluate/Create, at least
     one Analyze-or-higher ERQ rubric) and a formative 5-8 item set
     (Remember-Understand-Apply). The per-topic minimums saturate without breach: 4 topics x
     >= 2 = 8 <= 10 (Units 1, 3, 5); 3 x >= 3 = 9 <= 10 (Unit 2); 7 x >= 1 = 7 <= 10 (Unit 4);
     6 x >= 1 = 6 <= 10 (Unit 6); ERQs one per topic plus integrative items, all topics
     covered in every unit. The guide's course-specific marks table (`:341-350`) resolves
     arithmetically to Mid 30 / Final 50 / Assignment-Presentation 10 / Attendance 10 = Total
     100, the only arithmetically consistent reading of the scrambled extraction; the spec
     follows it and justifies the deviation from the Constitution Art. III.7 60/40 default in
     the spec itself, which is exactly what Art. III.7 requires ("per-unit deviations MUST be
     justified in the unit spec"). The course-review practice mix (~18 MCQ / ~12 RRQ / ~6 ERQ)
     has no fixed count under the style guide, which the human Content gate judges.
  5. **Structure conforms.** Front matter (`course_code: GNAS-301`, `status: draft`,
     `bilingual: true`) validates against `contracts/content-spec-frontmatter.schema.json`
     (`bilingual` is an additional property, permitted). All course-level sections (`## Course
     Description`, `## Reading list` with `### Guide-required` and
     `### Curated-supplementary`, `## Week schedule`, `## Standards & frameworks anchors`,
     `## Course review plan`) and all per-unit contract blocks (CLO/SLO refs, Key terms,
     Topics, Worked-example / activity concepts, Assessment blueprint, `### Sub-topic
     checklist` with the `Topic` column, `### Topic list`, Depth budget, Prerequisite
     knowledge, Common misconceptions, Mapped readings, Worked-examples plan, International
     best-practice notes, Figure plan, Unit-end assessment blueprint) are present in all six
     units, verified mechanically. The spec-side invariants were replayed directly, because the
     deterministic gates walk `docs/` and GNAS-301 has no authored unit yet: for every unit the
     `Sub-topic IDs` cells form a total, disjoint partition of the checklist; every checklist
     `Topic` cell equals its `### Topic list` row label; every `**Depth budget**` sub-topic and
     topic count matches its own tables; every topic carries two figure IDs from the six-value
     `Kind` vocabulary and every unit at least one concept-map / flowchart / timeline
     (Constitution Art. III.10). Zero failures across all six units. Zero em dash characters
     in the spec.
  6. **No decision residue.** The whole specification was swept for superseded designs, not
     only the sections confirmed decisions name: no one-term or one-page development plan
     (`D-2026-0002`/`D-2026-0004`), no reliance on the `.specify/Course_guides_and_Scheme/`
     tree (`D-2026-0003`), no review-cycle assumptions (`D-2026-0005`), no EFMP-304-specific
     pattern misapplied. `D-2026-0001` is invoked within its Limits: the five unresolvable
     monographs are flagged with the title-level limit stated at the point of use, in the
     reading-list table and on every unit's `**Mapped readings**` line. `D-2026-0012` is
     applied correctly: `## Week schedule` records the calendar as guide-given and the unit
     partition as derived, clearly labelled, with its basis stated. The spec's single mention
     of 60/40 correctly states that the default does not apply. The `D-2026-0013` pattern the
     spec follows is the subject of `G-2026-23`, not residue.
- **Basis:** `Scheme-and-Course-guides/extracted-text/1st 2026.txt`, the GNAS-301 block at
  `:143-366`: code `:143`, title `:146`, credit hours `:148`, semester `:149-150`, description
  `:152-167`, CLOs `:171-191`, week outline `:193-318` (Week 1 `:195`, mid-term `7.1` `:252`
  under Week 7 `:250`, Week 16 `:315`, `16.1` `:317`, final `16.2` `:318`), teaching strategy
  `:320-338`, assessment criteria `:341-350`, recommended books `:352-366` (book 7 at `:366`).
  `catalog/courses.json` (`semesters[0].courses[1]`) for code, title, credit split, category
  and the bilingual default. `specs/content/style-guide.md` (v4.0) and
  `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md` for the blueprint and structure
  clauses. Items 1 to 3 are determined by the guide directly; items 4 and 5 rest on the guide
  for content and on the bound style guide and contracts for form; item 6 rests on the
  confirmed decisions it names.

  Note for the record: the spec's own guide citations read `:152-163` (description), `:169-183`
  (CLOs), `:193-317` (outline), `:352-364` (books) and `:313` ("bio-magnificatio"). The
  verified ranges are `:152-167`, `:171-191`, `:193-318`, `:352-366` and `:308`. Every
  citation's target content is present in the guide and correctly transcribed in the spec; only
  the line ranges are short or off. This decision rests on the verified lines, not on the
  spec's citation of them, in the manner of `D-2026-0006`'s note on the EFMP-304 duplicate.
- **Bound to:** `specs/content/gnas-301/intake/manifest.json`, manifest digest
  `9050a3b7be854c41c20784294c7481008c23277997e0a71baaf572daeff4bea7`, **54 inputs** at commit
  `34f36685231eeb2fefda164794e0723c72aaa93e`. Recomputed independently with `manifestFor()`
  from `scripts/lib/review-evidence.mjs` over the same `intakeRoots('gnas-301')` root set
  `prepare-intake-evidence.mjs` uses: every path and every digest matched, with no extra and no
  missing entry, and the recorded `manifest_digest` reproduced from a fresh read from disk. The
  `registers` field also matched. **Any change to a bound input voids this approval**
  (Art. VII.8.5). The two registers are recorded in `registers`, not `input_manifest`, so
  recording this decision does not void it.
- **Limits and what remains open:**
  - **The six-unit partition is not approved.** The guide numbers its outline by week and gives
    no unit headings, so the partition is a judgement the guide does not determine; it is
    recorded and escalated as `G-2026-22`. The week calendar itself (16 weeks, mid-term at
    Week 7, final at Week 16) **is** guide-given and is approved as such, as are the merge's
    mechanically verified properties (contiguous whole weeks, no reordering, no week split
    across units, the mid-term week excluded, 16.1 taught in the examination week per the
    guide's own placement).
  - **The reading list's usability and the open-access floor are not approved.** Five of the
    seven guide-required entries do not resolve as printed, and the spec's two-per-unit
    open-access floor follows the EFMP-304 precedent (`D-2026-0013`) whose scope names that
    course only; escalated as `G-2026-23`, which also records that the floor is not declared
    in `open_access_floor` front matter, so `check:source-floor` does not check this course at
    all.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no
    content, qualifies no reviewer, authorises no publication (Art. VII.8.4).


---

## D-2026-0021 - GNAS-301 adopts a binding open-access floor and authors against the confirmed reading list

- **Status:** confirmed
- **Gate:** G0 (course intake), `readings`
- **Scope:** GNAS-301
- **Decided by:** curriculum owner, 2026-09-23 (relayed by the orchestrator session)
- **Decision:** the G2 open-access floor written into GNAS-301's spec is **binding**: at least
  two verifiable open-access sources bound per unit, for **all six units**, resolved through the
  publisher or a named registry and recorded with the date of verification. Following the
  `D-2026-0013` precedent, the floor is declared in the content-spec's `open_access_floor` front
  matter (`"1"` through `"6"`, each 2) so `check:source-floor` enforces it, closing the
  enforcement gap `G-2026-23` recorded. The five `D-2026-0001` flags and closest-real-work
  identifications in the spec's `### Guide-required` table are **confirmed**, and use of the
  verified open-access replacement source set (12 sources, listed in the spec's
  `### Curated-supplementary` table) is confirmed. Failure to meet a unit's floor is an
  escalation, never a reason to lean harder on an unopened book.
- **Basis:** five of the seven guide monographs do not resolve as printed (`D-2026-0020`'s
  independent verification), and the owner has elected to author against the confirmed flags and
  the verified replacement set rather than block on obtaining texts. The front-matter
  declaration is the author's action the owner directed, and is the `G-2026-17` mechanism built
  for exactly this.
- **Limits:** settles GNAS-301 only. The floor numbers are this course's (2 per unit for all six
  units, stronger than EFMP-304's 2/2/2/1/1/1 under `D-2026-0013`); it does not set a
  corpus-wide floor. Together with the owner's partition confirmation recorded in `G-2026-22`'s
  resolution (2026-09-23), this unblocks the two open criteria of `D-2026-0020`, and the
  content-spec is set to `status: approved` on that combined authority. Does not approve any
  unit's English review (G3) or Urdu translation (G5). Certifies no content, qualifies no
  reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0030 - GICT-300 intake: identity, partition, coverage, outcomes, readings, blueprint, structure, no decision residue

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GICT-300 only. Settles identity, the six-unit partition, the sub-topic coverage of all
  six checklists, the CLO traces, the reading list including the proposed open-access floor, the
  assessment blueprints, structural conformance, and the absence of decision residue. Does **not**
  settle the week schedule's term length or distribution (`G-2026-25`).
- **Decided by:** agent:evaluator, 2026-09-23
- **Decision:**
  1. **Identity.** GICT-300, "Application of ICT", **3 (2-1)** credit hours, Semester 1, General
     Education, bilingual (catalog default). `catalog/courses.json:24-28` matches the guide
     (`1st 2026.txt:374`, `:381-382`, `:384-387`: Credit Hours 3, Semester 1st) and the revised
     board Scheme (`B.Ed 4 Year 2026 revised after board.txt:54-60`: 3 (2-1)). A credit total and
     a split of that total do not contradict each other, so there is **no Article II.3 conflict
     to escalate** - the posture G-2026-02, G-2026-05 and `D-2026-0015.1` established. The title
     variants (guide "Applications of Information and Communication Technology (ICT)", scheme
     "Application of Information Communication & Technologies(ICT)", catalog "Application of
     ICT") are one course name at different levels of abbreviation; the catalog title is the name
     the owner confirmed in the G-2026-01 Sem I inventory, which binds. `D-2026-0003` (confirmed,
     corpus-wide) covers this course's file in `.specify/Course_guides_and_Scheme/`: a superseded
     departmental variant set, never authoritative; the spec records this correctly at
     `content-spec.md:31-32`.
  2. **Partition follows the guide.** The guide numbers six units (`1st 2026.txt:416`, `:447`,
     `:459`, `:469`, `:481`, `:491`); the spec follows them 1:1 under the guide's own verbatim
     titles (`content-spec.md:84`, `:145`, `:206`, `:265`, `:323`, `:375`). The guide gives
     numbered units, not a week table, so the partition is guide-determined and approved as such.
     The calendar is not guide-determined and is escalated as `G-2026-25`, following the
     `G-2026-16` precedent for EFMP-304.
  3. **Coverage is complete and adds nothing.** The guide enumerates **31** sub-topic bullets
     (6 + 5 + 4 + 5 + 4 + 7, at `:418-428`, `:449-457`, `:461-467`, `:471-479`, `:483-489`,
     `:493-505`). The spec's six checklists carry **40** rows (8 + 8 + 6 + 6 + 4 + 8). Every
     guide bullet appears, none dropped; the 9 extra rows decompose compound bullets whose
     components the guide's own text names: U1 b3 "Evolution and generations" (`:422`) to 2 rows;
     U1 b4 "Classification of computers" (`:424`) to 2 rows on the two axes the guide's own CLO 2
     names at `:400` ("functionality and size"); U2 b1 "Input, output, and storage devices"
     (`:449`) to 3; U2 b2 "Primary and secondary memory" (`:451`) to 2; U3 b1 "Functions and
     types" (`:461`) to 2; U3 b2 "File and process management" (`:463`) to 2; U4 b1 "Cyber threats
     and online security" (`:471`) to 2; U6 b1 "Web browsers and search engines" (`:493`) to 2.
     That is 9 exactly. **No row sits under a bare guide heading with no textual ancestor** (the
     G-2026-08 failure mode is absent), and the spec's own count claim ("31 guide sub-topic
     bullets", `content-spec.md:72`) is accurate. Verified mechanically: 31 distinct guide refs
     across the six checklists, 40 rows, no addition.
  4. **The outcome traces hold.** The guide's eight Learning Outcomes (`:398-412`) are reproduced
     verbatim at `content-spec.md:48-55`. Each has a unit whose guide topics deliver it: CLOs 1, 2
     to Unit 1; CLO 3 to Unit 2; CLO 4 to Unit 3; CLO 5 to Unit 4; CLO 6 to Unit 5; CLOs 7, 8 to
     Unit 6. No SLO lacks a guide ancestor and no CLO is orphaned, so the G-2026-10 failure mode
     is absent. Unit 1's parenthetical CLO 8 "societal-impact thread" (`:88-89`) is a disclosed
     secondary hedge whose primary delivery is Unit 6; recorded, not blocking.
  5. **The reading list is present and every entry resolves to a real work** (guide `:530-538`,
     five entries, all reproduced in the spec's `### Guide-required` table at `:448-452` with
     citations matching the guide). Four are canonical textbooks (Shelly & Vermaat; Norton; Stair
     & Reynolds; Laudon & Laudon); the fifth, the HEC ICT and Digital Literacy Guidelines,
     resolves to HEC's published ICT and Digital Literacy Policy/Guidelines line at hec.gov.pk
     (checked externally on 2026-09-23, an external registry rather than a bound input, the same
     footing as the EFMP-304 run's Open Library check). All five are print/official with no
     open-access text: monographs noted, each binding the author to **title-level support** under
     `D-2026-0001` (confirmed, corpus-wide), which the spec states at `:439-452` and in every
     unit's `**Mapped readings**` line. The spec's mitigation - a 13-entry curated open-access
     list (`:454-471`) plus a declared `open_access_floor: default: 2` (`:5-6`, `:473-476`) - is
     **approved as an application of `D-2026-0013`'s confirmed pattern** to the exact condition
     that ruling names (a print-only guide list), at numbers at or above every confirmed
     precedent (EFMP-304's owner-ruled 2/2/2/1/1/1; GENG-300's evaluator-approved 1/1/1 under
     `D-2026-0019`), and mechanically enforced at G2 by `scripts/check-source-floor.mjs` (the
     G-2026-17 fix). Every unit maps at least two open-access candidates, so the floor is
     satisfiable from the spec's own mapping. `D-2026-0013` expressly did not set a corpus-wide
     floor; this adoption is flagged for the owner within this pending-owner-review entry, and a
     reversal of it strikes the floor without touching the rest of this approval.
  6. **All six assessment blueprints are internally consistent and consistent with the style
     guide.** `specs/content/style-guide.md:227-230` fixes the bank at exactly 10 MCQs, 10 RRQs
     and 5 ERQs; every unit uses that bank (`content-spec.md:141-143`, `:202-204`, `:261-263`,
     `:320-321`, `:372-373`, `:432-434`). Per-topic floors of >= 2 MCQ and >= 2 RRQ resolve to 8
     of 10 on the five four-topic units and 6 of 10 on Unit 5's three topics; "one ERQ per topic
     plus an integrative item" resolves to exactly 5 on four-topic units and floors at 4 of 5 on
     Unit 5. No floor the spec sets would be breached by its own items in any unit. Every unit
     carries an Analyze-or-higher integrative ERQ. The Bloom bands are not stated in the spec;
     the style guide's defaults govern, the posture `D-2026-0019` approved for GENG-300 (see
     repair item (a) for the enforcement consequence). The guide carries no assessment-criteria
     table, so the Constitution Art. III.7 default 60/40 at `:63-65` is the correct fallback. The
     course review plan's 24/18/12 mix (`:498-499`) is permitted: `style-guide.md:234-235` fixes
     no count for `course-review.mdx`.
  7. **Structure conforms.** Front matter (`course_code: GICT-300`, `status: draft`) validates
     against `contracts/content-spec-frontmatter.schema.json`. Every required course-level
     section is present - `## Course-wide items`, `## Course Description`, `## Reading list` with
     both subheadings, `## Week schedule` (conforming to `D-2026-0012` as to form: derived,
     clearly labelled, basis stated at `:69-73`), `## Standards & frameworks anchors`, `##
     Course review plan` - and each unit subsection carries the full block set. Section order
     follows the GENG-300/EED-313 family; no gate parses course-level order. The spec-side
     invariants were replayed directly with the depth gate's own parsers (the docs-walking gates
     are vacuous for this course: no unit is authored, and `docs/semester-1/gict-300/unit-01/`
     holds only the `coming_soon` navigation scaffold from the initial platform commit): for all
     six units the `Sub-topic IDs` cells form a **total, disjoint partition** of the checklist;
     every checklist `Topic` cell equals its `### Topic list` row label; every `**Depth budget**`
     count matches its own tables; every topic plans two figure IDs and every unit at least one
     concept-map, flowchart or timeline (Art. III.10); figure IDs are consistent between topic
     lists and figure plans (46 figures). Zero failures across all six units.
  8. **No decision residue.** All `confirmed` entries were swept against the **whole** spec, not
     only the sections their scope lines name. `D-2026-0001` is invoked within its Limits
     (title-level, disclosed). `D-2026-0002`/`D-2026-0004`'s superseded EFMP-302 activity design
     appears nowhere; the spec's only "one-page" wording (`:509`) is its own
     emerging-technology briefing practicum, an unrelated activity, and all five practicum briefs
     (`:500-510`) are GICT-300's own. `D-2026-0003` is correctly applied to this course's file in
     the superseded folder. `D-2026-0005` is not evaded. `D-2026-0012` is applied in the body.
     `D-2026-0013` is applied as disclosed precedent (`:473-476`), not copied beyond what fits
     this course. `D-2026-0014` introduces no superseded design, and this decision authorises no
     publication.
- **Basis:**
  `Scheme-and-Course-guides/extracted-text/1st 2026.txt`, the GICT-300 block at `:374-538`: code
  `:374`, title `:381-382`, credit hours `:384-387`, description `:389-395`, outcomes `:398-412`,
  unit outline `:416-505`, strategies and practical work `:507-527`, readings `:530-538`. The
  revised board Scheme at `B.Ed 4 Year 2026 revised after board.txt:54-60`. `catalog/courses.json:24-28`
  for code/title/credits/category. `specs/content/style-guide.md` (v4.5) for the bank, Bloom bands
  and visual density; `specs/007-content-depth-standard/contracts/content-spec-v2.md` and
  `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md` for the section set and per-unit
  tables; `contracts/content-spec-frontmatter.schema.json` for the front matter;
  `specs/decisions/log.md` for the residue sweep. Items 1 to 4 are determined by the guide
  directly, because each is a reading of the guide's own enumerated text against the spec's
  tables. Item 5 rests on the guide for presence and on the owner's confirmed `D-2026-0001` and
  `D-2026-0013` for the print-only posture and its mitigation. Items 6 to 8 rest on the guide for
  content and on the bound style guide and contracts for form, as the `structure` criterion
  contemplates.
- **Deterministic checks actually run at HEAD `73001c11`, with real exit codes:**
  `npm run validate:content` **1** (13 errors, all in `docs/semester-1/geng-300/unit-01/`, another
  course, pre-existing; zero GICT-300 findings); `npm run check:no-em-dash` **1** (9 occurrences,
  all in `specs/content/geng-300/intake/evaluation.md`, the previous evaluator's own record; the
  GICT-300 spec is clean); `npm run check:source-floor` **1** (one GICT-300 finding, "Unit 1
  declares a floor of 2 but has no sources/unit-01.md" - the expected intake state, since
  per-unit sources are authored with units and the walked unit-01 is the coming-soon scaffold);
  `npm run check:depth-gate` **1**, `npm run check:figures` **1**, `npm run check:no-answer-keys`
  **1**, `npm run check:pipeline-gate` **1** (every finding GENG-300 Unit 1; vacuous for
  GICT-300); `npm run check:docs-sync` **0**; `npm run check:bloom-bands` **0** (vacuous for
  GICT-300 - the spec declares no bands in the format the gate parses, repair item (a));
  `npm run check:concept-graph` **0**. The GICT-300-relevant invariants were therefore replayed
  directly against the bound spec with the gate's own parsers; zero failures (decision item 7).
- **Bound to:** `specs/content/gict-300/intake/manifest.json`, manifest digest
  `50960500ee7effa5b56c57be3c52a4816ee4c5f21fda29ded8ecaf66c39e901f`, **54 inputs** at commit
  `73001c11e29e4f7cd1733091f976d31aaaf9081d`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same `intakeRoots('gict-300')` root set the prepare
  script uses: every path and every digest matched, with no extra and no missing entry, and the
  recorded `manifest_digest` reproduced from both the file's map and a fresh read from disk. The
  `registers` field also matched. **Any change to a bound input voids this approval**
  (Art. VII.8.5). Per the `G-2026-15` fix, `specs/decisions/log.md` and `specs/gaps.md` are
  recorded in `registers` and are deliberately **not** freshness-bearing, so recording this
  decision does not void it.
- **Effect on `status`:** with the calendar excluded (`G-2026-25`), all eight criteria pass on
  their guide-determined substance, so `specs/content/gict-300/content-spec.md` is set to
  **`status: approved`** - the transition the spec itself assigns to this gate at `:15-17`. That
  releases authoring under Spec 006 FR-002. **This is not an authorisation to publish.**
  Publication authority is the owner's and was given in `D-2026-0014`; Art. VII.8.4 withholds it
  from an evaluator.
- **Repair items, reported for repair, needing no owner decision, none blocking:**
  (a) the six unit-end blueprint lines use condensed prose that `scripts/check-bloom-bands.mjs`
  cannot parse and state no Bloom bands, so the deterministic Bloom-band gate will be vacuous for
  GICT-300 once units are authored; rewrite them in the contract's bullet format with the style
  guide's default bands **before any unit is authored** - this matters more than usual because
  GICT-300 is `D-2026-0014`-covered and can publish gate-checked with no reviewer (the same
  defect is live for GENG-300's authored Unit 1 and EED-313 Units 2-4, reported to the parent);
  (b) Unit 1's topic Reading-min bands sum to 38-54, whose ceiling is one minute below the unit
  band floor of 55 (`:117-120` vs the topic list at `:115-120`); the gated sum includes index and
  assessment minutes so the budget is satisfiable, but the topic guidance and the unit band are
  inconsistent at the boundary - align one of them before authoring Unit 1.
- **Limits and what remains open:**
  - **The week schedule is approved as to form only.** The 16-week term and the 3/3/2/3/2/3
    distribution are **not** approved: `G-2026-25`. The `## Week schedule` table and the "Weeks
    N-M (derived)" line opening each of the six unit subsections (`:86`, `:147`, `:208`, `:267`,
    `:325`, `:377`) are blocked with it. Nothing else is: authoring does not depend on them and
    no gate reads them.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no
    content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---

## D-2026-0040 - GQUR-300 intake: identity, partition, coverage, outcomes, blueprint, structure, residue approved; readings escalated

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GQUR-300 only. Settles identity, the six-unit partition, the sub-topic coverage of all
  six checklists, the CLO traces, the assessment blueprints, structural conformance, and the absence
  of decision residue. Does **not** settle the reading list's resolvability (`G-2026-28`).
- **Decided by:** agent:evaluator, 2026-09-23
- **Decision:**
  1. **Identity.** GQUR-300, "Quantitative Reasoning-I", **3 (3-0)** credit hours, Semester 1,
     category General Education, bilingual by default, as `catalog/courses.json` records it in its
     Semester 1 group. The guide gives the code at `1st 2026.txt:546`, the title
     "Quantitative Reasoning-1(Maths)" at `:549`, "Semester : 1st" at `:552`, and credit hours as a
     bare total "3" at `:554` with no split. The revised board Scheme (final authority) gives
     `GQUR-300 / Quantitative Reasoning-1 (Math) / 3(3-0) / General Education` at
     `B.Ed 4 Year 2026 revised after board.txt:18-24`, in its Semester I block. The title variants
     ("1" vs "I", "Maths" vs "Math", the parenthetical dropped in the catalog) are typographic, the
     same posture as `D-2026-0006`'s ampersand ruling; the guide's total and the Scheme's split do
     not contradict each other, which is the `G-2026-02`/`G-2026-05` posture. **There is no Article
     II.3 conflict to escalate.** The departmental variant
     `.specify/Course_guides_and_Scheme/300 Quantitative_Reasoning_I.docx` sits in the bound bundle;
     `D-2026-0003` (confirmed, corpus-wide) settles that folder as superseded provenance-only, and
     the spec cites only the Faculty guide, so nothing new is in conflict. The catalog entry omits
     `bilingual`, which the repo's `!== false` convention reads as bilingual (GENG-300/GENG-301 are
     the explicit opt-outs), consistent with the spec's full-Urdu-scope claim and its degree-track
     placement.
  2. **Partition follows the guide.** The guide numbers six units at `1st 2026.txt:577`, `:584`,
     `:591`, `:598`, `:620`, `:629` under its own titles; the spec carries exactly those six units
     under those titles. The guide carries **no week table**; the spec's `## Week schedule` is a
     derived distribution **clearly labelled as derived with its basis stated**
     (`content-spec.md:89-90`, and the "(derived)" tag on every unit's weeks line), which is the
     form `D-2026-0012` (confirmed, corpus-wide) permits. The 16-week term and the 3/3/3/2/3/2
     distribution are approved **as to form** on the `D-2026-0012` footing, the same disposition
     `D-2026-0019` gave GENG-300's derived 16-week schedule; the calendar substance remains the
     spec's construction, not the guide's, and is recorded as such in Limits.
  3. **Coverage is complete and adds nothing.** The guide enumerates **24** sub-topic bullets, four
     per unit (`:579-582`, `:586-589`, `:593-596`, `:600`/`:601`/`:617`/`:618`,
     `:622`/`:623`/`:624`/`:627`, `:631`/`:632`/`:634`/`:636`). The spec's six checklists carry
     **30** rows (5+6+5+4+4+6). Every guide bullet appears exactly once, as itself or as its named
     components, and the **six extra rows decompose five compound bullets using the guide's own
     words**: `G1.4` "Logical reasoning and problem-solving strategies" to U1-04/U1-05; `G2.1`
     "Whole numbers, integers, fractions, and decimals" to U2-01/U2-02; `G2.2` "Ratios,
     proportions, and percentages" to U2-03/U2-04; `G3.2` "Linear equations and inequalities" to
     U3-02/U3-03; `G6.1` "Financial literacy (profit, loss, interest, budgeting)" to
     U6-01/U6-02/U6-03. Nothing is lost and nothing is added beyond the guide's own words: the one
     insertion, "of numbers and operations" in U2-06, is the guide's own Unit 2 heading. Verified
     mechanically, word-level, in both directions. This is the `D-2026-0019` standard applied to
     GENG-300's comma-lists, applied here.
  4. **The outcome traces hold.** The guide's five course outcomes (`:567`, `:568`, `:570`,
     `:571`, `:573`) are reproduced verbatim at `content-spec.md:37-42`. Each has at least one unit
     whose guide topics deliver it: CLO 1 (Unit 1 numeracy and number sense; Units 2-3), CLO 2
     (Units 2-6 applications), CLO 3 (Unit 1 logical reasoning; Unit 2 ratios and proportions),
     CLO 4 (Unit 6 "Interpreting quantitative information in education and society"), CLO 5 (Unit 5
     tables, graphs, charts and statistical interpretation). **No SLO lacks a guide ancestor and no
     CLO is orphaned**, so the `G-2026-10` failure mode is absent. The Unit 4 trace to CLO 4 is the
     loosest (no Unit 4 guide bullet names communication); it is a mapping judgement, not an
     addition, and CLO 4 does not depend on it.
  5. **Readings: presence approved, resolvability not.** The guide's four readings (`:653-656`)
     are all present in `### Guide-required`. `steen2001` resolves to a real work (Open Library:
     Steen 2001, with a borrowable Internet Archive ebook), but the spec's added locator
     "ERIC ED459269" is **false**: ED459269 is "State Summary of West Virginia. Ed Watch Online."
     (Education Trust, 2001), verified against eric.ed.gov and the ERIC API, and *Mathematics and
     Democracy* is not findable in ERIC at all. `grawe` does **not** resolve from this host: Open
     Library catalogues eight Nathan D. Grawe works and not this title, the Internet Archive and
     ERIC have no record, and Cognella answers 403. `ncm2006` is deferred by the spec itself with
     added bibliographic detail (2006, Grades I-XII, Ministry of Education, Islamabad) that no
     bound input verifies. `npst2009` resolves (in-corpus: EFMP-302's `npst-pakistan-2009`, with
     the itacec.org retrieval limit already recorded under `D-2026-0001`). **Escalated as
     `G-2026-28`**, following the `G-2026-09`/`D-2026-0010` precedent for guide-required entries
     that do not resolve.
  6. **All six assessment blueprints are internally consistent and consistent with the style
     guide.** Every unit carries the fixed 10/10/5 bank (`style-guide.md` unit-end assessment bank
     section), MCQ Remember to Apply, RRQ Understand to Analyze, ERQ Analyze to Evaluate, and the
     Analyze-or-higher ERQ rubric requirement. Every unit has three topics, so the spec's
     ">= 2 MCQ and >= 2 RRQ per topic" floors resolve to 6 of 10 with headroom: **no floor its own
     items would breach, in any unit** (the EFMP-304 Unit 1 defect class is absent). The
     parenthetical relaxations in Units 3-6 ("Topic N may carry fewer where items integrate
     earlier sub-topics") are deliberate, disclosed relaxations of the spec's own floor; the style
     guide sets no per-topic minimum, so nothing binding is breached. The course-review plan's
     ~15-20 / ~10-15 / ~5-8 mix is permitted (the style guide fixes no count for
     `course-review.mdx`).
  7. **Structure conforms.** Front matter (`course_code: GQUR-300`, `status: draft`) validates
     against `contracts/content-spec-frontmatter.schema.json`. All required course-level sections
     are present in contract order (`## Course-wide items`, `## Course Description`,
     `## Reading list` with both `### Guide-required` and `### Curated-supplementary (open
     access)`, `## Week schedule`, `## Standards & frameworks anchors`, `## Course review plan`),
     and every per-unit block is present in all six units. The spec-side invariants were replayed
     directly with the gate's own parsers (`unitSectionLines`, `parseTopicList`, `parsePipeTable`,
     `tableAfterHeading`), because every gate that walks `docs/` is vacuous for GQUR-300 (no
     authored units): for all six units the `Sub-topic IDs` cells form a **total, disjoint
     partition** of the checklist; every checklist `Topic` cell equals its `### Topic list` row
     label; every `**Depth budget**` sub-topic and topic count matches its tables; every topic
     plans two figure carriers; every unit plans at least one concept-map, flowchart or timeline
     (Art. III.10). Zero failures across all six units.
  8. **No decision residue.** All confirmed entries were swept against the **whole** spec.
     `D-2026-0001` is invoked at the grawe row within its Limits. `D-2026-0003` is correctly
     inapplicable: the spec cites only the Faculty guide and never the departmental variant, though
     the variant file sits in the bound bundle. `D-2026-0005` is not evaded. `D-2026-0012` is
     applied correctly (the week schedule is labelled derived with its basis stated).
     `D-2026-0002`/`D-2026-0004`'s superseded EFMP-302 activity design appears nowhere; the only
     "one-page" hit in the spec is GQUR-300's own practicum wording. `D-2026-0013` is
     EFMP-304-specific and correctly not extended: GQUR-300 declares no `open_access_floor`, and
     its guide list is not wholly print-only. `D-2026-0014` introduces no superseded design.
- **Basis:** `Scheme-and-Course-guides/extracted-text/1st 2026.txt`, the GQUR-300 block at
  `:546-680`: code `:546`, title `:549`, semester `:552`, credit hours `:554`, description
  `:558-563`, outcomes `:564-573`, unit headings `:577`/`:584`/`:591`/`:598`/`:620`/`:629`,
  readings `:651-656`, teaching strategies `:638-646` and `:658-661`, practical work `:663-666`,
  assessment criteria `:668-680`. The revised board Scheme at
  `B.Ed 4 Year 2026 revised after board.txt:18-24`. `catalog/courses.json` Semester 1 group.
  `specs/content/style-guide.md` v4.5 for the bank, Bloom bands and visual density;
  `contracts/content-spec-frontmatter.schema.json` and the content-spec v2/v3 contracts for the
  section set. External registries (not bound inputs, checked 2026-09-23): Open Library, the
  Internet Archive and the ERIC API for the readings findings in item 5. Items 1-4 are determined
  by the guide directly; items 6-8 rest on the bound style guide and contracts and are approved on
  that footing; item 5 rests on the guide for presence and on the registries for resolvability.

  **Deterministic checks actually run at HEAD `ffd1f6f`, with real exit codes:**
  `npm run check:no-em-dash` **1** (9 findings, all in `specs/content/geng-300/intake/evaluation.md`,
  none in GQUR-300); `npm run validate:content` **1** (GENG-300 unit-01 front matter, none GQUR-300);
  `npm run check:bloom-bands` **0**; `npm run check:concept-graph` **0**; `npm run check:depth-gate`
  **1** (GENG-300 Unit 1, none GQUR-300); `npm run check:figures` **1** (GENG-300 Unit 1, none
  GQUR-300); `npm run check:no-answer-keys` **1** (GENG-300 teacher notes, none GQUR-300);
  `npm run check:docs-sync` **0**; `npm run check:source-floor` **1** (GENG-300 declares a floor,
  GQUR-300 declares none); `npm run check:pipeline-gate` **1** (none GQUR-300). Every failing gate
  fails on GENG-300's authored unit or on the GENG-300 evaluator's own record; a grep of every
  failing output for "gqur" returns zero. The green gates are vacuous for this course (no authored
  units) and are recorded as such, not cited as passes; the spec-side invariants above were
  replayed directly instead.
- **Bound to:** `specs/content/gqur-300/intake/manifest.json`, manifest digest
  `c16e64c0a515fcb2cf58325c847e975f72adbfe60bae20e2d1c4672bf641c007`, **54 inputs** at commit
  `ffd1f6fe3d2e1cb2e8643ae656c2417a665522ac`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same `intakeRoots('gqur-300')` root set the prepare
  script uses: every path and every digest matched, with no extra and no missing entry, and the
  recorded `manifest_digest` reproduced from a fresh read. The `registers` field also matched.
  **Any change to a bound input voids this approval** (Art. VII.8.5). The two registers are in
  `registers`, not `input_manifest`, per the `G-2026-15` fix, so recording this decision does not
  void it.
- **Limits and what remains blocked:**
  - **Criterion 5 `readings` is not approved.** `G-2026-28`. The `### Guide-required` rows for
    `grawe` and `ncm2006`, and those two keys within the `**Mapped readings**` lines of Units 2-6
    (grawe in Units 5-6, ncm2006 in Units 2-4), are blocked with it. The `steen2001` and `npst2009`
    rows and the whole `### Curated-supplementary (open access)` table are not blocked.
  - **`status` stays `draft`.** Authoring remains blocked under Spec 006 FR-002 until `G-2026-28`
    is settled and the locator repair below lands. This decision is the G0/G1 approval for
    everything else; once the readings question is settled, no re-evaluation of items 1-4 and 6-8
    is needed unless a bound input changes.
  - **The week schedule is approved as to form only.** The 16-week term and the 3/3/3/2/3/2
    distribution are the spec's construction, permitted and labelled under `D-2026-0012`, not
    guide-given. Same disposition as GENG-300 under `D-2026-0019`.
  - **Reported for repair, needing no owner decision:** (a) the `steen2001` locator
    "ERIC ED459269, https://eric.ed.gov/?id=ED459269" is false and must be corrected or removed
    (the work is real and borrowable via the Internet Archive; it is not findable in ERIC);
    (b) the guide-block citation "lines 549-715" is imprecise (the block runs `:546-680`; `:709`
    onward is the EFMP-302 header) and the Course Description citation ":555-561" should read
    ":558-563"; (c) the Unit 4 CLO-4 trace is loose and would rest better on Unit 6 alone.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no content,
    qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0041 - GQUR-300 re-evaluation after repair: identity, partition, coverage, outcomes, blueprint, structure, residue re-approved; readings still not approved (G-2026-28 open)

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GQUR-300 only. Re-evaluation of the spec as repaired at commit `139876c` ("fix(gqur-300):
  repair intake findings from D-2026-0040 / G-2026-28"), by an evaluator who did not draft it. Settles
  identity, the six-unit partition, the sub-topic coverage of all six checklists, the CLO traces, the
  assessment blueprints, structural conformance, the absence of decision residue, and the resolvability
  of every reading **except** the two whose disposition `G-2026-28` reserves to the owner. Does **not**
  settle the `grawe` and `ncm` rows of `### Guide-required`. `D-2026-0040`'s approval bound to `ffd1f6f`;
  the repair changed the spec, voiding it under Art. VII.8.5, so this entry re-records the approvals at
  `139876c`.
- **Decided by:** agent:evaluator, 2026-09-23
- **Decision:**
  1. **Identity.** GQUR-300, "Quantitative Reasoning-I", **3 (3-0)** credit hours, Semester 1, category
     General Education, bilingual by default, as `catalog/courses.json` records it in its Semester 1
     group. The guide gives the code at `1st 2026.txt:546`, the title "Quantitative Reasoning-1(Maths)"
     at `:549`, "Semester : 1st" at `:552`, and credit hours as a bare total "3" at `:554` with no split.
     The revised board Scheme (final authority) gives `GQUR-300 / Quantitative Reasoning-1 (Math) /
     3(3-0) / General Education` at `B.Ed 4 Year 2026 revised after board.txt:18-24` (verified this run).
     The title variants are typographic (`D-2026-0006` posture); the guide's total and the Scheme's
     split do not contradict each other (`G-2026-02`/`G-2026-05` posture). **No Article II.3 conflict.**
     The departmental variant `.specify/Course_guides_and_Scheme/300 Quantitative_Reasoning_I.docx` sits
     in the bound bundle; `D-2026-0003` (confirmed, corpus-wide) settles that folder as superseded
     provenance-only, and the spec cites only the Faculty guide (zero `.specify` references, verified).
     The catalog entry omits `bilingual`, which the repo's `!== false` convention
     (`scripts/check-figures.mjs:128`) reads as bilingual.
  2. **Partition follows the guide.** The guide numbers six units at `1st 2026.txt:577`, `:584`, `:591`,
     `:598`, `:620`, `:629`; the spec carries exactly those six units under those titles (verified
     mechanically, string-equal after trimming the PDF bullet glyph). The guide carries **no week
     table**; the spec's `## Week schedule` is a derived distribution clearly labelled as derived with
     its basis stated (`content-spec.md:30-33`, `:99-102`, and "(derived)" on every unit's weeks line),
     the form `D-2026-0012` (confirmed, corpus-wide) permits. The 16-week term and the 3/3/3/2/3/2
     distribution are approved **as to form only**; the calendar substance remains the spec's
     construction (see Limits), the same disposition `D-2026-0019` gave GENG-300.
  3. **Coverage is complete and adds nothing.** The guide enumerates **24** sub-topic bullets, four per
     unit (`:579-582`, `:586-589`, `:593-596`, `:600`/`:601`/`:617`/`:618`,
     `:622`/`:623`/`:624`/`:627`, `:631`/`:632`/`:634`/`:636`). The spec's six checklists carry **30**
     rows (5+6+5+4+4+6). Every guide bullet appears exactly once, as itself or as its named components;
     the six extra rows decompose five compound bullets using the guide's own words (`G1.4` to
     U1-04/U1-05; `G2.1` to U2-01/U2-02; `G2.2` to U2-03/U2-04; `G3.2` to U3-02/U3-03; `G6.1` to
     U6-01/U6-02/U6-03). Verified mechanically, word-level, in both directions (nothing lost, nothing
     added beyond the guide's own words; the one insertion, "of numbers and operations" in U2-06, is the
     guide's own Unit 2 heading at `:584`). `D-2026-0019` standard.
  4. **The outcome traces hold.** The guide's five course outcomes (`:567`, `:568`, `:570`, `:571`,
     `:573`) are reproduced verbatim at `content-spec.md:37-42` (verified mechanically; the only
     difference is the guide's PDF bullet glyph). Each CLO is referenced by at least one unit (CLO 1:
     Units 1-3; CLO 2: Units 2-6; CLO 3: Units 1-2; CLO 4: Units 4 and 6; CLO 5: Units 5-6). No SLO
     lacks a guide ancestor and no CLO is orphaned. The repaired Unit 4 trace to CLO 4 now discloses its
     mechanism ("communicating measurements and geometric results precisely"); it remains a mapping
     judgement, not an addition, and CLO 4's guide-anchored delivery rests on Unit 6
     ("Interpreting quantitative information in education and society", `:636`).
  5. **Readings: presence and every resolvable entry approved; the `grawe`/`ncm` disposition is not.**
     All four guide readings (`:653-656`) are present in `### Guide-required`. **`steen2001` resolves
     and its repaired locator is true**: the Internet Archive record
     `https://archive.org/details/mathematicsdemoc0000unse` was fetched this run and is "Mathematics
     and democracy: the case for quantitative literacy", NCED, Princeton NJ, 2001, ISBN 0970954700,
     controlled-lending - exactly what the spec's citation and note state; the Open Library work
     `OL18229070W` also verified. **`npst2009` resolves** (in-corpus precedent: EFMP-302's
     `npst-pakistan-2009` at the identical itacec.org URL; the host's HTTP 401 is the retrieval limit
     already recorded under `D-2026-0001`). **Every curated-supplementary work is real**: `grawe2012`
     (ERIC EJ981327), `sikko2023` (EJ1450768), `gula2025` (EJ1489427), `mcclure2020` (EJ1480153) all
     verified exact against eric.ed.gov this run; `tout2020` (EJ1266633) verified real;
     `openstax-prealgebra` resolves at its exact URL with matching title/authors/year; `pbs` resolves
     (HTTP 200). **The `D-2026-0013` floor pattern is satisfied**: every unit's `**Mapped readings**`
     line carries at least one verified open-access source (U1: grawe2012, sikko2023; U2: gula2025,
     openstax-prealgebra; U3/U4: openstax-prealgebra; U5: grawe2012, tout2020, pbs; U6: mcclure2020,
     pbs), verified mechanically. **Not approved:** the `grawe` and `ncm` rows. `G-2026-28` remains
     open and reserves their disposition to the owner; the repair applied the unresolvable-recording
     branch of that choice unilaterally. The `ncm` row now conforms to the `D-2026-0010` manner (the
     unverified 2006/Grades I-XII/imprint details are gone; the citation is the guide's own words
     `:655`); the `grawe` row does not fully conform - it retains "Cognella Academic Publishing", an
     added detail no bound input verifies, against the same row's "cited at bibliographic level only".
     Extending the `D-2026-0010` manner (scope: EFMP-302, two keys) to another course is a scope
     judgement, and every reading-list disposition in this register so far (`D-2026-0010`,
     `D-2026-0013`, the `G-2026-21` decision) was an owner ruling on its own course's list. The
     evaluator's own web searches this run surfaced a plausible Cognella record for the Grawe title
     (full title "Quantitative Literacy: Reasoning About Data, Change, Chance, and Uncertainty", ISBN
     978-1-5165-4901-6) that could not be verified from this host through any registry (Open Library:
     no record, checked this run; Cognella's site serves search pages but no static product record;
     search results unstable across repeated queries), so the owner's confirm-or-record choice is
     substantive, not formal.
  6. **All six assessment blueprints are internally consistent and consistent with the style guide.**
     Every unit carries the fixed 10/10/5 bank with MCQ Remember to Apply, RRQ Understand to Analyze,
     ERQ Analyze to Evaluate, and the Analyze-or-higher ERQ rubric requirement
     (`specs/content/style-guide.md:223-231`). Every unit has three topics, so the ">= 2 MCQ and >= 2
     RRQ per topic" floors resolve to 6 of 10 with headroom: **no floor its own items would breach,
     in any unit**. The parenthetical relaxations in Units 3-6 are deliberate, disclosed relaxations
     of the spec's own floor; the style guide sets no per-topic minimum. The course-review plan's
     ~15-20 / ~10-15 / ~5-8 mix is permitted (`style-guide.md:234-235` fixes no count for
     `course-review.mdx`).
  7. **Structure conforms.** Front matter (`course_code: GQUR-300`, `status: draft`) validates against
     `contracts/content-spec-frontmatter.schema.json` (replayed directly with ajv). All six required
     course-level sections are present in contract order, both reading-list subheadings carry the
     contract's column set, and every per-unit block is present in all six units (verified
     mechanically). No em dashes in the spec. The spec-side invariants were replayed directly with the
     gate's own parsers (`unitSectionLines`, `parseTopicList`, `parsePipeTable`, `tableAfterHeading`),
     because every gate that walks `docs/` is vacuous for GQUR-300 (no authored units): for all six
     units the `Sub-topic IDs` cells form a **total, disjoint partition** of the checklist; every
     checklist `Topic` cell equals its `### Topic list` row label; every `**Depth budget**` count
     matches its tables; every topic carries exactly two figure carriers, consistent between the
     `### Topic list` column and the `**Figure plan**` bullets; every unit plans at least one
     concept-map, flowchart or timeline (Art. III.10). Zero failures across all six units. Every
     `**Mapped readings**` key resolves to a reading-list row.
  8. **No decision residue.** All confirmed entries were swept against the **whole** spec.
     `D-2026-0001` is invoked within its Limits (steen2001, grawe and npst2009 notes state their
     text-retrieval limits). `D-2026-0002`/`D-2026-0004`'s superseded EFMP-302 activity design appears
     nowhere; the only "one-page" hit is GQUR-300's own practicum wording (`content-spec.md:137`).
     `D-2026-0003` is correctly inapplicable (the spec cites only the Faculty guide). `D-2026-0005` is
     not evaded. `D-2026-0012` is applied correctly. `D-2026-0013` is invoked as precedent in prose,
     not contradicted and not silently converted into a binding rule (the spec declares no
     `open_access_floor`; see Limits). `D-2026-0014` introduces no superseded design. All three repair
     items `D-2026-0040` listed have landed: the source-block citation now reads `:546-680`, the Course
     Description citation `:558-563`, the `steen2001` locator is the verified IA record, and the Unit 4
     CLO-4 trace is tightened.
- **Basis:** `Scheme-and-Course-guides/extracted-text/1st 2026.txt`, the GQUR-300 block at `:546-680`:
  code `:546`, title `:549`, semester `:552`, credit hours `:554`, description `:558-563`, outcomes
  `:564-573`, unit headings `:577`/`:584`/`:591`/`:598`/`:620`/`:629`, readings `:653-656` (Steen `:653`,
  Grawe `:654`, National Curriculum for Mathematics `:655`, HEC NPST `:656`). The revised board Scheme
  at `B.Ed 4 Year 2026 revised after board.txt:18-24`. `catalog/courses.json` Semester 1 group.
  `specs/content/style-guide.md` v4.5 for the bank, Bloom bands and visual density;
  `contracts/content-spec-frontmatter.schema.json` and the content-spec v2/v3 contracts for the
  section set. External registries (not bound inputs, checked 2026-09-23): the Internet Archive and
  Open Library for `steen2001`; eric.ed.gov for the five curated articles; Crossref
  (10.1007/s11159-020-09831-4) for `tout2020`'s page range; Open Library and Cognella's site for
  `grawe`. Items 1-4 are determined by the guide directly; items 6-8 rest on the bound style guide and
  contracts and are approved on that footing; item 5 rests on the guide for presence and on the
  registries for resolvability.

  **Deterministic checks actually run at HEAD `139876c`, with real exit codes:**
  `npm run check:no-em-dash` **1** (9 findings, all in `specs/content/geng-300/intake/evaluation.md`);
  `npm run validate:content` **1** (13 errors, all GENG-300 unit-01); `npm run check:bloom-bands`
  **0**; `npm run check:concept-graph` **0**; `npm run check:depth-gate` **1** (GENG-300);
  `npm run check:figures` **1** (GENG-300); `npm run check:no-answer-keys` **1** (GENG-300);
  `npm run check:docs-sync` **0**; `npm run check:source-floor` **1** (GENG-300 declares a floor with
  no sources file); `npm run check:pipeline-gate` **1** (none GQUR-300). A grep of every failing
  output for "gqur" returns zero. The green gates are vacuous for this course (no authored units) and
  are recorded as such, not cited as passes; the spec-side invariants above were replayed directly
  instead.
- **Bound to:** `specs/content/gqur-300/intake/manifest.json`, manifest digest
  `4acaa8f34ee767a924610174fd2a9c2e63a0ae3b8aa3fc623978a7fb65a782da`, **54 inputs** at commit
  `139876c5c19f9c8ef093eb2c57b25ce4e2462e5a`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same `intakeRoots('gqur-300')` root set the prepare
  script uses: every path and every digest matched, with no extra and no missing entry, and the
  recorded `manifest_digest` reproduced. The `registers` field also matched. **Any change to a bound
  input voids this approval** (Art. VII.8.5). The two registers are in `registers`, not
  `input_manifest`, per the `G-2026-15` fix, so recording this decision does not void it.
- **Limits and what remains blocked:**
  - **Criterion 5 `readings` is not approved.** `G-2026-28` stays open. Blocked: the `grawe` and `ncm`
    rows of `### Guide-required`, and those two keys within the `**Mapped readings**` lines of Units
    2-6 (ncm in Units 2-4, grawe in Units 5-6). Not blocked: the `steen2001` and `npst2009` rows, the
    whole `### Curated-supplementary (open access)` table as to the reality of its works, and the
    per-unit open-access mapping. **Update to `G-2026-28` recorded here** (the gap entry itself is not
    rewritten): its item 1's spec-side defects are repaired except the Cognella imprint; its item 2's
    unverified additions are removed and the row now conforms to the `D-2026-0010` manner; its item
    3's false locator is fixed and verified true; the owner's remaining choice is exactly the
    confirm-or-record decision the gap frames, now with a narrower surface.
  - **Repairs needed, no owner decision:** (a) `tout2020`'s page range "583-605" is **false** - ERIC
    EJ1266633 and Crossref both give **183-209** (verified this run); (b) the `grawe` note's guide
    citation `1st 2026.txt:652` is false - line 652 is blank; Grawe is at `:654`; (c) the `ncm` note's
    citation `1st 2026.txt:653` is false - line 653 is the Steen entry; NCM is at `:655`. All three
    were introduced by the repair; (d) if the owner directs the unresolvable recording for `grawe`,
    the "Cognella Academic Publishing" imprint must go with it, since the row's own manner is
    "bibliographic level only".
  - **Recommended, not required:** declare `open_access_floor` in the content-spec front matter so the
    prose floor ("every unit maps at least one verified open-access source") becomes checkable by
    `check:source-floor` at G2, the `G-2026-17` machinery.
  - **The week schedule is approved as to form only.** The 16-week term and the 3/3/3/2/3/2
    distribution are the spec's construction, permitted and labelled under `D-2026-0012`, not
    guide-given.
  - **`status` stays `draft`.** Authoring remains blocked under Spec 006 FR-002 until `G-2026-28` is
    settled and the repairs above land. Once the readings question is settled, items 1-4 and 6-8 need
    no re-evaluation unless a bound input changes.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no content,
    qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0042 - GQUR-300 third intake pass: all eight criteria approved, readings settled by the G-2026-28 owner ruling

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GQUR-300 only. Third intake pass, by an evaluator who did not draft the spec, judging the
  spec as it stands at commit `43910bf` ("intake(gqur-300): apply owner ruling G-2026-28 to the reading
  list"). Settles all eight criteria **including `readings`**, whose `grawe`/`ncm` dispositions the owner
  ruled on in the resolved `G-2026-28` entry (2026-09-23). Re-records the seven criteria `D-2026-0041`
  approved at the pre-ruling state, and approves `readings` for the first time. `D-2026-0040`/`0041`
  were treated as context only; every verdict below was re-derived from the bound inputs this run.
- **Decided by:** agent:evaluator, 2026-09-23
- **Decision:**
  1. **Identity.** GQUR-300, "Quantitative Reasoning-I", **3 (3-0)** credit hours, Semester 1, category
     General Education, bilingual by default, as `catalog/courses.json` records it in its Semester 1
     group. The guide gives the code at `1st 2026.txt:546`, the title "Quantitative Reasoning-1(Maths)"
     at `:549`, "Semester : 1st" at `:552`, and credit hours as a bare total "3" at `:554` with no split.
     The revised board Scheme (final authority) gives `GQUR-300 / Quantitative Reasoning-1 (Math) /
     3(3-0) / General Education` at `B.Ed 4 Year 2026 revised after board.txt:18-24` (verified this run).
     Title variants are typographic (`D-2026-0006` posture); the guide's total and the Scheme's split do
     not contradict each other (`G-2026-02`/`G-2026-05` posture). **No Article II.3 conflict.** The
     departmental variant `.specify/Course_guides_and_Scheme/300 Quantitative_Reasoning_I.docx` sits in
     the bound bundle; `D-2026-0003` (confirmed, corpus-wide) settles that folder as superseded
     provenance-only, and the spec carries zero `.specify` references (verified by grep this run).
  2. **Partition follows the guide.** The guide numbers six units at `1st 2026.txt:577`, `:584`, `:591`,
     `:598`, `:620`, `:629`; the spec carries exactly those six units under those titles (string-equal
     after trimming the PDF bullet glyph, verified mechanically this run). The guide carries **no week
     table**; the spec's `## Week schedule` is a derived distribution clearly labelled as derived with
     its basis stated (`content-spec.md:36-39`, `:105-108`, and "(derived)" on every unit's weeks line),
     the form `D-2026-0012` (confirmed, corpus-wide) permits. The 16-week term and the 3/3/3/2/3/2
     distribution are approved **as to form only**; the calendar substance remains the spec's
     construction (see Limits).
  3. **Coverage is complete and adds nothing.** The guide enumerates **24** sub-topic bullets, four per
     unit (`:579-582`, `:586-589`, `:593-596`, `:600`/`:601`/`:617`/`:618`,
     `:622`/`:623`/`:624`/`:627`, `:631`/`:632`/`:634`/`:636`). The spec's six checklists carry **30**
     rows (5+6+5+4+4+6). Verified mechanically, word-level, in both directions this run: every guide
     bullet appears exactly once, as itself or as its named components, and the six extra rows decompose
     five compound bullets using the guide's own words (`G1.4` to U1-04/U1-05; `G2.1` to U2-01/U2-02;
     `G2.2` to U2-03/U2-04; `G3.2` to U3-02/U3-03; `G6.1` to U6-01/U6-02/U6-03). The single insertion,
     "of numbers and operations" in U2-06, is the guide's own Unit 2 heading at `:584`; the row-level
     trace confirms it is the only heading-word insertion in the spec. `D-2026-0019` standard.
  4. **The outcome traces hold.** The guide's five course outcomes (`:567`, `:568`, `:570`, `:571`,
     `:573`) are reproduced verbatim at `content-spec.md:43-48` (verified mechanically; the only
     difference is the guide's PDF bullet glyph). Unit CLO refs: U1 → 1, 3; U2 → 1, 2, 3; U3 → 1, 2;
     U4 → 2, 4; U5 → 2, 5; U6 → 2, 4, 5. No SLO lacks a guide ancestor, no CLO is orphaned, and no ref
     falls outside 1-5 (all verified mechanically). The Unit 4 trace to CLO 4 carries a disclosed
     mechanism gloss ("communicating measurements and geometric results precisely"); it is a mapping
     judgement, not an addition, and CLO 4's guide-anchored delivery rests on Unit 6
     ("Interpreting quantitative information in education and society", `:636`).
  5. **Readings: approved, for the first time.** All four guide readings (`:653-656`) are present in
     `### Guide-required`, and each is now either resolvable or owner-ruled:
     - `steen2001` **resolves and its locator is true**: the Internet Archive record
       `archive.org/details/mathematicsdemoc0000unse` was fetched this run and is "Mathematics and
       democracy: the case for quantitative literacy", NCED, Princeton NJ, 2001, ISBN 0970954700,
       controlled-lending - exactly what the row states; cited at bibliographic level with
       `D-2026-0001` governing the unobtainable text.
     - `grawe` **conforms to the owner's `G-2026-28(a)` ruling** (recorded resolved in
       `specs/gaps.md`): recorded unresolvable in the `D-2026-0010` manner, the citation at title level
       with **no imprint** (the word "Cognella" now appears only inside the note's record of what was
       checked, not as bibliographic detail), the limit stated at point of use, and the same author's
       verified open-access article `grawe2012` as the cited replacement. The extension of the
       `D-2026-0010` manner to this course is owner-ruled, not silent.
     - `ncm` **conforms to the owner's `G-2026-28(b)` ruling**: the owner-directed NCC website check is
       recorded in the resolved gap entry, and the row cites the verified NCC Mathematics page
       (ncc.gov.pk) with the two named documents and no publication year (the page asserts none). This
       evaluator re-fetched the page this run and it verifies: the NCP Mathematics Progression Grid
       (1-12) and the Mathematics Suggested Guidelines (1-8) are served as open PDFs, with no
       publication year asserted.
     - `npst2009` resolves (in-corpus precedent: EFMP-302's `npst-pakistan-2009`; the itacec.org
       retrieval limit is already recorded under `D-2026-0001`).
     Every curated-supplementary work is real, verified this run against the ERIC API where it has an
     ERIC id (`grawe2012` EJ981327, `tout2020` EJ1266633 with the repaired page range 183-209,
     `sikko2023` EJ1450768, `gula2025` EJ1489427, `mcclure2020` EJ1480153 - titles, authors, years and
     journals all match the rows), and unchanged since `D-2026-0041`'s verification where it does not
     (`openstax-prealgebra`, `pbs`, `oecd-pisa`). The `open_access_floor: default: 1` front-matter
     declaration is the `D-2026-0041`-recommended repair: the prose floor is now machine-checkable by
     `check:source-floor` at G2, and every unit's `**Mapped readings**` maps at least one verified
     open-access source (U1: grawe2012, sikko2023; U2: gula2025, openstax-prealgebra; U3/U4:
     openstax-prealgebra; U5: grawe2012, tout2020, pbs; U6: mcclure2020, pbs - verified mechanically).
  6. **All six assessment blueprints are internally consistent and consistent with the style guide.**
     Every unit carries the fixed 10/10/5 bank with MCQ Remember to Apply, RRQ Understand to Analyze,
     ERQ Analyze to Evaluate, and the Analyze-or-higher ERQ rubric requirement
     (`specs/content/style-guide.md:223-231`). The spec's ERQ band "Analyze to Evaluate" sits within the
     style guide's "Analyze → Evaluate/Create" band (a subset, not a breach). Every unit has three
     topics, so the ">= 2 MCQ and >= 2 RRQ per topic" floors resolve to 6 of 10 with headroom: **no
     floor its own items would breach, in any unit**. The parenthetical relaxations in Units 3-6 are
     deliberate, disclosed relaxations of the spec's own floor; the style guide sets no per-topic
     minimum. The course-review plan's ~15-20 / ~10-15 / ~5-8 mix is permitted (`style-guide.md:234-235`
     fixes no count for `course-review.mdx`).
  7. **Structure conforms.** Front matter (`course_code: GQUR-300`, `status: draft`,
     `open_access_floor: {default: 1}`) validates against
     `contracts/content-spec-frontmatter.schema.json` (replayed directly with ajv 2020-12 this run; the
     floor key is permitted by the contract's `additionalProperties: true` and is the key
     `check-source-floor.mjs` reads). All required course-level sections are present in contract order,
     both reading-list subheadings carry the contract's column set, and every per-unit block is present
     in all six units. The spec-side invariants were replayed directly with the gate's own parsers
     (`unitSectionLines`, `parsePipeTable`, `tableAfterHeading`), because every gate that walks `docs/`
     is vacuous for GQUR-300's authored content (only the `coming_soon` placeholder tree exists): for
     all six units the `Sub-topic IDs` cells form a **total, disjoint partition** of the checklist;
     every checklist `Topic` cell equals its `### Topic list` row label; every `**Depth budget**`
     sub-topic and topic count matches its tables (the reading-min band is a unit-file total per
     `style-guide.md` "Depth budget", not the sum of the per-topic planning figures); every topic plans
     exactly two figure carriers, consistent between the `### Topic list` column and the
     `**Figure plan**` bullets; every unit plans at least one concept-map, flowchart or timeline
     (Art. III.10); every `**Mapped readings**` key resolves to a reading-list row. **Zero failures
     across all six units.** No em dashes in the spec.
  8. **No decision residue.** All confirmed entries were swept against the **whole** spec.
     `D-2026-0001` is invoked within its Limits (steen2001, grawe and npst2009 notes state their
     text-retrieval limits). `D-2026-0002`/`D-2026-0004`'s superseded EFMP-302 activity design appears
     nowhere; the only "one-page" hit is GQUR-300's own practicum wording (`content-spec.md:143`).
     `D-2026-0003` is correctly inapplicable (zero `.specify` references). `D-2026-0005` is not evaded.
     `D-2026-0012` is applied correctly (derived-and-labelled week schedule). `D-2026-0010`'s
     unresolvable-recording manner is extended to `grawe` **by the owner's `G-2026-28(a)` ruling**, not
     silently. `D-2026-0013`'s floor pattern is invoked as precedent with a declared, machine-checkable
     floor - the repair `D-2026-0041` recommended, and anticipated by that decision's Limits ("the
     obvious precedent for any other course whose guide list is print-only"). `D-2026-0014` introduces
     no superseded design. All repairs `D-2026-0041` directed have landed at `c72199e`/`43910bf`
     (tout2020 pages 183-209; grawe guide ref `:654`; ncm guide ref `:655`; the `open_access_floor`
     declaration; the Cognella imprint removal), confirmed by diffing `139876c..43910bf`: the change is
     exactly the ruling application plus those repairs, nothing else.
- **Basis:** `Scheme-and-Course-guides/extracted-text/1st 2026.txt`, the GQUR-300 block at `:546-680`:
  code `:546`, title `:549`, semester `:552`, credit hours `:554`, description `:558-563`, outcomes
  `:564-573`, unit headings `:577`/`:584`/`:591`/`:598`/`:620`/`:629`, readings `:651-656` (Steen
  `:653`, Grawe `:654`, National Curriculum for Mathematics `:655`, HEC NPST `:656`). The revised board
  Scheme at `B.Ed 4 Year 2026 revised after board.txt:18-24`. `catalog/courses.json` Semester 1 group.
  `specs/content/style-guide.md` v4.5 for the bank, Bloom bands, depth budget and visual density;
  `contracts/content-spec-frontmatter.schema.json` and the content-spec v2/v3 contracts for the section
  set. The resolved `G-2026-28` entry in `specs/gaps.md` (a bound register) for the owner's `grawe`/`ncm`
  ruling. External registries (not bound inputs, checked 2026-09-23, this run): the Internet Archive
  for `steen2001`; the NCC Mathematics page for `ncm`; the ERIC API for `grawe2012`, `tout2020`,
  `sikko2023`, `gula2025` and `mcclure2020`. Items 1-4 are determined by the guide directly; items 6-8
  rest on the bound style guide and contracts; item 5 rests on the guide for presence, on the owner
  ruling for the two ruled dispositions, and on the registries for resolvability of the rest.

  **Deterministic checks actually run at HEAD `43910bf`, with real exit codes:**
  `npm run check:no-em-dash` **1** (0 gqur mentions; findings are in GENG-300 material);
  `npm run validate:content` **1** (0 gqur mentions; GENG-300 unit-01 front matter);
  `npm run check:bloom-bands` **0**; `npm run check:concept-graph` **0**; `npm run check:depth-gate`
  **1** (0 gqur mentions); `npm run check:figures` **1** (0 gqur mentions); `npm run
  check:no-answer-keys` **1** (0 gqur mentions); `npm run check:docs-sync` **0**; `npm run
  check:source-floor` **1** (2 findings: GENG-300 Unit 1 and **GQUR-300 Unit 1, both "declares a floor
  of 1 but has no sources/unit-01.md"** - the GQUR-300 finding walks the `coming_soon` placeholder tree
  at `docs/semester-1/gqur-300/unit-01/`; sources are authored with units, not at intake, so this is the
  expected-at-intake condition recorded the same way for GENG-300 under `D-2026-0019`, and the floor
  binds at G2); `npm run check:pipeline-gate` **1** (0 gqur mentions). The green gates are vacuous for
  this course's authored content and are recorded as such, not cited as passes; the spec-side
  invariants above were replayed directly instead.
- **Bound to:** `specs/content/gqur-300/intake/manifest.json`, manifest digest
  `4d3fd0ae99da012d1a34b7a1fbad9a7440c173a5f2d071ba8825d9c9937195a1`, **54 inputs** at commit
  `43910bfc9177e14b0b3c4128e9e48288173d1682`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same `intakeRoots('gqur-300')` root set the prepare script
  uses: every path and every digest matched, with no extra and no missing entry, and the recorded
  `manifest_digest` reproduced from a fresh read. The `registers` field also matched. **Any change to a
  bound input voids this approval** (Art. VII.8.5). The two registers are in `registers`, not
  `input_manifest`, per the `G-2026-15` fix, so recording this decision does not void it.
- **Limits:**
  - **No criterion is blocked and no gap is open for this course.** `G-2026-28` is resolved by the
    owner ruling; this decision consumes no `G-` code (the block `G-2026-29`/`G-2026-30` stays unused).
  - **`status: approved` is the owner's action, not this evaluator's** (Spec 006 FR-002: the
    content-spec front-matter contract has the owner set it). This entry is the G0/G1 approval on which
    that flip may rest: with it recorded at pending-owner-review, the owner may set
    `status: approved` and authoring may begin. No repairs remain.
  - **The week schedule is approved as to form only.** The 16-week term and the 3/3/3/2/3/2
    distribution are the spec's construction, permitted and labelled under `D-2026-0012`, not
    guide-given.
  - The `grawe` row remains a title-level citation to a work that cannot be shown to exist from this
    host; retrievable content for its units is carried by `grawe2012` and the other mapped open-access
    sources, and `D-2026-0001` still governs any prose that leans on the unopened title.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no content,
    qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0043 - EFMP-301 extension re-intake: identity, coverage, outcome traces, readings, blueprint, structure, no decision residue

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-301 only, and only the **extension**: the course-wide items, the reading list, the
  week schedule transcription, and the five new unit blocks (Units 2-6), at commit `a104623`
  ("content(efmp-301): extend content-spec to the full 6-unit course"). Evaluated in a fresh session
  that did not draft the spec. Unit 1's carried-forward G1 blocks are verified (see Decision item 7)
  and are **not re-opened**; the unit stays frozen under Art. VI.1. Does **not** settle the units 2+
  partition (`G-2026-52`) or the pipeline-gate consequence of the `status: draft` flip
  (`G-2026-53`).
- **Decided by:** agent:evaluator, 2026-09-24
- **Decision:**
  1. **Identity.** EFMP-301, "Educational Psychology", **3 (3-0)** credit hours, Semester 1, Major:
     Professional. The guide gives the code at `1st 2026.txt:1011`, the title at `:1017`,
     "Semester-I" at `:1016` and "Credit Hours 03" at `:1019-1021` (a bare total, no split).
     `catalog/courses.json` (`semesters[0].courses[4]`) records `3 (3-0)`, Major: Professional,
     Semester 1; the revised board Scheme records `EFMP-301 / Educational Psychology / 3 (3-0) /
     Major: Professional Course-II` at `B.Ed 4 Year 2026 revised after board.txt:66-71` (verified
     this run). `D-2026-0003` (confirmed, corpus-wide) already binds this course's credit split at
     `3 (3-0)`: the superseded PTGR folder's `(0-3)` does not govern, and the spec cites that folder
     only as superseded provenance (`content-spec.md:42-44`). A guide total of 3 and a Scheme split
     of `3 (3-0)` do not contradict each other (`G-2026-02`/`G-2026-05` posture). **No Article II.3
     conflict.**
  2. **Coverage is complete for Weeks 3-16 and adds no off-guide topic.** The guide's outline
     (`:1042-1171`) carries, for Weeks 3-16, **35 substantive bullets** (W3 `:1045-1047` two; W4
     `:1063-1064` two; W5 `:1082` one; W6 `:1086-1087` two; W7 `:1094` one; W8 `:1102-1103` two;
     W9 `:1108-1109` one; W10 `:1114-1117` four; W11 `:1122-1124` three; W12 `:1129-1131` three;
     W13 `:1141-1143` three; W14 `:1148-1150` three; W15 `:1156-1158` three; W16 `:1164-1168`
     five) plus three non-teaching slots: W7 "Application activities & review" (`:1095`), W9 "Class
     activities" (`:1109`) and W16 "Final revision / assessment" (`:1171`). The spec's five new
     checklists carry **60 rows** (U2: 10, U3: 12, U4: 13, U5: 14, U6: 11; counts verified
     mechanically, IDs contiguous). Every substantive bullet and both activity slots are claimed by
     exactly one unit (the two slots are folded into sub-topics U3-12 and U4-8, the same pattern
     Unit 1's approved U1-14 established); the W16 revision slot is routed to Unit 6's assessment
     and the eventual `course-review.mdx`, disclosed at `content-spec.md:824-828`. No row lacks a
     guide ancestor: every row's `Guide source` cell names its week and bullet. Rows that name
     discipline-standard constituents of a compound or bare bullet rather than the guide's literal
     words (U2-3 heredity/environment under "Principles of development"; U3-4 reinforcement and
     punishment; U3-9 the observational-learning research; U4-5 concept formation; U5-1
     intrinsic/extrinsic motivation; U5-8 abilities) each cite the bullet they read, the disclosed
     decomposition pattern Unit 1's approved checklist and `D-2026-0009` (EFMP-302) established.
     Noted, non-blocking: the Unit 2 preamble (`:277-280`) discloses the Week 4 decompositions but
     not the Week 3 one (U2-1 to U2-3 all read W3 "Principles of development").
  3. **The outcome traces hold.** The guide's six CLOs (`:1035-1040`) are transcribed verbatim at
     `content-spec.md:51-56` (recorded for the spec record, cited by reference per Art. III.5).
     The 14 new SLOs (two to three per unit, `:263-266`, `:377-380`, `:513-517`, `:655-659`,
     `:803-808`) each trace to named guide CLOs, and every CLO is delivered by at least one unit
     whose guide topics carry it: CLO 1 by Units 2, 3 and 4; CLO 2 by Unit 5 (W12); CLO 3 by Units
     2-6; CLO 4 by Units 4 (W10) and 5 (W11); CLO 5 by Unit 6 (W14); CLO 6 by Unit 6 (W16). No SLO
     lacks a guide ancestor and no CLO is orphaned, so the EFMP-302 `G-2026-10` failure mode is
     absent. Unit 1's restated refs (`:177-182`) match the published unit's `clo_refs` and
     `blooms_summary` front matter (corroborated against `docs/semester-1/efmp-301/unit-01/index.mdx`,
     not a bound input).
  4. **Readings are approved, including the no-`open_access_floor` posture.** The guide's reading
     list is two URLs (`:1198-1202`), both present in the spec's `### Guide-required` table
     (`:105-106`). Both were verified retrievable **independently on this run, 2026-09-24**:
     `https://home.cc.umanitoba.ca/~seifert/EdPsy2009.pdf` (HTTP 200, `application/pdf`, 2.9 MB)
     and `https://www.opentextbooks.org.hk/system/files/export/6/6118/pdf/Educational_Psychology_6118.pdf`
     (HTTP 200, `application/pdf`, 5.7 MB). Both are open access (CC BY 3.0; CC BY-SA 4.0), so each
     guide entry resolves to a real, usable work and neither is a print-only monograph. The
     spec's reasoning for declaring no floor holds: `D-2026-0013` (EFMP-304) and `D-2026-0021`
     (GNAS-301) were owner responses to guide lists that were print-only or did not resolve as
     printed, a condition that does not arise here, and `check:source-floor` is opt-in by design
     ("a course whose content-spec declares no `open_access_floor` is not checked, so courses whose
     guide reading lists are adequate are unaffected" - `scripts/check-source-floor.mjs` header;
     EFMP-302 likewise declares none). Per-unit bindings remain a per-unit concern recorded in
     `sources/unit-NN.md` with verification dates and judged by the G3 `sources` criterion;
     `D-2026-0001` governs any URL that later stops resolving, which the spec itself invokes
     (`:111-112`). The page counts (376 pp, 455 pp) rest on the author's verification; only
     retrievability was re-verified here.
  5. **All five new assessment blueprints are internally consistent and consistent with the style
     guide.** Every unit carries the fixed 10 MCQ / 10 RRQ / 5 ERQ bank with the style guide's
     bands (MCQ Remember-Apply, RRQ Understand-Analyze, ERQ Analyze-Evaluate/Create) and at least
     one Analyze-or-higher ERQ rubric. Every spread sums exactly to its fixed count (verified
     mechanically: 3/3/2/2, 2/3/2/3, 1/1/1/2; 3/2/3/2; 2/2/2/2/2 x2; 2/3/3/2), and each unit's
     `### Topic list` `Sub-topic IDs` cells form a total, disjoint partition of its checklist
     (verified mechanically for all five units). The guide carries no assessment-criteria table
     (verified: the block runs week table `:1042-1171` -> strategies `:1173-1180` -> practical
     work `:1182-1191` -> books `:1193-1202`), so the Constitution Art. III.7 60/40 default
     applies and is stated, not invented (`:64-67`).
  6. **Structure conforms on the bound requirements.** Front matter (`course_code: EFMP-301`,
     `status: draft`, `bilingual: true`) validates against
     `contracts/content-spec-frontmatter.schema.json` (`bilingual` is an additional property,
     permitted). Units 2-6 each carry the full per-unit contract block set (CLO/SLO refs, Key
     terms, Mapped readings, `### Sub-topic checklist` with the `Topic` column, `### Topic list`,
     Depth budget, Prerequisite knowledge, Common misconceptions, Worked-examples plan,
     International best-practice notes, Figure plan, Unit-end assessment blueprint). Every figure
     plan meets Art. III.10: >= 2 carriers per topic, >= 1 concept-map/flowchart/timeline per unit,
     the six-value `Kind` vocabulary, unique well-formed `fig-U<n>-<seq>` IDs, and topic
     assignments that match the `### Topic list` rows (verified for all five units). Depth-budget
     sub-topic counts match their own tables (10/12/13/14/11). Zero em dash characters. Gate exit
     codes recorded this run: `validate:content` **0**, `check:pipeline-gate` **1** (single
     finding, escalated as `G-2026-53`), `check:depth-gate` **0**, `check:figures` **0**,
     `check:no-em-dash` **0**, `check:no-answer-keys` **0**, `check:concept-graph` **0**,
     `check:bloom-bands` **0**, `check:source-floor` **0**, `check:content-status` **0**,
     `check:docs-sync` **0**. The depth/figures/concept-graph/bloom gates walk `docs/`, where only
     Unit 1 exists; the Units 2-6 invariants above were replayed directly against the spec, the
     GNAS-301 `D-2026-0020` method.
  7. **No decision residue, and the Unit 1 carry-forward verifies.** The whole specification was
     swept for superseded designs, not only the sections confirmed decisions name: no one-page or
     one-term development plan (`D-2026-0002`/`D-2026-0004`), no five-file
     `formative.mdx`/`summative.mdx` design in live use (the single mention, `:252-256`, is Unit
     1's carried-forward note that records the supersession itself, the `D-2026-0004` pattern), no
     review-cycle assumptions (`D-2026-0005`), no reliance on the
     `.specify/Course_guides_and_Scheme/` tree beyond the labelled provenance note
     (`D-2026-0003`), and `D-2026-0012` applied correctly: the calendar is recorded as guide-given
     and the partition as derived, clearly labelled with its basis stated (`:128-137`). Unit 1's
     G1 blocks were diffed against the approved Unit-1-only spec at commit `6158d25`
     (`status: approved` there): byte-identical from the checklist introduction through the
     Supersedes note, with only the `### Sub-topic checklist` heading restored, exactly as the
     spec discloses (`:16-19`); the two summary bullets at `:177-182` are new document-level
     restatements of the published unit's front matter, accurate as verified in item 3.
  8. **Reported for repair, needing no owner decision** (author applies before authoring Units
     2-6; none blocks this approval):
     (a) the guide locators in `## Course-wide items` are wrong: teaching strategies
     `:1189-1195` (`:57`) should read `:1173-1180` and practical work `:1197-1203` (`:59`)
     should read `:1182-1191` - both currently point into the Practical Work tail and the
     reading list; also imprecise are the Course Description `:1017-1027` (`:74` -> `:1023-1029`),
     the CLO range `:1029-1041` (`:48` -> `:1031-1040`), the reading list `:1200-1204` (`:97` ->
     `:1198-1202`) and the week-table range `:1043-1187` (`:128` -> `:1042-1171`). The
     transcribed content itself is correct in every case; this decision rests on the verified
     lines, in the manner of `D-2026-0040`'s note on GQUR-300's citations.
     (b) two depth-budget target arithmetic slips: Unit 4's components (4 + 16+19+19+19+17 + 24
     + 8) sum to **126** against a stated target of 125 (`:565-566`); Unit 6's (4 + 19+18+17+18
     + 24 + 8) sum to **108** against a stated 114 (`:856-857`). Both sit inside their bands and
     the gate reads the band, not the target, but the stated targets contradict their own
     components.
     (c) minor: the `seifert2009` annotation says "twelve chapters" and lists eleven titles
     (`:105`); correct the count or add the missing title.
     (d) minor: the v3 content-spec contract's course-level `## Course review plan` seeding
     section (`specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md`) is absent; the spec
     discloses the deferral (`:954-955`), no gate parses the section, and the bound style guide
     does not require it, so this is a recommendation, not a defect against a bound contract.
- **Basis:** `Scheme-and-Course-guides/extracted-text/1st 2026.txt`, the EFMP-301 block at
  `:1011-1204`: code `:1011`, title `:1017`, semester `:1016`, credit hours `:1019-1021`, Course
  Description `:1023-1029`, CLOs `:1031-1040`, week outline `:1042-1171`, teaching strategies
  `:1173-1180`, practical work `:1182-1191`, recommended books `:1193-1202` (URLs `:1198-1202`).
  `catalog/courses.json` `semesters[0].courses[4]`. `Scheme-and-Course-guides/extracted-text/B.Ed 4
  Year 2026 revised after board.txt:66-71`. `specs/content/style-guide.md` (v4.0) for the blueprint
  and structure clauses; `contracts/content-spec-frontmatter.schema.json`. The confirmed decisions
  named above (`D-2026-0001`, `D-2026-0002`/`0004`, `D-2026-0003`, `D-2026-0009`, `D-2026-0012`).
  Items 1-3 are determined by the guide directly; items 4-6 rest on the guide for content and on
  the bound style guide and contracts for form; item 7 rests on the confirmed decisions it names
  and on the diff against commit `6158d25`. URL retrievability verified from this host on
  2026-09-24.
- **Bound to:** `specs/content/efmp-301/intake/manifest.json`, manifest digest
  `77954a4bd01625390db498c660432808adb6fcaca4429a68580dc9dee5797e8f`, **58 inputs** at commit
  `a104623a63c14dae6d142d8c5c4530be763d92ac`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same `intakeRoots('efmp-301')` root set
  `prepare-intake-evidence.mjs` uses: every path and every digest matched, with no extra and no
  missing entry, and the recorded `manifest_digest` reproduced from a fresh read from disk. The
  `registers` field also matched. **Any change to a bound input voids this approval**
  (Art. VII.8.5). The two registers are recorded in `registers`, not `input_manifest`, per the
  `G-2026-15` fix, so recording this decision does not void it.
- **Limits and what remains open:**
  - **The units 2+ partition is not approved.** The guide numbers its outline by week and chapter
    and gives no unit headings, so the five-block merge (W3-4 -> Unit 2, W5-7 -> Unit 3, W8-10 ->
    Unit 4, W11-13 -> Unit 5, W14-16 -> Unit 6) is a judgement the guide does not determine; it is
    recorded and escalated as `G-2026-52`. The week calendar itself **is** guide-given and is
    approved as such, as are the merge's mechanically verified properties (contiguous whole weeks
    in guide order, every week in exactly one unit, no chapter split across units, contact hours
    6+6+9+9+9+9 = 48 = 16 weeks x 3 credit hours).
  - **The pipeline-gate consequence of the `status: draft` flip is not settled** (`G-2026-53`):
    the published Unit 1 now fails `check:pipeline-gate` until the owner acts.
  - **`status: approved` is the owner's action, not this evaluator's.** With this entry recorded
    at pending-owner-review and `G-2026-52` resolved, the owner may set `status: approved` and
    authoring of Units 2-6 may begin; the repair items in Decision item 8 should be applied
    first.
  - Unit 1 remains frozen (Art. VI.1); nothing here re-opens its content, Urdu mirror or
    governance artefacts. Concept graphs for Units 2-6
    (`specs/content/efmp-301/concepts/unit-NN.md`) are authored per unit and enforced by
    `check:concept-graph`; this approval does not settle them.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no
    content, qualifies no reviewer, authorises no publication (Art. VII.8.4).


---

## D-2026-0044 - EFMP-301 rework: the owner-ruled chapter-wise 12-unit partition, reworked Units 4-12, no new escalation

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-301 only, and only the **rework to the owner's chapter-wise ruling**: the 12-unit
  partition, the reworked Units 4-12, and the course-level sections the rework touched (header
  guide note, Course Description consequences, reading-list unit tags, week schedule, course
  review plan), at commit `25a94d5` ("content(efmp-301): rework extension to the owner's
  chapter-wise 12-unit partition (G-2026-52 ruling)"). Evaluated in a fresh session that did not
  draft the spec. Settles the `G-2026-52` partition question against the owner's 2026-09-24 ruling
  and confirms the `G-2026-53` status-flip path. Units 1-3 blocks and the reading list are verified
  byte-identical to commit `a104623` (what `D-2026-0043` approved; confirmed by direct diff this
  run, the rework's first unit-level change begins at the Unit 4 heading) and are not re-opened;
  Unit 1 stays frozen under Art. VI.1.
- **Decided by:** agent:evaluator, 2026-09-24
- **Decision:**
  1. **The partition is approved against the owner's ruling, not as a fresh derivation.** The guide
     numbers its outline by week and chapter with no unit headings (`1st 2026.txt:1042-1171`), so
     the partition was escalated as `G-2026-52`; the owner ruled on 2026-09-24 ("chapterwise is
     good, consider chapters as units. follow the course guide", recorded resolved in
     `specs/gaps.md`) and the ruling enumerates all twelve units with their chapters and weeks. The
     spec implements exactly that ruling, verified mechanically: 12 units; Unit 1 = Ch 1 W1-2 (the
     frozen golden unit), Unit 2 = Ch 2 W3-4, Unit 3 = Ch 3 W5-7, Unit 4 = Ch 4 W8-9, Unit 5 =
     Ch 5 W10, Unit 6 = Ch 6 W11, Unit 7 = Ch 7 W12, Unit 8 = Ch 8 W13, Unit 9 = Ch 9 W14,
     Unit 10 = Ch 10 W15, Unit 11 = Ch 11 W16, Unit 12 = Ch 12 W16; every unit's teaching weeks
     are the guide's own placement of its chapter; no week reordered, no chapter split; the shared
     Week 16 recorded honestly in both Unit 11's and Unit 12's headers; contact hours
     6+6+9+6+3+3+3+3+3+3+3 = 48 = 16 weeks x 3 credit hours, with Week 16's 3 hours shared by
     Units 11 and 12. The `partition` criterion of `D-2026-0043` is thereby approved; units 2-12
     authoring is unblocked.
  2. **The Week 16 bullet assignment is a faithful within-guide resolution and is approved.** The
     guide's W16 block (`:1162-1171`) combines Chapters 11 and 12 under one heading and lists five
     substantive bullets (`:1164-1168`) plus the final-revision slot (`:1171`) without chapter
     attribution. The ruling's own text names the two chapter titles (Unit 11 "Mental Health and
     Well-being in Schools"; Unit 12 "Guidance and Counseling"), which anchors the two
     title-matched bullets (`:1164` to Unit 11, `:1165` to Unit 12). The three unmatched bullets -
     application of educational psychology (`:1166`), technology and learning (`:1167`),
     professional ethics (`:1168`) - are assigned to Unit 12 as the course's closing material, and
     the final-revision slot seeds the course review. No second document is in conflict; every W16
     substantive bullet stays inside W16's two units and is claimed exactly once (verified
     mechanically); and the assignment is disclosed in the header guide note, the week schedule,
     Unit 12's own section and the evaluator note as "a disclosure, not a claim about the guide".
     This is the within-guide-slip posture the partition criterion permits resolving under a `D-`
     code, and it is stated here explicitly: the guide does not attribute these three bullets, the
     ruling's chapter rule plus the guide's "(Combined + Course Review)" heading and bullet order
     are what make the closing-material reading faithful. The owner may redirect any of the three
     at confirmation as a one-row reassignment inside Units 11-12 without re-opening the partition.
  3. **Coverage of the reworked units is complete and adds no off-guide topic.** The guide carries
     35 substantive bullets for Weeks 3-16 (W3 `:1057-1058`; W4 `:1063,1077`; W5 `:1082`; W6
     `:1089-1090`; W7 `:1097`; W8 `:1103-1104`; W9 `:1109`; W10 `:1115-1118`; W11 `:1123-1125`;
     W12 `:1134-1136`; W13 `:1142-1144`; W14 `:1149-1151`; W15 `:1157,1158,1160`; W16
     `:1164-1168`) plus three non-teaching slots (W7 `:1098`, W9 `:1110`, W16 `:1171`); all 35
     were re-verified present in the guide text this run. The reworked checklists carry 49 rows
     (U4: 8, U5: 5, U6: 6, U7: 5, U8: 5, U9: 6, U10: 4, U11: 4, U12: 6; IDs contiguous), beside
     the unchanged 22 rows of Units 2-3, 71 in total. Every W8-W16 substantive bullet is claimed by
     exactly one unit, in the ruling unit for its week; the W9 "Class activities" slot is folded
     into U4-8, the same pattern Unit 1's approved U1-14 established and `D-2026-0043` approved
     for U3-12; the W16 revision slot is routed to the course review, disclosed. No row cites a
     guide bullet or slot that does not exist. Decompositions are disclosed in each checklist
     introduction and stay inside the guide's own words (W8 "Attention and perception" into its two
     processes; the W11 theory bullet's three named theories into U6-2/3/4; the W16 single broad
     bullet into four constituents per the Unit-1 broad-bullet pattern `D-2026-0043` accepted).
     Noted, non-blocking: `D-2026-0043` item 2's per-week bullet locators were loose (for example
     "W3 `:1045-1047`" points at Week 1's bullets); this item's locators are exact and supersede
     them for tracing.
  4. **The outcome traces hold.** The six CLOs (`:1031-1040`) are transcribed verbatim at
     `content-spec.md:53-61`. The reworked units carry 19 new SLOs (U4: 3, U5: 2, U6: 2, U7: 2,
     U8: 2, U9: 2, U10: 2, U11: 1, U12: 3), beside Units 2-3's 5 unchanged, 24 in total; each
     traces to named guide CLOs and every CLO is delivered: CLO 1 by Units 2-4; CLO 2 by Unit 7
     (W12); CLO 3 by Units 2-4, 8, 10 and 12; CLO 4 by Units 5-6 (W10-11); CLO 5 by Unit 9 (W14);
     CLO 6 by Units 7, 11 and 12 (W12, W16). No SLO lacks a guide ancestor and no CLO is orphaned.
  5. **Blueprints and structure conform.** All nine reworked units carry the fixed 10/10/5 bank
     with the style-guide (v4.5) Bloom bands and at least one Analyze-or-higher ERQ rubric; every
     spread sums exactly (MCQ and RRQ 4/3/3 for U4/U8/U9/U12 and 5/5 for U5/U6/U7/U10/U11; ERQ
     per-topic plus integrative summing to 5 in every unit), verified mechanically. Every Topic
     list is a total, disjoint partition of its checklist (verified mechanically for Units 2-12).
     Depth budgets: sub-topic counts match their tables; every unit's components sum exactly to
     its stated target (U4 90, U5 73, U6 74, U7 73, U8 86, U9 86, U10 72, U11 71, U12 86);
     targets sit inside their bands and bands stay within roughly +/-25% of target. Figure plans:
     >= 2 carriers per topic, >= 1 concept-map/flowchart/timeline per unit, the six-value
     archetype vocabulary, unique well-formed `fig-U<n>-<seq>` IDs, and topic-list cells
     consistent with the plan bullets (verified mechanically for Units 2-12). Front matter
     (`course_code: EFMP-301`, `status: draft`, `bilingual: true`) validates against
     `contracts/content-spec-frontmatter.schema.json`. Zero em dashes. Gate exit codes recorded
     this run: `validate:content` 0, `check:pipeline-gate` **1** (single finding, the known
     `G-2026-53` consequence: "EFMP-301 Unit 1 ... content-spec.md is not approved (status:
     'draft')"; resolved by the owner's ruling, see item 9), `check:depth-gate` 0, `check:figures`
     0, `check:no-em-dash` 0, `check:no-answer-keys` 0, `check:concept-graph` 0,
     `check:bloom-bands` 0, `check:source-floor` 0, `check:content-status` 0, `check:docs-sync` 0.
     The depth/figures/concept-graph/bloom gates walk `docs/`, where only Unit 1 exists; the
     Units 2-12 invariants above were replayed directly against the spec, the `D-2026-0020` method.
  6. **The regression base is intact.** Unit 1's G1 blocks (91 lines) and the Units 2-3 blocks
     (250 lines) are byte-identical between `a104623` and the rework (direct diff this run); the
     four `D-2026-0043` item-8 repairs remain applied (guide locators `:1173-1180`, `:1182-1191`,
     `:1023-1029`, `:1031-1040`, `:1198-1202`, `:1042-1171`; the corrected twelve-title
     seifert2009 chapter list; the `## Course review plan` section). Identity is unchanged
     (precedence note intact; catalog `3 (3-0)`, Major: Professional, Semester 1; guide `:1011`,
     `:1016-1021`; `D-2026-0003` posture; no Article II.3 conflict). Readings: both guide URLs
     (`:1198-1202`) re-verified retrievable independently this run, 2026-09-24 (HTTP 200 both);
     the reading list is unchanged apart from unit tags widened to 1-12 / 2-12.
  7. **Decision residue: one ruling-determined residue found, reported for repair.** The whole
     specification was swept for superseded designs, not only the reworked sections: no one-page
     or one-term development plan (`D-2026-0002`/`D-2026-0004`); the single five-file
     `formative.mdx`/`summative.mdx` mention is Unit 1's carried-forward supersession note; no
     review-cycle assumptions (`D-2026-0005`); the PTGR folder appears only in the labelled
     provenance note (`D-2026-0003`); `D-2026-0012` correctly applied with the partition now
     recorded as owner-determined per the ruling. One residue: the course review plan's summary
     points 5 and 6 (`content-spec.md:189-193`) still cite the superseded five-block merge's unit
     numbers ("(Unit 5)" for the motivation / individual-differences / management arc and
     "(Unit 6)" for the assessment / teaching / well-being arc; under the ruling those are Units
     6-8 and 9-12). The through-line content is correct, the section is parsed by no gate, and the
     correction is fully determined by the ruling and the guide (no scope judgement), so it is
     reported for repair in the `D-2026-0043` item-8 manner rather than escalated.
  8. **Repair items** (author applies with the status flip or before authoring Units 2-12; none
     blocks this approval):
     (a) `## Course review plan`, summary points 5-6 (`content-spec.md:189-193`): replace the
     stale "(Unit 5)" and "(Unit 6)" references with the ruled partition's units (motivation,
     individual differences and classroom management are Units 6-8; assessment, teaching methods,
     well-being, guidance and ethics are Units 9-12).
     (b) `## Unit 5` sub-topic checklist introduction (`content-spec.md:677`): "guide Chapter 10's
     four Week 10 bullets" should read "guide Chapter 5's" - the chapter number is conflated with
     the week number; the unit header and every row's Guide source cell are already correct.
     (c) The "(Topic X.Y; a unit schematic)" label is applied to four `diagram`-kind figures
     (fig-U5-1, fig-U6-1, fig-U9-4, fig-U11-1). Style-guide v4.5 reserves the per-unit schematic
     rule for concept-map / flowchart / timeline, and each affected unit carries a genuine
     schematic elsewhere (fig-U5-3, fig-U6-3, fig-U9-1 and fig-U9-5, fig-U11-3), so Art. III.10
     is met; drop the label from `diagram` rows or reword it so the figure author is not misled
     about which row satisfies the rule.
  9. **Status flip authorized by the ruling.** Under the `G-2026-53` resolution (owner decision,
     2026-09-24, option a) the author may set the content-spec `status: approved` once this entry
     is recorded, recording `D-2026-0043`, `D-2026-0044` and the ruling in the front-matter note;
     that restores `check:pipeline-gate` for Unit 1 with no gate-code change. This entry remains
     pending-owner-review; the owner's confirmation of this decision and the flip are separate
     owner actions, and a veto at review would re-open items 1-2 only.
- **Basis:** `Scheme-and-Course-guides/extracted-text/1st 2026.txt`, the EFMP-301 block at
  `:1011-1204`: code `:1011`, title `:1017`, semester `:1016`, credit hours `:1019-1021`, Course
  Description `:1023-1029`, CLOs `:1031-1040`, week outline `:1042-1171` (per-week bullet
  locators as cited in item 3), teaching strategies `:1173-1180`, practical work `:1182-1191`,
  recommended books `:1193-1202` (URLs `:1198-1202`). The owner rulings recorded resolved in
  `specs/gaps.md`: `G-2026-52` (chapter-wise partition, 2026-09-24) and `G-2026-53` (status-flip
  path, 2026-09-24). Item 1 rests on the ruling plus the guide's chapter structure; item 2 on the
  ruling's own chapter titles plus the guide's W16 block; items 3-4 on the guide directly; items
  5-6 on the bound `specs/content/style-guide.md` (v4.5), `contracts/` and the diff against
  `a104623`; item 7 on the confirmed decisions it names. `catalog/courses.json`
  `semesters[0].courses[4]`. `D-2026-0043` (the prior round, whose approvals for Units 2-3, the
  reading list and the course-wide items this round carries forward), `D-2026-0003`,
  `D-2026-0012`, `D-2026-0002`/`D-2026-0004`, `D-2026-0005`. URL retrievability re-verified from
  this host on 2026-09-24.
- **Bound to:** `specs/content/efmp-301/intake-2/manifest.json`, manifest digest
  `728480dca1085600f480cb9bd8500cf62240b8c24d2a5a03ff2665dfea460150`, **58 inputs** at commit
  `25a94d5cf5184ade0cd61ddf090f18b57c6f545d`. Recomputed independently with `manifestFor()` from
  `scripts/lib/review-evidence.mjs` over the same `intakeRoots('efmp-301')` root set
  `prepare-intake-evidence.mjs` uses: every path and every digest matched, with no extra and no
  missing entry, and the recorded `manifest_digest` reproduced from a fresh read from disk. The
  `registers` field also matched. **Any change to a bound input voids this approval**
  (Art. VII.8.5). The two registers are recorded in `registers`, not `input_manifest`, per the
  `G-2026-15` fix, so recording this decision does not void it.
- **Limits and what remains open:**
  - What this does **not** settle: per-unit source bindings (`sources/unit-NN.md`, judged at G3);
    figure prompts, alt text and SVG geometry (authored with the units); the Urdu terminology of
    the course (banked vs authored labels, G4/G5); concept graphs for Units 2-12
    (`specs/content/efmp-301/concepts/unit-NN.md`, authored per unit, enforced by
    `check:concept-graph`); the `course-review.mdx` file itself (future work outside this
    feature).
  - Unit 1 remains frozen (Art. VI.1); nothing here re-opens its content, Urdu mirror or
    governance artefacts.
  - The Week 16 bullet placement (item 2) may be redirected by the owner at confirmation - a
    one-row reassignment inside Units 11-12 that would not re-open the partition or the other
    items of this decision.
  - The repair items in item 8 are the author's to apply; they do not block the status flip but
    should land with it or before authoring Units 2-12 begins.
  - Does not approve any unit's English review (G3) or Urdu translation (G5). Certifies no
    content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0045 — CEO publication authority under the permanent machine-authored disclaimer

- **Status:** pending-owner-review
- **Gate:** G7 (publish), ADR-0026 §1 supersession
- **Scope:** all courses and units that satisfy the §2a QC clearance checklist on [TEX-4
  roadmap](/TEX/issues/TEX-4#document-roadmap), revision 6. Supersedes ADR-0026 §1 for the
  build-out; does not narrow `D-2026-0014` (the owner's standing authorisation for the 15
  catalogued courses), it adds a second publication path alongside it.
- **Decided by:** board instruction, 2026-10-04 (TEX-26), recorded by CEO 2026-10-06
- **Decision:**
  1. **The reader-facing notice is permanent and intentional**, not a defect. Every
     machine-authored page carries it by design; it has no exit date, and no work item is
     justified by "removing the banner". A unit whose deterministic gates pass is published
     under that notice, and a passing agent review (`provisional`) refines the notice, but
     neither review tier is a publication precondition. A `gated` unit does **not** get
     reviewed or withdrawn at the build-out boundary — it stays published under the
     disclaimer. This replaces ADR-0026's exit condition ("reviewed or withdrawn; it does
     not become permanent by default").
  2. **Publication authority for QC-cleared content is delegated to the CEO.** The CEO
     records the clearance on the issue once the §2a checklist (A–F) is satisfied, and the
     tracker row moves to the tier the evidence supports. This is an additional delegation
     on top of `D-2026-0014`, which remains the owner's standing authorisation. The CEO
     does not certify content, qualify any reviewer, or waive any Art. VI.1 obligation.
- **Basis:** Board instruction (TEX-26): "The banner / 'no reviewer has read it yet' is NOT
  a status bug to fix. It is our intentional disclaimer to the reader that the content is
  machine-authored and they can give feedback for errors and omissions. The CEO publishes a
  course/unit/topic once QC checks are clear." The notice is described as "the whole
  mitigation" in ADR-0026 §3; the board has confirmed it is also permanent. `D-2026-0014`
  authorises the 15 catalogued courses; this decision authorises the CEO to publish any
  QC-cleared unit without a per-unit owner sign-off.
- **Applied in:** TEX-4 roadmap revision 6 (§5.1), TEX-27 (EFMP-302 U3/U4/U5 at
  `provisional`), and every future QC-cleared publication.
- **Limits:** Publishes only units that satisfy the §2a QC clearance checklist. Does not
  certify, qualify, or waive Art. VI.1. Narrowed automatically when `D-2026-0014` lapses
  (when the 15 catalogued courses are authored).
- **Amends:** ADR-0026 §1 (publication authority delegation) and ADR-0026's exit condition
  (gated units stay gated permanently under the disclaimer).

---


---

## D-2026-0046 - EFMP-302 Units 3, 4 and 5 are NOT published at provisional; QC criterion C fails for all three

- **Status:** confirmed
- **Gate:** G7 (publish), on the G3 (English review) evidence
- **Scope:** EFMP-302 Units 3, 4 and 5 only. Units 2 and 6 were out of scope and are untouched.
- **Decided by:** CurriculumOwner (Paperclip agent), 2026-10-04, on TEX-27
- **Authority exercised:** TEX-26 delegated publication of these three units to the CEO
  *conditional on the QC checklist passing*, on top of the standing authorisation in
  `D-2026-0014`. The condition failed. This records that, and nothing is published.

### Decision

1. **No tier change.** Units 3, 4 and 5 stay in the **gate-checked** tier under
   "Draft - expert review pending". `static/content-status.json` is correct as generated; no
   tracker row was edited.
2. **Unit 5 is granted one additional G3 cycle**, under the exception `D-2026-0005` reserves and
   on the exact reasoning of `D-2026-0017`: the content is not defective, and nothing about the
   unit changed.
3. **Units 3 and 4 need a fresh G3 cycle over their current bytes**, because their published
   English prose changed after the passing review. This is a new submission, not a continuation
   of the feature-023 cycles.

### Basis - what was measured

`acceptProvisionalReport()` was run against the three feature-023 G3 reports at commit
`71dfa698`. All three fail with `stale or incomplete input manifest`, so under **ADR-0026 §2**
("a G3 row that is present but whose evidence does not validate remains a gate failure") writing
the `🟡` row would have turned `check:pipeline-gate` red and published a claim of review that the
repository itself refuses.

The manifest diffs separate the three units into two different situations:

| Unit | Report | Bound paths added | changed | Content bytes changed? |
|---|---|---|---|---|
| Unit 3 | `agent-g3-efmp302-u3-feat023-r2.json` | 8 | 11 | **yes** - `index.mdx` and all five topic files |
| Unit 4 | `agent-g3-efmp302-u4-feat023-r1.json` | 6 | 9 | **yes** - `index.mdx` and topics 01-03 |
| Unit 5 | `agent-g3-efmp302-u5-feat023-r1.json` | 1 | 4 | **no** - zero content paths |

- **Units 3 and 4.** Commit `08ac3ff1` ("Gemini illustrations for EFMP-302 Units 2-4") inserted
  six new raster illustrations into Unit 3's reviewed prose (`fig-U3-11` to `fig-U3-16`) and four
  into Unit 4's (`fig-U4-9` to `fig-U4-12`), with the matching manifest rows. Those images are
  live to readers now and **no G3 reviewer has ever seen them**. A `provisional` notice on a unit
  whose figures postdate the review it names would be false in exactly the direction ADR-0026's
  negative list warns about ("a figure teaching the wrong answer to its own MCQ" passed the
  gates on this same course).
- **Unit 5.** The only invalidating commit is `cac3204c` (Feature 024, the licence track):
  `catalog/courses.json`, `scripts/lib/gates.mjs`, `scripts/lib/content-roots.mjs`,
  `scripts/check-no-answer-keys.mjs` and the new `contracts/licence-page.schema.json`. Zero
  removed paths, zero content paths. The bound **content** is byte-identical to what the
  reviewer read. This is `D-2026-0017`'s situation recurring with a different trigger, and it is
  escalated structurally as `G-2026-71`.

### The rest of the QC checklist, recorded

- **A. Gates.** `npm run check:content` - 13 of 13 pass at `71dfa698` (`check:content-status`
  needs `node scripts/report-content-status.mjs` first, exactly as `.github/workflows/ci.yml`
  line 88 runs it, because `static/content-status.json` is git-ignored).
- **B. Escalations.** No open `G-20NN-NN` entry is against the **G3** stage of Units 3, 4 or 5.
  `G-2026-65` (course-wide G3 dependency), `G-2026-66` (Unit 4) and `G-2026-67` (Unit 5) are all
  **G5 Urdu-review** escalations and do not reach the publication tier, which
  `publicationState()` derives from G3 then G2. Unit 4's four `G-2026-66` residuals are all
  Urdu-side (`مجموعی` for "integrative" at three loci; `fig-U4-8`'s Urdu captions weakening
  Isoré's "rarely"; `خلاصی` for "Abstract"; the non-word `ثبٹ`); each is repaired and
  gate-green but reviewer-unverified. **None of the four blocks an English publication tier**;
  all four block a certified G5, which is not claimed and not sought here.
- **C. Evidence validates.** **FAIL, all three.** This is the blocking finding.
- **D. Factual-claim spot check.** **PASS.** Independently re-verified, not taken from the
  reports: NPST Pakistan's ten standard names, its three-part division (knowledge and
  understanding / dispositions / performance and skills) and its 2009 Ministry of Education
  origin with UNESCO technical and USAID financial support, against ERIC-hosted peer-reviewed
  secondary sources - which closes the largest of Unit 4's 18 carried advisories, the one the G3
  could only mark "corroborated from secondary sources only". Crossref records match the cited
  bibliography exactly for `taylor2023`, `keelson2024`, `furlich2016`, `skaalvik2020` (including
  the 2020-issue / 2021-online split the sources file already recorded), `naparan2021` and
  `demirkasimoglu2010`; ERIC `ED521228` confirms `goe2008`'s authors, year and the
  "National Comprehensive Center for Teacher Quality" institution name. Unit 5's only in-prose
  statistic, Skaalvik and Skaalvik's 262 Norwegian high-school teachers, matches its bound
  excerpt. Unit 3's single percentage, the 93% non-verbal claim, is taught **as a misconception**
  and is correctly handled. No fabrication of the `D-2026-0014` class was found.
- **E. Illustrations.** **PASS on content, with the criterion-C caveat.** All ten new rasters in
  Units 3 and 4 were opened and inspected: no map, no flag, no national emblem, no insignia;
  dress, classroom furniture, ceiling fans, blackboards and school-gate architecture are all
  plausibly Sindh. One fidelity drift, advisory: `fig-U4-12`'s prompt places the teacher "at the
  back of his own classroom" making tally marks on a clipboard, and the image puts him at the
  front beside the board. This inspection is the curriculum owner's own and is **not**
  independent review; it does not substitute for the G3 cycle item 3 commissions.
- **F. Urdu parity of the disclaimer and the feedback route.** **PASS, with one gap that is
  locale-symmetric.** `ReviewStatusBanner` is rendered by the theme from tracker-derived state
  (`src/theme/DocItem/Content.tsx:434`), so both locales carry the same tier with the same
  message, and `FeedbackWidget` is fully localised. The gap: `Content.tsx:437` gates the widget
  on `isTopicOrAssessment`, so a unit's `index.mdx` and `unit-teacher-notes.mdx` carry the
  disclaimer with **no** feedback route, in both locales - and `index.mdx` is the page a reader
  arriving from a search engine lands on. Neither banner message states that readers may report
  errors and omissions, which is what TEX-26 says the notice is for. Both are
  [WebLeadAgy](/TEX/agents/weblead) items, not content items.

### Limits

This decision **certifies no content and qualifies no reviewer**. It authorises no publication,
discharges no Article VI.1 obligation and does not touch any `translation_status`. It does not
re-open Units 1, 2 or 6. The additional cycle granted to Unit 5 in item 2 must be run by a
reviewer independent of the sessions that authored the content, performed any repair, and wrote
this decision; a `pass` restores the provisional tier only, because `acceptProvisionalReport`
still skips the signed reviewer registry, and an `escalate` sends the unit to the
content-improvement loop with no further cycle.

---


---

## D-2026-0048 - EFMP-303 intake: identity, coverage, outcome traces, blueprint and structure approved; partition, calendar and readings escalated

- **Status:** confirmed (owner, 2026-10-10; escalations ruled in D-2026-0053; spec approval still requires the listed author repairs and a fresh intake)
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-303 only, `specs/content/efmp-303/content-spec.md` at commit `2452929d`
  (`status: draft`, after the board reverted the authoring agent's self-set approval). Evaluated in
  a fresh session that did not draft the spec; the spec was drafted by the Paperclip
  BilingualAuthor agent. The six authored units were read as context only. This entry settles
  criteria 1, 3, 4, 6 and 7 as listed below. It does **not** settle `partition` (`G-2026-77`),
  the calendar in `## Week schedule` (`G-2026-78`) or `readings` (`G-2026-79`).
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity: approved.** EFMP-303, "Educational Policies and Plans of Pakistan", **3 (3-0)**,
     Semester 2, Major: Professional. The guide gives the code at `2nd 2026.txt:1171`, "Hours 3 /
     Credit" at `:1172-1174` (a bare total, no split), the title at `:1176` and "2ND" semester at
     `:1177`. The revised board Scheme, which `specs/gaps.md` names as the final authority, records
     `EFMP-303 / Educational Policies and Plans of Pakistan / 3 (3-0) / Major: Professional
     Course -III` in its Semester II table (`B.Ed 4 Year 2026 revised after board.txt:90`,
     `:142-148`). `catalog/courses.json` `semesters[1].courses[3]` records the same code, title,
     `3 (3-0)` and `Major: Professional`. A guide total of 3 and a Scheme split of `3 (3-0)` do not
     conflict (the `G-2026-02`/`G-2026-05` posture), and `.specify/Course_guides_and_Scheme/`
     holds no EFMP-303 file, so `D-2026-0003` does not apply. **No Article II.3 conflict.**
  2. **Coverage: approved.** The guide's Weeks 1-15 carry **45 teaching bullets**, three per week
     (`:1217`-`:1341`). The spec's six checklists carry **45 rows** (U1 6, U2 9, U3 9, U4 6, U5 6,
     U6 9), with unique IDs. Paired in order by script, every bullet maps to exactly one row with
     the correct `Guide ref` week, and no row lacks a guide bullet. Where a row adds words, they
     come from the guide's own week heading (U2-04 to U2-09 "NEP 2009:/NEP 2017:" from `:1241`,
     `:1251`; U6-02 "from international comparisons" from `:1315`; U4-04 "in policy
     implementation" from `:1291`) or are a minimal gloss on a bare bullet (U4-01 "meaning and
     purpose" on "Monitoring and Evaluation", `:1285`). None adds a topic the guide lacks.
     Week 16 (`:1345`, `:1347`) is a review week, not teaching content; its routing is part of
     `G-2026-78`.
  3. **Outcome traces: approved, with one trace to remove.** The guide's five Course Objectives
     (`:1193-1201`) are transcribed faithfully at `content-spec.md:23-27`. Each of the 12 SLOs
     restates a guide week heading or heading pair (SLO 1-1 Week 1, 1-2 Week 2, 2-1 Week 3, 2-2
     Weeks 4-5, 3-1 Week 6, 3-2 Weeks 7-8, 4-1 Week 9, 4-2 Week 10, 5-1 Week 11, 5-2 Week 12, 6-1
     Week 13, 6-2 Weeks 14-15), so no SLO is an addition. Every objective is delivered by at least
     one unit whose guide weeks carry it: objective 1 by Units 1-2 (Weeks 2-5), objective 2 by
     Units 2-3 (Weeks 4-6), objective 3 by Unit 3 (Weeks 6-8), objective 4 by Unit 4 (Week 10),
     objective 5 by Unit 6 (Week 15). **Repair, guide-determined:** Unit 1's trace to objective 5
     ("Propose strategies to improve...", `content-spec.md:107-109`) has no support in Weeks 1-2
     (`:1215-1231`), so the "and 5" should be dropped; the remaining trace to objective 1 stands.
     Advisory only: Unit 5's trace to objective 2 is weak; its objective 4 trace carries it.
  4. **Blueprint: approved.** All six units carry the style guide's fixed bank (10 MCQ Remember
     to Apply, 10 RRQ Understand to Analyze, 5 ERQ Analyze to Evaluate/Create, at least one
     Analyze-or-higher ERQ; `style-guide.md` "Unit-end assessment bank"). The per-topic minimums
     fit their counts in every unit: MCQ/RRQ at least 2 per topic gives 8/8 of 10 (Unit 1, 4
     topics), 6/6 (Units 2, 3, 6) and 4/4 (Units 4, 5); "one ERQ per topic" plus the stated
     integrative item gives 4, 4, 4, 3, 3, 4 of 5. No floor is breached by the spec's own item
     counts. The guide carries no assessment criteria (block runs description, objectives, week
     table, readings, `:1179-1357`), so the Art. III.7 60/40 default is applied, not invented
     (`:29-30`). Course review mix (~15/~10/~5) is unconstrained by the style guide.
  5. **Structure: approved on the bound requirements, except `## Week schedule` (`G-2026-78`).**
     Front matter validates against `contracts/content-spec-frontmatter.schema.json` (ajv, valid).
     Every unit has a `### Sub-topic checklist` and a `### Topic list` whose `Sub-topic IDs`
     partition the checklist exactly, a depth budget in the gate's format whose sub-topic and topic
     counts match its tables, and a figure plan meeting Art. III.10 (2 carriers per topic,
     at least 1 concept-map/flowchart/timeline per unit, the six-value `Kind` vocabulary,
     contiguous unit-scoped `fig-U<n>-<seq>` IDs, topic tags matching the topic list). All
     verified by script. Zero em dashes. Gate exit codes on this run: `validate:content` **0**,
     `check:depth-gate` **0**, `check:no-em-dash` **0**, `check:no-answer-keys` **0**,
     `check:concept-graph` **0**, `check:docs-sync` **0**, `check:source-floor` **0** (vacuous,
     see `G-2026-79`), `check:pipeline-gate` **1** (12 findings, all EFMP-303: `status: draft` and
     no `tasks.md` for each of six units, the expected result of the board's reversion, not a spec
     defect), `check:figures` **1** (6 findings, schematics planned but not placed in the
     **authored** units), `check:bloom-bands` **1** (4 findings, missing Bloom tags in the
     **authored** Unit 2 assessment), `check:content-status` **1** (`static/content-status.json`
     is a build artefact absent from this worktree). The last three are about authored content,
     which is context at this gate; they are reported, not judged.
- **Decision residue: not approved; folded into `G-2026-78`.** Every confirmed decision that
  touches this course was swept against the whole spec. `D-2026-0002`/`0004` (one-page plan),
  `D-2026-0005` (cycle limit) and `D-2026-0003` (variant folder): no residue. `D-2026-0001`: the
  spec invokes it for print monographs, but three entries may not exist at all, which is outside
  its scope (`G-2026-79`). `D-2026-0012`: **misapplied**. The spec uses the guide-silent wording
  for a course whose guide has a week table, and replaces the guide's calendar with one from an
  unbound task plan. Restoring the guide's calendar would be guide-determined, but whether the
  task plan carries owner authority is not something the evaluator can know, so it is escalated.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt`, EFMP-303 block `:1171-1358`
  (code `:1171`, credit `:1172-1174`, title `:1176`, semester `:1177`, description `:1179-1189`,
  objectives `:1191-1201`, week table `:1203-1347`, readings `:1349-1357`);
  `B.Ed 4 Year 2026 revised after board.txt:90`, `:142-148`; `catalog/courses.json`
  `semesters[1].courses[3]`; `specs/content/style-guide.md` and
  `contracts/content-spec-frontmatter.schema.json` for blueprint and structure; the confirmed
  decisions named above. Items 1-3 are determined by the guide and Scheme directly. Items 4-5
  rest on the guide for content and on the bound style guide and contract for form.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake/EFMP-303/manifest.json`,
  manifest digest `7888898df5da901f1daf58251556809aa8ce0c04f8412fb267445b99694a3805`, **80
  inputs** at commit `2452929d1ba1b34c0a4f2335df49bc40fd015fa9`. Recomputed independently with
  `manifestFor()` from `scripts/lib/review-evidence.mjs` over the `intakeRoots('efmp-303')` root
  set: every path and digest matched, nothing extra or missing, and `manifest_digest` reproduced.
  Both `registers` digests also matched at read time. **Any change to a bound input voids this
  approval** (Art. VII.8.5). Recording this entry and the gap entries does not void it, because
  the registers are outside `input_manifest` (`G-2026-15`).
- **Limits and what remains blocked:**
  - **`partition` is not approved** (`G-2026-77`): the six-block merge over a week-only guide is
    a judgement the guide does not make. Only its mechanical properties are verified.
  - **`## Week schedule` and the six "Weeks N-M" unit opening lines are not approved**
    (`G-2026-78`): they contradict the guide's calendar and the spec's own guide refs, and
    Week 16 is unrouted.
  - **`readings` is not approved** (`G-2026-79`): three of five entries do not resolve, both
    policy locators are false, and the open-access floor is declared as zero. Every unit's
    `**Mapped readings**` line is blocked, Units 1, 3 and 4 most of all.
  - **The spec may not move to `status: approved` on this entry.** That needs the owner to
    confirm this entry and resolve `G-2026-77`, `G-2026-78` and `G-2026-79`, then the author's
    repairs (calendar, locators, floor declaration, the Unit 1 objective-5 trace) and a
    re-evaluation of the changed sections against a fresh manifest. Setting `status: approved`
    is the owner's act, not this evaluator's.
  - The six units authored before intake are not validated by this entry. If the partition,
    calendar or readings change, they may need re-cutting or re-sourcing.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4), and
    does not approve any G3 or G5 review.

---

## D-2026-0047 - EFMP-305 intake: partition (with the guide's Unit 6 week slip), guide-anchored coverage, outcomes, blueprint and residue approved; identity, readings, three additions and structure not approved

- **Status:** confirmed (owner, 2026-10-10; escalations ruled in D-2026-0053; spec approval still requires the listed author repairs and a fresh intake)
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-305 Inclusive Education only, the `content-spec.md` at commit `00c49f1a` (drafted by
  the Paperclip BilingualAuthor agent; this evaluator did not draft it). Settles `partition`,
  `outcomes`, `blueprint` and `decision-residue`, and `coverage` in part. Does **not** settle
  `identity` (`G-2026-72`), `readings` (`G-2026-73`), the three unanchored checklist rows
  (`G-2026-74`), the formative/summative label on the marks table (`G-2026-75`) or `structure`
  (fails; drafter repair, no owner question). Authored Units 1 and 2 are context only.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Partition follows the guide; one within-guide slip resolved.** The guide numbers six units
     with sixteen consecutive week rows (`2nd 2026.txt:225-294`); the spec carries the same six units
     under the same titles in the same order (`content-spec.md:114-121`, `## Unit 1` to `## Unit 6`).
     The guide's Unit 6 header says "(2 Weeks)" (`:288`) while listing Week-14, Week-15 and Week-16
     beneath it (`:290`, `:292`, `:294`); the headers sum to 15 against the guide's own 16 enumerated
     weeks, and every other header matches its row count. No second document carries a calendar
     (the revised Scheme contains no "week" at all), so this is a slip inside one document.
     **Resolved: Unit 6 spans Weeks 14-16 (three weeks), the 2/2/3/2/4/3 distribution the spec
     records.** The spec adopts this silently; it should disclose the guide's header (repair, not an
     owner question).
  2. **Coverage, guide to spec: complete.** All 21 guide week items appear in the checklists exactly
     once: W1 -> U1-1; W2 -> U1-3, U1-4; W3 -> U2-1, U2-2, U2-3; W4 -> U2-4, U2-5; W5 -> U3-1, U3-2;
     W6 -> U3-3; W7 -> U3-4; W8 -> U4-1, U4-2 (accessibility), U4-5 (arrangement); W9 -> U4-3, U4-4;
     W10 -> U5-1; W11 -> U5-2; W12 -> U5-3; W13 -> U5-4; W14 -> U6-1; W15 -> U6-2, U6-3; W16 -> U6-4,
     U6-5. **Approved as decompositions:** these 26 rows, plus U1-2 (segregation, integration and
     inclusion), whose ancestor is the guide's own description "evolving from segregation to
     inclusion" (`:201-202`). U4-4 (low-cost assistive solutions) is approved as a decomposition of
     Week 9's "assistive tools" localised under Art. III.4, not as new scope. **Not approved:** U1-5,
     U3-5, U5-5 (`G-2026-74`).
  3. **Outcomes trace.** The five spec CLOs (`content-spec.md:27-31`) are the guide's five outcomes
     (`2nd 2026.txt:213-221`) less the leading "To". Every unit's SLOs name a guide week item and
     cite CLOs within 1-5: U1 -> 1, 5; U2 -> 2, 5; U3 -> 3; U4 -> 2, 3; U5 -> 4, 5; U6 -> 2, 5 (plus
     the description). No CLO is orphaned and no SLO lacks a guide ancestor. The spec's locator
     "~207-217" should read `:211-221` (repair).
  4. **The marks table is transcribed correctly.** Mid 30 / Final 50 / Assignment-Presentation-
     Sessional 10 / Attendance 10 = 100 (`:312-345`; re-extracted from the PDF page 6 this run),
     at `content-spec.md:38-44`. The "80 summative / 20 formative" label at `:46-48` is not approved
     (`G-2026-75`).
  5. **Blueprints are consistent.** Every unit fixes 10 MCQ / 10 RRQ / 5 ERQ, every item
     Bloom-tagged, matching `style-guide.md:223-231`. Unit 1's stated bands (MCQ Remember-Apply,
     RRQ Understand-Analyze, ERQ Analyze-Evaluate) sit inside the style guide's; Units 2-6 state no
     band and so inherit the style guide's. The spec sets no per-topic minimum, so no floor can be
     breached by its own items. Target Blooms reaching Create (U3-5, U4-4, U6-5) fall within the
     ERQ band. The course-review mix (~15 / ~10 / ~5) is unconstrained (`style-guide.md:234-235`).
  6. **No decision residue.** Every confirmed entry swept against the whole spec: no one-page or
     one-term plan (`D-2026-0002`/`0004`); zero `.specify` references (`D-2026-0003`); `D-2026-0012`
     inapplicable (the week table is guide-given); `D-2026-0013`/`D-2026-0021` are invoked as
     pattern, not as rulings, which is the subject of `G-2026-73`, not residue; nothing from
     `D-2026-0001`, `0005`, `0008`-`0011`, `0014`, `0017` or `0046` is superseded here.
- **Not approved, with the defect:**
  - **identity** (`G-2026-72`). Code EFMP-305, title "Inclusive Education", Semester 2 and the
    Professional category agree across guide (`2nd 2026.txt:190-194`), revised Scheme
    (`B.Ed 4 Year 2026 revised after board.txt:166-172`) and `catalog/courses.json`. The credit-hour
    split does not: guide `03 (0-3)` (`:196`, confirmed from the PDF), Scheme and catalog `3 (3-0)`.
    Art. II.3; not decided.
  - **readings** (`G-2026-73`). The guide has no reading list; the spec's floor is not owner-ruled
    for this course, and its anchors are not resolvable as written.
  - **coverage, spec to guide** (`G-2026-74`). U1-5, U3-5, U5-5.
  - **structure: fail.** Repairs for the drafter, needing no owner decision:
    (a) Units 5 and 6 break the gated total-disjoint partition: U5-5 is in Topics 5.1 and 5.3,
    U6-4 in Topics 6.1 and 6.3 (`content-spec.md:380-382`, `:429-431`); `check:depth-gate` will fail
    both units once authored.
    (b) Units 3-6 have no gate-readable `**Depth budget**: ... A-B reading-min` line (`:288`, `:336`,
    `:386`, `:435`); the gate fails each once authored. Unit 5's note says "four topics" against
    three rows.
    (c) Art. III.10 visual density: Topics 3.3, 4.1, 5.1, 5.3, 6.1 and 6.2 each plan one figure
    against the two-per-topic floor (`style-guide.md:155`).
    (d) Contract form (content-spec v2/v3): checklists lack the `Guide ref` and `Topic` columns in
    all six units; the `### Topic list` header is `Topic | Label | Sub-topic IDs | Mapped readings`
    (title and label swapped, no `Reading-min` or `Figures`); no unit carries the `Prerequisite
    knowledge`, `Common misconceptions`, `Mapped readings` (keys), `Worked-examples plan` or
    `International best-practice notes` lines; `## Reading list` lacks the `### Guide-required` /
    `### Curated-supplementary (open access)` tables; `## Course review plan` lacks `Practicum
    project ideas`.
    (e) Accuracy: `:8` attributes `3 (3-0)` to the guide; `:20-21` calls EFMP-302/304 guide-silent on
    readings; the assessment locator "~330-342" should be `:312-345`; the guide's Class
    Participation paragraph (`:306-310`, supervisor worksheets and material) is omitted from the
    teaching-strategies item (Art. III.6).
    Front matter validates against `contracts/content-spec-frontmatter.schema.json`; zero em dashes.
- **Basis:** `Scheme-and-Course-guides/2nd 2026.pdf` pages 4-6 and its extract
  `extracted-text/2nd 2026.txt:189-345` (code `:190`, title `:192`, semester `:194`, credit hours
  `:196`, description `:199-207`, outcomes `:209-221`, units and weeks `:225-294`, teaching
  framework `:296-300`, class participation `:306-310`, marks `:312-345`); the revised Scheme
  `:166-172`; `catalog/courses.json` (EFMP-305 row); `specs/content/style-guide.md` v4.5;
  `contracts/content-spec-frontmatter.schema.json`; content-spec contracts
  `specs/007-content-depth-standard/contracts/content-spec-v2.md` and
  `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md` (read, not bound). Items 1-4 are
  determined by the guide directly; items 5-6 by the bound style guide and the registers.
  **Deterministic checks run at `00c49f1a`, real exit codes:** `check:depth-gate` 0;
  `check:figures` 1 (6 EFMP-305 findings, all on authored Units 1-2: prompt-only markers not
  rendered; not a spec defect); `check:concept-graph` 0; `check:bloom-bands` 0;
  `check:source-floor` 0 (vacuous: no floor declared); `check:pipeline-gate` 1 (4 EFMP-305
  findings: spec `status: draft`, G2 rows not done); `validate:content` 0; `check:no-em-dash` 0;
  `check:no-answer-keys` 0; `check:docs-sync` 0. The green depth gate is vacuous for Units 3-6
  (unauthored), so the spec-side invariants were replayed directly with the gate's own parsers
  (`unitSectionLines`, `parseTopicList`, `parsePipeTable`, `tableAfterHeading`): Units 1 and 2
  pass; Units 3-6 fail as in (a)-(c).
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake/EFMP-305/manifest.json`,
  manifest digest `e3bcd12fc5ccddfd907816905a55b030b08c4a8082a4622fb83f95fe5b8f5f65`, 63 inputs at
  commit `00c49f1ae333daebb37c2232998ca48d9c1ba6b1`. Recomputed independently with `manifestFor()`
  over the `intakeRoots('efmp-305')` root set: every path and digest matched, no extra or missing
  entry, `manifest_digest` reproduced, and both `registers` digests matched before this entry was
  written. **Any change to a bound input voids this approval** (Art. VII.8.5).
- **Limits:**
  - **`status` stays `draft`.** The spec may **not** move to `approved` on owner confirmation of
    this entry alone. That needs owner rulings on `G-2026-72`, `G-2026-73` and `G-2026-74` (and
    optionally `G-2026-75`), the structure repairs above, and a fresh intake pass over the repaired
    spec, which will bind a new manifest.
  - **Blocked units and sections:** Unit 1 Topic 1.2 (U1-5); Unit 3 Topic 3.3 (U3-5) and the Unit 3
    depth line and figure plan; Unit 4 depth line and Topic 4.1 figure plan; Unit 5 Topics 5.1 and
    5.3 (U5-5, partition, figures) and depth line; Unit 6 Topics 6.1-6.3 (U6-4 partition), Topics
    6.1-6.2 figure plan and depth line; course-wide `## Reading list`, every `Mapped readings`
    cell, `:8`, `:32-34`, `:46-51`. Units 1 and 2 are otherwise structurally conformant.
  - The tracker's G1 rows for Units 1 and 2 are unsupported by any approval (`G-2026-76`). This
    entry does not make them true.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0051 - GSOS-301 intake: identity, coverage, outcome traces and blueprints approved; partition and readings escalated; structure and decision residue fail for repair

- **Status:** confirmed (owner, 2026-10-10; escalations ruled in D-2026-0053; spec approval still requires the listed author repairs and a fresh intake)
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GSOS-301 only. Settles identity, sub-topic coverage of all six checklists, the CLO
  record, and the six unit-end assessment blueprints. Does **not** settle the six-unit partition
  (`G-2026-92`), the reading list (`G-2026-93`) or the open-access floor (`G-2026-94`), and does
  **not** approve structure or decision residue, which fail on defects the guide and the contracts
  already determine (repair items below; no owner decision needed).
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity (pass).** GSOS-301, "Social Science (Sociology)", **2 (2-0)**, Semester 2,
     General Education, bilingual by default, as `catalog/courses.json` records it in its
     Semester 2 group. The guide gives code `GSOS-301` at `2nd 2026.txt:778`, the title
     "Sociology" at `:776` and "Credit Hours 03" at `:787-789`; the revised Scheme (final
     authority) gives `GSOS-301 / Social Science (Sociology) / 2(2-0) / General Education` at
     `B.Ed 4 Year 2026 revised after board.txt:118-121`. The credit-hour conflict is the Article
     II.3 conflict the owner already resolved as **2 (2-0)** in `G-2026-05`, and the title is the
     owner-reconciled inventory title in `G-2026-01`; both bind. The spec states 2 (2-0) at
     `content-spec.md:8`; no "3 CH" residue anywhere in the spec. Nothing new to escalate.
  2. **Coverage (pass).** The guide enumerates **43** teaching leaves across Weeks 1-7 and 9-15
     (`:804-808`, `:813-818`, `:823-827`, `:844-850`, `:854-858`, `:862-867`, `:871-874`,
     `:883-887`, `:891-895`, `:899-904`, `:910-913`, `:917-919`, `:923-927`, `:931-935`), reading
     "Contributions of early thinkers" (`:812`) as the heading of its four names; Weeks 8
     (`:876-879`) and 16 (`:937-942`) are review/examination entries, not sub-topics. The spec's
     six checklists carry 10/6/6/6/6/9 = **43** rows. Every guide leaf appears
     exactly once and no row introduces a sub-topic the guide lacks. Two regroupings lose nothing:
     `:804` "Definition and scope" plus `:805` "Nature and importance" become U1-01 "Definition,
     scope, and nature" and U1-03 "Importance". The founder glosses at U1-04 to U1-07 ("class
     conflict", "social facts", "verstehen", "founding of sociology") name one contribution each
     inside the guide's "Contributions of" (`:812`); they focus, they do not add, and authors must
     not read them as exhaustive.
  3. **Outcomes (pass).** The six course outcomes (`:794-800`) are reproduced at
     `content-spec.md:14-20` without substantive change, and the spec introduces no SLO of its own,
     so there is no outcome without a guide ancestor. The spec maps no unit to a CLO; that is a
     traceability gap for repair (below), not an addition.
  4. **Blueprints (pass).** All six units carry exactly 10 MCQ (Remember to Apply), 10 RRQ
     (Understand to Analyze) and 5 ERQ (Analyze to Evaluate/Create), matching
     `style-guide.md` "Unit-end assessment bank". Every per-topic split sums to its band (U1
     3/4/3; U2-U5 5/5; U6 4/6), and every topic gets at least 3 MCQ and 3 RRQ, so no floor the
     spec sets is breached by its own items.
- **Not approved:**
  - **Partition** - escalated as `G-2026-92`. The guide gives a 16-week table with no unit
    headings; the six-unit merge (Weeks 1-3, 4-5, 6-7, 9-10, 11-12, 13-15) and the Unit 6 topic
    split are the spec's judgement.
  - **Readings** - escalated as `G-2026-93` (the guide's two entries are absent from the spec and
    the four "Guide-required" rows are not the guide's, with misattributed or non-resolving
    citations) and `G-2026-94` (the spec's self-declared "binding" open-access floor is not
    owner-adopted).
  - **Structure (fail, repair).** Units 3-6 checklist IDs are `3.1`...`6.9`, not
    `^U<n>-\d{2,}$` (`content-spec.md:213-220`, `:263-270`, `:313-320`, `:363-373`), with no
    `Guide ref` column; their `### Topic list` tables use `Topic | Label | Sub-topic IDs | What it
    teaches` with no `Reading-min` or `Figures` column (`:224-227`, `:274-277`, `:324-327`,
    `:377-380`). Replayed with the gate's own parsers: Units 3-6 yield **0** parseable checklist
    IDs and **0** assigned topic IDs, so `check:depth-gate` will fail each unit the moment it is
    authored. Visual density (Art. III.10, >= 2 figures per topic) is under-planned in every topic
    of every unit (Topic list cells 2/1/0 in Unit 1, 2/0 in Unit 2; one figure per topic in Units
    3-6). The Unit 1 and Unit 2 Topic list and Figure plan disagree on which topic carries
    fig-U1-2, fig-U1-3 and fig-U2-2. `## Course review plan` lacks the "Practice-question mix"
    bullet and has 2 practicum ideas against the v3 contract's 3-6. Per-unit
    `**Prerequisite knowledge**`, `**Worked-examples plan**` and `**International best-practice
    notes**` lines (v2 contract) are absent in all six units.
  - **Decision residue (fail, repair).** `D-2026-0012` (confirmed, corpus-wide) permits a
    derived week schedule only for a **guide-silent** course. This guide is not silent: it gives
    Weeks 1-16 at `:802-942`. The spec labels its schedule "Derived, not guide-given"
    (`content-spec.md:58-69`) and contradicts the guide: it ends teaching at Week 11, places
    Unit 4 at Week 7 (guide Weeks 9-10), omits the Week 8 mid-term and Week 16 final, and drops
    U2-05 from the Unit 2 row. The guide determines the calendar, so the fix is to record the
    guide's weeks; no extension of `D-2026-0012` is needed or approved. No other confirmed entry
    leaves residue: `D-2026-0002`/`D-2026-0004` designs are absent (the one "one-page" hit,
    `:85`, is GSOS-301's own practicum wording); `D-2026-0003` is inapplicable (no GSOS variant in
    that folder, none cited); `D-2026-0013`/`D-2026-0021` are course-scoped and not extended
    (see `G-2026-94`).
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:776-968` (the GSOS-301 block;
  `:972` begins GPKS-302); `B.Ed 4 Year 2026 revised after board.txt:118-121`; `specs/gaps.md`
  `G-2026-01`, `G-2026-05`; `specs/content/style-guide.md` v4.5; `contracts/content-spec-frontmatter.schema.json`;
  content-spec v2/v3 contracts. Items 1-3 are determined by the guide (and, for item 1, by binding
  owner rulings); item 4 rests on the bound style guide.
  **Deterministic checks run at `ca5f0af5`, real exit codes:** `check:no-em-dash` 0,
  `validate:content` 0, `check:bloom-bands` 0, `check:concept-graph` 0, `check:depth-gate` 0
  (vacuous for Units 3-6, which are unauthored), `check:figures` **1** (7 findings, all GSOS-301
  Units 1-2: prompt-only markers render no figure), `check:no-answer-keys` 0, `check:docs-sync`
  0, `check:source-floor` 0 (GSOS-301 declares no `open_access_floor`, so the spec's floor is not
  enforced), `check:pipeline-gate` **1** (4 findings, all GSOS-301 Units 1-2: content-spec is
  `draft`; G2 rows not done). The failures concern the pre-intake authored units, which are
  context only here.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake/GSOS-301/manifest.json`,
  manifest digest `99a1ad1ed73ffc58ee06b63fb45126a419c9dc337be2b30ecca1d4ee0e827752`, 63 inputs at
  commit `ca5f0af5eb0b7c697dd33c091b4ae6feb72d683b`. Recomputed independently with `manifestFor()`
  over the `intakeRoots('gsos-301')` set: 0 mismatches, digest reproduced, both registers matched.
  **Any change to a bound input voids this approval** (Art. VII.8.5); the registers are not
  freshness-bearing (`G-2026-15`), so recording this entry does not void it.
- **Limits and what remains blocked:**
  - **`status` stays `draft`.** It may not move to `approved` on this decision: partition and
    readings are owner-gated (`G-2026-92`, `G-2026-93`, `G-2026-94`) and structure/residue need
    repair. After the owner rules and the repairs land, a re-intake against a fresh manifest must
    re-check structure and residue; items 1-4 need no re-evaluation unless a bound input they
    rest on changes.
  - **Blocked:** every unit's partition boundaries and the Unit 6 topic split (`G-2026-92`); the
    whole `## Reading list`, every unit's `### Mapped readings`, and the G2 source-binding floor
    (`G-2026-93`, `G-2026-94`); Units 3-6 additionally on the structural repair; the `## Week
    schedule` on the residue repair.
  - **Reported for repair, needing no owner decision:** the structure and residue items above;
    `content-spec.md:32` says the course is "explicitly for trainee teachers", which no guide line
    states; the block citation `:776-972` should end at `:968`; the spec maps no unit to a CLO.
  - Context only, not judged: Units 1-2 (EN+UR) were authored before intake; their
    `sources/unit-0{1,2}.md` cite `givens2023`/`henson2022` as `guide-required`, which
    `G-2026-93` puts in question.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).


---

## D-2026-0053 - Semester 2 intake: owner rulings on the G0/G1 escalations

- **Status:** confirmed
- **Gate:** G0 (course intake) and G1 (unit-spec)
- **Scope:** Semester 2 courses EFMP-305, EFMP-303, GQUR-301, GENG-301, GSOS-301, GPKS-402; the
  gaps those six intakes raised (`D-2026-0047` to `D-2026-0052`, gaps `G-2026-72` to `G-2026-100`,
  recorded on the TEX-39 to TEX-44 branches)
- **Decided by:** curriculum owner, 2026-10-10 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Unit partition.** Each spec's proposed grouping of the guide's week table into units is
     confirmed as drafted: `G-2026-77` (EFMP-303), `G-2026-82` (GQUR-301), `G-2026-88`
     (GENG-301 week split), `G-2026-92` (GSOS-301, including the Week 14/15 Unit 6 merge) and
     `G-2026-97` (GPKS-402). Where a guide carries a week table, the unit's weeks follow that
     table; the grouping is confirmed, not any week calendar that contradicts the guide
     (`G-2026-78` resolves to the guide's own 16-week table).
  2. **Readings.** Where a guide gives no reading list, only print monographs, or an ambiguous
     entry, the author may bind verified real works chosen for relevance to the course outcomes,
     labelled as author-selected rather than guide-required; every unit must bind at least one
     open-access source, declared in the spec front matter as the mapping form
     `open_access_floor:` / `  default: 1` (the form `check:source-floor` reads; a bare
     `open_access_floor: 1` is not enforced). Resolves `G-2026-73`, `G-2026-79`,
     `G-2026-89`, `G-2026-93`, `G-2026-94`, `G-2026-98`. Unresolvable or misattributed entries
     the intakes named must still be corrected; this ruling does not validate them.
  3. **EFMP-305 credit hours.** **3 (3-0)**, theory. The revised Scheme and the catalog govern;
     the guide's `03 (0-3)` is treated as a guide-side slip. Resolves `G-2026-72`.
  4. **Sub-topics derived from outcomes and readings.** A guide often lists only broad topics and
     a reading list. The author may derive sub-topics, checklist rows and SLO wording from
     relevance to the guide's course outcomes and its referred reading material. Such an
     addition is permitted when its row names the outcome or reading it derives from. Resolves
     `G-2026-74`, `G-2026-83`, `G-2026-87`, `G-2026-99`.
  5. **GPKS-402 Units 1-2.** Withdrawn. They were authored before intake and will be re-authored
     after the spec is approved. Resolves `G-2026-100`.
  6. **EFMP-305 assessment split.** **40 formative / 60 summative.** The spec's "80 summative /
     20 formative" label is replaced; the spec's assessment section and the course overview (EN
     and UR) must state 40/60. Resolves `G-2026-75`.
  7. **EFMP-305 Unit 5 disability statute.** The guide's "Rights of Persons with Disabilities Act
     (2018)" is taught as the **Sindh Empowerment of Persons with Disabilities Act, 2018** (the
     law in force for Sindh teachers), with a short comparison to the federal ICT Rights of Persons
     with Disabilities Act, 2020. Resolves `G-2026-102` (raised by `D-2026-0054`).
- **Not ruled:** `G-2026-76` and `G-2026-90`
  (tracker G1 claims) are author repairs; `G-2026-91` (depth-gate Topic column) is a tooling item.
- **Limits:** This decision approves no specification. Each spec still needs the author repairs
  its intake listed, then a fresh intake on a newly prepared manifest, before it may move to
  `status: approved`. It certifies no content and qualifies no reviewer.

---


---

## D-2026-0059 - EFMP-303 re-intake after repairs: identity, partition, coverage, outcomes, blueprint, structure approved; readings and decision residue still need author repairs

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-303 only, `specs/content/efmp-303/content-spec.md` (`status: draft`) at commit
  `145fe4f4`, after the author repairs of `2144ac56` made in response to `D-2026-0048`. Evaluated
  in a fresh session that did not draft the spec (drafted by the Paperclip BilingualAuthor agent).
  Re-checks all eight criteria. Rests on the owner's confirmed `D-2026-0053` (record file
  `intake2/D-2026-0053.md`, sha256 `56ae62a22da263d8f305e05bca1e3137622c50385be9475cdf9e5e064ab706ff`,
  merging via PR #125), which resolved `G-2026-77`, `G-2026-78` and `G-2026-79`.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **identity: pass.** Code, title, `3 (3-0)`, Semester 2 unchanged since `D-2026-0048.1`; the
     guide, Scheme and catalog are byte-identical to the prior bundle.
  2. **partition: pass.** The six-block grouping (Weeks 1-2 / 3-5 / 6-8 / 9-10 / 11-12 / 13-15)
     is the grouping `D-2026-0053` item 1 confirmed. The unit opening lines and `## Week schedule`
     for Units 1-5 now follow the guide's own week table. Unit 6's span is a residue item (8 below).
  3. **coverage: pass.** The 45 checklist rows are unchanged since `D-2026-0048.2` (no checklist
     row in the diff); the 45 Week 1-15 bullets still pair 1:1. Week 16 is a course-level review
     slot, not a unit sub-topic.
  4. **outcomes: pass.** Unit 1 now traces to CLO 1 only (the `D-2026-0048.3` repair applied).
     All other traces are unchanged.
  5. **readings: fail (author repair, no escalation).** `D-2026-0053` item 2 settles the policy:
     author-selected verified works are allowed when labelled as such, with `open_access_floor`
     at 1 per unit. The front matter now declares that floor correctly. But the repaired entries
     do not yet meet the ruling. See Limits for the repairs.
  6. **blueprint: pass.** Unchanged since `D-2026-0048.4`.
  7. **structure: pass.** `validate:content`, `check:depth-gate`, `check:no-em-dash`,
     `check:no-answer-keys`, `check:concept-graph`, `check:docs-sync`, `check:source-floor`,
     `check:figures`, `check:bloom-bands` all exit 0. `check:pipeline-gate` exits 1 with 12
     expected findings (`status: draft` and stale G2 manifests after the spec change, x6 units).
  8. **decision-residue: fail (author repair, no escalation).** `D-2026-0012` residue is gone, but
     `D-2026-0053` items 1 and 2 are not fully applied (see Limits).
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:1171-1358` (objectives
  `:1193-1201`, week table `:1215-1347`, Week 16 "Review and Final Assessment" `:1343-1347`,
  readings `:1349-1357`). The Week 16 heading names a whole-course review, and `G-2026-78`, which
  `D-2026-0053` resolved "to the guide's own 16-week table", spelled that table out as "Unit 6 =
  Weeks 13-15, with Week 16 as course review". The reading defects are checked against the ruling's
  own conditions ("verified real works", "labelled as author-selected rather than guide-required",
  and "unresolvable or misattributed entries ... must still be corrected").
- **Bound to:** `intake2/EFMP-303/manifest.json`, manifest digest
  `fa37085d48cb7bd54a861e1043440fbb7b930739946e87677acafce45ea423c3` (80 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input voids
  this entry. Record: `intake2/EFMP-303/evaluation.md`.
- **Limits and what remains blocked:**
  - **Readings repairs (Reading list, all six `**Mapped readings**` lines, `sources/unit-0[1-6].md`):**
    (a) `nep2009`: the archived `moe.gov.pk` snapshot returns HTTP 200 with a 0-byte body, so it
    does not serve the policy. Give a document-level locator. (b) `nep2017`: the locator is a
    ministry homepage snapshot. Give a document-level locator, as `G-2026-79` required. (c)
    `unesco-epg`: `iiep.unesco.org/en/our-mission/educational-planning-explained` redirects to the
    IIEP homepage. The work by that title is Coombs, P. H. (1970), *What is educational planning?*,
    Fundamentals of Educational Planning 1, IIEP (unesdoc `pf0000076671`). Bind an identified work
    and give it one Kind across units (it is `guide-required` in `sources/unit-04.md` but
    `open-access-substitute` in Units 1 and 3). (d) `pak-vision2025`: the URL returns 404 (the
    document is at `pc.gov.pk/uploads/vision2025/Pakistan-Vision-2025.pdf`), the year should be
    2014, not 2017 (PDF created 2014-08-10), and "OpenAlex-verified 2026-10-10" in
    `sources/unit-03.md` is unsupported because OpenAlex holds no record of the document. That row is
    Unit 3's only floor-counting row, so Unit 3 meets its floor on an unsupported marker, and its
    other open-access entry (`unesco-epg`) has a dead locator too. (e) `unesco-epg`, `pak-vision2025`
    and `gem-report2020` are author-selected but sit under `### Guide-required`, under an intro that
    calls the table the guide's "Recommended Readings". Move them to a separately headed
    author-selected list.
  - **Residue repairs (`## Week schedule`, Unit 6 opening):** Unit 6 should be "Weeks 13-15" and its
    Topics should cite "guide Weeks 13-15". Week 16 should go to `## Course review plan`, with the
    guide's "student presentations and discussions" disclosed there as the review week's classroom
    activity. Correct the schedule's locator "lines 1211-1278" to `:1215-1347`.
  - **The spec may not move to `status: approved` on this entry.** That needs the repairs above,
    then a fresh intake against a newly prepared manifest. Setting the status is the owner's act.
  - Advisory, not blocking, for G2/G3: `gem-report2020` (a global inclusion report) is mechanically
    substituted for `khan2018` and claimed to support Pakistan's 1947-2000 policies (U2-01 to U2-03)
    and ICT and digital transformation (U6-04, U6-06). Those support claims need source-level checks.
    `nep2017`'s draft-versus-final edition is still unestablished.
  - No new gap was raised: `G-2026-122` to `G-2026-125` were reserved and not used.

---

## D-2026-0054 - EFMP-305 re-intake after repair: identity, partition, coverage, outcomes, blueprint and residue approved; readings escalated (G-2026-102); structure not approved (author repairs outstanding)

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-305 Inclusive Education only, `specs/content/efmp-305/content-spec.md` at commit
  `bc61ff7a` (drafted and repaired by the Paperclip BilingualAuthor agent; this evaluator drafted
  none of it). Settles `identity`, `partition`, `coverage`, `outcomes`, `blueprint` and
  `decision-residue`. Does not settle `readings` or `structure`.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. `identity`: code, title, semester and category match guide (`2nd 2026.txt:189-197`), Scheme
     (`B.Ed 4 Year 2026 revised after board.txt:166-170`) and catalog; credit hours `3 (3-0)` rest
     on the confirmed owner ruling `D-2026-0053` item 3 (resolves `G-2026-72`). Spec `:9` agrees.
  2. `partition`: six units follow the guide's numbered units (`:225-294`). The Unit 6 header
     "(2 Weeks)" against Weeks 14-16 is a within-guide slip, no second document in conflict;
     Unit 6 = three weeks, now disclosed at spec `:133`.
  3. `coverage`: every guide week item (`:227-294`) appears exactly once across the 30 checklist
     rows; 27 rows are decompositions of guide items; the three non-guide rows `U1-5`, `U3-5`,
     `U5-5` each name their outcome derivation (`:192`, `:294`, `:398`) as `D-2026-0053` item 4
     requires (resolves `G-2026-74`). Topic partitions are now total and disjoint in all six units.
  4. `outcomes`: all SLO groups trace to guide outcomes `:213-221`.
  5. `blueprint`: 10 MCQ / 10 RRQ / 5 ERQ per unit with Bloom ranges consistent with
     `style-guide.md`; course split 40 formative / 60 summative per `D-2026-0053` item 6 (spec
     `:48-49`, resolves `G-2026-75`).
  6. `decision-residue`: no 80/20 label, no `(0-3)`, no two-week Unit 6, no underived added row
     remains anywhere in the spec.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:189-345`; owner ruling
  `D-2026-0053` (confirmed 2026-10-10); record `scratchpad/intake2/EFMP-305/evaluation.md`.
- **Bound to:** `scratchpad/intake2/EFMP-305/manifest.json`, manifest digest
  `13d09407ed3ff1cbf2b04fbf5e83455517b4013b5d8bb85ba65143385353567a` (63 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched before writing). Any change to a bound input,
  including the spec, voids this approval.
- **Limits:**
  - `readings` not approved: `G-2026-102` (the guide's RPwD Act 2018 does not resolve to one
    enacted statute). The three course-wide anchors (UNESCO 2020 GEM Report, UNCRPD 2006, NEP
    2009) are resolvable and labelled author-selected under `D-2026-0053` item 2, and
    `open_access_floor: 1` is declared; that part would pass on its own. Blocks Unit 5 Topics 5.1
    and 5.2.
  - `structure` not approved. `D-2026-0053` binds the author to the repairs `D-2026-0047` listed;
    outstanding: Topic 6.2 plans one figure (Art. III.10 floor two, `:471-472`); the contract-form
    repairs (checklist `Guide ref`/`Topic` columns, topic-list header, the per-unit
    `Prerequisite knowledge` / `Common misconceptions` / `Mapped readings` / `Worked-examples plan`
    / `International best-practice notes` lines, the `Guide-required` / `Curated-supplementary
    (open access)` reading tables, course-review practicum ideas) are not made; accuracy at `:20-21`
    (EFMP-302/304 described as guide-silent on readings), `:27` (outcomes locator should be
    `:211-221`) and `:140-141` (guide does name the statute, `:282`).
  - The spec may not move to `status: approved` on this entry.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0063 - EFMP-303 third intake: all eight criteria approved; the six D-2026-0059 repairs are applied

- **Status:** confirmed (owner, 2026-10-10, relayed by the board session); spec moves to status: approved
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-303 only, `specs/content/efmp-303/content-spec.md` (`status: draft`) and its
  `sources/unit-0[1-6].md` at commit `0f7b4608`, after the repairs of `0f7b4608` made in response
  to `D-2026-0059`. Evaluated in a fresh session that drafted neither the spec nor its repairs.
  Re-checks all eight criteria. Rests on the owner's confirmed `D-2026-0053` items 1 and 2 (record
  file `intake2/D-2026-0053.md`, sha256 at read time
  `15d74a8c3e737fbd639164f2b9e3c933504b0d2558659dfed8dfdfecadc2ab1f`; this differs from the digest
  `D-2026-0059` recorded because items 6 and 7, EFMP-305 only, were added since; items 1 and 2 are
  the ones relied on here).
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **identity: pass.** EFMP-303, "Educational Policies and Plans of Pakistan", `3 (3-0)`,
     Semester 2, Major: Professional. Guide, Scheme and catalog unchanged since `D-2026-0059.1`.
  2. **partition: pass.** Six blocks, Weeks 1-2 / 3-5 / 6-8 / 9-10 / 11-12 / 13-15, as
     `D-2026-0053` item 1 confirmed. Unit 6 now reads "Weeks 13-15" (spec `:424`, `:431`, `:101`);
     Week 16 is a course-review row (`:102`) belonging to no unit.
  3. **coverage: pass.** 45 checklist rows, unchanged since `D-2026-0048.2`; each pairs 1:1 with a
     guide Week 1-15 bullet. Week 16 is covered by `## Course review plan` (`:104-118`).
  4. **outcomes: pass.** SLO traces unchanged since `D-2026-0059.4`.
  5. **readings: pass.** The guide's list (`:1349-1357`) is present and quoted (`:54-56`). The two
     identifiable entries (NEP 2009, NEP 2017) sit under `### Guide-required` with document-level
     locators; the ambiguous or unresolvable entries are replaced, disclosed, by verified real works
     under a separate `### Author-selected` heading, as `D-2026-0053` item 2 permits. Floor declared
     in the enforced mapping form and met in every unit.
  6. **blueprint: pass.** Unchanged since `D-2026-0048.4`.
  7. **structure: pass.** `validate:content`, `check:depth-gate`, `check:no-em-dash`,
     `check:no-answer-keys`, `check:concept-graph`, `check:docs-sync`, `check:source-floor`,
     `check:figures`, `check:bloom-bands` exit 0. `check:pipeline-gate` exits 1 with the 12
     expected findings (`status: draft` and stale G2 manifests, x6 units).
  8. **decision-residue: pass.** No `13-16`, Unit-6 Week 16, `1211-1278`, archive homepage, IIEP
     page, wrong Vision URL/year or `OpenAlex-verified` marker remains anywhere in
     `specs/content/efmp-303/` outside the intake records.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:1171-1357` (objectives
  `:1193-1201`, week table `:1215-1347`, Week 16 "Review and Final Assessment" `:1343-1347`,
  readings `:1349-1357`). The six `D-2026-0059` repairs were checked independently on 2026-10-10:
  (a) `nep2009` locator serves a 73-page PDF whose first page reads "National Education Policy
  2009, Ministry of Education, Government of Pakistan, November, 2009" (created 2009-11-26);
  (b) `nep2017` locator is the Drive file the Pakistan Institute of Education page lists as row 6,
  "Draft National Education Policy 2017"; it serves a 184-page PDF titled "National Education
  Policy 2017" / "2017-2025" (created 2017-09-22); (c) `unesco-epg` is bound to Coombs (1970), and
  ERIC ED052510 returns "What Is Educational Planning? Fundamentals of Educational Planning-1",
  Coombs, Philip H.; one Kind in all three units; (d) `pak-vision2025` URL serves the 110-page PDF
  (created 2014-08-10), year 2014, OpenAlex marker removed; Unit 3 now meets its floor through the
  ERIC-verified `unesco-epg` row; (e) author-selected entries moved under their own heading and the
  intro no longer calls them the guide's readings; (f) Unit 6 Weeks 13-15, Week 16 routed to the
  course review plan with "student presentations and discussions" disclosed, locator `1215-1347`.
- **Bound to:** `intake3/EFMP-303/manifest.json`, manifest digest
  `77f7ba00be2d2b111329c873cd1639cb8c067c5873a4b2384e9b37bb8ff43d2c` (82 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input voids
  this entry. Record: `intake3/EFMP-303/evaluation.md`.
- **Limits:**
  - Nothing is blocked by this evaluation. On owner confirmation of this entry the owner may set
    `status: approved`; setting it is the owner's act, not this entry's.
  - The unesdoc locator `pf0000076671` could not be fetched from this host (Cloudflare challenge,
    HTTP 403, which also blocks the Crossref-verified `pf0000373718`); the work itself is verified
    through ERIC and library catalogues.
  - Non-blocking, recommended before G2: the per-unit `**Mapped readings**` lines for Unit 1 (`:160`,
    omits `gem-report2020`) and Unit 4 (`:346`, omits `nep2009` and `gem-report2020`) lag the
    `## Reading list` Units column and `sources/unit-0{1,4}.md`, which agree with each other. The
    style guide reads the mapping from `## Reading list`, so this is not a structure failure. Fixing
    it changes a bound input and voids this entry.
  - Advisory for G2/G3, carried from `D-2026-0059`: `gem-report2020` support claims for U2-01 to
    U2-03, U4-06, U6-04 and U6-06 need source-level checks; `nep2017` is a draft edition (title-level
    support, `D-2026-0001`); `sources/unit-05.md` `wb_hci` carries an OpenAlex date of 2024-06-15;
    the `Kind` value `author-selected` is outside the style guide's three-value list but is the
    label `D-2026-0053` item 2 requires.
  - No gap was raised: `G-2026-138` to `G-2026-141` were reserved and not used.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).


---

## D-2026-0065 - EFMP-305 third intake: all eight G0/G1 criteria approved; the spec is a faithful derivation of the guide under the confirmed owner rulings

- **Status:** confirmed (owner, 2026-10-10, relayed by the board session); spec moves to status: approved
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-305 Inclusive Education only, the whole bound `specs/content/efmp-305/` tree at
  commit `76659f21` (drafted and repaired by authors other than this evaluator). Settles
  `identity`, `partition`, `coverage`, `outcomes`, `readings`, `blueprint`, `structure` and
  `decision-residue` for all six units. Supersedes the open limits of `D-2026-0054`.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. `identity`: code, title, semester and category match guide (`2nd 2026.txt:189-197`), Scheme
     and catalog (`3 (3-0)`, Major: Professional); credit hours rest on confirmed `D-2026-0053`
     item 3. Spec `:13`, `:20-22` agree.
  2. `partition`: six units follow the guide's numbered units (`:225-294`), weeks 2/2/3/2/4/3 = 16;
     the Unit 6 "(2 Weeks)" header against Weeks 14-16 is a within-guide slip with no second
     document in conflict, disclosed at spec `:167`.
  3. `coverage`: every guide week item (`:227-294`) appears exactly once across the 30 checklist
     rows, each now carrying a `Guide ref`; `U1-2` anchors to the course description (`:201-202`);
     the three non-guide rows `U1-5`, `U3-5`, `U5-5` are marked `derived` and name their outcome
     (`:255`, `:401`, `:550`) as `D-2026-0053` item 4 requires. Topic partitions total and disjoint.
  4. `outcomes`: every SLO group traces to the guide's five outcomes (`:213-221`); locator now
     correct (spec `:36`).
  5. `readings`: the guide has no reading list (`:189-345`); author-selected readings labelled as
     such under `D-2026-0053` item 2 (spec `:96-119`); open-access floor in the mapping form
     (`:7-8`), `check:source-floor` exit 0. `G-2026-102` is applied as ruled in `D-2026-0053`
     item 7: Unit 5 teaches the Sindh Empowerment of Persons with Disabilities Act, 2018 (Sindh Act
     No. XLVIII of 2018) with a short comparison to the ICT Rights of Persons with Disability Act,
     2020 (Act No. XXXV of 2020), in `U5-2`, `U5-3`, Topic 5.2, key terms, anchors, `fig-U5-1` to
     `fig-U5-4`, worked examples and misconceptions; the guide's own Week 11 text is preserved at
     `:164` and `:537`. Both statute citations and all five DOIs were checked by this evaluator.
  6. `blueprint`: 10 MCQ / 10 RRQ / 5 ERQ per unit with Bloom ranges consistent with
     `style-guide.md` v4.5; course split 40 formative / 60 summative per `D-2026-0053` item 6
     (spec `:57-58`); depth bands consistent with the per-topic reading minutes.
  7. `structure`: every repair `D-2026-0054` listed is made (Topic 6.2 now plans `fig-U6-3` and
     `fig-U6-6`; checklist and topic-list contract columns; the five per-unit authoring lines in
     all six units; Guide-required / Curated-supplementary tables; practicum ideas; accuracy at
     `:29`, `:36`, `:170`). Replay: all 15 topics plan two figures, every unit plans a schematic.
     Gates at `76659f21`: depth-gate, concept-graph, bloom-bands, source-floor, validate:content,
     no-em-dash, no-answer-keys, docs-sync exit 0; figures and pipeline-gate exit 1 on authored
     Units 1-2 content state and `status: draft` only, not spec defects.
  8. `decision-residue`: no 80/20, `(0-3)`, two-week Unit 6, underived row, "primary national"
     statute or pre-ruling source title remains in the spec tree. One residue extended here as
     ruling-determined, not a scope judgement: `sources/unit-01.md:9-10` still says the binding
     floor is two open-access sources per unit; `D-2026-0053` item 2 and spec `:131` make it one,
     and the ruling governs.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:189-345`; confirmed owner
  ruling `D-2026-0053` (read from `scratchpad/intake2/D-2026-0053.md`, sha256 `15d74a8c...c2ab1f`;
  items 6-7 merging to main via PR #128); record `scratchpad/intake3/EFMP-305/evaluation.md`.
- **Bound to:** `scratchpad/intake3/EFMP-305/manifest.json`, manifest digest
  `6342b0733dd3748e087e3d61a177c780e41dbd5af41fc3265b9ea7cf209da9b5` (65 inputs, recomputed with
  `manifestFor()`, 0 mismatches; register digests matched before writing). Any change to a bound
  input voids this approval.
- **Limits:**
  - On owner confirmation of this entry the spec may move to `status: approved`; this entry does
    not itself set it.
  - Does not certify authored content. Carried to G2/G3, not spec defects: Units 1-2 prose still
    uses pre-ruling statute wording (flagged at `sources/unit-01.md:28-30`);
    `sources/unit-02.md:23` dates Westwood's 7th edition 2018 (Routledge's 7th edition is 2015,
    doi:10.4324/9781315716695); `hehir2016` and `unCRPD` in `sources/unit-01.md` carry generic
    domain URLs; the UR course overview must state 40/60 (`D-2026-0053` item 6).
  - Unit 4 and Unit 6 open-access floor sources and the U5-4 teacher-attitude study are G2
    binding obligations the spec itself records; an unmet floor is a G2 escalation.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---


---

## D-2026-0067 - EFMP-304 Units 4-6: reflective-practice Urdu terms banked; concept-label collision resolved

- **Status:** confirmed (owner, 2026-10-11)
- **Gate:** G4 ur-translation / G5 ur-review (terminology)
- **Scope:** EFMP-304 Units 4-6 Urdu mirror (TEX-38, PR #118) and its G5 review (TEX-46, PR #132); raised by BilingualAuthor in TEX-47 and as advisories F1/F2 in the G5 reports.
- **Decided by:** owner (M Yousif Channa), via board session, 2026-10-11
- **Decision:**
  1. **Concept-label collision resolved.** `CON:EFMP-304-4-2` Reflective process = `تاملی عمل`; `CON:EFMP-304-4-3` Reflective practice = `تاملی مشق`. `specs/content/efmp-304/concepts/unit-04.md` updated to match; Topic 4.1 depends on the two being distinct.
  2. **Ten terms banked in `specs/content/terminology.csv`, as proposed:** Reflective Thinking `تاملی سوچ`, Reflective Process `تاملی عمل`, Reflective Practice `تاملی مشق`, Reflective Journal `تاملی جریدہ`, Reflective Cycle `تاملی چکر`, Descriptive Writing `بیانیہ تحریر`, Reflective Writing `تاملی تحریر`, Technical Reflection `فنی تامل`, Contextual Reflection `سیاقی تامل`, Dialectical Reflection `جدلیاتی تامل`. Later translators reuse these; the existing `Reflective Decision Making` entry is unchanged.
  3. **Follow-ups scheduled, not fixed in place:** the two English defects in Unit 6 (`topic-03.mdx` "did not understood"; `unit-assessment.mdx` RRQ 5 question/answer mismatch) go through `revise-topic` with fresh G2/G3/G5, because editing reviewed files would invalidate the bound evidence. EFMP-304 `.ur.svg` figure variants are scheduled as a BilingualAuthor task after the Semester 2 courses.
- **Consequences:** G3/G4/G5 tracker rows for Units 4-6 record the agent passes as `▣` and stay open (ADR-0019); `translation_status` stays `draft`. Unit 4 G2 evidence regenerated because its concept table is a bound input.

---

## D-2026-0068 - Style guide v4.6: Urdu alt connector and <desc>/alt parity rule

- **Status:** confirmed (owner, 2026-10-13)
- **Gate:** Tier A content standard (style guide is a freshness-bearing bound input for every G2 review manifest, `scripts/lib/review-evidence.mjs:188`)
- **Scope:** `specs/content/style-guide.md` v4.5 → v4.6; two rules added:
  1. Urdu alt-text clause connector: colon (not spaced hyphen) for result/elaboration clauses in Urdu alt text.
  2. `<desc>`/alt parity: an SVG figure's internal `<desc>` MUST equal the `<Figure alt>` carrying it, in both locales and both theme variants.
- **Decided by:** owner (M Yousif Channa), via board merge of PR #141 (2026-10-13T10:33:30Z), confirmed by ProgramManager ruling on TEX-55.
- **Decision:**
  1. **Land v4.6 now.** The content half (rule applied unit-wide to EFMP-302 Unit 1) shipped in PR #139; the standard half recorded the rule in PR #141. Both merged.
  2. **`<desc>`/alt gate (TEX-52) merged in the same ruling.** PR #142 lands `check:figures` enforcement of rule 2, so gate and standard stay in step.
  3. **44 stale G2 manifests:** PR #141 merged with CI red (44 stale manifests spanning EFMP-301 U2-12, EFMP-302 U2-6, GENG-300, GICT-300, GNAS-301, GQUR-300, EFMP-304 U1-6). Current state: gate passes (41 gate-checked, not re-certified). The board merged without pre-regeneration; regeneration is a follow-up, not a merge blocker.
  4. **Regeneration not scheduled here.** Who re-certifies the 44 manifests against v4.6, and in what batches under `scripts/heavy.sh`, is a board/CurriculumOwner follow-up — it is not part of this ruling.
- **Consequences:** `specs/content/style-guide.md` is now v4.6. Every G2 manifest signed before this commit is stale relative to v4.6; `check:pipeline-gate` reports them as "gate-checked" (passing, not certified). The next translated unit inherits both rules instead of re-deciding per figure. TEX-25 A-03's "rule written into the style guide" half is met.
- **Limits:** This decision records a ruling the board already executed by merging. It does not schedule or assign the 44-manifest regeneration. It certifies no content and qualifies no reviewer.

---

## D-2026-0057 - GSOS-301 re-intake after repair: identity, partition, coverage, blueprint and decision residue approved; outcomes, readings and structure still fail on unrepaired items

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GSOS-301 only. Re-checks all eight criteria against the repaired spec. Settles identity,
  the six-unit partition as applied, sub-topic coverage of all six checklists, the six unit-end
  blueprints and the absence of decision residue. Does **not** approve outcomes, readings or
  structure, each of which fails on a defect the guide, the owner rulings or the confirmed
  `D-2026-0051` repair list already determines (repairs below; no new owner decision needed).
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity (pass).** Unchanged from `D-2026-0051` item 1: the guide, Scheme and catalog are
     byte-identical to that bundle, and the spec still states 2 (2-0) at `content-spec.md:9`.
     `G-2026-01` and `G-2026-05` bind.
  2. **Partition (pass).** `G-2026-92` is resolved by the confirmed owner ruling `D-2026-0053`
     item 1 (six units, teaching weeks 3/2/2/2/2/3, Unit 6 merging Weeks 14 and 15 into Topic
     6.2), and that ruling requires a unit's weeks to follow the guide's week table. The spec now
     does: `## Week schedule` (`content-spec.md:54-75`) lists Weeks 1-16 exactly as the guide
     gives them (`2nd 2026.txt:802-942`), including the Week 8 mid-term and Week 16 final, and
     every checklist row's `Guide ref` names the guide week that carries it. Topic 6.2 is now
     titled "Social problems and contemporary issues" (`:410`), so Week 15 is no longer framed as
     a social problem. This approval rests on the owner ruling, not on the guide alone.
  3. **Coverage (pass).** The 43 checklist rows (`:110-121`, `:175-182`, `:231-238`, `:285-292`,
     `:339-346`, `:393-403`) are the guide's 43 teaching leaves (`:804-935`, excluding Weeks 8
     and 16), each exactly once, with no addition. Only IDs, `Guide ref` and `Topic` columns and
     row wording (for example U5-01 "Family as a social institution" for `:899` "Family") changed
     since `D-2026-0051`; no leaf was lost or added.
  4. **Blueprint (pass).** The six blueprints are unchanged from `D-2026-0051` item 4 (10/10/5
     per unit, style-guide Bloom bands, per-topic splits summing correctly, at least 3 MCQ and 3
     RRQ per topic). The new course-review practice-question mix (`:92`, ~15/~10/~5) is consistent
     with the style guide's course-review banks.
  5. **Decision residue (pass).** The `D-2026-0012` misapplication `D-2026-0051` found is gone: no
     derived calendar remains. Searched the whole bound GSOS-301 tree for the superseded designs:
     no `givens2023`, `lindsey2020`, `anderson2016`, `Guide-required` mislabel, "derived" week
     label, or self-declared "binding" floor survives; the floor is now the front-matter
     `open_access_floor: 1` that `D-2026-0053` item 2 requires. Advisory only: `:56` still cites
     `D-2026-0012` for a schedule the guide itself supplies; the citation should be dropped, but
     the schedule does not depend on it.
- **Not approved:**
  - **Outcomes (fail, repair).** The CLO record (`:15-21` = guide `:794-800`) and the new unit
     learning outcomes trace to named CLOs, which `D-2026-0053` item 4 permits, except one: Unit 5
     (`:335`) "describe institutional change" is labelled "derived from CLO 3", but CLO 3
     (`:796`) concerns how institutions influence life; change is CLO 4 (`:798`). Name CLO 4 in
     the Unit 5 derivation or drop the clause. Guide-determined; no escalation.
  - **Readings (fail, repair).** `D-2026-0053` item 2 allows author-selected works and sets the
     floor, and the spec complies on labelling and floor (`conerly2021` is open access and bound
     in every unit). Three items remain, all determined already:
     (a) the guide's own reading list (`2nd 2026.txt:964-968`: the Johnson *Sociology: A
     Systematic Introduction* publisher preview and the SlideShare deck) is still absent, though
     `:38` itself promises guide-required labels where the guide names a work. Record both as the
     guide's list, with Johnson under `D-2026-0001` title-level posture; whether to bind either
     in `### Mapped readings` stays the author's choice.
     (b) `henson2022` still does not resolve as printed: the LibreTexts URL is a bookshelf holding
     "Introduction to Sociology (Hammond et al.)", "Introductory Sociology 1e (OpenStax)" and
     "Sociology (Boundless)", with no Henson work (fetched 2026-10-10). `D-2026-0053` item 2
     says named misattributions must still be corrected.
     (c) `lindsey2010` is misdated: Lindsey & Beach *Sociology* (2nd ed.), Prentice Hall, is
     2001-2002 (Open Library `OL3335670W`); no 2010 edition was found. `andersen2014` resolves
     (8th ed. with Logio, Cengage, 2014, `OL25629757W`) and `conerly2021` resolves.
  - **Structure (fail, repair).** The machine-read structure now passes: replayed with the gate's
     own parsers (`unitSectionLines`, `parseTopicList`, `tableAfterHeading`, `parsePipeTable`),
     all six units parse to `U<n>-NN` IDs (10/6/6/6/6/9 = 43), each Topic list is a total,
     disjoint partition agreeing with the checklist `Topic` column, every topic plans exactly two
     figures, every unit plans a concept-map or flowchart, Figure plan and Topic list agree, and
     every Depth budget range parses; the front matter validates against
     `contracts/content-spec-frontmatter.schema.json`. Still unrepaired from the owner-confirmed
     `D-2026-0051` repair list: `## Course review plan` has 2 practicum ideas (`:89-91`) against
     the v3 contract's 3-6; no unit carries `**Prerequisite knowledge**`, `**Worked-examples
     plan**` or `**International best-practice notes**`; `:33` still says the course is
     "explicitly for trainee teachers", which no guide line states; `:9` still cites `:776-972`
     where the block ends at `:968`.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:776-968`; owner rulings
  `D-2026-0053` (confirmed 2026-10-10) items 1, 2 and 4, and the owner's confirmation of
  `D-2026-0051` with its repair list; `G-2026-01`, `G-2026-05`; `D-2026-0001`, `D-2026-0012`;
  `specs/content/style-guide.md`; `contracts/content-spec-frontmatter.schema.json`. The v2/v3
  content-spec contracts (`specs/007-.../content-spec-v2.md`, `specs/008-.../content-spec-v3.md`)
  are not bound inputs; the structure items resting on them stand because the owner confirmed
  them as repairs in `D-2026-0051`.
  **Deterministic checks at `1b560c46`, real exit codes:** `check:no-em-dash` 0,
  `validate:content` 0, `check:bloom-bands` 0, `check:concept-graph` 0, `check:depth-gate` 0,
  `check:figures` **1** (GSOS-301 findings all in pre-intake Units 1-2: prompt-only markers, and
  topic files that predate the repaired figure plan), `check:no-answer-keys` 0, `check:docs-sync`
  0, `check:source-floor` 0 (floor declared and met), `check:pipeline-gate` **1** (GSOS-301 Units
  1-2: spec `draft`, G2 rows not done). The failures concern authored Units 1-2, which are context
  only here.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake2/GSOS-301/manifest.json`,
  manifest digest `cb5ea9c8d8c79e4f8c918000d51a91ded42176609fa0d0b2b45ef9ae33758e10`, 63 inputs
  at commit `1b560c4618e41d97feedfcbae45b7c43b6481e23`. Recomputed independently with
  `manifestFor()` over `intakeRoots('gsos-301')`: 0 mismatches, digest reproduced, both registers
  matched at read time. **Any change to a bound input voids this decision** (Art. VII.8.5). The
  repairs above will change `content-spec.md`, so a fresh manifest and intake are required.
- **Limits and what remains blocked:**
  - **`status` stays `draft`.** Outcomes, readings and structure are not approved.
  - **Blocked:** the whole `## Reading list` and the `### Mapped readings` of Units 1, 3 and 6
    (`henson2022`) and Units 2 and 4 (`lindsey2010`); Unit 5's outcome line; every unit's
    missing v2 lines; the course review plan.
  - **No new escalation.** Every open item is a repair the guide, `D-2026-0053` or the confirmed
    `D-2026-0051` already determines. Reserved codes `G-2026-114` to `G-2026-117` are unused.
  - Context only, not judged: authored Units 1-2 and their coverage, sources and figure files.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).


---

## D-2026-0064 - GSOS-301 third intake: seven criteria approved; readings fail on one repair (no registry-verifiable open-access source planned for Units 2, 4 and 5)

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GSOS-301 only. Re-checks all eight criteria against the spec as repaired after
  `D-2026-0057`. Settles identity, partition, coverage, outcomes, blueprint, structure and decision
  residue. Does **not** approve readings, which fails on one item the owner ruling `D-2026-0053`
  item 2 already determines (repair below; no new owner decision needed).
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity (pass).** The guide, Scheme and catalog are byte-identical to the `D-2026-0057`
     bundle; `content-spec.md:12` states 2 (2-0) against the guide's `03` (`2nd 2026.txt:789`),
     which `G-2026-01` and `G-2026-05` already adjudicate.
  2. **Partition (pass).** Unchanged since `D-2026-0057` item 2 (checklists, Topic lists and Week
     schedule untouched apart from dropping the `D-2026-0012` citation at `:68`). Rests on the
     confirmed owner ruling `D-2026-0053` item 1, not on the guide alone.
  3. **Coverage (pass).** The 43 checklist rows are unchanged (re-counted: 43 `U<n>-NN | Week`
     rows) and remain the guide's 43 teaching leaves (`2nd 2026.txt:804-935`, excluding Weeks 8
     and 16), each once. The new per-unit lines reference only existing IDs and add no sub-topic.
  4. **Outcomes (pass).** The `D-2026-0057` repair is made: Unit 5 (`:374`) now attributes
     "describe institutional change" to CLO 4 (`2nd 2026.txt:797-798`, "inequality and social
     change") and the institution clauses to CLO 3 (`:796`). Every unit outcome names a guide CLO,
     as `D-2026-0053` item 4 permits.
  5. **Blueprint (pass).** Unchanged since `D-2026-0051` item 4 / `D-2026-0057` item 4.
  6. **Structure (pass).** All four `D-2026-0057` structure repairs are made: `## Course review
     plan` has 4 practicum ideas (`:102-105`, contract 3-6); every unit carries
     `**Prerequisite knowledge**`, `**Worked-examples plan**` and `**International best-practice
     notes**` (Units 1-6 at `:149-153`, `:215-219`, `:276-280`, `:336-340`, `:396-400`,
     `:459-463`); `:36` no longer attributes "trainee teachers" to the guide; `:12` cites
     `776-968`. Front matter (`open_access_floor: {default: 1}`, the mapping form `D-2026-0053`
     item 2 requires) validates against `contracts/content-spec-frontmatter.schema.json`.
  7. **Decision residue (pass).** Searched the whole bound GSOS-301 tree: no `henson2022` or
     `lindsey2010` key survives (only historical notes recording their replacement), no
     `introduction-to-sociology-3e` URL, no `776-972`, no bare `open_access_floor: 1`, no derived
     calendar; the advisory `D-2026-0012` citation is gone.
- **Not approved:**
  - **Readings (fail, one repair).** Repairs (a)-(c) of `D-2026-0057` are made and verified:
    (a) the guide's list (`2nd 2026.txt:964-968`) is recorded at `:43-50`; `johnson1961`
    resolves (preview PDF fetched 2026-10-10: Harry M. Johnson, *Sociology: A Systematic
    Introduction*, Routledge 1961, International Library of Sociology, paperback 2011, (c) 1960
    Harcourt, Brace), title-level under `D-2026-0001` as stated. (b) `henson2022` is replaced by
    `hammondnd` (`:57`): the LibreTexts URL returns 200 and names Ron Hammond and Paul Cheney,
    Utah Valley University; OpenAlex `W2590335685` is "Introduction to Sociology Hammond and
    Cheney", Ron Hammond and Paul Chaney, book, open access. (c) `lindsey2001` (`:63`): Open
    Library `OL7331644M` confirms ISBN 0130413259, *Sociology (2nd Edition)*, Prentice Hall, 26
    June 2001, work `OL3335670W`.
    **Remaining defect:** `D-2026-0053` item 2 requires every unit to bind an open-access source
    under a floor declared in the form `check:source-floor` reads, and that check counts a source
    only when its row names a registry (Crossref, OpenAlex, ERIC, DOAJ, PubMed, Semantic Scholar,
    Unpaywall) and an ISO date (`scripts/check-source-floor.mjs:40-41,75-76`); the spec's own
    front matter (`:4-5`) calls the floor "registry-verified". Units 1, 3 and 6 plan `hammondnd`,
    which carries OpenAlex and a date (`:57`). Units 2, 4 and 5 (`:222-226`, `:342-346`,
    `:402-406`) plan only `conerly2021` as open access, whose row (`:56`) records no registry,
    and no registry record of the 3rd edition was found (OpenAlex title and author searches: no
    3e record, only 2e copies; Crossref: no match; Semantic Scholar rate-limited, unchecked). As
    planned, those three units cannot meet the spec's own floor; `check:source-floor` already
    exits 1 on authored Unit 2 for this reason. **Repair:** for each of Units 2, 4 and 5, plan in
    `### Mapped readings` an open-access source whose reading-list row records a registry
    identity and verification date (for example `hammondnd`, whose culture, socialization,
    stratification, gender, family, education and religion chapters `:57` itself lists), or
    record such an identity for `conerly2021` if one exists. Determined by `D-2026-0053` item 2;
    no escalation.
  - **Advisories (no repair required):** `hammondnd` is cited n.d. while OpenAlex records 2017
    (a repository deposit year); either is defensible. `singhnd`'s author and audience
    attribution (`:50`) could not be checked (SlideShare served a client challenge); no unit maps
    it, so no unit depends on it, but it must be verified before any unit binds it.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:776-968`; owner rulings
  `D-2026-0053` (confirmed 2026-10-10) items 1, 2 and 4; `D-2026-0051` (confirmed) and its repair
  list; `D-2026-0057`; `G-2026-01`, `G-2026-05`; `D-2026-0001`; `specs/content/style-guide.md`;
  `contracts/content-spec-frontmatter.schema.json`.
  **Deterministic checks at `cb40583c`, real exit codes:** `check:no-em-dash` 0,
  `validate:content` 0, `check:bloom-bands` 0, `check:concept-graph` 0, `check:depth-gate` 0,
  `check:no-answer-keys` 0, `check:docs-sync` 0, `check:figures` **1** (15 GSOS-301 findings, all
  in pre-intake authored Units 1-2), `check:source-floor` **1** (GSOS-301 Unit 2: 0
  registry-verified sources, floor 1; see the readings defect), `check:pipeline-gate` **1**
  (GSOS-301 Units 1-2: spec `draft`, G2 rows not done).
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake3/GSOS-301/manifest.json`,
  manifest digest `bb6b75142c86353c6d8f824e8bf31468cc36ea290a030b3b3ee9d26047004c06`, 65 inputs
  at commit `cb40583ce918cbb486c2a6860ad32f56c611f085`. Recomputed independently with
  `manifestFor()` over `intakeRoots('gsos-301')`: 0 mismatches, digest reproduced, both registers
  matched at read time. **Any change to a bound input voids this decision** (Art. VII.8.5). The
  readings repair will change `content-spec.md`, so a fresh manifest and intake are required.
- **Limits and what remains blocked:**
  - **`status` stays `draft`.** Readings is not approved; the spec may not move to
    `status: approved` on confirmation of this decision.
  - **Blocked:** the `### Mapped readings` of Units 2, 4 and 5 and the reading-list rows they
    rely on. A fourth intake may limit itself to the readings repair if every other bound input is
    unchanged.
  - **No escalation.** Reserved codes `G-2026-142` to `G-2026-145` are unused.
  - Context only, not judged: authored Units 1-2 and their coverage, sources and figure files.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).


---

## D-2026-0066 - GSOS-301 fourth intake: all eight criteria approved; readings repair from D-2026-0064 verified

- **Status:** confirmed (owner, 2026-10-10, relayed by the board session); spec moves to status: approved
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GSOS-301 only. Limited, as `D-2026-0064` permitted, to the readings repair plus a fresh
  decision-residue search; restates the other six verdicts on this manifest because their inputs
  are byte-identical. Settles all eight criteria for the spec at `44dfdb70`.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Delta.** Against the `D-2026-0064` manifest (digest `bb6b7514...`), the only changed spec
     input is `specs/content/gsos-301/content-spec.md` (`git diff 5bc6ea4c 44dfdb70`: 4
     insertions, 1 deletion at `:57`, `:227`, `:348`, `:409`); the two other new paths are the
     prior intake's own record. Guide, Scheme, catalog, contracts, style guide, coverage, sources,
     figures and concepts are byte-identical.
  2. **Identity, partition, coverage, outcomes, blueprint, structure (pass, carried forward).**
     None of their locators is touched; `D-2026-0064` items 1-6 hold. Partition rests on the
     confirmed owner ruling `D-2026-0053` item 1. The three new Mapped-readings rows cite only
     existing checklist IDs (U2-01..06 `:197-202`, U4-01..06 `:321-326`, U5-01..03 `:382-384`) and
     add no sub-topic; `validate:content` exits 0.
  3. **Readings (pass).** `D-2026-0053` item 2 requires every unit to bind a registry-verified
     open-access source. `hammondnd` (`:57`) records OpenAlex `W2590335685` and a verification
     date; re-queried 2026-10-10: book, open access (green), Ron Hammond and Paul Chaney. It is now
     planned in every unit's `### Mapped readings` (`:160`, `:227`, `:288`, `:348`, `:409`,
     `:473`) and its Units column reads `1-6`. Every chapter cited exists on LibreTexts under the
     stated title (checked 2026-10-10): 1.05 Culture, 1.06 Socialization, 1.07 Society and Groups,
     1.08 Deviance and Crime, 1.09 Stratification, 1.10 Sex and Gender, 1.13 Family, 1.14
     Education, 1.15 Religion, 1.16 Media. The earlier readings repairs (guide list `:43-50`,
     `johnson1961` title-level under `D-2026-0001`, `lindsey2001` ISBN) are unchanged.
  4. **Decision residue (pass).** Whole bound GSOS-301 tree searched afresh: `henson2022` survives
     only in historical replacement notes; no `lindsey2010`, `introduction-to-sociology-3e`,
     `776-972`, `D-2026-0012`, bare `open_access_floor: 1`, or stale `hammondnd` Units `1, 3, 6`.
- **Advisories (no repair required):** chapter 1.10 does not treat feminist perspectives, so the
  Unit 4 author should not cite `hammondnd` for U4-06 (`conerly2021` and `lindsey2001` cover it).
  `check:source-floor` still exits 1 on authored `sources/unit-02.md`, which is pre-intake content
  that does not yet bind `hammondnd`; it must be fixed when Unit 2 is re-sourced, and is not a spec
  defect. The `D-2026-0064` advisories on `hammondnd`'s year and `singhnd` stand.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:776-968`; owner rulings
  `D-2026-0053` (confirmed) items 1, 2 and 4; `D-2026-0051` (confirmed); `D-2026-0057`,
  `D-2026-0064`; `G-2026-01`, `G-2026-05`; `D-2026-0001`; `scripts/check-source-floor.mjs:40-41,75-76`.
  **Deterministic checks at `44dfdb70`, real exit codes:** `check:no-em-dash` 0,
  `validate:content` 0, `check:bloom-bands` 0, `check:concept-graph` 0, `check:depth-gate` 0,
  `check:no-answer-keys` 0, `check:docs-sync` 0, `check:figures` **1** (15 GSOS-301 findings, all
  in pre-intake authored Units 1-2), `check:source-floor` **1** (authored Unit 2 sources file),
  `check:pipeline-gate` **1** (Units 1-2: spec `draft`, G2 rows not done). None is a spec defect;
  all three were present at `D-2026-0064`.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake4/GSOS-301/manifest.json`,
  manifest digest `f47bd2809b78fdfcf4c90fe93954530b714f860d1cce03ee79c59e11a9cbaccd`, 67 inputs
  at commit `44dfdb707e0d50b85a21574f5f17b3d21df4fd41`. Recomputed independently with
  `manifestFor()` over `intakeRoots('gsos-301')`: 0 mismatches, digest reproduced, both registers
  matched at read time. Record: `intake4/GSOS-301/evaluation.md`. **Any change to a bound input
  voids this decision** (Art. VII.8.5), except the anticipated `status:` line below.
- **Limits:**
  - On owner confirmation, `content-spec.md` may move to `status: approved`. Nothing remains
    blocked at G0/G1.
  - **No escalation.** Reserved codes `G-2026-150` to `G-2026-153` are unused.
  - Context only, not judged: authored Units 1-2 and their coverage, sources and figure files.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

## D-2026-0052 - GPKS-402 intake: identity, coverage, outcome traces (except SLO 6-1), structure and decision residue approved; partition, readings escalated; blueprint fails

- **Status:** confirmed (owner, 2026-10-10; escalations ruled in D-2026-0053; spec approval still requires the listed author repairs and a fresh intake)
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GPKS-402 Pakistan Studies, `specs/content/gpks-402/content-spec.md` (status: draft)
  at commit `26ecd199`. Settles only the five criteria approved below.
- **Decided by:** agent:evaluator, 2026-10-10 (fresh session; did not draft the spec, which the
  Paperclip BilingualAuthor agent drafted)
- **Decision:**
  1. **identity - approved.** GPKS-402, "Pakistan Studies", 2 (2-0), General Education,
     Semester 2, as `catalog/courses.json` records. The guide's "GPKS - 302" is the guide-side
     slip already adjudicated by the owner in `G-2026-03` (resolved), which binds; no new
     Article II.3 question arises.
  2. **coverage - approved at row level.** The guide's 43 teaching-week sub-topic bullets
     (Weeks 1-8 and 10-15) map to the spec's 47 checklist rows (6/6/7/11/7/10), each exactly
     once; the only expansions are three decompositions of compound bullets using the guide's own
     words ("Constitutions of 1956 and 1962" into U3-02/U3-03; "Legislature, Executive,
     Judiciary" into U4-02..U4-04; "Agriculture, industry, and trade" into U5-01/U5-02). No row
     introduces a sub-topic the guide lacks. `### Topic list` cells form a total, disjoint
     partition of every checklist, and every `Topic` column agrees (verified mechanically).
  3. **outcomes - approved for 13 of 14 SLOs.** Every SLO paraphrases guide week bullets, and the
     objective traces for Units 1-5 and `SLO:GPKS-402-6-2`/`6-3` are supported by the objectives'
     wording. `SLO:GPKS-402-6-1` is escalated (`G-2026-99`).
  4. **structure - approved against the bound inputs.** Front matter conforms to
     `contracts/content-spec-frontmatter.schema.json`; every unit carries the checklist with a
     `Topic` column, a `### Topic list`, a parseable `**Depth budget**` band, a figure plan with
     at least two figures per topic and at least one concept-map/flowchart/timeline per unit, and
     a unit-end blueprint line for the 10/10/5 bands of `specs/content/style-guide.md:227-230`.
  5. **decision-residue - approved.** No confirmed decision is scoped to GPKS-402. The whole spec
     was searched for the designs superseded by `G-2026-03` (code GPKS-302, Semester IV) and
     `D-2026-0003` (`.specify` variant guides): "302" appears only in the descriptive note at
     `content-spec.md:10`, never as an identifier; no Semester IV or `.specify` reference exists;
     all unit paths are `docs/semester-2/gpks-402/`.
- **Not approved:**
  - **partition** - escalated, `G-2026-97`. The guide gives a 16-week table and no units; the
    six-unit merge (Unit 4 spanning the Week 9 mid-term) is a judgement. The spec's
    `## Week schedule` table and the Unit 4-6 opening lines also misstate the guide's weeks, a
    guide-determined defect for the author to correct.
  - **readings** - escalated, `G-2026-98`. One guide entry (the HEC curriculum) does not identify
    a single document; all four are print-only; no open-access floor is declared; both curated
    supplements are defective (one not locatable, one off-topic and tagged to a non-existent
    Unit 8).
  - **blueprint** - **fail**, a defect for the author to repair, not an owner question. Every
    unit's ERQ line reads "ERQs (5): ... one per topic plus one integrative", which yields 3 ERQs
    for the two-topic Units 1, 2, 3 and 5 and 4 for the three-topic Units 4 and 6, never the 5
    the same line and the style guide require; Units 4 and 6 add an ambiguous "(at least 4.1,
    4.2)" / "(at least 6.1, 6.2)". MCQ/RRQ bands, the Analyze-or-higher summative item and the
    Article III.7 60/40 default are consistent.
  - **outcomes for `SLO:GPKS-402-6-1`** - escalated, `G-2026-99`.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt` - code, credit hours and
  semester `:980-982`; objectives `:996-1006`; weekly breakdown `:1008-1141` (mid-term `:1085`,
  review `:1137-1141`); readings `:1143-1153`. Revised board Scheme (owner-designated final
  authority) `B.Ed 4 Year 2026 revised after board.txt:90` (SEMESTER II heading) and `:176-186`
  (`GPKS - 402 / Pakistan Studies / 2 (2-0) / General Education`). Deterministic checks and the
  per-criterion locators are in the evaluation record.
- **Bound to:** `intake/GPKS-402/manifest.json`, manifest digest
  `513a177525d45102d39c8d4cee3a52d9f1c3b333575535987465988ed6c4512a` (63 inputs, recomputed with
  `manifestFor()`, zero mismatches; registers `specs/decisions/log.md` and `specs/gaps.md`
  matched at read time). A change to any bound input voids this approval (Art. VII.8.5).
- **Blocked, by unit and section:** the `## Week schedule` table and every unit's "Weeks" line
  (`G-2026-97`); the `## Reading list` and every unit's `**Mapped readings**` line (`G-2026-98`);
  the Unit 6 `**CLO/SLO refs**` line for SLO 6-1 (`G-2026-99`); every unit's
  `**Unit-end assessment blueprint**` ERQ line (blueprint fail); authored Units 1 and 2 (EN and
  UR) pending the owner's disposition (`G-2026-100`).
- **Limits:** this does not make the spec approvable. `status: approved` requires owner rulings on
  `G-2026-97`, `-98` and `-99`, the author's repair of the ERQ blueprint, week schedule, unit
  titles and reading-list defects, and a fresh intake on a newly prepared bundle (the repairs
  change a bound input and void this entry). Coverage is approved at row level only: the
  descriptive glosses inside rows (for example U3-04 "the gap between 1956 and 1973", U5-03
  "poverty, inequality and debt", which overlaps U6-05, U5-05 "tribal", and the enumerations in
  U4-09, U4-10, U6-02, U6-03, U6-07) are the spec's wording, not the guide's, and are left to G3.
  The placement of the guide's Week 16 review items (`:1139-1141`) is not settled here. This
  certifies no content, qualifies no reviewer, authorises no publication and says nothing about
  the authored Units 1 and 2.

## D-2026-0069 - GPKS-402 fresh G0/G1 intake: all eight criteria approved

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GPKS-402 Pakistan Studies, all six units
- **Decided by:** agent:evaluator, 2026-10-17
- **Decision:** approve all eight intake criteria - identity, partition, coverage, outcomes,
  readings, blueprint, structure, decision-residue. The three escalations the prior intake
  (`D-2026-0052`) raised (`G-2026-97` partition, `G-2026-98` readings, `G-2026-99` outcomes)
  were resolved by the confirmed owner ruling `D-2026-0053` (2026-10-10); this intake verifies
  the repaired spec against that ruling rather than re-raising them. The blueprint and
  source-floor defects `D-2026-0052` found are repaired and confirmed by the deterministic gates.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt` lines 979-1153 (code
  `:980`, title `:982`, description `:986-994`, objectives `:996-1006`, weeks `:1008-1141`,
  readings `:1143-1153`); revised board Scheme `B.Ed 4 Year 2026 revised after board.txt` (final
  authority, `G-2026-03`); catalog `courses.json` Semester 2 `GPKS-402 / Pakistan Studies / 2 (2-0)`.
  Owner ruling `D-2026-0053` confirmed the partition grouping (`G-2026-97`), the author-selected
  readings approach with open-access floor (`G-2026-98`), and outcome derivation from
  outcomes+readings (`G-2026-99`); Units 1-2 withdrawn (`G-2026-100`). Deterministic checks
  (exit 0): em-dash, validate:content, bloom-bands, concept-graph, depth-gate, source-floor,
  no-answer-keys, docs-sync. ERQ arithmetic verified for all six units (each sums to 5). Coverage:
  43 teaching-week bullets → 47 rows via documented decomposition; every bullet once, no orphan
  rows.
- **Bound to:** `specs/content/gpks-402/intake-88/manifest.json`, manifest digest
  `4b7ec0302eb9f10b4fbc2244368a1b872bf4087d85c24ad4e1a2b67d19b9b1d` (55 inputs, recomputed
  with `manifestFor()`, zero path/digest mismatches; registers `specs/decisions/log.md`
  `84ba9cd8...` and `specs/gaps.md` `1d14ea0e...` recorded at read time). A change to any bound
  input voids this approval (Art. VII.8.5).
- **Limits:** approves the *specification*, not any content - no units are authored, none
  certified, no reviewer qualified, no publication authorised. Three reading-list Units-column
  cross-references remain imprecise (`pak-constitution-1973` mapped by Unit 1, `hamid-khan-const`
  by Unit 2, `hec-pak-studies` by Unit 4, against the reading-list Units column) - advisory for
  author alignment, not a criterion defect and not escalated. `status: approved` awaits owner
  confirmation of this entry; until then no unit may be authored (FR-002/FR-016b). Supersedes
  the stale `D-2026-0052` on the repaired spec.

## D-2026-0049 - GQUR-301 intake: identity, blueprint and decision residue approved; partition and outcomes escalated; coverage, readings and structure fail

- **Status:** confirmed (owner, 2026-10-10; escalations ruled in D-2026-0053; spec approval still requires the listed author repairs and a fresh intake)
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GQUR-301 only. First intake evaluation of `specs/content/gqur-301/content-spec.md` at
  commit `2fd037b2`, by an evaluator that did not draft it (drafted by the Paperclip
  BilingualAuthor agent). Settles **only** `identity`, `blueprint` and `decision-residue`. Units 1
  and 2 already authored under `docs/semester-2/gqur-301/` were treated as context, not judged.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity: approved.** GQUR-301, "Quantitative Reasoning-II (Statistics)", **3 (3-0)**,
     Semester 2, General Education, as `catalog/courses.json` records it in its Semester 2 group.
     The guide gives code `2nd 2026.txt:371`, title `:375`, credit hours "3" `:380`, semester "2nd"
     `:381`. The revised board Scheme (final authority) gives `GQUR-301 / Quantitative
     Reasoning-II (Statistics) / 3(3-0) / General Education` (`B.Ed 4 Year 2026 revised after
     board.txt`, Semester II row 1); the superseded board scheme agrees. The guide's bare total
     and the Scheme's split do not conflict (`G-2026-02`/`G-2026-05` posture). **No Article II.3
     conflict.** The `B.Ed (4-Year) 2025-2` document lists "GQUR:401 Quantitative Reasoning - II"
     in Semester IV; it is neither the Scheme of record nor a guide, and the owner's 2026-09-10
     final-authority designation (`specs/gaps.md` header) settles precedence among schemes, so it
     raises no question for this course.
  2. **Blueprint: approved.** Every unit carries the 10/10/5 bank, MCQ Remember to Apply, RRQ
     Understand to Analyze, ERQ Analyze to Evaluate with an Analyze-or-higher rubric
     (`style-guide.md:227-230`; the ERQ band is a subset of "Analyze to Evaluate/Create"). The
     ">= 2 MCQ and >= 2 RRQ per topic" floor resolves to 8/10 in Units 1, 2, 5 (four topics) and
     to exactly 10/10 in Units 3, 4, 6 (five topics): feasible in every unit, with no headroom in
     the five-topic units. **No floor the spec's own items would breach.**
  3. **Decision residue: approved, none found.** Every `confirmed` entry was swept against the
     whole spec. `D-2026-0001` is consistent with the bibliographic-level citation posture.
     `D-2026-0002`/`0004` ("one-page", "one-term"): zero hits. `D-2026-0003`: zero `.specify`
     references. `D-2026-0012`: the derived unit grouping is labelled derived. `D-2026-0013`/
     `0021` are course-specific; the spec's self-declared `open_access_floor: {default: 1}` follows
     the GQUR-300 precedent (`D-2026-0042` item 5) without claiming owner adoption. The spec's
     "unresolvable" rows for `baboons`/`zaslow` resemble `D-2026-0010`'s manner but are not an
     extension of it: both works resolve (see Limits, readings), so this is a readings defect, not
     residue. No other confirmed entry touches this course's spec.
- **Not approved (recorded so a reader can see what remains):**
  - **`partition` - escalated, `G-2026-82`.** The guide gives 16 week-mapped chapters and no units
    (`2nd 2026.txt:405-527`); the six-unit merge is a judgement it does not determine. Verified
    structural properties: contiguous, no chapter split or reordered, every chapter placed once.
  - **`outcomes` - escalated, `G-2026-83`.** The CLO refs trace to guide outcomes 1-3
    (`:394-401`) and none is an addition, but CLO 3's "appropriate computational tools" component
    has no outline ancestor and no unit delivers it. Also a defect: `content-spec.md:41` labels the
    outcomes "verbatim", but outcome 3 drops the guide's "It is an".
  - **`coverage` - fail (repairable by the drafter).** In substance every one of the guide's 43
    leaf sub-topics (`:406-526`) appears exactly once across the 46 checklist rows (three split
    compounds: 6.2, 10.1, 13.1), and no sub-topic is added. But three Unit 2 rows carry **false
    guide refs**: U2-05 Median "4.1" (guide 4.2, `:463`), U2-07 Comparison "5.1" (guide 5.2,
    `:467`), U2-08 Applications "5.1" (guide 5.3, `:468`) at `content-spec.md:261,263,264`. The
    `## Week schedule` summary (`:112-117`) omits 8.3, 11.2, 16.2 and 16.3, which the checklists
    carry. The description locator `2nd 2026.txt:385-389` (`:66`) should be `:383-388`.
  - **`readings` - fail (repairable by the drafter).** The guide's seven-entry list
    (`:551-580`) is present and every entry resolves to a real work, so the guide side passes.
    The spec's record of it does not: `baboons` (`:87`) and `zaslow` (`:88`) are recorded
    "unresolvable" but resolve (Babones, S. J. (Ed.) (2013) *Applied Statistical Modeling*, 4
    vols, SAGE, ISBN 9781446208397, the guide misprinting the surname; Zaslow, E. (2020),
    Cambridge University Press, ISBN 9781108419413); `lock2008` (`:90`) gives year 2008 and ISBN
    9780471764003, but the first edition is Wiley 2012, ISBN 9780470601877, and the given ISBN
    resolves to nothing found; curated `siegfried2020` (`:98`) attributes *Seeing Statistics* to
    "Siegfried, T. (2020), American Statistical Association, open-access", while every record found
    names Gary McClelland's commercial web-book (c. 1999), and the URL returned an empty response
    this run, so its "verified 2026-10-09" note is not supported; `openstax-stats` (`:100`) gives
    2020, OpenStax gives Dec 13, 2023 for 2e. `haq1984` and `chaudhry2008` resolve as real print
    works (widely cited in HEC/university syllabi), so `D-2026-0001` governs their text.
  - **`structure` - fail (repairable by the drafter).** Front matter validates against
    `contracts/content-spec-frontmatter.schema.json` (ajv 2020, true), all course-level sections
    are present in contract order, every unit has every per-unit block, the Topic-list partitions
    are total and disjoint, depth-budget counts match, every topic plans two figures, plan
    bullets match the topic-list cells, and every mapped-readings key resolves. Two defects:
    (a) the checklist `Topic` column must equal the assigned `### Topic list` label
    (`content-spec-v3.md`), but U3-06, U3-08, U3-09 (`:339,341,342`), U4-07 (`:424`), U6-05,
    U6-07, U6-08 (`:582,584,585`) carry guide numbers (7.2, 8.2, 8.3, 11.2, 15.3, 16.2, 16.3) that
    are not Topic-list labels (no gate enforces this today); (b) **Unit 5 plans no concept-map,
    flowchart or timeline** (`:510-513`, all diagram/table), breaching Art. III.10 /
    `style-guide.md:493-494`, which `check:figures` will fail at G2.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt`, the GQUR-301 block: code
  `:371`, title `:375`, credit hours `:380`, semester `:381`, description `:383-388`, outcomes
  `:390-401`, outline `:403-527` (chapter/week headings `:405`, `:416`, `:454`, `:461`, `:465`,
  `:470`, `:475`, `:479`, `:484`, `:488`, `:492`, `:496`, `:511`, `:515`, `:519`, `:524`), teaching
  strategy `:529-535`, assessment `:537-547`, readings `:549-580`. The revised board Scheme for
  identity. `specs/content/style-guide.md` v4.5 and `specs/008-rich-unit-pedagogy/contracts/
  content-spec-v3.md` for blueprint and structure. External registries for readings (not bound,
  checked 2026-10-10): SAGE/UMT catalogue (Babones), Google Books/Cambridge (Zaslow), Bookfinder/
  Wiley (Lock), OpenStax (Illowsky & Dean), HEC 2008 Statistics curriculum (Haq), JSTOR/ HERDSA
  records (McClelland, *Seeing Statistics*). Identity rests on the guide and the Scheme directly;
  blueprint and residue rest on the bound style guide, contracts and register.

  **Deterministic checks run at `2fd037b2`, real exit codes:** `validate:content` 0;
  `check:no-em-dash` 0; `check:no-answer-keys` 0; `check:concept-graph` 0; `check:bloom-bands` 0;
  `check:source-floor` 0; `check:depth-gate` 0; `check:figures` 0; `check:docs-sync` 0;
  `check:pipeline-gate` **1** (4 GQUR-301 findings: Units 1 and 2 fail because the content-spec is
  `draft` and their G2 rows are not done, the expected result of authoring before intake). The
  green gates cover only authored Units 1-2; the spec-side invariants for all six units were
  replayed directly with the gate's own parsers (`unitSectionLines`, `parsePipeTable`,
  `tableAfterHeading`, `parseTopicList`).
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake/GQUR-301/manifest.json`,
  manifest digest `3dfe0d37ddf4b9c86599a2699445647cc2bcd33aa266fe7788deac6b8141434a`, 65 inputs at
  commit `2fd037b20b2c17bb4334e5655c61f7cd2ed9457c`. Recomputed independently with `manifestFor()`
  over the prepare script's `intakeRoots('gqur-301')`: every path and digest matched, none extra or
  missing, the `manifest_digest` reproduced, and both `registers` digests matched. **Any change to
  a bound input voids this approval** (Art. VII.8.5); the registers are not freshness-bearing
  (`G-2026-15`), so recording this entry does not void it.
- **Limits:**
  - **The spec may NOT move to `status: approved` on this entry.** That needs the owner's rulings
    on `G-2026-82` and `G-2026-83`, the drafter's repairs to coverage (three Unit 2 guide refs, the
    week-schedule summary, the description locator), readings (`baboons`, `zaslow`, `lock2008`,
    `siegfried2020`, `openstax-stats`) and structure (seven Topic cells, a structural figure for
    Unit 5), and a fresh evaluation against a new manifest.
  - **Blocked:** the unit grouping of all six units and their "Weeks N-M (derived)" lines
    (`G-2026-82`); the CLO 3 refs of Units 4, 5 and 6 (`G-2026-83`); Unit 1's and Unit 2's mapped
    readings that rely on `siegfried2020`; Unit 5's figure plan.
  - Approving `identity`, `blueprint` and `decision-residue` does not approve the partition the
    blueprints sit in; if the owner changes the partition, the blueprint verdict must be re-derived.
  - Does not judge authored Units 1-2, approve any G3/G5 review, certify content, qualify a
    reviewer or authorise publication (Art. VII.8.4).

## D-2026-0055 - GQUR-301 re-intake after repair: identity, partition, outcomes, blueprint and structure approved; coverage, readings and decision residue still fail

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GQUR-301 only. Second intake pass on `specs/content/gqur-301/content-spec.md` as
  repaired at commit `dac6d109` (bound at `3f410769`), by an evaluator that did not draft it
  (drafted by the Paperclip BilingualAuthor agent). Settles `identity`, `partition`, `outcomes`,
  `blueprint` and `structure`. Units 1 and 2 already authored under `docs/semester-2/gqur-301/`
  were treated as context, not judged.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity: approved (re-affirmed).** GQUR-301, "Quantitative Reasoning-II (Statistics)",
     **3 (3-0)**, Semester 2, General Education. Guide code `2nd 2026.txt:371`, title `:375`, credit
     hours "3" `:380`, semester "2nd" `:381`; revised board Scheme Semester II row 1 gives
     `GQUR-301 / Quantitative Reasoning-II (Statistics) / 3(3-0)`; `catalog/courses.json` digest is
     unchanged since `D-2026-0049`. No Article II.3 conflict.
  2. **Partition: approved on the owner's ruling, not on the guide.** Six units, Ch 1-2 / 3-5 / 6-8
     / 9-11 / 12-13 / 14-16 (Weeks 1-2 / 3-5 / 6-8 / 9-11 / 12-13 / 14-16), exactly as confirmed by
     `D-2026-0053` item 1 (`G-2026-82` resolved). The spec's grouping is unchanged from the version
     the owner confirmed (`content-spec.md:109-116` and every unit's "Weeks N-M (derived)" line);
     the week calendar follows the guide's chapter-to-week table (`:405-527`).
  3. **Outcomes: approved.** Every unit's CLO refs trace to guide outcomes 1-3 (`:394-401`): Units
     1-3 cite 1, 2; Units 4-6 cite 1, 2, 3; no SLO lacks a guide ancestor. The CLO 3 "appropriate
     computational tools" question is settled by `D-2026-0053` item 4 (`G-2026-83` resolved): the
     ruling permits outcome-derived rows that name their derivation; the spec adds none, so there
     is nothing to check for derivation labels.
  4. **Blueprint: approved (re-affirmed).** 10/10/5 per unit; MCQ Remember to Apply, RRQ Understand
     to Analyze, ERQ Analyze to Evaluate with an Analyze-or-higher rubric (`style-guide.md:227-230`).
     The ">= 2 MCQ and >= 2 RRQ per topic" floor resolves to 8/10 in Units 1, 2, 5 and exactly 10/10
     in Units 3, 4, 6; topic counts are unchanged by the repair. No breach.
  5. **Structure: approved.** Front matter validates against
     `contracts/content-spec-frontmatter.schema.json` (ajv 2020: true). Every checklist `Topic` cell
     now equals an assigned Topic-list label (the seven cells `D-2026-0049` named are repaired:
     U3-06, U3-08, U3-09, U4-07, U6-05, U6-07, U6-08); Topic-list partitions are total and disjoint
     in all six units; every topic plans two figures; every unit plans a concept-map, flowchart or
     timeline, Unit 5 now via `fig-U5-1: concept-map` (`:510`, `:533-535`; Art. III.10,
     `style-guide.md:493-494`).
  6. **Within-guide slip resolved:** the guide's "Applied Statistical Modeling by Salvatore Baboons"
     (`:560`) is Salvatore J. Babones (Ed.), SAGE 2013, ISBN 9781446208397: exact title, matching
     forename, single catalogue match. No second document is in conflict, so this is a guide-side
     misprint and the spec's resolution at `:87` stands.
- **Not approved (drafter repairs, none needs an owner ruling):**
  - **`coverage` - fail.** The `D-2026-0049` repairs to the description locator (`:66`) and the
    week-schedule summary (`:113-116`, now carrying 8.3, 11.2, 16.2, 16.3) are made. The three
    false Unit 2 guide refs are **not**: U2-05 Median is "4.1", guide 4.2 (`:463`); U2-07
    Comparison is "5.1", guide 5.2 (`:467`); U2-08 Applications is "5.1", guide 5.3 (`:468`), at
    `content-spec.md:260,262,263`. In substance all 43 guide leaf sub-topics appear exactly once
    across 46 rows and nothing is added.
  - **`readings` - fail.** Guide side passes: all seven entries resolve (Babones, Zaslow and Lock
    ISBNs re-checked against SAGE, Cambridge/Google Books and bookseller records, 2026-10-10). The
    five corrections `D-2026-0049` named are made, `siegfried2020` is removed everywhere in the
    bound tree, and every unit binds lane2023 and openstax-stats (`open_access_floor: 1`,
    `D-2026-0053` item 2). New defects in the curated `nist-sematech` mappings: Unit 2's newly
    added "Section 1.3.3, sampling and central tendency" (`:284-285`) is the handbook's "Graphical
    Techniques: Alphabetical"; "Section 1.3.7" (Unit 5 `:526`, Unit 6 `:610`) does not exist
    (section 1.3 runs 1.3.1 to 1.3.6, checked at itl.nist.gov 2026-10-10); and the row's Units
    column "3, 4, 6" (`:100`) omits Units 2 and 5, which map it.
  - **`decision-residue` - fail.** The repair applying `D-2026-0049`'s readings finding changed
    the `baboons` row to "cited at bibliographic level only" (`:87`) but left the superseded
    "baboons (title level only)" in Unit 4's (`:446-447`) and Unit 6's (`:611`) mapped readings.
    Extending the correction is guide-determined (the work resolves), so it is a repair, not an
    escalation.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt`, GQUR-301 block `:365-580`
  (code `:371`, title `:375`, credits `:380`, semester `:381`, description `:383-388`, outcomes
  `:390-401`, outline `:403-527`, readings `:549-580`); revised board Scheme for identity;
  `specs/content/style-guide.md` and `contracts/` for blueprint and structure; owner rulings in
  `D-2026-0053` (confirmed 2026-10-10, read from the parent's bundle copy, sha256
  `56ae62a22da263d8f305e05bca1e3137622c50385be9475cdf9e5e064ab706ff`) for partition and the CLO 3
  question. Deterministic checks at `3f410769`, real exit codes: `validate-content` 0,
  `check-no-em-dash` 0, `check-no-answer-keys` 0, `check-concept-graph` 0, `check-bloom-bands` 0,
  `check-source-floor` 0, `check-unit-depth` 0, `check-figures` 0, `check-docs-sync` 0,
  `check-pipeline-gate` **1** (4 GQUR-301 findings: Units 1-2, spec `draft` and G2 rows `in-progress`,
  the expected result of authoring before intake). Spec-side invariants for all six units were
  replayed directly from the spec tables.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake2/GQUR-301/manifest.json`,
  manifest digest `c786bd3b8ac1fac2ef0de093f316b76acf40cbd62b7bd0a0deb5e8769eadb7ed`, 65 inputs at
  commit `3f41076923ff57e48295f88b1dfa53841c11cc11`. Recomputed with `manifestFor()` over
  `intakeRoots('gqur-301')`: 65/65 paths and digests matched, none extra or missing, the
  `manifest_digest` reproduced, both `registers` digests matched, tree clean. Against the
  `D-2026-0049` manifest only `content-spec.md` changed. **Any change to a bound input voids this
  approval** (Art. VII.8.5); the registers are not freshness-bearing (`G-2026-15`).
- **Limits:**
  - **The spec may NOT move to `status: approved` on this entry.** Remaining repairs: the three
    Unit 2 guide refs (`:260,262,263` to 4.2, 5.2, 5.3); the `nist-sematech` section locators
    (`:284-285`, `:526`, `:610`) and its Units column (`:100`); "title level" to "bibliographic
    level" for `baboons` at `:446-447` and `:611`. Then a fresh manifest and a fresh evaluation.
  - **Blocked until repaired:** Unit 2's checklist guide refs; the mapped readings of Units 2, 4,
    5 and 6 as written. No escalation was raised; `G-2026-106` to `G-2026-109` are unused.
  - Partition and outcomes rest on the owner's `D-2026-0053`, not on the guide; if that ruling is
    altered on merge, both verdicts must be re-derived, and the blueprint with the partition.
  - Does not judge authored Units 1-2, approve any G3/G5 review, mark any tracker row, certify
    content, qualify a reviewer or authorise publication (Art. VII.8.4).

## D-2026-0060 - GQUR-301 third intake: all eight criteria approved; the D-2026-0055 repairs are made

- **Status:** confirmed (owner, 2026-10-10, relayed by the board session); spec moves to status: approved
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GQUR-301 only. Third intake pass on `specs/content/gqur-301/content-spec.md` as repaired
  at commit `c332c0b0` (board-direct repair session), by an evaluator that drafted neither the spec
  (Paperclip BilingualAuthor agent) nor its repairs. Settles all eight G0/G1 criteria: `identity`,
  `partition`, `coverage`, `outcomes`, `readings`, `blueprint`, `structure`, `decision-residue`.
  Units 1 and 2 already authored under `docs/semester-2/gqur-301/` were treated as context, not
  judged.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity: approved (re-affirmed, inputs unchanged).** GQUR-301, "Quantitative Reasoning-II
     (Statistics)", **3 (3-0)**, Semester 2, General Education. Guide `2nd 2026.txt:371` (code),
     `:375` (title), `:380` (3), `:381` (2nd); revised board Scheme Semester II row 1
     (`B.Ed 4 Year 2026 revised after board.txt:104-112`) `GQUR-301 / Quantitative Reasoning-II
     (Statistics) / 3(3-0) / General Education`; `catalog/courses.json` agrees. No Article II.3
     conflict.
  2. **Partition: approved on the owner's ruling, not on the guide.** Ch 1-2 / 3-5 / 6-8 / 9-11 /
     12-13 / 14-16 as Units 1-6, confirmed by `D-2026-0053` item 1 (`G-2026-82`). Unchanged from
     the confirmed grouping (`content-spec.md:105-116`, each unit's "Weeks N-M (derived)" line);
     weeks follow the guide's chapter-to-week table (`:405-527`).
  3. **Coverage: approved.** The three Unit 2 guide refs are repaired: U2-05 `4.2` (`:260`, guide
     `:463`), U2-07 `5.2` (`:262`, guide `:467`), U2-08 `5.3` (`:263`, guide `:468`). Replayed over
     all six checklists: the 43 guide leaf sub-topics (`:405-527`) each appear exactly once across
     46 rows (6.2, 10.1 and 13.1 split into two rows each), none added. Description locator
     `:383-388` (`:66`) and the week-schedule column (`:111-116`) remain correct; the header
     locator is now `:365-580` (`:11`), exactly the guide block.
  4. **Outcomes: approved (re-affirmed).** Units 1-3 cite outcomes 1, 2; Units 4-6 cite 1, 2, 3
     (`:159,239,316,399,482,560`), all tracing to guide `:394-401`. CLO 3 rests on `D-2026-0053`
     item 4 (`G-2026-83`); the spec adds no derived row. Outcome 3 at `:46-47` is now verbatim
     ("It is an ability...", guide `:399`).
  5. **Readings: approved.** Guide side: all seven entries resolve to real works (re-affirmed from
     `D-2026-0049`/`D-2026-0055`; the Babones misprint resolved there as a within-guide slip).
     Monographs: mann2001, baboons, zaslow, chatfield, lock2008, chaudhry2008, haq1984 are all
     print and bound at bibliographic level only (`D-2026-0001`). Every unit maps lane2023 and
     openstax-stats, meeting `open_access_floor: {default: 1}` (`D-2026-0053` item 2). The
     `nist-sematech` repairs are made and each locator was checked against itl.nist.gov on
     2026-10-10: Unit 2 `1.3.5.1` Measures of Location (`:284-285`); Unit 5 `1.3.3.26` Scatter
     Plot and `4.1.4.1` Linear Least Squares Regression (`:526-527`); Unit 6 `1.3.5.2` Confidence
     Limits for the Mean, `1.3.5.3` Two-Sample t-Test for Equal Means, `7.1.3` What are
     statistical tests? (`:611-612`). Each exists and matches its unit's topic. The row's Units
     column now reads `2, 3, 4, 5, 6` (`:100`), matching every unit that maps it.
  6. **Blueprint: approved (re-affirmed, unchanged).** 10/10/5 per unit; Bloom bands per
     `style-guide.md:227-230`; the per-topic floor of 2 MCQ and 2 RRQ resolves to 8/10 in Units
     1, 2, 5 and exactly 10/10 in Units 3, 4, 6. Feasible, no breach, no headroom in five-topic
     units.
  7. **Structure: approved.** Front matter validates against
     `contracts/content-spec-frontmatter.schema.json` (ajv 2020: true). In all six units:
     Topic-list partitions total and disjoint, every checklist Topic cell equals its assigned
     Topic label, two figures per topic, figure-plan bullets match the Topic-list cells, and every
     unit plans a concept-map or flowchart (Art. III.10, `style-guide.md:493-494`).
  8. **Decision residue: approved.** "title level" for `baboons` is gone from the whole spec;
     `baboons` now reads "bibliographic level only" at `:87`, `:446-447` and `:613`. Searches of
     the bound `specs/content/gqur-301/` tree (excluding intake records) for `1.3.7`, `1.3.3` without
     a sub-number, `siegfried`, "Seeing Statistics", "absent from major", `9780471764003`,
     "one-page", "one-term" and `.specify` return nothing. No residue of `D-2026-0001`,
     `D-2026-0049` or the `D-2026-0053` items touching this course was found.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt`, GQUR-301 block `:365-580`
  (identity `:371-381`, description `:383-388`, outcomes `:390-401`, outline `:403-527`, readings
  `:549-580`); the revised board Scheme for identity; `specs/content/style-guide.md` and
  `contracts/` for blueprint and structure; owner rulings `D-2026-0053` items 1, 2 and 4 for
  partition, the open-access floor and CLO 3. Those three items read the same in the parent's bundle
  copy (`intake2/D-2026-0053.md`, sha256 `15d74a8c3e737fbd639164f2b9e3c933504b0d2558659dfed8dfdfecadc2ab1f`)
  and in `main` at `a131c75b`. The bundle copy also carries items 6-7 (EFMP-305 only) and the
  front-matter clarification in item 2. That clarification is met here: `open_access_floor` is the
  `default: 1` mapping. The copy differs from the sha `56ae62a2...` `D-2026-0055` recorded and from
  main's text, but not in any GQUR-301 item. Deterministic checks at `c332c0b0`, real exit codes:
  `validate-content` 0, `check-no-em-dash` 0, `check-no-answer-keys` 0, `check-concept-graph` 0,
  `check-bloom-bands` 0, `check-source-floor` 0, `check-unit-depth` 0, `check-figures` 0,
  `check-docs-sync` 0, `check-pipeline-gate` **1**. Its 4 GQUR-301 findings are on Units 1-2: the
  spec is `draft` and their G2 rows are not done. That is expected while the spec awaits approval.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake3/GQUR-301/manifest.json`,
  manifest digest `f54ba8662c9e54a90a02d7f3a7e567371b8876a1c42a68c7649aed57f9c7d502`, 67 inputs at
  commit `c332c0b0e0e4a20e6fbe60a3056f4565a292b405`. Recomputed with `manifestFor()` over
  `intakeRoots('gqur-301')`: 67 of 67 paths and digests matched, none extra or missing, and the
  `manifest_digest` reproduced. Both `registers` digests matched at read time. Against the
  `D-2026-0055` manifest, only `content-spec.md` changed (plus the two added intake-2 records).
  **Any change to a bound input voids this approval** (Art. VII.8.5). The registers do not bear on
  freshness (`G-2026-15`).
- **Limits:**
  - On owner confirmation of this entry, the spec may move to `status: approved`. This entry does
    not itself change that status, mark any tracker row, judge authored Units 1-2, approve any
    G3/G5 review, certify content, qualify a reviewer or authorise publication (Art. VII.8.4).
  - Partition and outcomes rest on the owner's `D-2026-0053`, not on the guide. If that ruling's
    GQUR-301 items change, re-derive both verdicts, and the blueprint with the partition.
  - Two minor inconsistencies were found. Neither is guide-determined, and neither blocks this
    approval. They are recommended cleanups:
    (a) the `## Standards & frameworks anchors` line for NIST (`content-spec.md:121-123`) still
    says "(Units 3, 4, 6)", but the handbook is now mapped in Units 2-6;
    (b) `sources/unit-01.md:8` still cites the old guide locator "lines 383-588".
    The Reading-list Units column is also broader than some units' "Mapped readings" paragraphs.
    For example, zaslow and chaudhry2008 appear in no unit paragraph. `style-guide.md:267-269`
    permits a topically related open-access substitute, so that is a matter for G3, not a spec
    defect.
  - No escalation was raised. `G-2026-126` to `G-2026-129` are unused.

## D-2026-0050 - GENG-301 intake: identity, partition, outcomes, readings (presence) and blueprint approved; coverage, structure and decision residue not approved

- **Status:** confirmed (owner, 2026-10-10; escalations ruled in D-2026-0053; spec approval still requires the listed author repairs and a fresh intake)
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GENG-301 (Expository Writing) only. Settles five of the eight criteria: `identity`,
  `partition`, `outcomes`, `readings` (presence and resolution of the guide list only) and
  `blueprint`. Does **not** settle `coverage`, `structure` or `decision-residue`, which fail on
  the bound inputs, and does not settle the four matters escalated as `G-2026-87` to `G-2026-90`.
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity (pass).** GENG-301, "Expository Writing", 3 credit hours, Semester 2, General
     Education. Guide: code `2nd 2026.txt:3`, title `:9`, credit hours `:13`, semester `:15-17`.
     Revised board Scheme (final authority, `specs/gaps.md` header): Semester II block
     (`B.Ed 4 Year 2026 revised after board.txt:90`), row `GENG-301 / Expository Writing / 3 (3-0)
     / General Education` at `:128-136`. `catalog/courses.json` carries the same code, title,
     `3 (3-0)`, General Education and `bilingual: false`. The guide's total and the Scheme's split
     do not contradict (`G-2026-02`/`G-2026-05` posture). No Article II.3 conflict.
  2. **Partition (pass).** The guide numbers six syllabus sections (`2nd 2026.txt:44`, `:50`, `:61`,
     `:77`, `:86`, `:93`); the spec carries exactly six units in that order, one per section. The
     guide determines this. Approval covers the units and their order; the spec's shortened titles
     for Units 4, 5 and 6 (dropping "Different" and "Specific", adding "in Writing") are wording,
     not partition, and are not approved as guide titles.
  3. **Outcomes (pass).** The three course learning outcomes are reproduced verbatim at
     `content-spec.md:35-40` from `2nd 2026.txt:31-41`. Unit CLO refs (U1: 1, 2; U2: 1; U3: 1, 2;
     U4: 2; U5: 2; U6: 3) all fall in 1-3, every CLO has a unit whose guide section carries its
     substance (CLO 1 at `:50-59`, CLO 2 at `:77-91`, CLO 3 at `:93-98`), and the spec states no
     SLO without a guide ancestor.
  4. **Readings (pass, presence and resolution only).** All ten guide readings
     (`2nd 2026.txt:108-126`) are present at `content-spec.md:360-374`, and each resolved this run
     to a real work in Open Library (works OL65275W, OL33417829W, OL2042383W, OL37563548W,
     OL38285W, OL23048W, OL16062911W, OL5847286W, OL5956058W, OL15441513W). All ten are print
     monographs; `D-2026-0001` governs their text and binds authors to title-level support. The
     sourcing posture for a print-only list is escalated as `G-2026-89` and is **not** approved here.
  5. **Blueprint (pass).** Every unit fixes the unit-end bank at 10 MCQ / 10 RRQ / 5 ERQ with
     >= 2 MCQ and >= 2 RRQ per topic; at most four topics per unit, so the floors need at most 8 of
     10 items and are feasible. Each unit names one Analyze-or-higher summative item (Evaluate in
     Units 3 and 6, Create in Unit 4), inside the style guide's ERQ band. The spec states no Bloom
     band of its own, so `style-guide.md` "Unit-end assessment bank" defaults govern; nothing in the
     spec contradicts them.
- **Not approved (failing criteria, returned to the drafter; no `G-` code is needed because the
  guide or the bound contract settles each one):**
  - **Coverage.** (a) `U1-01` (`content-spec.md:71`) places exposition among "four modes" with
    description as a separate mode; the guide classes Description as a type of expository writing
    (`2nd 2026.txt:77-79`), and the guide's "types" at `:46` is left uncovered as expository types.
    (b) "conciseness" (`:57`) is lost from `U2-06`/`U2-07` (`content-spec.md:125-126`). (c) `U5-05`
    (`content-spec.md:281`) replaces the guide's "persuasive" (`:90`) with "accessible".
  - **Structure.** (a) `U4-04` is assigned to Topic 4.3 in the checklist (`content-spec.md:231`)
    and to Topic 4.2 in the topic list; `check:depth-gate` passes anyway (`G-2026-91`). (b) A stray
    line `-95 reading-min.` at `content-spec.md:192`. (c) Against the content-spec v3 contract
    (`specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md`, read at the bound commit but
    outside the manifest): no `## Course Description`, `## Week schedule` or `## Course review plan`
    section; `## Reading list` has no `### Guide-required` keyed table and tags no reading to a unit,
    so the keys the six `sources/unit-NN.md` files cite resolve to nothing in the spec; no unit
    carries `**Mapped readings**`, `**Prerequisite knowledge**` or `**Worked-examples plan**`.
  - **Decision residue.** `content-spec.md:8` states "16 weeks" under a guide citation
    (`2nd 2026.txt` lines 3-180), which carries no week count; `D-2026-0012` forbids presenting a
    calendar as guide-supplied. Applying `D-2026-0012` here is guide-determined (the guide has no
    week count). `content-spec.md:362-363` invokes `D-2026-0001` as "flag and proceed", beyond its
    stated Limits; escalated as `G-2026-89`.
- **Blocked:** Unit 1 (U1-01), Unit 2 (U2-04 to U2-07), Unit 3 (U3-03, U3-04, `:192`), Unit 4
  (U4-04 partition), Unit 5 (U5-05, U5-06), and course-wide the week schedule (`G-2026-88`), the
  reading list structure and sourcing posture (`G-2026-89`) and the missing contract sections.
  Unit 6's checklist covers its guide section exactly once and is blocked only by the course-wide
  items.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:3-154` (GENG-301 block);
  `Scheme-and-Course-guides/extracted-text/B.Ed 4 Year 2026 revised after board.txt:90-136`;
  `catalog/courses.json` GENG-301 entry; `specs/content/geng-301/content-spec.md` (status: draft);
  `specs/content/style-guide.md` v4.5. Evaluation record:
  `intake/GENG-301/evaluation.md` beside the manifest below.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake/GENG-301/manifest.json`
  (commit `513894b1e284beb83f045d2618c1d5d765d301f1`, 79 inputs), manifest digest
  `7ff61ccf0548b99738a9f2716228a858ffc7df93f561f31ea28228b04a603f5e`. Any change to a bound input
  voids this approval.
- **Limits:** The spec may **not** move to `status: approved` on the owner's confirmation of this
  entry alone: coverage, structure and residue must be repaired by the drafter, `G-2026-87` to
  `G-2026-89` ruled on, and the repaired spec re-evaluated on a fresh manifest. Does not approve
  the topic grouping within any unit, the derived week distribution, or any elaboration escalated
  in `G-2026-87`. The six units authored before this evaluation were read as context only and are
  not judged. Certifies no content, qualifies no reviewer, authorises no publication
  (Art. VII.8).

## D-2026-0056 - GENG-301 intake re-run: identity, partition, outcomes and blueprint approved; coverage, readings, structure and decision residue still fail

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GENG-301 (Expository Writing) only, re-evaluated after the drafter's repairs at commit
  `dc9e0907`. Settles `identity`, `partition`, `outcomes` and `blueprint`, re-bound to the new
  manifest. Does **not** settle `coverage`, `readings` (beyond presence of the guide list),
  `structure` or `decision-residue`, which fail on the bound inputs. Relies on the confirmed owner
  ruling `D-2026-0053` (resolving `G-2026-87`, `-88`, `-89`).
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity (pass).** GENG-301, "Expository Writing", 3 (3-0), Semester 2, General Education.
     Guide `2nd 2026.txt:3`, `:9`, `:13`, `:15-17`; Scheme
     `B.Ed 4 Year 2026 revised after board.txt:128-136`; `catalog/courses.json` unchanged. Spec
     `:8` no longer states "16 weeks".
  2. **Partition (pass).** Six units follow the guide's six numbered sections (`:44`, `:50`, `:61`,
     `:77`, `:86`, `:93`) in order. The derived week split is confirmed by `D-2026-0053` item 1.
     Does not approve shortened titles as guide titles or the within-unit topic grouping.
  3. **Outcomes (pass).** Spec `:63-67` reproduces guide `:33-41` verbatim. Unit CLO refs all trace.
  4. **Blueprint (pass).** 10/10/5 with >= 2 MCQ and >= 2 RRQ per topic in every unit. At most 4
     topics, so the floors need <= 8 of 10 items, and Unit 4 needs 6 of 10 after the U4-04 move.
- **Not approved (returned to the drafter; each is settled by the guide, the content-spec v3 contract
  or `D-2026-0053`, so no `G-` code is raised):**
  - **Coverage.** Four-modes residue survives at key terms `content-spec.md:107` and fig-U1-1
    `:145`, although U1-01 `:124` was repaired (guide `:46`, `:77-79`). Rows U2-04 `:178`, U2-05
    `:179`, U2-06 `:180`, U3-03 `:232`, U3-04 `:233` and U5-06 `:341` add matter beyond their guide
    bullet but name no derivation, which `D-2026-0053` item 4 requires. Repaired: conciseness
    (`:180-181`) and persuasive (`:340`).
  - **Readings.** Guide-required table `:82-93` omits Longknife & Sullivan (guide `:125`) and labels
    `apa2020` "guide required", but the guide lists no APA manual. `zinsser2006` names *Writing to
    Learn* at `:90` and *On Writing Well* at `:273`, and *On Writing Well* in `sources/unit-04.md`
    and `unit-05.md`. `open_access_floor: 1` per unit (`:78`) is breached by the spec's own mapping:
    Units 1, 2 and 6 bind no open-access source, and UNESCO2022 is tagged Unit 3 in the table but
    mapped to Unit 4. Neither open-access entry resolves to a verified specific work: UNESCO2022
    gives only the unesdoc root, and `www.sindheducation.org` failed DNS on 2026-10-10.
  - **Structure.** `## Course review plan` (`:55-59`) lacks the contract's summary points,
    practice-question mix and practicum ideas. Each unit's worked-example line is not labelled
    `**Worked-examples plan**`. Repaired: U4-04 Topic column, stray line, Course Description
    (verbatim guide `:20-28`), Week schedule, keyed table, Mapped readings, Prerequisite knowledge.
    Exit codes: `check-unit-depth` 0, `check-concept-graph` 0, `check-no-em-dash` 0, frontmatter
    schema valid. `check-pipeline-gate` 1 and `check-figures` 1 fail only on GENG-301 units authored
    before intake.
  - **Decision residue.** The `D-2026-0050` four-modes residue above. `:423-424` attributes
    no-reproduction to `D-2026-0001`, which governs unretrievable sources; Art. III.5 already covers
    no-reproduction. "All entries are print monographs" now contradicts the spec's own open-access
    table.
- **Blocked:** Unit 1 (`:107`, `:145`, open-access floor), Unit 2 (U2-04 to U2-06, open-access
  floor), Unit 3 (U3-03, U3-04, open-access mapping), Unit 4 (`zinsser2006`, open-access mapping),
  Unit 5 (U5-06, SindhEd2023), Unit 6 (`apa2020` label, open-access floor), and course-wide the
  keyed reading tables, the course review plan and the reading-list preamble. The spec may **not**
  move to `status: approved`.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:3-154`;
  `B.Ed 4 Year 2026 revised after board.txt:90-136`; `catalog/courses.json`;
  `specs/content/geng-301/content-spec.md` at `dc9e0907` (status: draft); `specs/content/style-guide.md`;
  `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md` (read at the bound commit);
  `D-2026-0053`. Evaluation record: `intake2/GENG-301/evaluation.md` beside the manifest below.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake2/GENG-301/manifest.json`
  (commit `dc9e0907caae9d752e776ccf170852b229d9ad95`, 79 inputs, all recomputed with `manifestFor()`
  and matching), manifest digest `16388059ba316f00533a867b64608b71f050df5df3d905a57894a4ae7c31ebad`.
  Any change to a bound input voids this approval.
- **Limits:** Supersedes nothing in `D-2026-0050`. It re-binds that entry's passing criteria to the
  repaired inputs. After the listed repairs, the spec needs a fresh manifest and a fresh intake.
  `G-2026-90` (tracker) and `G-2026-91` (tooling) are untouched. This entry certifies no content,
  qualifies no reviewer and authorises no publication (Art. VII.8).

## D-2026-0062 - GENG-301 third intake: all eight G0/G1 criteria pass on the repaired spec

- **Status:** confirmed (owner, 2026-10-10, relayed by the board session); spec moves to status: approved
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GENG-301 (Expository Writing) only, re-evaluated after the board-direct repairs at
  commit `8be7d967`. Settles all eight criteria (`identity`, `partition`, `coverage`, `outcomes`,
  `readings`, `blueprint`, `structure`, `decision-residue`) for
  `specs/content/geng-301/content-spec.md` as bound below. Relies on the confirmed owner ruling
  `D-2026-0053` (items 1, 2 and 4).
- **Decided by:** agent:evaluator, 2026-10-10
- **Decision:**
  1. **Identity (pass, re-bound).** GENG-301, "Expository Writing", 3 credit hours, Semester 2,
     General Education. Guide `2nd 2026.txt:3`, `:9`, `:13`, `:15-17`; Scheme
     `B.Ed 4 Year 2026 revised after board.txt:128-136`; `catalog/courses.json` unchanged.
  2. **Partition (pass, re-bound).** Six units follow the guide's six numbered sections (`:44`,
     `:50`, `:61`, `:77`, `:86`, `:93`) in order. The derived week split is confirmed by
     `D-2026-0053` item 1, now cited in the spec (`content-spec.md:55-58`).
  3. **Coverage (pass).** Every guide bullet `:46-98` maps to at least one of the 47 checklist rows.
     The four-modes framing is gone from the spec: U1-01 (`:176`), key terms (`:155-157`) and the
     fig-U1-1 plan (`:197-199`) all treat description as an expository type (guide `:46`,
     `:79-84`). Each derived addition names its derivation in the row, as `D-2026-0053` item 4
     requires: U2-04 (`:234`, CLO 1), U2-05 (`:235`, CLO 2), U3-04 (`:291`, CLO 1, openstax2021
     10.3) and U5-06 (`:406`, CLO 2, openstax2021 18.3). The unsupported additions were removed
     instead: "argument strength" from U2-06 (`:236`) and "arguable" and "debatability" from U3-03
     and U3-04 (`:290-291`), which now follow guide `:57` and `:64`.
  4. **Outcomes (pass, re-bound).** `content-spec.md:98-102` reproduces guide `:33-41` verbatim.
     Every unit's CLO references have a guide ancestor.
  5. **Readings (pass).** The guide-required table (`:116-129`) holds exactly the ten guide entries
     `:108-126`, including Longknife & Sullivan (`longknife2002`). `apa2020` and *On Writing Well*
     (`zinsser2006`) moved to an author-selected print table (`:131-138`), labelled as
     author-selected with the CLO each one serves. *Writing to Learn* is now `zinsser1988`.
     Front matter declares `open_access_floor: {default: 1}`, which is the form `D-2026-0053` item 2
     requires. Every unit binds `openstax2021`, with named sections. All ten section URLs returned
     HTTP 200 on 2026-10-10. `UNESCO2022` resolves through Crossref to DOI 10.54676/RCZB6329, the
     *GEM Gender Report 2022* (unesdoc pf0000381329). `sef2022-23` is a 200 PDF listed as "Annual
     Report 2022-23" on `sef.org.pk/publications/7`. The open-access table's `Units` column agrees
     with each unit's `**Mapped readings**`.
  6. **Blueprint (pass, re-bound).** Every unit is 10/10/5 with at least 2 MCQ and 2 RRQ per topic,
     and has at most 4 topics, so the floors need no more than 8 of 10 items. The topic lists are
     unchanged. The course-review mix (about 20 MCQ, 12 RRQ, 4 ERQ at Analyze or above) is internally
     consistent.
  7. **Structure (pass).** `## Course review plan` (`:60-94`) carries the
     `content-spec-v3.md:23-37` bullets: 5 summary points, a practice-question mix and 5 practicum
     ideas. Each unit has a `**Worked-examples plan**` line. The checklist Topic column agrees with
     every `### Topic list`, checked by hand because of `G-2026-91`. The front matter is valid
     against `contracts/content-spec-frontmatter.schema.json`. Exit codes: `check-unit-depth` 0,
     `check-concept-graph` 0, `check-no-em-dash` 0, `check-figures` 0. `check-source-floor` 1 and
     `check-pipeline-gate` 1 fail only on GENG-301 units authored before intake (sources rows,
     draft status, G2 evidence). These are not spec defects.
  8. **Decision residue (pass for the spec).** I searched the whole spec for `D-2026-0001`,
     `-0012`, `-0050`, `-0053` and `-0056` residue ("four modes", narration/argumentation,
     "arguable", "argument strength", "16 weeks", "flag and proceed", the `D-2026-0001`
     no-reproduction attribution, "All entries are print monographs", SindhEd2023, the bare
     unesdoc root) and found none. The reading-list preamble (`:491-493`) now cites only
     Art. III.5.
- **Basis:** `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:3-126`;
  `B.Ed 4 Year 2026 revised after board.txt:128-136`; `catalog/courses.json`;
  `specs/content/geng-301/content-spec.md` at `8be7d967` (status: draft); `specs/content/style-guide.md`;
  `contracts/content-spec-frontmatter.schema.json`;
  `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md`, read at the bound commit and outside
  the manifest, as in the prior runs; `D-2026-0053`. Evaluation record:
  `intake3/GENG-301/evaluation.md`, beside the manifest below.
- **Bound to:** `/tmp/claude-1005/-home-a2ahs-mega-book-for-B-Ed/e283ce34-647b-4701-9268-ea887141a5b3/scratchpad/intake3/GENG-301/manifest.json`
  (commit `8be7d9675da3452bd1f980930c9bb179ef952aee`, 81 inputs, all recomputed with
  `manifestFor()` and matching), manifest digest
  `c7901abaea48d56d1b22878e7c29cb78093c9f8c1baecdf8f8ef4f90f65b65ad`. Any change to a bound input
  voids this approval.
- **Limits:** This entry approves the content-spec only. It does not approve the six GENG-301 units
  authored before intake, or their governance tables. Three of those artefacts now contradict the
  approved spec and must be reconciled before any GENG-301 unit is re-run through G2/G3:
  (a) `figures/unit-01.md:5` fig-U1-1 still specifies the "Modes of Writing" four-branch map, at
  `placed`, unlike the spec's fig-U1-1 plan. The authored `topic-01.mdx` (`:3`, `:10`, `:39`
  "### The four modes of writing") and `coverage/unit-01.md:5` carry the same superseded framing.
  Extending `D-2026-0050` to them is guide-determined (`:46`, `:79-84`), so this is a content
  repair and needs no escalation.
  (b) None of `sources/unit-01.md` to `unit-06.md` binds a registry-verified open-access row, so
  `check-source-floor` exits 1.
  (c) G2 evidence sits under `reviews/unit-00N/`, but `check-pipeline-gate` reads `reviews/unit-0N/`.
  No `G-` code is raised: nothing here needs an owner ruling the guide or `D-2026-0053` does not
  already give. `G-2026-90` (tracker) and `G-2026-91` (tooling) are untouched. Supersedes nothing
  in `D-2026-0050` or `D-2026-0056`. This entry certifies no content, qualifies no reviewer and
  authorises no publication (Art. VII.8).

## D-2026-0070 - Follow the course guide's own structure; link the guide from every course intro page

- **Status:** confirmed
- **Gate:** G0 (course intake) and G1 (unit-spec); course intro pages
- **Scope:** every course; applied first to GQUR-301 and to the 13 course intro pages on the site
- **Decided by:** curriculum owner, 2026-10-20 (board-direct, relayed through Claude Code), after
  reporting that `https://textbook.com.pk/semester-2/gqur-301/` "does not cover course guide,
  units and topics are mixed"
- **Decision:**
  1. **Follow the guide whenever possible.** Where a course guide names its own units or chapters,
     the course has one unit per guide unit or chapter, in the guide's order, and each topic is one
     of that chapter's numbered sections (Topic N.k teaches guide section N.k). Grouping several
     guide chapters into one unit is allowed only where the guide gives no unit or chapter
     headings, as with the bare week tables of EFMP-303, GENG-301, GSOS-301 and GPKS-402; their
     `D-2026-0053` item 1 groupings stand.
  2. **GQUR-301 becomes 16 units.** Its guide (`2nd 2026.txt:403-503`) names 16 chapters, one per
     week. This supersedes `D-2026-0053` item 1 for GQUR-301 only (`G-2026-82`): the six-unit
     grouping is withdrawn. Existing Units 1-2 (guide Chapters 1-5) are restructured into Units
     1-5, reusing their prose; Units 6-16 are authored new. Their G2 evidence and advisory G3
     reports describe the old grouping and do not carry over.
  3. **Guide on the intro page.** Every course intro page (EN and UR) links the official University
     of Sindh course guide for that course as a PDF. The pages are cut from the semester guide PDFs
     by `scripts/split-course-guides.py` into `static/guides/`, mapped in
     `catalog/course-guides.json`, and shown by `src/components/CourseGuideNotice.tsx` from the
     DocItem wrapper. It is not written into `course-overview.mdx`, which is a bound input of every
     unit's G2/G3 evidence; an MDX edit would stale all 66 units awaiting G3 sign-off.
- **Basis:** owner instruction 2026-10-20 ("follow the guide whenever possible, also include guide
  on intro page for each course"; intro-page form: "Link to guide PDF"; GQUR-301 restructure and
  crew fix: "Yes, proceed").
- **Limits:** Certifies no content, qualifies no reviewer and authorises no publication
  (Art. VII.8). The rewritten GQUR-301 content-spec is guide-determined under item 2; a fresh
  intake evaluation of it is still advised before G3.

---

## D-2026-0071 - GPKS-402 fresh G0/G1 intake: identity, partition, coverage, outcomes, structure approved; blueprint approved except the Units 4 and 6 formative line (escalated); readings and decision residue fail on determined repairs

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GPKS-402 Pakistan Studies, `specs/content/gpks-402/content-spec.md` (status: draft) at
  commit `413d76ea`. Settles identity, partition, coverage, outcomes and structure for all six
  units, and the blueprint for Units 1, 2, 3 and 5 plus the unit-end bank lines of all six units.
  Supersedes `D-2026-0069`, which is void under Art. VII.8.5 (`specs/content/terminology.csv`, a
  bound input, changed after its bundle) and whose readings and decision-residue approvals this
  evaluation does not reproduce. `D-2026-0069` is not edited.
- **Decided by:** agent:evaluator, 2026-10-23 (fresh session; did not draft the spec)
- **Decision:**
  1. **identity - approved.** GPKS-402, "Pakistan Studies", 2 (2-0), General Education, Semester 2,
     as `catalog/courses.json` and the revised Scheme record; the guide's "GPKS - 302" is the slip
     `G-2026-03` (resolved) adjudicated.
  2. **partition - approved on owner rulings.** The guide has a week table and no units; the
     six-unit grouping (Weeks 1-2 / 3-4 / 5-6 / 7-8+10 / 11-12 / 13-15) is the one `G-2026-97`
     recorded and `D-2026-0053` item 1 confirmed, and `D-2026-0070` item 1 keeps it. The week
     numbers, the Week 9 and Week 16 placement and the unit titles in the schedule and headings
     match the guide.
  3. **coverage - approved at row level.** The guide's 43 teaching bullets map to the 47 checklist
     rows exactly once each, with three compound bullets decomposed in the guide's words
     (U3-02/03, U4-02/03/04, U5-01/02); no row adds a sub-topic.
  4. **outcomes - approved.** All 14 SLOs have a guide-week ancestor; 13 trace to the stated
     objectives on their wording; SLO 6-1 rests on `D-2026-0053` item 4 (resolving `G-2026-99`).
  5. **blueprint - approved except one line.** Unit-end bank 10/10/5 with Bloom bands, per-topic
     minimums and ERQ arithmetic (sums to 5 in every unit), summative Analyze-or-higher, 60/40 and
     depth bands are consistent with `specs/content/style-guide.md`. The "formative 5-8 items"
     line of Units 4 and 6 is not approved: with three topics, the gate-enforced per-topic floor
     (>= 3 items each) yields >= 9. Escalated, `G-2026-154`.
  6. **structure - approved.** Front matter valid against
     `contracts/content-spec-frontmatter.schema.json`; every required section and per-unit block
     present and parseable; `validate:content` exit 0.
- **Not approved:**
  - **readings - fail (author repair, determined by `D-2026-0053` item 2 as applied in
    `D-2026-0066`).** `pak-constitution-1973` locator returns 404; `unesco-pak-education` ark
    resolves to a different UNESCO document (the Director-General's 2015 reply to the Executive
    Board); `sbp-annual` locator is an error page; `mofa-foreign-policy`, `na-lahore-resolution`
    and `pbs-pak-stats` locate only site home pages; `hec-pak-studies` still names no single
    document; no author-selected row records a registry identity and verification date, so no
    unit can meet `check:source-floor` from the planned list; Unit 3's mapped readings
    (`content-spec.md:194`) include no open-access source; the Units column disagrees with the
    mapped lines so that, read either way, one unit has no open-access source.
  - **decision-residue - fail (author repair, determined by `D-2026-0052`).** The Units-column
    inconsistencies that `D-2026-0052`/`G-2026-98` named as author repairs survive
    (`hamid-khan-const`, `hec-pak-studies`) and a third has appeared (`pak-constitution-1973`).
  - **blueprint, Units 4 and 6 formative line** - escalated, `G-2026-154`.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt` - code and credit hours
  `:980-982`; objectives `:996-1006`; weekly breakdown `:1008-1141` (mid-term `:1085`, review
  `:1137-1141`); readings `:1143-1153`. Revised Scheme `B.Ed 4 Year 2026 revised after board.txt:90`
  and `:178-184`. Owner rulings `G-2026-03`, `D-2026-0053` items 1, 2, 4, 5, `D-2026-0070` item 1;
  confirmed `D-2026-0052` and `D-2026-0066`; `D-2026-0001`; `specs/content/style-guide.md:227-250`;
  `scripts/check-source-floor.mjs:40-41,75-76`; `scripts/lib/unit-depth.mjs:342-343`. Deterministic
  checks at `23c2f632`: validate:content, pipeline-gate, depth-gate, figures, no-em-dash,
  no-answer-keys, concept-graph, bloom-bands, source-floor, licence, licence:map:check, docs-sync
  exit 0 (vacuous for GPKS-402, which has no authored unit); content-status exit 1 (stale
  `static/content-status.json`, unbound, unrelated). Locators and per-criterion detail are in
  `specs/content/gpks-402/intake-20261023/evaluation.md`.
- **Bound to:** `specs/content/gpks-402/intake-20261023/manifest.json`, manifest digest
  `f496696957bb67e338afdbea40ebb613108119ed6788f11cc0a930ab4062a7a0` (57 inputs at commit
  `413d76ea`; recomputed with `manifestFor()`, 0 digest mismatches, digest reproduced; the only
  extra path in the recompute is the bundle's own `manifest.json`, committed after preparation;
  registers `specs/decisions/log.md` `c462efad...` and `specs/gaps.md` `4ba99483...` matched at read
  time). A change to any bound input voids this decision (Art. VII.8.5).
- **Blocked, by unit and section:** the `## Reading list` and every unit's `**Mapped readings**`
  line (readings and residue repairs); the `**Assessment blueprint**` formative wording of Units 4
  and 6 (`content-spec.md:214`, `:316`) pending `G-2026-154`.
- **Limits:** the spec stays `status: draft` and may not move to `approved` on confirmation of this
  entry: the repairs change `content-spec.md`, which voids it, and a fresh bundle and intake are
  needed. Does not settle the Week 16 course-review question `D-2026-0052` left open, the row
  glosses left to G3, or the Hamid Khan edition/ISBN (advisory). Notes, without editing it, that
  `D-2026-0069`'s recorded digest has 63 hex characters and does not match `intake-88/manifest.json`.
  Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

## D-2026-0072 - Three-topic units carry 9 formative items, not the style guide's "5-8"

- **Status:** confirmed
- **Gate:** G1 unit-spec (blueprint criterion); G2 authoring
- **Scope:** corpus-wide; applied first to GPKS-402 Units 4 and 6
- **Decided by:** curriculum owner, 2026-10-23 (board-direct, relayed through Claude Code), ruling
  on `G-2026-154`: "9 formative items instead of the style guide's \"5-8\""
- **Decision:** a unit with three topics states and carries 9 formative items, 3 per topic, in
  place of the style guide's "Formative: 5-8 items" default (`specs/content/style-guide.md:227`).
  This matches the per-topic floor the depth gate already enforces (>= 3 numbered items under each
  topic's `## Check your understanding`). Units with one or two topics keep the "5-8" default.
- **Basis:** `G-2026-154` (raised by `D-2026-0071`): with three topics the per-topic floor gives at
  least 9 items, so "5-8" could not be met.
- **Applied in:** `specs/content/gpks-402/content-spec.md` Units 4 and 6 `**Assessment blueprint**`
  lines ("formative 9 items, 3 per topic").
- **Limits:** the style guide is not edited here; a style-guide edit re-opens bound G2 manifests
  corpus-wide and goes in its own change. Other specs that state "formative 5-8" for a three-topic
  unit are read under this ruling until they are next revised. Does not rule on units with four or
  more topics. Approves no specification and authorises no publication.

## D-2026-0073 - GPKS-402 re-intake after the reading-list repair: seven criteria approved; readings fail on two row corrections

- **Status:** pending-owner-review
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GPKS-402 Pakistan Studies, `specs/content/gpks-402/content-spec.md` (status: draft) at
  commit `01845105`, after the author repair `81f4c4c9` and the `D-2026-0072` blueprint wording
  `d4a3ad23`. Settles identity, partition, coverage, outcomes, blueprint, structure and decision
  residue for all six units. **Supersedes `D-2026-0071`**, which is void under Art. VII.8.5
  (`content-spec.md`, a bound input, changed after its bundle). `D-2026-0071` is not edited.
- **Decided by:** agent:evaluator, 2026-10-23 (fresh session; did not draft the spec or the repair)
- **Decision:**
  1. **identity - approved.** GPKS-402, "Pakistan Studies", 2 (2-0), General Education, Semester 2,
     as `catalog/courses.json` and the revised Scheme record; the guide's "GPKS - 302" is the slip
     `G-2026-03` (resolved) adjudicated.
  2. **partition - approved on owner rulings.** The guide has a week table and no units; the
     six-unit grouping (Weeks 1-2 / 3-4 / 5-6 / 7-8+10 / 11-12 / 13-15) is the one `D-2026-0053`
     item 1 confirmed and `D-2026-0070` item 1 keeps. Week numbers, the Week 9 and Week 16
     placement and the unit titles match the guide.
  3. **coverage - approved at row level.** The guide's 43 teaching bullets map to the 47 checklist
     rows exactly once each, with three compound bullets decomposed in the guide's words
     (U3-02/03, U4-02/03/04, U5-01/02); no row adds a sub-topic.
  4. **outcomes - approved.** All 14 SLOs have a guide-week ancestor; 13 trace to the stated
     objectives on their wording; SLO 6-1 rests on `D-2026-0053` item 4.
  5. **blueprint - approved.** Unit-end 10/10/5 bank, Bloom bands, per-topic minimums, ERQ
     arithmetic, summative Analyze-or-higher and 60/40 are consistent with
     `specs/content/style-guide.md:227-250`. Two-topic Units 1, 2, 3, 5 keep "formative 5-8"; the
     three-topic Units 4 and 6 state "formative 9 items, 3 per topic" as the confirmed
     `D-2026-0072` prescribes (`content-spec.md:215`, `:317`), consistent with the gate's
     >= 3-per-topic floor. `G-2026-154` is resolved.
  6. **structure - approved.** Front matter valid against
     `contracts/content-spec-frontmatter.schema.json`; every required section and per-unit block
     present and parseable; `validate:content` exit 0.
  7. **decision-residue - approved.** Whole spec searched for each confirmed decision in scope
     (`G-2026-03`, `D-2026-0003`, `D-2026-0052`, `D-2026-0053`, `D-2026-0070`, `D-2026-0072`).
     The `D-2026-0052` Units-column repair is now made (all eleven keys agree with the mapped
     lines); the six entries `D-2026-0071` found defective are gone; superseded locators survive
     only inside replacement notes.
- **Not approved:**
  - **readings - fail (author repair, determined by `D-2026-0053` item 2 as applied in
    `D-2026-0066`; no escalation).** Every repaired row was checked against Crossref, OpenAlex,
    the publisher and the stated locator on 2026-10-23. All seven author-selected works are real
    and are the works described; all six DOIs and six OpenAlex IDs are real and match. Every unit
    maps at least one genuinely open-access, registry-verified source, and the Units column now
    matches the mapped lines. Two rows are wrong as written: (a) `durrani-dunne-2010`
    (`content-spec.md:50`) gives figshare 23374475 as its "open copy", but that record is
    metadata only (figshare API `is_metadata_record: true`, no files; the Sussex page says "Full
    text available: No") and the DOI copy is paywalled, so the row should not sit in the
    open-access table as it stands; (b) `worldbank-pdu-2025` (`:54`) states CC BY 3.0 IGO, but
    the OKR item records CC BY-NC 3.0 IGO.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt` - code and credit hours
  `:980-982`; objectives `:996-1006`; weekly breakdown `:1008-1141` (mid-term `:1085`, review
  `:1137-1141`); readings `:1143-1153`. Revised Scheme `B.Ed 4 Year 2026 revised after board.txt:90`
  and `:178-184`. Owner rulings `G-2026-03`, `D-2026-0053` items 1, 2, 4, 5, `D-2026-0070` item 1,
  `D-2026-0072`; confirmed `D-2026-0052` and `D-2026-0066`; `D-2026-0001`;
  `scripts/check-source-floor.mjs:40-41,75-76`. Deterministic checks at `3ac8c6a4`:
  validate:content, pipeline-gate, depth-gate, figures, no-em-dash, no-answer-keys, concept-graph,
  bloom-bands, source-floor, licence, licence:map:check, docs-sync exit 0 (vacuous for GPKS-402,
  which has no authored unit); content-status exit 1 (stale `static/content-status.json`, unbound,
  unrelated). Per-row evidence is in `specs/content/gpks-402/intake-20261023b/evaluation.md`.
- **Bound to:** `specs/content/gpks-402/intake-20261023b/manifest.json`, manifest digest
  `68a2e2f824df346af047a966364d2f02859db27c3186b701e716c5afcce8b951` (59 inputs at commit
  `01845105`; recomputed with `manifestFor()`, 0 digest mismatches, digest reproduced; the only
  extra path in the recompute is the bundle's own `manifest.json`, committed after preparation;
  registers `specs/decisions/log.md` `66604b26...` and `specs/gaps.md` `383dcc3b...` matched at read
  time). A change to any bound input voids this decision (Art. VII.8.5).
- **Blocked, by unit and section:** the `## Reading list` author-selected table rows
  `durrani-dunne-2010` and `worldbank-pdu-2025`, and with the former the `**Mapped readings**`
  lines of Units 1 and 6 (`:102`, `:348`) wherever they rely on it as open access. Nothing else.
- **Limits:** the spec stays `status: draft` and may not move to `approved` on confirmation of this
  entry: the readings repair changes `content-spec.md`, which voids it, and a fresh bundle is
  needed. That intake may limit itself to the two rows and a fresh decision-residue search if
  every other bound input is byte-identical. Does not settle the Week 16 course-review question
  `D-2026-0052` left open or the row glosses left to G3. Advisories, no repair required: the
  2012 Constitution edition predates later amendments touching the judiciary (check U4-04 against
  the current text); `hussain-kokab-2012-18th` is dated 2011-12-30 online; the JHSS site carries
  injected third-party links (cite the DOI). Opens no gap. Certifies no content, qualifies no
  reviewer, authorises no publication (Art. VII.8.4).

## D-2026-0074 - GPKS-402 re-intake after the two-row readings repair: all eight criteria approved

- **Status:** confirmed (owner, 2026-10-28, board-direct session); spec moves to status: approved
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GPKS-402 Pakistan Studies, `specs/content/gpks-402/content-spec.md` (status: draft) at
  commit `49c7cf87`, after the author repair of the two reading-list rows `D-2026-0073` named.
  Settles identity, partition, coverage, outcomes, readings, blueprint, structure and decision
  residue for all six units. **Supersedes `D-2026-0073`**, which is void under Art. VII.8.5
  (`content-spec.md`, a bound input, changed after its bundle). `D-2026-0073` is not edited.
- **Decided by:** agent:evaluator, 2026-10-23 (fresh session; did not draft the spec or either repair)
- **Decision:**
  1. **identity, partition, coverage, outcomes, blueprint - approved, carried from
     `D-2026-0073`.** Entry-by-entry comparison of the two bundles shows the only changed
     normative input is `content-spec.md`, and its diff (`git diff 01845105 49c7cf87`) is three
     hunks confined to the author-selected reading table and the Units 1 and 6 Mapped readings
     lines. Guide, Scheme, catalog, contracts, style guide, terminology, constitution, skill and
     agent file are byte-identical, and no checklist, topic list, SLO, blueprint or schedule line
     changed, so `D-2026-0073`'s checked findings for these five criteria still describe this
     spec. Partition rests on `D-2026-0053` item 1 and `D-2026-0070` item 1; SLO 6-1 on
     `D-2026-0053` item 4; Units 4 and 6 formative wording on `D-2026-0072`.
  2. **readings - approved, re-verified in full.** `durrani-dunne-2010` is gone from the table and
     from the Unit 1 and Unit 6 Mapped readings (`:101`, `:347`); `worldbank-pdu-2025` (`:53`) now
     states CC BY-NC 3.0 IGO, matching the OKR item's `dc.rights`. All six remaining open-access
     rows (`:50-55`) re-checked on 2026-10-23: each DOI and OpenAlex ID is real and matches the
     row, and the full text of each was actually downloaded as a PDF whose opening page matches the
     citation. The Units column equals the Mapped readings for all ten keys. Every unit maps >= 1
     registry-verified open-access source (U1, U2 `hassan-2020-two-nation`; U2
     `khan-khan-2020-aligarh`; U3, U4 `hussain-kokab-2012-18th`; U5 `worldbank-pdu-2025`; U6
     `khan-2015-foreign-policy`), meeting `open_access_floor.default: 1` under `D-2026-0053`
     item 2. The four guide entries are print, title-level under `D-2026-0001`.
  3. **structure - approved.** Front matter re-validated against
     `contracts/content-spec-frontmatter.schema.json` (Ajv 2020, valid); all required sections
     present; `validate:content` exit 0.
  4. **decision-residue - approved, redone over the whole spec** for `G-2026-03`, `D-2026-0001`,
     `D-2026-0003`, `D-2026-0052`, `D-2026-0053`, `D-2026-0066`, `D-2026-0070`, `D-2026-0072`:
     no superseded design survives; superseded locators occur only inside replacement notes
     (`:41`, `:55`). The `D-2026-0073` repairs leave no residue (`durrani`, `figshare`,
     "CC BY 3.0": 0 hits).
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/2nd 2026.txt` - code and credit hours
  `:980-982`; objectives `:996-1006`; weekly breakdown `:1008-1141`; readings `:1143-1153`.
  Revised Scheme `B.Ed 4 Year 2026 revised after board.txt:90`, `:178-184`. Owner rulings
  `G-2026-03`, `D-2026-0053` items 1, 2, 4, 5, `D-2026-0070` item 1, `D-2026-0072`; confirmed
  `D-2026-0052`, `D-2026-0066`; `D-2026-0001`. Carried findings:
  `specs/content/gpks-402/intake-20261023b/evaluation.md` (locators at or after old `:50` are now
  one lower). Deterministic checks at `99c9621e`: validate:content, pipeline-gate, depth-gate,
  figures, no-em-dash, no-answer-keys, concept-graph, bloom-bands, source-floor, licence,
  licence:map:check, docs-sync exit 0 (vacuous for GPKS-402, which has no authored unit);
  content-status exit 1 (stale `static/content-status.json`, unbound, unrelated). Per-row evidence
  in `specs/content/gpks-402/intake-20261023c/evaluation.md`.
- **Bound to:** `specs/content/gpks-402/intake-20261023c/manifest.json`, manifest digest
  `42398cabc89d1fdc4a8a72704715c2d4ce594c8a54fb7fe70c8b09d06251725c` (61 inputs at commit
  `49c7cf87`; recomputed with `manifestFor()`, 0 digest mismatches, digest reproduced; the only
  extra path in the recompute is the bundle's own `manifest.json`, committed after preparation;
  registers `specs/decisions/log.md` `dfba85eb...` and `specs/gaps.md` `383dcc3b...` matched at
  read time). A change to any bound input voids this decision (Art. VII.8.5).
- **Blocked, by unit and section:** nothing.
- **Limits:** the spec stays `status: draft`; this entry does not change it, and moving it to
  `approved` is the owner's act on confirmation. Does not settle the Week 16 course-review
  question `D-2026-0052` left open or the row glosses left to G3. Advisories, no repair required:
  Unit 1's ideology/identity and educational-context rows and Unit 6's education-and-integration
  rows (U6-08 to U6-10) now have no topic-specific open-access source (the floor is per unit and
  is met); `worldbank-pdu-2025` is NC-licensed, so any figure redrawn from its data should be
  checked at G3; the `D-2026-0073` advisories stand (2012 Constitution edition, check U4-04;
  `hussain-kokab` online date; cite the JHSS DOI, not the site). Opens no gap. Certifies no
  content, qualifies no reviewer, authorises no publication (Art. VII.8.4).

---

```markdown
## D-2026-0075 - EFMP-406 intake: partition (units), coverage, outcomes, blueprint, structure and decision residue approved; identity, topic grouping and readings escalated

- **Status:** confirmed (owner, 2026-11-02, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-02):** the owner approves the spec and accepts every escalated item as drafted, including its reliance on `D-2026-0053` item 2 (author-selected open-access readings and the open-access floor) for Semester 3. The proposed catalog entry is approved as written (default `bilingual: true`); it is added to `catalog/courses.json` only once review evidence binds each course's own catalog entry, so adding a course does not re-open reviewed units.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-406 Contemporary Literacies only, `specs/content/efmp-406/content-spec.md`
  (`status: draft`) at commit `815d59fd`. First intake. Evaluated in a fresh session that did not
  draft the spec. Settles the six-unit partition, sub-topic coverage, SLO traces, the unit
  assessment blueprints (for the two-topic grouping as drafted) and spec structure. Settles nothing
  about the course title, the catalog entry, the topic grouping or the reading list.
- **Decided by:** agent:evaluator, 2026-10-31
- **Decision:**
  1. **identity: not approved (escalated).** `catalog/courses.json` has **no EFMP-406 entry**:
     Semester 3 is empty. I judged the spec's proposed entry (`content-spec.md:12`). Its code
     (`EFMP-406`), credit hours (`3 (3-0)`; the guide's bare `3` does not contradict the Scheme's
     split), semester (3) and category ("Major: Professional") agree with the guide and the Scheme.
     The title does not: the guide says "Contemporary Literacy" and the Scheme says "Contemporary
     Literacies" (`G-2026-155`). Adding the entry is an owner call (`G-2026-156`).
  2. **partition: approved for units.** One unit per guide unit, in the guide's order and with the
     guide's titles (Units 1-6), as `D-2026-0070` item 1 requires. The week schedule is recorded as
     guide-silent with no invented calendar (`D-2026-0012`). The 2+2 **topic** grouping is **not**
     approved (`G-2026-157`).
  3. **coverage: approved.** All 24 guide bullets appear once each in the six `### Sub-topic
     checklist` tables (U1-01..U6-04), verbatim apart from "centred". The spec adds no sub-topic.
  4. **outcomes: approved.** The five guide outcomes are reproduced verbatim. Each unit's two SLOs
     are scoped to that unit's guide bullets and trace to guide outcomes, and all five outcomes are
     reached.
  5. **readings: not approved (escalated).** The guide's list is present and its entries are real
     works, but all five are about inclusive education, and the spec concedes they support only
     U6-02 (`G-2026-158`). The spec's author-selected open-access list (eleven DOIs, all verified
     against Crossref and OpenAlex on 2026-10-31) and its `open_access_floor` rest on `D-2026-0053`
     item 2, whose scope is Semester 2 (`G-2026-159`).
  6. **blueprint: approved for the two-topic grouping as drafted.** Formative 5-8 (two topics times
     the per-topic floor of 3 gives at least 6), one Analyze-or-higher summative item, 60/40
     default, MCQ/RRQ/ERQ 10/10/5 in the style guide's Bloom bands, ERQ "2 per topic + 1" = 5. All
     are consistent with `specs/content/style-guide.md:225-252`, and `check:bloom-bands` parses
     every band.
  7. **structure: approved.** Front matter validates against
     `contracts/content-spec-frontmatter.schema.json`. Each unit's topic list is a total, disjoint
     partition of its checklist, with 2 figures per topic and at least one schematic per unit. The
     depth budget parses as 55-75. Gate exits: `validate:content`, `check:pipeline-gate`,
     `check:depth-gate`, `check:figures`, `check:no-em-dash`, `check:source-floor`,
     `check:bloom-bands`, `check:concept-graph` and `check:map-sources` all 0.
     `check:no-answer-keys` is 1, solely on `specs/content/efpg-401/content-spec.md`, not on this
     course. Most gates pass vacuously because no EFMP-406 docs exist.
  8. **decision-residue: approved.** I searched the whole spec against `D-2026-0070`,
     `D-2026-0072`, `D-2026-0012`, `D-2026-0001`, `D-2026-0003` and `D-2026-0005`, and found no
     superseded design.
- **Author repairs required (guide-determined):**
  1. `:26`: report the guide's second assessment block, `:306-310` (class test, mid-term test,
     evaluation of assignments, class attendance, class participation).
  2. `:45`: Loreman et al.'s 2005 title is *Inclusive Education: A Practical Guide to Supporting
     Diversity in the Classroom*.
  3. `:57`: Minott's subtitle, "A confirmatory investigation".
  4. `:14`: the title note overstates what the catalog `_note` settles (`specs/gaps.md:23-24`).
- **Basis:** `Scheme-and-Course-guides/extracted-text/3rd 2026.txt`, the EFMP-406 block `:228-310`:
  code `:229`, credit hours `:232`, title `:235`, semester `:236`, description `:238-239`,
  outcomes `:242-246`, Units 1-6 `:249-278`, strategies `:279-284`, assessment `:285-289` and
  `:306-310`, references `:290-295`. Scheme
  `Scheme-and-Course-guides/extracted-text/B.Ed 4 Year 2026 revised after board.txt:244-254`
  (Semester III row 4). The units, bullets and outcomes are stated in the guide, so it determines
  everything approved above.
- **Bound to:** `specs/content/efmp-406/intake/manifest.json`, manifest digest
  `0888f6078ade5c2962215b463ceed596a717a99221e9fbecb71e743ad2953faf`, 55 inputs at commit
  `815d59fd8d672b34468b9814a0a2500ade3b80a0`. Recomputed independently with `manifestFor()`:
  every path and digest matched. Registers at read time: `specs/decisions/log.md` `e9598a98...`,
  `specs/gaps.md` `383dcc3b...` (recorded, not freshness-bearing). **Any change to a bound input
  voids this approval** (Art. VII.8.5).
- **Limits:** Blocked until ruled:
  - identity (`G-2026-155`, `G-2026-156`);
  - the topic grouping in all six units (`G-2026-157`), with the blueprint and figure plan
    approvals in items 6-7 contingent on it;
  - `## Reading list`, every unit's `**Mapped readings**` and the `open_access_floor` declaration
    (`G-2026-158`, `G-2026-159`).

  The spec stays `status: draft`, and no unit may be authored. A fresh intake on a newly prepared
  manifest is required after the rulings and repairs. This decision does not add the catalog entry.
  It certifies no content, qualifies no reviewer and authorises no publication (Art. VII.8).
```

---

## D-2026-0076 - EFMP-407 intake: identity (proposed entry), partition, coverage, outcomes, blueprint, structure and decision residue approved; readings, the Brundtland framing and the catalog entry escalated

- **Status:** confirmed (owner, 2026-11-02, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-02):** the owner approves the spec and accepts every escalated item as drafted, including its reliance on `D-2026-0053` item 2 (author-selected open-access readings and the open-access floor) for Semester 3. The proposed catalog entry is approved as written (default `bilingual: true`); it is added to `catalog/courses.json` only once review evidence binds each course's own catalog entry, so adding a course does not re-open reviewed units.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-407 Education for Sustainable Development, `specs/content/efmp-407/content-spec.md`
  (status: draft), bundle prepared at commit `815d59fd`. This entry settles seven things:
  - identity, on the values of the spec's proposed catalog entry only;
  - the eight-unit partition and its section numbering;
  - row-level coverage, except the framing escalated in `G-2026-169`;
  - outcome traces;
  - the assessment blueprints of all eight units;
  - structure;
  - decision residue.

  It does not settle readings.
- **Decided by:** agent:evaluator, 2026-10-31 (fresh session; did not draft the spec)
- **Decision:**
  1. **identity - approved on the proposed values.** The values are EFMP-407, "Education for
     Sustainable Development", 3 (3-0), Major: Professional, Semester 3. The guide gives code
     `:316`, title `:321` (with "(ESD)", an abbreviation of the same title), credit total "3"
     `:318-319`, "(Professional Course)" `:322` and semester `:324`. The revised Scheme gives
     `:258-264` (row 5 of Semester III, `:190`): `3 (3-0)`, Major: Professional Course - VII. The
     two documents do not conflict under Art. II.3. **The entry does not exist in
     `catalog/courses.json`.** Whether it is added is escalated in `G-2026-165`, and this item
     does not approve the entry's existence.
  2. **partition - approved.** The guide names eight units with weeks (`:341`, `:345`, `:349`,
     `:353`, `:357`, `:361`, `:366`, `:369`). The spec has one unit per guide unit in guide order,
     with the guide's titles and weeks 1-16, and each topic is one guide section (`D-2026-0070`
     item 1). The guide prints section numbers only on 1.3, 2.3, 3.3, 5.1 and 7.2. Numbering the
     other sections by position under their heading agrees with every printed number. This is a
     within-guide omission with no second document in conflict, and it is resolved here.
  3. **coverage - approved at row level.** All 22 guide section lines (`:342-371`) map to 34
     checklist rows under their own sections. No row lacks a guide ancestor. The topic lists form
     a total, disjoint partition of each checklist. Systems thinking appears twice because the
     guide lists it twice (`:348`, `:355`). U1-03's framing of "Brundtland" is **not** approved
     (`G-2026-169`).
  4. **outcomes - approved.** All 16 SLOs (two per unit) trace to the guide's six objectives
     (`:330-335`) or three learning outcomes (`:337-339`), and every objective and outcome is
     reached.
  5. **blueprint - approved, all eight units.**
     - Formative: three-topic Units 1-6 carry 9 items (`D-2026-0072`); two-topic Units 7-8 keep
       5-8, which the gate floor of at least 6 does not breach.
     - Unit-end bank: 10/10/5 with the style guide's Bloom bands; per-topic minimums fit; ERQ
       arithmetic sums to 5.
     - Summative: Analyze-or-higher in every unit.
     - Weighting: Art. III.7 default 60/40, because the guide's marks table (`:375-378`) states
       no formative/summative split.
     - Depth bands 35-55 and 25-40, within the style guide's tolerance.
     - Figure plans: at least 2 per topic and at least 1 schematic per unit.
  6. **structure - approved.** The front matter is valid against
     `contracts/content-spec-frontmatter.schema.json`. Every required course-level section and
     per-unit block is present.
  7. **decision-residue - approved.** I searched the whole spec against `D-2026-0001`, `0003`,
     `0005`, `0012`, `0068`, `0070` and `0072`, and no superseded design survives.
- **Not approved:**
  - **readings - escalated.** The guide's eight entries are present.
    - The author-selected supplement and the open-access floor cite `D-2026-0053` item 2, whose
      scope is Semester 2 (`G-2026-166`).
    - Several guide entries do not resolve as printed (`G-2026-167`): the Jones et al. DOI is
      Poore 2012; the Orr entry mixes Orr 1992 with Stone & Barlow 2005; the Tilbury URL is
      unverified here; UNESCO 2014 and the Government of Pakistan framework have no registry
      record.
    - Topic 3.2 has no retrievable source for its own subject, contrary to drafting note 2
      (`G-2026-168`).
  - **Unit 1 Topic 1.2 Brundtland framing** - escalated (`G-2026-169`).
  - **Catalog entry** - escalated (`G-2026-165`).
  - **Blocked until ruled:**
    - readings for all eight units;
    - Unit 3 Topic 3.2 (U3-03, fig-U3-3, fig-U3-4) and fig-U7-1's sourcing;
    - Unit 1 Topic 1.2's U1-03 wording, topic title, fig-U1-3, fig-U1-4 and misconception line;
    - all authoring and publication under `docs/semester-3/efmp-407/` until the catalog entry
      exists.

    The spec must not move to `status: approved` on this entry.
- **Basis:**
  - Guide `Scheme-and-Course-guides/extracted-text/3rd 2026.txt:312-387`.
  - Revised Scheme `Scheme-and-Course-guides/extracted-text/B.Ed 4 Year 2026 revised after
    board.txt:190-264`. The superseded board Scheme agrees (`B.Ed 4 Year board.txt:135-138`).
  - `specs/content/style-guide.md:225-250`, `:303-308`, `:370`, `:513-515`.
  - Confirmed `D-2026-0001`, `D-2026-0003`, `D-2026-0012`, `D-2026-0053` (scope checked),
    `D-2026-0070`, `D-2026-0072`.
  - Crossref and OpenAlex lookups of all 22 reading rows on 2026-10-31.
  - Deterministic checks at `d7aabb98` (which differs from `815d59fd` only by six intake
    manifests, none bound):
    - exit 0: validate:content, pipeline-gate, depth-gate, figures, no-em-dash, concept-graph,
      bloom-bands, source-floor, docs-sync and add-course. The unit-level checks pass vacuously,
      because no EFMP-407 unit is authored.
    - exit 1: no-answer-keys. The only hit is `specs/content/efpg-401/content-spec.md`, a sibling
      spec; EFMP-407 has 0 hits.

  Detail is in `specs/content/efmp-407/intake/evaluation.md`.
- **Bound to:** `specs/content/efmp-407/intake/manifest.json`, manifest digest
  `79a48658e6ee2e628cdf97e563f8712b8c0497ec79e45e1fb383d987adb740e8`. That is 55 inputs at
  commit `815d59fd`, recomputed with `manifestFor()`: 0 digest mismatches, and the digest is
  reproduced. Registers at read time: `specs/decisions/log.md` `e9598a98...539da`,
  `specs/gaps.md` `383dcc3b...b5a`, both unchanged. A change to any bound input voids this
  approval.
- **Limits:**
  - This entry certifies no content, qualifies no reviewer and authorises no publication
    (Art. VII.8).
  - It does not add EFMP-407 to the catalog.
  - It does not approve the Urdu title "پائیدار ترقی کے لیے تعلیم", which neither the guide nor
    the Scheme gives and which is not in `terminology.csv`.
  - It does not extend `D-2026-0053` to Semester 3.
  - It does not decide which "Ecological Literacy" the guide means, or how Brundtland is taught.

---

## D-2026-0077 - EFPG-401 intake: partition and residue approved; structure fails one determined repair; identity, coverage, outcomes and blueprint approved in part; catalog entry, 4+-topic formative counts, Unit 4 additions, readings and dated-media glosses escalated

- **Status:** confirmed (owner, 2026-11-02, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-02):** the owner approves the spec and accepts every escalated item as drafted, including its reliance on `D-2026-0053` item 2 (author-selected open-access readings and the open-access floor) for Semester 3. The proposed catalog entry is approved as written (default `bilingual: true`); it is added to `catalog/courses.json` only once review evidence binds each course's own catalog entry, so adding a course does not re-open reviewed units. Determined repairs applied before approval: celce-murcia-1991 row given its Open Library locator (OL16476622W) and its false "not returned" note corrected; nolasco-1987-conversation re-attributed to Nolasco & Arthur; sheikh-1998-tesl imprint restored to the guide's "Carvan", with "Caravan" marked unverified. The `check:no-answer-keys` "marking scheme" defect was already repaired in the evaluation commit (gate exits 0).
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFPG-401 (Teaching of English), `specs/content/efpg-401/content-spec.md` as bound in
  the manifest below. Settles the guide-determined parts listed under Decision; settles nothing
  under the five open gaps.
- **Decided by:** agent:evaluator, 2026-10-31
- **Decision:**
  1. **Identity (guide/Scheme agreement only).** The guide (`3rd 2026.txt:6-15`: EFPG-401, 3 credit
     hours, "Teaching of English (Major Pedagogy Course-I)", 3rd semester) and the revised Scheme
     (`B.Ed 4 Year 2026 revised after board.txt:190, 268-278`: Semester III row 6, EFPG-401,
     "Teaching of English", 3 (3-0), Major Pedagogy Course - I) agree; no Article II.3 conflict.
     The spec's proposed catalog entry (spec:12) matches both. The catalog entry itself does not
     exist and is not approved (`G-2026-175`).
  2. **Partition.** Seven units, one per numbered guide section in the guide's order, with Topic
     N.k teaching guide section N.k (1.1-1.4, 2.1-2.5, 3.1-3.6, 4.1, 5.1-5.7, 6.1-6.5, 7.1-7.2),
     and no week calendar, as the guide gives none.
  3. **Coverage.** Checklist rows U1-01 to U1-19, U2-01 to U2-05, U3-01 to U3-06, U4-01,
     U5-01 to U5-10, U6-01 to U6-05, U7-01 and U7-02 each trace to one guide line
     (`3rd 2026.txt:33-92`), every guide sub-topic line appears, and the 5.5/5.6 rows decompose
     exactly the conjuncts those guide lines name.
  4. **Outcomes.** SLOs 1-1, 1-2, 2-1, 2-2, 3-1, 3-2, 5-1, 5-2, 6-1, 6-2 and 7-1, and SLO 4-1 up to
     but not including "with its presentation and practice", trace to guide objectives 1-6
     (`3rd 2026.txt:19-27`); every objective has an SLO.
  5. **Blueprint.** The unit-end 10/10/5 bank, its Bloom bands and per-topic floors for all seven
     units; each unit's Analyze-or-higher summative item; the 60/40 default; and the formative
     line of Units 4 and 7.
  6. **Structure, in part.** Front matter valid against
     `contracts/content-spec-frontmatter.schema.json`; required sections present in the per-topic
     layout; Topic lists partition their checklists; figure plans meet the >= 2 per topic and
     >= 1 schematic per unit rules. The criterion as a whole is not approved:
     `check:no-answer-keys` exits 1 on the spec (see Limits).
  7. **Decision residue.** None: `D-2026-0070`, `D-2026-0072`, `D-2026-0012`, `D-2026-0003` and
     `D-2026-0001` were searched for across the whole spec.
  8. **Within-guide slips resolved** (no second document is in conflict, so these are resolvable
     here): (a) the docx list numbering renders the six listening sub-items (`:33-38`) as
     "1.1"-"1.6", colliding with topic numbers 1.1-1.4; by list level and by parallel with
     1.2.1-1.4.5 they are sub-items of 1.1, as the spec reads them; (b) objective 6 is split across
     two docx bullets, the second the fragment "As a foreign I second language" (`:26-27`); it is
     one objective, read "as a foreign or second language"; (c) "subject type test" (`:92`) is
     "subjective-type test", the pair of 7.1's objective-type test.
- **Basis:** `Scheme-and-Course-guides/extracted-text/3rd 2026.txt:1-117`, checked against
  `Scheme-and-Course-guides/3rd 2026.docx` (`word/document.xml`, `word/numbering.xml`); the
  revised Scheme lines above; `D-2026-0070` item 1 (confirmed, every course) for the partition;
  `D-2026-0012` (confirmed, corpus-wide) for the guide-silent week schedule; `D-2026-0072`
  (confirmed) for the one- and two-topic formative default; `specs/content/style-guide.md:225-252`
  for the blueprint. Deterministic checks (`check:no-em-dash`, `check:pipeline-gate`,
  `check:depth-gate`, `check:source-floor`, `check:figures`, `check:concept-graph`,
  `check:bloom-bands`, `check:map-sources`, `validate:content`) exit 0; all but
  `check:no-em-dash` are vacuous for this course, which has no units and no catalog entry.
  `check:no-answer-keys` exits 1, matching `/\bmarking\s*scheme\b/` in the spec.
- **Bound to:** `specs/content/efpg-401/intake/manifest.json` (commit `815d59fd`), manifest digest
  `e01cd60298df69ea071fac8da45e8e0c4cdb318b737e41457e278ab3c9cd4307`, recomputed with
  `manifestFor()` on 2026-10-31 (55 inputs, 0 mismatches). Any change to a bound input voids this
  approval.
- **Limits:** Not approved, and blocked until the named gap is ruled: the catalog entry and the
  `bilingual` flag (`G-2026-175`); the `**Assessment blueprint**` formative line of Units 1, 2, 3,
  5 and 6 (`G-2026-176`); checklist rows U4-02 and U4-03 and SLO 4-1's "with its presentation and
  practice" (`G-2026-177`); the `readings` criterion (`G-2026-178`); the parenthetical
  modern-equivalent glosses on U1-03, U1-04, U6-03 and U6-04 and figures fig-U6-5 and fig-U6-8
  insofar as they rest on them (`G-2026-179`). Determined author repairs, needing no ruling, are
  outstanding: replace the answer-key-pattern phrase with "rubric" in Unit 7's Key terms line,
  summative blueprint item and fig-U7-4 description (`content-spec.md:424, 426, 454`), so that
  `check:no-answer-keys` passes; add Lois Arthur to the Nolasco row; give Celce-Murcia its locator (Open Library
  OL16476622W, Newbury House 1991) and drop the false "not returned" note; reproduce Sheikh's
  imprint as printed ("Carvan Book House") or mark the change unverified; replace the spec's
  citation of `D-2026-0053` item 2 as the basis of the author-selected list with the style
  guide's open-access-substitute rule (`style-guide.md:287-293`). The spec may not move to
  `status: approved` on this decision; a fresh intake on a newly prepared manifest is required
  after the rulings and repairs. Certifies no content, qualifies no reviewer, authorises no
  publication.

---

## D-2026-0078 - GICP-400 intake: identity values, coverage, outcome traces, blueprint, structure and decision residue approved; partition, readings, the catalog record and objective 4 escalated

- **Status:** confirmed (owner, 2026-11-02, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-02):** the owner approves the spec and accepts every escalated item as drafted, including its reliance on `D-2026-0053` item 2 (author-selected open-access readings and the open-access floor) for Semester 3. The proposed catalog entry is approved as written (default `bilingual: true`); it is added to `catalog/courses.json` only once review evidence binds each course's own catalog entry, so adding a course does not re-open reviewed units.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GICP-400 Ideology and Constitution of Pakistan,
  `specs/content/gicp-400/content-spec.md` (status: draft) at commit `815d59fd`. Settles the
  identity values of the proposed catalog entry, sub-topic coverage of all seven checklists, the
  13 SLO traces, the assessment blueprints, structural conformance and decision residue. Settles
  nothing about the unit partition, the reading list, whether the catalog entry is added, or the
  "duties of citizens" in objective 4.
- **Decided by:** agent:evaluator, 2026-10-31 (fresh session; did not draft the spec)
- **Decision:**
  1. **identity - the values are approved; the catalog record is not.** The code `GICP-400`,
     title "Ideology and Constitution of Pakistan", credit hours `2 (2-0)`, Semester 3 and
     category General Education in the spec's proposed entry (`content-spec.md:10`, `:12`) match
     the guide (`3rd 2026.txt:573-574`, which gives `GICP - 400` and a bare `2`) and the revised
     Scheme (`B.Ed 4 Year 2026 revised after board.txt:190`, `:234-240`). The guide's `2` is
     less specific than `2 (2-0)` but does not conflict with it. **The entry does not exist in
     `catalog/courses.json`**, whose Semester 3 group is empty. Adding it, and its non-guide Urdu
     title, are escalated in `G-2026-185`.
  2. **coverage - approved.** All 44 teaching bullets of Weeks 1-15 (`3rd 2026.txt:586-643`)
     appear in exactly one checklist row with the correct week and line. No row adds a sub-topic,
     and each Topic list forms a total, disjoint partition of its checklist. Week 16's review
     items (`:644-646`) are not teaching sub-topics.
  3. **outcomes - SLO traces approved.** All 13 SLOs (`:80`, `:126`, `:172`, `:218`, `:269`,
     `:321`, `:367`) trace to the five verbatim guide objectives (`3rd 2026.txt:577-582`), and
     none is an addition. This approves the traces only. Whether objective 4's "duties of
     citizens" needs teaching is escalated in `G-2026-189`.
  4. **blueprint - approved.**
     - MCQ, RRQ and ERQ Bloom bands and the 10/10/5 counts match `style-guide.md:247-250`.
     - ERQ per-topic arithmetic sums to 5 in every unit.
     - Formative counts are 5-8 for one- and two-topic units and 9 (3 per topic) for
       three-topic Units 4 and 5 under `D-2026-0072`.
     - Every unit has one Analyze-or-higher summative task; weighting is the Art. III.7 60/40
       default, the guide being silent.
     - Depth bands contain the summed topic reading-minutes.
     - The figure plans meet >= 2 per topic and >= 1 concept-map/flowchart/timeline per unit.
     - No floor the spec sets is breached by its own items.
  5. **structure - approved.**
     - Front matter is valid against `contracts/content-spec-frontmatter.schema.json` (Ajv 2020).
     - All content-spec-v2 sections are present, and `## Week schedule` is labelled derived
       (`D-2026-0012`).
     - Deterministic checks at `d7aabb98`: validate:content, pipeline-gate, depth-gate,
       figures, no-em-dash, concept-graph, bloom-bands, source-floor, map-sources and
       docs-sync exit 0. Depth-gate, figures and source-floor are vacuous because no unit is
       authored. no-answer-keys exits 1 on `specs/content/efpg-401/content-spec.md` only,
       which is another course.
  6. **decision-residue - approved.** The whole spec was searched against `D-2026-0001`,
     `-0003`, `-0005`, `-0012`, `-0014`, `-0068`, `-0070`, `-0072` and the revised-Scheme
     authority ruling. No superseded design survives. The spec's three citations of the
     Semester-2-scoped `D-2026-0053` (`:36`, `:48`, `:63`) are extensions, not residue, and are
     escalated in `G-2026-186` and `G-2026-188`.
- **Repairs required (guide-determined; not owner questions), before re-intake:**
  1. `pak-constitution-1973` lists Unit 3 in its Units column (`:41`), but Unit 3's Mapped
     readings (`:201`) omit it. Reconcile the two.
  2. U6-05 (`:334`) covers the 25th Amendment, which is guide-required (`3rd 2026.txt:638`), yet
     no Unit 6 source (`:350`) postdates 2018. Bind the Constitution (Twenty-fifth Amendment)
     Act, 2018, or a current official consolidated text, at a URL reachable from this host.
     The bound `na.gov.pk` PDF did not respond on 2026-10-31.
- **Basis:**
  - Guide `Scheme-and-Course-guides/extracted-text/3rd 2026.txt`: code and credits `:573-574`;
    description `:575-576`; objectives `:577-582`; weekly breakdown `:583-646`; readings
    `:647-651`.
  - Revised Scheme `:190`, `:234-240`; superseded Scheme `B.Ed 4 Year board.txt:123-127`
    (agrees).
  - Rulings: `D-2026-0001`, `-0012`, `-0070`, `-0072`.
  - Reading checks run 2026-10-31: Crossref (7 DOIs), OpenAlex (7 W-IDs), Open Library
    (ISBNs 9780199407828 and 9780804786867; Qureshi's 36 works).
  - Per-row evidence: `specs/content/gicp-400/intake/evaluation.md`.
- **Bound to:** `specs/content/gicp-400/intake/manifest.json`, manifest digest
  `5dea74c64cc3680f3a3b0f4029afd0a2592d4417fa170061c83f7f40ee3c6e53`.
  - 55 inputs at commit `815d59fd`, recomputed with `manifestFor()`: 0 digest mismatches, digest
    reproduced.
  - Registers at read time: `specs/decisions/log.md` `e9598a98...`, `specs/gaps.md`
    `383dcc3b...`.
  - A change to any bound input voids this decision (Art. VII.8.5).
- **Blocked, by unit and section:**
  - the `## Week schedule` table and the boundaries of Units 1-7 (`G-2026-186`);
  - the `## Reading list` and every `**Mapped readings**` line (`G-2026-187`, `G-2026-188`,
    repairs 1-2), in particular Unit 2 `qureshi-struggle`, Unit 3 `:201`, Unit 6 U6-05;
  - the catalog record (`G-2026-185`);
  - any duties-of-citizens addition (`G-2026-189`).

  The spec cannot move to `status: approved` until these are ruled and repaired and a fresh
  intake runs on a new manifest.
- **Limits:**
  - The spec stays `status: draft`.
  - Not settled here:
    - the Week 16 course-review question `D-2026-0052` left open;
    - the U3-06 comparator, which the spec reads as 1956 against 1962 while the guide's
      "Comparative overview" names none;
    - the Week 9 look-back framing.
  - Advisories:
    - the GPKS-402 overlap (`:14`) is not a Scheme/guide conflict;
    - Open Library's record for ISBN 9780199407828 carries no "3rd ed." statement;
    - the Unit 1 summative item says "explain how" while claiming Analyze.
  - Certifies no content, qualifies no reviewer, authorises no publication (Art. VII.8.4;
    `D-2026-0014` does not cover Semester 3).

---

## D-2026-0079 - GISS-401 intake: identity (proposed entry), coverage, outcomes, blueprint, structure and decision residue approved; partition, catalog entry and readings scope escalated; readings fails on two determined repairs

- **Status:** confirmed (owner, 2026-11-02, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-02):** the owner approves the spec and accepts every escalated item as drafted, including its reliance on `D-2026-0053` item 2 (author-selected open-access readings and the open-access floor) for Semester 3. The proposed catalog entry is approved as written (default `bilingual: true`); it is added to `catalog/courses.json` only once review evidence binds each course's own catalog entry, so adding a course does not re-open reviewed units. Determined repairs applied before approval: Unit 1 now maps `bhat-2019-education` (Crossref/OpenAlex-verified open access, already in the spec) for topic 1.1, so the declared open-access floor holds in every unit; the Maududi row gives the 1980 Kazi edition its own ISBN (9780686184799).
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GISS-401 Islamic Studies, `specs/content/giss-401/content-spec.md` (status: draft) at
  commit `815d59fd` (bundle committed in `d7aabb98`). Settles identity for the spec's proposed
  catalog values only, and coverage, outcomes, blueprint, structure and decision residue for all
  seven units. Does not settle partition, the catalog entry, or readings.
- **Decided by:** agent:evaluator, 2026-10-31 (fresh session; did not draft the spec or the
  initials correction `cbbb61a6`)
- **Decision:**
  1. **identity - approved for the proposed entry.** GISS-401, "Islamic Studies", 2 (2-0),
     General Education, Semester 3: guide `3rd 2026.txt:397-398` ("GISS – 401", credit hours 2,
     3rd), revised Scheme `B.Ed 4 Year 2026 revised after board.txt:218-226`, superseded board
     Scheme `B.Ed 4 Year board.txt:112-113` agree; the guide's "2" and the Scheme's "2 (2-0)" are
     one total. No Article II.3 conflict. The course is **not** in `catalog/courses.json`
     (`:109-113`, Semester 3 `"courses": []`), so the catalog leg is unverified and escalated
     (`G-2026-196`); `title_ur` is not guide-given and is not approved.
  2. **coverage - approved at row level.** The guide's 43 teaching bullets for Weeks 1-15
     (`:409-466`) map to the 43 checklist rows exactly once each, in the guide's words (typo
     "Sate" read as "State"); every row's line and week reference resolves; no row adds a
     sub-topic. Week 16 review lines (`:468-469`) are not teaching sub-topics.
  3. **outcomes - approved.** The five objectives (`:402-406`) are reproduced verbatim; all 13
     SLOs are built from guide-week bullets and trace to a stated objective; every objective is
     reached. `D-2026-0053` item 4 is not relied on.
  4. **blueprint - approved.** Unit-end 10/10/5 bank, Bloom bands, per-topic minimums, ERQ
     arithmetic (5 in every unit), summative Analyze-or-higher and 60/40 are consistent with
     `specs/content/style-guide.md`; Units 2 and 6 (three topics) state 9 formative items per
     the confirmed `D-2026-0072` (`content-spec.md:125`, `:313`); one- and two-topic units keep
     5-8, within the per-topic floor.
  5. **structure - approved.** Front matter valid against
     `contracts/content-spec-frontmatter.schema.json`; every required section and per-unit block
     present; Topic lists are total, disjoint partitions of the checklists; figure plans agree
     with the Topic lists, >= 2 per topic and a concept-map, flowchart or timeline per unit.
  6. **decision-residue - approved.** Whole spec searched for `D-2026-0001`, `D-2026-0003`,
     `D-2026-0012`, `D-2026-0070`, `D-2026-0072`: no superseded design survives. The spec's
     reliance on `D-2026-0053` items 1-2 (Semester 2 scope) is not residue; it is escalated
     under `G-2026-195` and `G-2026-197`.
- **Not approved:**
  - **partition - escalated, `G-2026-195`.** The guide gives sixteen titled weeks and no unit
    headings; the seven-unit grouping (Weeks 1-2 / 3-5 / 6-7 / 8-9 / 10-11 / 12-14 / 15, Week 16
    review) is the drafter's. `D-2026-0070` item 1 permits it but confirms no grouping.
  - **readings - escalated (`G-2026-197`) and two determined repairs.** All four guide entries
    and all six author-selected works resolve to real works (Crossref and OpenAlex, 2026-10-31).
    The author-selected table and the open-access floor rest on `D-2026-0053` item 2, scoped to
    Semester 2. Repairs: (a) Unit 1 maps no registry-identified open-access source
    (`content-spec.md:105`; the `quran-translation` row `:39` names no registry, so
    `scripts/check-source-floor.mjs:40-41,75-76` would not count it), so the spec's own floor
    would fail at G2; (b) the Maududi row (`:42`) pairs "Kazi, 1980" with ISBN 9780933511798,
    which Open Library gives as the 1992 Kazi edition (1980: ISBN 9780686184799).
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/3rd 2026.txt` `:389-474` (checked
  against `3rd 2026.docx`): header `:397-398`, objectives `:402-406`, weekly breakdown
  `:407-469`, readings `:470-474`. Revised Scheme `:190-230`. Confirmed `D-2026-0001`,
  `D-2026-0003`, `D-2026-0012`, `D-2026-0070`, `D-2026-0072`; `D-2026-0053` (scope noted).
  Deterministic checks at `d7aabb98`: validate:content, depth-gate, pipeline-gate, figures,
  no-em-dash, concept-graph, bloom-bands, source-floor, licence, docs-sync, content-status,
  map-sources, add-course exit 0 (depth-gate and source-floor vacuous: no authored unit);
  no-answer-keys exit 1 on `specs/content/efpg-401/content-spec.md` only, unrelated. Per-criterion
  evidence in `specs/content/giss-401/intake/evaluation.md`.
- **Bound to:** `specs/content/giss-401/intake/manifest.json`, manifest digest
  `b9864872f40f36d345d3f697c489039f20dd7b1df0644a4239b2e44fafe44fe6` (55 inputs at commit
  `815d59fd`; recomputed with `manifestFor()`, 0 digest mismatches, no extra or missing path,
  digest reproduced; registers `specs/decisions/log.md` `e9598a98...` and `specs/gaps.md`
  `383dcc3b...` matched at read time). The bundle includes the `cbbb61a6` initials correction,
  an ancestor of `815d59fd`; it is not stale. A change to any bound input voids this decision
  (Art. VII.8.5).
- **Blocked, by unit and section:** the `## Week schedule` and the unit boundaries of Units 1-7
  (`G-2026-195`); the `## Reading list` and every unit's `**Mapped readings**` line
  (`G-2026-197` and the two repairs, Unit 1 most directly); the catalog entry (`G-2026-196`).
- **Limits:** the spec stays `status: draft` and may not move to `approved` on confirmation of
  this entry: the readings repairs change `content-spec.md`, which voids it, and a fresh bundle
  and intake are needed after the owner rules. Does not add the course to the catalog, settle
  `title_ur` or the GETH-401 alternative, or rule on Week 16. The drafter's request that a
  qualified scholar of Islamic Studies review statements of belief, ritual and law at G3
  (`content-spec.md:404`) is noted for the owner and not decided; this evaluator qualifies no
  reviewer. Advisories: record the verified attribution of *Islami Nazriya-e-Hayat* (Khurshid
  Ahmad, University of Karachi, 1st ed. 1960); give each author-selected row its own
  verification date; the Sutomo and Abdel Salam publisher copies return HTTP 403 to this host;
  Unit 7's 25-40 reading-minute band is tight. Certifies no content, qualifies no reviewer,
  authorises no publication (Art. VII.8.4).

---

## D-2026-0080 - GUHQ-301 intake: identity values, unit partition, coverage, outcomes, structure and most of the blueprint approved; topic partition, Unit 2 formative count, readings, catalog entry and decision residue escalated

- **Status:** confirmed (owner, 2026-11-02, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-02):** the owner approves the spec and accepts every escalated item as drafted, including its reliance on `D-2026-0053` item 2 (author-selected open-access readings and the open-access floor) for Semester 3. The proposed catalog entry is approved as written (default `bilingual: true`); it is added to `catalog/courses.json` only once review evidence binds each course's own catalog entry, so adding a course does not re-open reviewed units.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GUHQ-301 Fehm-e-Quran - I. Settles only items 1-7 below. Does not settle the topic
  partition, the Unit 2 formative count, the reading list, the catalog entry or the residue items
  in `G-2026-205` to `G-2026-209`.
- **Decided by:** agent:evaluator, 2026-10-31
- **Decision:**
  1. **identity: values approved; the catalog entry is escalated.** The proposed entry GUHQ-301,
     "Fehm-e-Quran - I", 1 (0-1), General Education, Semester 3 (`content-spec.md:14`) matches the
     resolved `G-2026-04` and the Scheme's Semester III row. The guide's `GUHQ- 401`, `03 (0-1)` and
     `2nd` were already adjudicated by `G-2026-04` and are not re-opened. `catalog/courses.json`
     has no GUHQ-301 entry, so the catalog-side check cannot pass (`G-2026-205`).
  2. **partition (unit level): approved.** There are seven units, one per numbered guide unit, in
     the guide's order and weeks (1-2, 3-6, 7-8, 9-11, 12-13, 14, 15-16).
     - **Within-guide slip, resolved:** guide Unit 07 repeats Unit 06's heading. No second
       document is in conflict. Unit 7 is titled "Integrated Practice and Application", wording
       taken from its own items 7.1 and 7.6. The owner may substitute another heading.
     - The topic partition inside each unit is **not** approved (`G-2026-206`).
  3. **coverage: approved.**
     - 47 checklist rows reproduce every guide schedule item once: `:138-140`, `:143-145`,
       `:149-151`, `:154-156`, `:158-160`, `:162-164`, `:168-170`, `:172-174`, `:178-180`,
       `:182-184`, `:187-189`, `:193-195`, `:197-199`, `:204-207`, `:211-213` and `:217`.
     - The spec adds no sub-topic the guide lacks.
     - Items 7.4 "Revision of entire course" and 7.5 "Final assessment / presentation"
       (`:215-216`) are a course activity and an assessment event, not concepts. They carry no
       row, consistent with EFMP-303's review week (`D-2026-0059`, `D-2026-0063`).
  4. **outcomes: approved.** The four guide outcomes (`:130-133`) are quoted verbatim. All 13 SLOs
     trace to them through their own units' guide items. SLO 6-1 traces through item 6.4 (`:207`)
     and the description (`:127`).
  5. **blueprint: approved for Units 1, 3, 4, 5, 6 and 7.**
     - Unit-end banks are 10/10/5 with the style guide's bands.
     - Per-topic minimums fit, and ERQ distributions sum to 5.
     - Formative lines admit the per-topic floor of 3; Unit 4 applies `D-2026-0072`.
     - Each topic plans 2-3 figures, and each unit has a schematic.
     - Each unit has an Analyze-or-higher summative item.
     - **Unit 2 is not approved.** Its summative line names an "Apply-or-higher" item
       (`content-spec.md:124`) against `style-guide.md:228` (author repair). Its 12-item formative
       line is escalated (`G-2026-207`).
  6. **structure: approved.**
     - Front matter validates against `contracts/content-spec-frontmatter.schema.json`.
     - All per-unit blocks are present.
     - Topic lists partition the checklists totally and disjointly.
     - Depth-budget counts match the tables.
     - Figure IDs are unique.
     - The deterministic checks exit 0, except `check:no-answer-keys` (exit 1). Its single
       finding is in `specs/content/efpg-401/content-spec.md`, outside this bundle.
     - Absent `**Worked-examples plan**`, `**International best-practice notes**` and
       `## Course review plan` are recommendations only: the bound style guide does not require
       them (`D-2026-0043`(d) precedent).
  7. **readings and decision-residue are not approved** (`G-2026-206`, `G-2026-207`,
     `G-2026-208`, `G-2026-209`).
     - The two DOI-bearing author-selected rows resolve on Crossref and OpenAlex as cited:
       `10.63317/5ca39mfekwbt` (`W48549471`) and `10.6007/ijarbss/v12-i6/13322`
       (`W4283369090`).
- **Basis:**
  - Guide: `Scheme-and-Course-guides/extracted-text/3rd 2026.txt:119-224`. Identity `:123-125`,
    description `:127`, outcomes `:128-133`, schedule `:134-217`, readings `:218-224`.
  - Scheme: `Scheme-and-Course-guides/extracted-text/B.Ed 4 Year 2026 revised after board.txt:281-289`.
  - Identity: `specs/gaps.md` `G-2026-04` (resolved).
  - Style guide: `specs/content/style-guide.md:227-250`, `:513-514`.
  - Why the guide determines this: each approved item rests on the guide's own numbered units and
    schedule lines, or on an already-resolved ruling. No item depends on a judgement between two
    documents.
- **Bound to:** `specs/content/guhq-301/intake/manifest.json`, manifest digest
  `a8e5ba491740d3e89c23d4dc8080f0178047f6634607dd08f88c000ce1d15896`.
  - 55 inputs, recomputed with `manifestFor()`, 0 mismatches.
  - Registers matched at read time.
  - Any change to a bound input voids this entry.
  - Record: `specs/content/guhq-301/intake/evaluation.md`.
- **Limits:**
  - **Still blocked:**
    - the catalog entry (`G-2026-205`);
    - every unit's `### Topic list` and the `## Week schedule` topic column, Units 1-7
      (`G-2026-206`);
    - the Unit 2 formative line (`G-2026-207`);
    - the whole `## Reading list` and the readings criterion for every unit (`G-2026-208`,
      `G-2026-209`).
  - **Author repair outstanding:** the Unit 2 summative line.
  - The spec may not move to `status: approved` until these are ruled and repaired and a fresh
    intake runs on a newly prepared manifest.
  - Certifies no content, qualifies no reviewer (including the scholar review drafting note 7
    asks for), and authorises no publication.

---

## D-2026-0081 - Backfill raster illustrations, hold G3 until placed, and keep sacred figures out of every image

- **Status:** confirmed
- **Gate:** G3 (English review and owner sign-off desk); figure planning (ADR-0029 point 5)
- **Scope:** every unit whose G3 is not done; first seen on GISS-401 Unit 1
- **Decided by:** curriculum owner, 2026-11-09 (board-direct, relayed through Claude Code), after
  the G3 desk offered GISS-401 Unit 1 as "Suggested: Certify" with no raster images
- **Decision:**
  1. **Backfill.** A unit authored before the author-unit skill planned raster images
     (`c74f8afb3`, 2026-11-03) gets them now: a `unit-NN.banner.md` banner row and, where a
     picture teaches, one classroom scene per topic, planned by Claude and produced by the
     crew's `illustrate` job. Certified units are left alone.
  2. **Hold, do not certify.** A unit with no banner sidecar, or with an illustration row not yet
     placed, is neither reviewed by the crew nor offered on the desk. Once its images are placed,
     a `pass` whose unit files changed after the review gets a fresh review before sign-off.
  3. **Religious courses get illustrations, with limits, and the limits apply to every course.**
     Classroom and school scenes only; no prophet, companion, angel or other sacred person, and no
     scripture or calligraphy. Each image is inspected for cultural accuracy before `placed`.
- **Basis:** owner answers 2026-11-09 ("Yes, with limits"; "Hold until illustrated"); ADR-0029
  point 5 (one banner per unit index).
- **Limits:** Certifies no content, qualifies no reviewer and authorises no publication
  (Art. VII.8). Changes no approved content-spec; the backfilled images are additions the spec's
  schematic figure plan does not forbid.

---

## D-2026-0082 - Automate Google Flow from the owner's PC for course teaser Shorts

- **Status:** confirmed
- **Gate:** none (Feature 029 Study Studio media; not video-studio)
- **Scope:** course and licence-track teaser Shorts on the textbook.com.pk YouTube channel; later per-unit teasers
- **Decided by:** curriculum owner, 2026-11-10 (board-direct, relayed through Claude Code), when planning teaser Shorts
- **Decision:**
  1. **Flow is automated, on the owner's Windows PC only.** The community `gflow-cli` MCP server
     (MIT) drives the owner's own Google Flow Pro session in real Chrome. Its daemon is reached
     from the server over an SSH reverse tunnel bound to localhost. Nothing runs in CI or the crew.
     The video-studio rule against automating subscription sites still binds video-studio; this
     ruling covers only the Feature 029 teaser pipeline.
  2. **Narration is spoken by Veo, generated separately per language** (EN and UR), about 45 s
     from five 8-second clips plus an end card.
  3. **First batch:** one promotional teaser per course (17) and one for the teacher licence
     track, in EN and UR (36 Shorts). Per-unit teasers follow on the same pipeline.
  4. **Spending guard:** owner approves every script batch before credits are spent; at most two
     retakes per shot; uploads go private first and turn public only after the owner's spot-check.
- **Basis:** owner answers 2026-11-10 ("My Windows PC", "Veo narration per language", "~45 s",
  "one promotional teaser for each course and one for Teacher license track in the beginning").
- **Limits:** Certifies no content, qualifies no reviewer and authorises no publication beyond the
  owner's own spot-check (Art. VII.8). Account risk from automating Flow is the owner's, per the
  gflow-cli disclaimer. An ADR is suggested, not adopted.

## D-2026-0083 - Course teaser Shorts are Urdu-only for now

- **Status:** confirmed
- **Gate:** none (Feature 029 Study Studio media; amends D-2026-0082)
- **Ruling:** Plan, generate and upload only the Urdu (`ur`) teaser for each course and the
  licence track. The first batch is 18 Shorts, not 36, about 1,800 Flow credits plus retakes. A
  teaser script's `en` locale becomes optional; existing English lines may stay but no new English
  narration is written, and no English teaser playlist is needed. English can be reopened later
  with the same pipeline.
- **Basis:** owner, 2026-11-17: "i have decided to make urdu teasers only for now".
- **Limits:** Certifies no content and authorises no publication beyond the owner's spot-check.

## D-2026-0084 - Teaser pace, follow overlay and cross-posting

- **Status:** confirmed
- **Gate:** none (Feature 029 Study Studio media; amends D-2026-0082)
- **Ruling:** Teasers use the fast cut by default (dead air cut, voice 12% faster, hard cuts, a
  ducked beat, a 3 s end card; about 35 s). Every render carries a periodic, platform-aware
  subscribe/follow reminder made of text and generic drawn icons only (no platform logos), shown
  three times over the shots. Descriptions are search- and AI-ready and built only from the
  approved script, titles and keywords, with a subscribe link. After the YouTube Short is public,
  the same teaser is cross-posted to TikTok (inbox draft until TikTok audits the app), Instagram
  Reels, Facebook Page Reels and LinkedIn through each platform's free official API; tokens stay
  in `~/.config/textbook-social/`, never in git.
- **Basis:** owner, 2026-11-17: "it feels slow and lame, add some energy and speed", "use fast",
  and "add proper Description optimized for SEO and AI, CTA to subscribe the channel ... upload
  shorts to other platforms like tiktok, instagram"; overlay answer: "CTA layer on top of video,
  periodically appearing reminding to take action, Text+icons only. should be platform aware".
- **Limits:** Certifies no content. Cross-posting only follows the owner's YouTube approval.

## D-2026-0085 - gflow and Codex join agy as raster illustration producers

- **Status:** confirmed
- **Gate:** none (ADR-0029 raster illustrations; amends D-2026-0082 point 1 for illustrations only)
- **Scope:** `Kind: illustration` rows produced by `scripts/generate-illustration.mjs`, in crew `illustrate` jobs and manual runs
- **Decided by:** curriculum owner, 2026-11-18 (board-direct, relayed through Claude Code), after agy's image quota left about 158 rows waiting
- **Decision:**
  1. **Three producers, tried in order:** agy (Gemini, `gemini-3.1-flash-image`), then gflow
     (Nano Banana 2.1 through Google Flow on the owner's Windows PC), then Codex (its built-in
     `image_gen`). The script records a producer whose quota runs out and moves the same row to
     the next one; the crew holds `illustrate` jobs only when every producer is out.
  2. **The crew may call gflow for illustrations, while the tunnel is up.** This amends
     D-2026-0082 point 1 ("Nothing runs in CI or the crew") for illustrations only. gflow is
     reached only through `generate-illustration.mjs` over the existing SSH tunnel (18800 MCP,
     18801 file server); when the owner's PC is off, gflow is skipped. Teaser rules are unchanged.
  3. **One illustrate job at a time,** with automatic fallback (no parallel producers for now).
  4. Every image keeps the shared house-style brief and is inspected before it is placed
     (ADR-0029 point 3). Each image's producer and model are printed on its log line for provenance.
- **Basis:** owner answers 2026-11-18: "Fallback", "Crew, when tunnel up", "agy, gflow, Codex".
- **Limits:** Certifies no content and changes no review rule. Account risk from automating Flow
  stays the owner's, per the gflow-cli disclaimer. opencode is not a producer (its models cannot
  output images). Documented as ADR-0036, which amends ADR-0029 points 1 and 4.

---

## D-2026-0086 - GCCE-400 intake: identity values, unit partition, coverage, outcomes, structure and most of the blueprint approved; topic partition, calendar, weighting, U4-07, Unit 7 formative count, readings and catalog entry escalated

- **Status:** confirmed (owner, 2026-11-18, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-18):** the owner approves the spec and rules every escalated item under `D-2026-0093`; the determined author repairs listed in the evaluation record were applied before the status change.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GCCE-400 Civics and Community Engagement, `specs/content/gcce-400/content-spec.md` as
  bound below. Settles only items 1-6. Settles nothing under `G-2026-211` to `G-2026-218`.
- **Decided by:** agent:evaluator, 2026-11-18
- **Decision:**
  1. **identity: values approved; the catalog entry is escalated.** Guide (`4TH SEMESTER.txt:104-106`)
     and Scheme (Semester IV row 1, `B.Ed 4 Year 2026 revised after board.txt:309-319`) agree:
     GCCE-400, "Civics and Community Engagement", 2 (1-1), General Education, Semester 4. The
     spec's proposed entry (`content-spec.md:14`) matches. No catalog entry exists (`G-2026-211`).
  2. **partition (unit level): approved.** Seven units, one per guide unit, in the guide's order
     and weeks (1-3, 4-5, 6-7, 8-9, 10, 11, 12). The topic partition (`G-2026-215`) and Weeks
     13-16 (`G-2026-216`) are not approved.
  3. **coverage: approved for the 34 guide rows.** Every schedule item (`:118-169`) appears once;
     the optional practical activities (`:170-176`) are routed to `## Practical work plan`. The
     derived row U4-07 is not approved (`G-2026-213`).
  4. **outcomes: approved,** except the school-community clause of SLO 4-2, which follows U4-07.
     The three guide outcomes (`:112-114`) are quoted verbatim and every SLO traces to them.
  5. **blueprint: approved** for Bloom bands, 10/10/5 banks, per-topic minimums, ERQ sums,
     Analyze-or-higher summatives, figure density and the formative lines of Units 1-6 (Units 1,
     5, 6 apply `D-2026-0072`). Not approved: the Unit 7 formative line (`G-2026-214`) and the
     "Weighting: 60/40 default" clause in every unit (`G-2026-217`).
  6. **structure: approved.** Front matter validates against
     `contracts/content-spec-frontmatter.schema.json`; all per-unit blocks are present; topic
     lists partition the checklists; depth-budget counts match; figure IDs are unique and
     contiguous; all 14 `CONTENT_GATES` exit 0 (`check:content-status` after regenerating its
     gitignored input).
  7. **readings and decision-residue are not approved** (`G-2026-212` to `G-2026-215`,
     `G-2026-218`). The five DOI-bearing author-selected rows resolve on Crossref as cited.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:101-192` (identity
  `:104-106`, outcomes `:110-114`, schedule `:115-169`, practical `:170-176`, readings `:177-185`,
  assessment `:187-192`); Scheme `:309-319`; `specs/content/style-guide.md:226-250`, `:303-305`,
  `:513-514`. Each approved item rests on the guide's own units and schedule lines, or on the
  agreement of guide and Scheme. No item depends on a judgement between two documents.
- **Bound to:** `specs/content/gcce-400/intake/manifest.json`, manifest digest
  `73a59c967d0d61c11eaecd1c6877ef6c4dc81fe38081d73f03fe81cd2c362aa0` (56 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input
  voids this entry. Record: `specs/content/gcce-400/intake/evaluation.md`.
- **Limits:**
  - **Still blocked:** the catalog entry (`G-2026-211`); the Author-selected table and the
    open-access floor (`G-2026-212`); U4-07 (`G-2026-213`); the Unit 7 formative line
    (`G-2026-214`); every `### Topic list` and the `## Week schedule` topic column (`G-2026-215`);
    Weeks 13-16 (`G-2026-216`); the weighting clause and the assessment-criteria line
    (`G-2026-217`); the Guide-listed table (`G-2026-218`).
  - **Author repairs outstanding:** `content-spec.md:12` and drafting note 1 wrongly say the guide
    has no title, code or credit line (it has, `:104-106`); `:26` wrongly says the guide gives no
    weighting (it gives 10/10/30/50 marks).
  - The spec may not move to `status: approved` until these are ruled and repaired and a fresh
    intake runs on a newly prepared manifest. Certifies no content, qualifies no reviewer and
    authorises no publication.

---

## D-2026-0087 - GENT-401 intake: code, title, coverage, outcomes, guide-listed readings, blueprint and structure approved; credit hours, partition, U2-03, author-selected readings and catalog entry escalated

- **Status:** confirmed (owner, 2026-11-18, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-18):** the owner approves the spec and rules every escalated item under `D-2026-0093`; the determined author repairs listed in the evaluation record were applied before the status change.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GENT-401 Entrepreneurship, `specs/content/gent-401/content-spec.md` as bound below.
  Settles only items 1-6. Settles nothing under `G-2026-211` to `G-2026-213`, `G-2026-219` or
  `G-2026-220`.
- **Decided by:** agent:evaluator, 2026-11-18
- **Decision:**
  1. **identity: code and title approved.** Guide (`4TH SEMESTER.txt:311-312`) and Scheme
     (Semester IV row 2, `B.Ed 4 Year 2026 revised after board.txt:321-331`) agree on GENT-401,
     "Entrepreneurship", General Education, Semester 4. Credit hours conflict (guide 03, Scheme
     2 (2-0)) and are escalated (`G-2026-219`); the catalog entry is escalated (`G-2026-211`).
  2. **partition: not approved** (`G-2026-220`), because the guide is a bare week table. Within
     it, the exclusion of Week 8 (mid-term) and Week 16 (final project, routed to
     `## Course project`) from the checklist is approved.
  3. **coverage: approved for the 41 guide rows** (`:327-387`), each once. U2-03 is not approved
     (`G-2026-213`).
  4. **outcomes: approved.** The eight guide outcomes (`:318-325`) are quoted verbatim; every SLO
     traces to them and all eight are reached.
  5. **readings (guide-listed): approved.** The three guide links (`:406-408`) were downloaded and
     identified as Mellor et al. 2009, Scott 2017 (EFMD) and Butler (IEA; AELSO 2023 reprint,
     ISBN 978-0-255-36794-3), matching the spec's rows. The author-selected basis is escalated
     (`G-2026-212`).
  6. **blueprint and structure: approved** for the partition as drafted. Two-topic units keep
     "5-8"; every summative has an Analyze-or-higher item; banks 10/10/5; figure density met; the
     60/40 default applies because the guide gives no weighting. Front matter validates, all
     per-unit blocks are present, partitions and counts replay clean, and all 14 `CONTENT_GATES`
     exit 0.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:304-408` (identity
  `:311-312`, outcomes `:316-325`, schedule `:326-391`, strategies `:392-404`, books `:405-408`);
  Scheme `:321-331`; `specs/content/style-guide.md:226-250`. Each approved item rests on the
  guide's own lines or on guide/Scheme agreement.
- **Bound to:** `specs/content/gent-401/intake/manifest.json`, manifest digest
  `1bf77bceb60eb22bc988c301011979981ba406240a96dd24871f4396115ac287` (56 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input
  voids this entry. Record: `specs/content/gent-401/intake/evaluation.md`.
- **Limits:** still blocked: the catalog entry (`G-2026-211`); the Author-selected table and
  open-access floor (`G-2026-212`); U2-03 (`G-2026-213`); the credit value and depth budgets
  (`G-2026-219`); the unit grouping and topic lists (`G-2026-220`). Criteria 3, 4 and 6 are
  approved for the partition as drafted and re-open if `G-2026-220` changes it. The spec may not
  move to `status: approved` until these are ruled and a fresh intake runs on a newly prepared
  manifest. Certifies no content, qualifies no reviewer and authorises no publication.

---

## D-2026-0088 - EFMP-408 intake: identity, guide coverage, outcomes, structure and most of the blueprint approved; partition, Topic 6.4, four-topic formative counts and readings escalated

- **Status:** confirmed (owner, 2026-11-18, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-18):** the owner approves the spec and rules every escalated item under `D-2026-0093`; the determined author repairs listed in the evaluation record were applied before the status change. Topic 6.4 rests on the owner decision of 2026-09-13, now recorded as `D-2026-0093` item 6.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-408 Educational Assessment and Evaluation, `specs/content/efmp-408/content-spec.md`
  as bound below. Settles only items 1-5. Settles nothing under `G-2026-212`, `G-2026-214`,
  `G-2026-221`, `G-2026-222` or `G-2026-223`.
- **Decided by:** agent:evaluator, 2026-11-18
- **Decision:**
  1. **identity: approved.** Guide (`4TH SEMESTER.txt:200-202`), Scheme (Semester IV row 3,
     `B.Ed 4 Year 2026 revised after board.txt:333-343`) and the existing `catalog/courses.json`
     entry agree: EFMP-408, "Educational Assessment and Evaluation", 3 (3-0), Major: Professional,
     Semester 4.
  2. **partition: not approved** (`G-2026-222`); the guide is a bare week table. Within it, Weeks
     8 and 16 (review and examination) carrying no row is approved.
  3. **coverage: approved for the guide's items** (`:217-277`), with pair-splits that add no
     sub-topic. Topic 6.4 (U6-10..12) is not approved (`G-2026-221`). One guide item (`:241`)
     needs its own row (author repair).
  4. **outcomes: approved,** except SLO 6-4 (Topic 6.4). The six guide outcomes (`:208-213`)
     are reproduced and every other SLO traces to them.
  5. **blueprint and structure: approved,** except the four-topic formative lines of Units 3 and
     6 (`G-2026-214`) and the Unit 1/2 ERQ distribution, which sums to 4 (author repair). Front
     matter validates, partitions and counts replay clean, all per-unit blocks are present, and
     all 14 `CONTENT_GATES` exit 0.
  6. **readings and decision-residue are not approved** (`G-2026-212`, `G-2026-221` to
     `G-2026-223`). Of the guide's four links (`:299-302`), only `:299` identifies a work
     (Scheerens, Glas and Thomas, verified from the file's title page).
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:194-302`; Scheme
  `:333-343`; `catalog/courses.json` Semester 4; `specs/content/style-guide.md:226-250`,
  `:508-515`. Each approved item rests on the guide's own lines or on guide/Scheme/catalog
  agreement.
- **Bound to:** `specs/content/efmp-408/intake/manifest.json`, manifest digest
  `b7cedb683c20f7cc11df7ffce8c585092dce5d008c7d0e7565fda66c3052b1be` (56 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input
  voids this entry. Record: `specs/content/efmp-408/intake/evaluation.md`.
- **Limits:** still blocked: the open-access floor and author-selected rows (`G-2026-212`); the
  Unit 3 and 6 formative lines (`G-2026-214`); Topic 6.4 and SLO 6-4 (`G-2026-221`); the unit
  grouping and topic lists (`G-2026-222`); the Guide-listed table (`G-2026-223`). Author repairs
  outstanding: a row for `:241`; five ERQs in Units 1 and 2. Criteria 3, 4 and 5 are approved for
  the partition as drafted. The spec may not move to `status: approved` until these are ruled
  and repaired and a fresh intake runs on a newly prepared manifest. Certifies no content,
  qualifies no reviewer and authorises no publication.

---

## D-2026-0089 - EFMP-409 intake: identity values, unit partition, guide coverage, outcomes, structure and most of the blueprint approved; topic partition, three derived rows, two rewordings, Unit 3 formative count, readings and catalog entry escalated; Unit 4 summative fails

- **Status:** confirmed (owner, 2026-11-18, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-18):** the owner approves the spec and rules every escalated item under `D-2026-0093`; the determined author repairs listed in the evaluation record were applied before the status change.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFMP-409 Foundations of Education, `specs/content/efmp-409/content-spec.md` as bound
  below. Settles only items 1-5. Settles nothing under `G-2026-211` to `G-2026-214` or
  `G-2026-224` to `G-2026-226`.
- **Decided by:** agent:evaluator, 2026-11-18
- **Decision:**
  1. **identity: values approved; catalog entry escalated.** Guide (`4TH SEMESTER.txt:412-420`)
     and Scheme (Semester IV row 4, `B.Ed 4 Year 2026 revised after board.txt:345-355`) agree:
     EFMP-409, "Foundations of Education", 3 (3-0), Major: Professional, Semester 4. No catalog
     entry exists (`G-2026-211`).
  2. **partition (unit level): approved.** Five units, one per guide unit (`:434-510`), in order.
     The topic partition and week reading are not approved (`G-2026-224`).
  3. **coverage: approved for the 48 guide items,** each once. Not approved: derived rows U2-04,
     U3-11, U3-19 (`G-2026-213`) and the reworded rows U4-06 and U5-06 (`G-2026-225`).
  4. **outcomes: approved,** except the SLO 3-2 and 3-3 clauses that name the derived rows. The
     five guide outcomes (`:426-430`) are quoted verbatim.
  5. **blueprint and structure: approved,** except Unit 3's 18-item formative line
     (`G-2026-214`) and **Unit 4's summative, which names an Apply item against
     `style-guide.md:228` (author repair)**. Front matter validates, partitions and counts replay
     clean, all per-unit blocks are present, all 14 `CONTENT_GATES` exit 0, and the Unit 2-4
     figure plans respect `D-2026-0081` item 3.
  6. **readings and decision-residue are not approved** (`G-2026-212` to `G-2026-214`,
     `G-2026-224` to `G-2026-226`).
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:410-538` and the
  source `4TH SEMESTER.docx` (list grouping read directly); Scheme `:345-355`;
  `specs/content/style-guide.md:226-250`. Each approved item rests on the guide's own units and
  items or on guide/Scheme agreement.
- **Bound to:** `specs/content/efmp-409/intake/manifest.json`, manifest digest
  `105abe48bc08dc9cc0567fd93e2672c74e2427ee08acd98d0392c8339f994038` (56 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input
  voids this entry. Record: `specs/content/efmp-409/intake/evaluation.md`.
- **Limits:** still blocked: the catalog entry (`G-2026-211`); open-access floor and
  author-selected rows (`G-2026-212`); U2-04, U3-11, U3-19 (`G-2026-213`); the Unit 3 formative
  line (`G-2026-214`); topic lists and week column (`G-2026-224`); U4-06 and U5-06
  (`G-2026-225`); the Guide-listed table (`G-2026-226`). Author repairs outstanding: Unit 4
  summative to Analyze-or-higher; Scheme department "CD&I" (`:10`). The spec may not move to
  `status: approved` until these are ruled and repaired and a fresh intake runs on a newly
  prepared manifest. Certifies no content, qualifies no reviewer (including the scholar review
  drafting note 8 asks for) and authorises no publication.

---

## D-2026-0090 - EFPC-411 intake: title and credit hours, coverage, outcomes, guide weighting, structure and most of the blueprint approved; course code, partition, four-topic formative counts, readings and catalog entry escalated

- **Status:** confirmed (owner, 2026-11-18, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-18):** the owner approves the spec and rules every escalated item under `D-2026-0093`; the determined author repairs listed in the evaluation record were applied before the status change.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** EFPC-411 School Observation, `specs/content/efpc-411/content-spec.md` as bound below.
  Settles only items 1-5. Settles nothing under `G-2026-211`, `G-2026-212`, `G-2026-214` or
  `G-2026-227` to `G-2026-229`.
- **Decided by:** agent:evaluator, 2026-11-18
- **Decision:**
  1. **identity: title, credit hours and semester approved.** Guide (`4TH SEMESTER.txt:544-546`)
     and Scheme (`B.Ed 4 Year 2026 revised after board.txt:357-367`) agree on "School
     Observation", 2 (0-2), Major: Practical Course-I, Semester 4. The Scheme prints the code as
     "EFPC-4--"; the code is escalated (`G-2026-227`), as is the catalog entry (`G-2026-211`).
  2. **partition: not approved** (`G-2026-228`). Units 1 and 2 follow the guide's "Task - 01"
     (`:558`) and "UNIT # 02" (`:587`); the third unit (Weeks 9-12, unheaded) and Weeks 13-16 are
     not guide-determined.
  3. **coverage and outcomes: approved.** Every schedule line (`:561-691`) is reached; the six
     guide outcomes (`:551-556`) are reproduced verbatim and every SLO traces to them. Week 12's
     line references need correcting (author repair).
  4. **blueprint: approved,** including the guide's 20/40/20/20 weighting (`:707-712`), which the
     spec applies in place of the 60/40 default; except the "formative 12 items" line of each
     four-topic unit (`G-2026-214`).
  5. **structure: approved.** Front matter validates, partitions and counts replay clean, all
     per-unit blocks are present, all 14 `CONTENT_GATES` exit 0.
  6. **readings and decision-residue are not approved** (`G-2026-212`, `G-2026-214`,
     `G-2026-228`, `G-2026-229`). The guide's five linked HEC PDFs return HTTP 200.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:540-712`; Scheme
  `:357-367`; `specs/content/style-guide.md:226-250`. Each approved item rests on the guide's own
  lines or on guide/Scheme agreement.
- **Bound to:** `specs/content/efpc-411/intake/manifest.json`, manifest digest
  `f815db8e07144082c635576fb9230265aeb1051e6f85e4836de61d74e171d11e` (56 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input
  voids this entry. Record: `specs/content/efpc-411/intake/evaluation.md`.
- **Limits:** still blocked: the catalog entry (`G-2026-211`); open-access floor and
  author-selected row (`G-2026-212`); the formative lines (`G-2026-214`); the course code
  (`G-2026-227`); Unit 3, topic lists and Weeks 13-16 (`G-2026-228`); the Guide-listed table
  (`G-2026-229`). Author repair outstanding: Week 12 references (`:678` cited twice; `:679` and
  `:688-691` unnamed). The spec may not move to `status: approved` until these are ruled and
  repaired and a fresh intake runs on a newly prepared manifest. Certifies no content, qualifies
  no reviewer and authorises no publication; it does not assess the placement itself.

---

## D-2026-0091 - MFPG-402 intake: title and credit hours, unit and topic partition, coverage, outcomes, structure and most of the blueprint approved; course code, formative counts, readings, the "secondary level" question and catalog entry escalated

- **Status:** confirmed (owner, 2026-11-18, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-18):** the owner approves the spec and rules every escalated item under `D-2026-0093`; the determined author repairs listed in the evaluation record were applied before the status change. The course code is ruled EFPG-402 (`D-2026-0093` item 5); the spec moved to `specs/content/efpg-402/`.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** Teaching of Science (spec code MFPG-402), `specs/content/mfpg-402/content-spec.md` as
  bound below. Settles only items 1-5. Settles nothing under `G-2026-211`, `G-2026-212`,
  `G-2026-214` or `G-2026-230` to `G-2026-232`.
- **Decided by:** agent:evaluator, 2026-11-18
- **Decision:**
  1. **identity: title, credit hours and category approved.** Guide (`4TH SEMESTER.txt:719-722`)
     and Scheme (Semester IV row 7, `B.Ed 4 Year 2026 revised after board.txt:369-380`) agree on
     "Teaching of Science", 3 (3-0), pedagogy course. The code conflicts (guide EFPG-402, Scheme
     MFPG-402) and is escalated (`G-2026-230`), as is the catalog entry (`G-2026-211`).
  2. **partition: approved at unit and topic level.** Eight units in the guide's order and weeks
     (`:738-803`), each topic teaching guide section N.k, exactly as `D-2026-0070` item 1 requires.
  3. **coverage: approved.** All 43 numbered sections (`:740-803`) are reached; multi-item
     sections are split into rows without addition; practicum tasks (`:805-810`) are routed to
     `## Practicum plan`. U6-01's change of "secondary" to "school" is not approved
     (`G-2026-232`).
  4. **outcomes: approved.** The six guide objectives (`:729-735`) are quoted verbatim and every
     SLO traces to them.
  5. **blueprint and structure: approved,** except the formative line of every unit
     (`G-2026-214`). Summatives are Analyze-or-higher, banks 10/10/5 with consistent per-topic
     floors, figure density met; front matter validates, partitions and counts replay clean, all
     14 `CONTENT_GATES` exit 0.
  6. **readings and decision-residue are not approved** (`G-2026-212`, `G-2026-214`,
     `G-2026-231`). Das (`OL13678681W`), Yadav (`OL10226886W`) and the DOI-bearing rows resolve.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:714-833`; Scheme
  `:369-380`; `specs/decisions/log.md` `D-2026-0070` item 1; `specs/content/style-guide.md:226-250`.
  Each approved item rests on the guide's own numbered units and sections or on guide/Scheme
  agreement.
- **Bound to:** `specs/content/mfpg-402/intake/manifest.json`, manifest digest
  `3d274dd25268935425c2b73db77e856d4ad91d8080b56791994e9c7c07fe897b` (56 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input
  voids this entry. Record: `specs/content/mfpg-402/intake/evaluation.md`.
- **Limits:** still blocked: the catalog entry (`G-2026-211`); open-access floor and
  author-selected rows (`G-2026-212`); every formative line (`G-2026-214`); the course code
  (`G-2026-230`); the Guide-listed table (`G-2026-231`); the teaching level and U6-01
  (`G-2026-232`). The spec may not move to `status: approved` until these are ruled and a fresh
  intake runs on a newly prepared manifest. Certifies no content, qualifies no reviewer and
  authorises no publication.

---

## D-2026-0092 - GUHQ-400 intake: identity values (per G-2026-04), unit partition, coverage with the Week 9-10 duplicate resolved, outcomes, structure and most of the blueprint approved; topic partition, formative counts, readings and catalog entry escalated

- **Status:** confirmed (owner, 2026-11-18, board-direct session); spec moves to status: approved
- **Owner ruling (2026-11-18):** the owner approves the spec and rules every escalated item under `D-2026-0093`; the determined author repairs listed in the evaluation record were applied before the status change.
- **Gate:** G0 intake / G1 unit-spec
- **Scope:** GUHQ-400 Fehm-e-Quran - II, `specs/content/guhq-400/content-spec.md` as bound below.
  Settles only items 1-5. Settles nothing under `G-2026-211`, `G-2026-212`, `G-2026-214`,
  `G-2026-233` or `G-2026-234`.
- **Decided by:** agent:evaluator, 2026-11-18
- **Decision:**
  1. **identity: values approved; catalog entry escalated.** `G-2026-04` (resolved) rules GUHQ-400
     Fehm-e-Quran II, Semester IV, 1 (0-1); the Scheme row (`B.Ed 4 Year 2026 revised after
     board.txt:382-392`) agrees and so does the proposed entry (`content-spec.md:14`). The guide's
     `GUHQ- 402` and `03 (0-1)` (`4TH SEMESTER.txt:7`) are not re-opened. No catalog entry exists
     (`G-2026-211`).
  2. **partition (unit level): approved.** Four units, one per numbered guide unit, in the guide's
     order and weeks (1-6, 7-10, 11-14, 15-16). The topic partition is not approved
     (`G-2026-233`).
     - **Within-guide slip, resolved:** guide Weeks 9 and 10 are identical (`:53-54`, `:56-57`);
       no second document conflicts. Their two items are listed once (U2-05, U2-06). The owner may
       supply different Week 10 content.
  3. **coverage: approved.** Every guide item (`:20-83`) appears once; Week 16's review and final
     assessment (`:81-82`) carry no row, consistent with `D-2026-0059`, `D-2026-0063` and
     `D-2026-0080`.
  4. **outcomes: approved.** The three guide outcomes (`:13-15`) are quoted verbatim and every SLO
     traces to them.
  5. **blueprint and structure: approved,** except the Unit 1 (18) and Unit 3 (12) formative lines
     (`G-2026-214`). Summatives are Analyze-or-higher; banks 10/10/5 with fitting floors; figure
     density met; front matter validates, partitions and counts replay clean, all 14
     `CONTENT_GATES` exit 0.
  6. **readings and decision-residue are not approved** (`G-2026-212`, `G-2026-214`, `G-2026-233`,
     `G-2026-234`). The three new guide works (Badawi & Abdel Haleem `OL16977011W`, Ibn Kathir
     `OL10746660W`, Maududi `OL21232467W`) and both DOI-bearing rows resolve.
- **Basis:** guide `Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:1-99`; Scheme
  `:382-392`; `specs/gaps.md` `G-2026-04`; `specs/content/style-guide.md:226-250`. Each approved
  item rests on the guide's own units and schedule lines, a within-guide duplicate, or an
  already-resolved ruling.
- **Bound to:** `specs/content/guhq-400/intake/manifest.json`, manifest digest
  `d7f84adff4621978d33119d7cff3da6fe4fbe882a5f1ff191c0afe37d79be54c` (56 inputs, recomputed with
  `manifestFor()`, 0 mismatches; registers matched at read time). Any change to a bound input
  voids this entry. Record: `specs/content/guhq-400/intake/evaluation.md`.
- **Limits:** still blocked: the catalog entry (`G-2026-211`); open-access floor and
  author-selected rows (`G-2026-212`); the Unit 1 and 3 formative lines (`G-2026-214`); topic lists
  and week column (`G-2026-233`); the Guide-listed table (`G-2026-234`). Author repair
  outstanding: cite `G-2026-04` instead of presenting identity as open (`:12`, drafting note 1).
  The spec may not move to `status: approved` until these are ruled and repaired and a fresh
  intake runs on a newly prepared manifest. Certifies no content, qualifies no reviewer (including
  the scholar review drafting note 8 asks for) and authorises no publication.

## D-2026-0093 - Semester 4 intake: owner rulings on the G0/G1 escalations; standing rules for later semesters

- **Status:** confirmed
- **Gate:** G0 (course intake) and G1 (unit-spec)
- **Scope:** Semester 4 courses GCCE-400, GENT-401, EFMP-408, EFMP-409, EFPC-411, EFPG-402 (Scheme MFPG-402) and GUHQ-400; gaps `G-2026-211` to `G-2026-234` raised by `D-2026-0086` to `D-2026-0092`; items 2-4 and 8 are standing rules for every later intake
- **Decided by:** curriculum owner, 2026-11-18 (board-direct, relayed through Claude Code, answering structured questions with context and options)
- **Decision:**
  1. **Catalog entries (`G-2026-211`).** The six proposed entries are approved and inserted now in Scheme row order (GCCE-400, GENT-401, EFMP-409, EFPC-411, EFPG-402, GUHQ-400 beside EFMP-408). Since `5beb6f285` (2026-11-02) a unit's evidence binds only its own course's catalog entry, so the insertion stales no reviewed unit. The Semester 3 entries inserted by `5beb6f285` close `G-2026-156`, `-165`, `-175`, `-185`, `-196` and `-205`.
  2. **Author-selected readings, standing (`G-2026-212`).** `D-2026-0053` item 2 (verified author-selected works, labelled as such, where a guide list is missing, unusable or ambiguous; at least one open-access source per unit via `open_access_floor: default: 1`) applies to Semester 4 and every later semester.
  3. **Derived sub-topics (`G-2026-213`).** `D-2026-0053` item 4 applies to Semester 4 and later; the five derived rows are approved: GCCE-400 U4-07, GENT-401 U2-03, EFMP-409 U2-04, U3-11 and U3-19.
  4. **Formative counts, standing (`G-2026-214`).** A unit carries 3 formative items per topic whatever its topic count, extending `D-2026-0072` to units of four or more topics. The style guide is not edited here.
  5. **Codes and credits.** Teaching of Science is **EFPG-402**, the guide's code; the Scheme's "MFPG-402" is treated as a slip (`G-2026-230`). School Observation is **EFPC-411** (`G-2026-227`). Entrepreneurship carries **2 (2-0)**, the Scheme's value, as for EFMP-305 under `D-2026-0053` item 3 (`G-2026-219`).
  6. **EFMP-408 Topic 6.4 (`G-2026-221`).** The owner decision of 2026-09-13 to carry licence objective 5 ("Assessment policies and practices in Pakistani schools") in EFMP-408 Topic 6.4, sourced from the 2025 `EED-411` guide and NPSTP Standard 5, is recorded here and confirmed.
  7. **Partitions and course-specific readings.** The unit groupings of GENT-401, EFMP-408, EFMP-409 (16 list groups read as weeks) and EFPC-411 (Weeks 9-12 as Unit 3) are approved as drafted (`G-2026-220`, `-222`, `-224`, `-228`). GCCE-400 keeps the guide's twelve weeks, Weeks 13-16 being practical-activity weeks, and its 10/10/30/50 marks with "philosophical" read as civic topics (`G-2026-216`, `-217`). EFMP-409's readings of "critical analysis of the Last Sermon" (its educational principles) and "1978-80 policy" (National Education Policy 1979) are approved (`G-2026-225`). EFPG-402 keeps "secondary level" in guide-traced rows and teaches with Grade 4-8 examples (`G-2026-232`). The reading-list treatment in all seven specs is approved as drafted: unusable guide entries stay unbound, unregistered print books are title-level under `D-2026-0001`, the two unauthorised guide links are never linked, and GUHQ-301's treatment of the shared Fehm-e-Quran entries carries to GUHQ-400 (`G-2026-218`, `-223`, `-226`, `-229`, `-231`, `-234`).
  8. **Topic rule, standing (`G-2026-215`, `G-2026-233`).** Where a guide's numbered sections are one-line items under weeks, a topic is one guide week in a multi-week unit and one numbered section in a one-week unit. `D-2026-0070` item 1 (topic N.k = section N.k) still governs guides whose sections are substantive.
- **Basis:** owner answers of 2026-11-18 to the Semester 4 intake questions (catalog: "Approve and insert now", confirmed after the staleness consequence was stated; readings: "Extend to all semesters"; derived rows: "Allow all five"; formative: "3 per topic, any size"; codes: EFPG-402, EFPC-411, GENT 2 (2-0); Topic 6.4: "Keep, record decision"; groupings, topic rule, GCCE schedule, secondary level, readings and EFMP-409 wording as recommended).
- **Limits:** certifies no content, qualifies no reviewer and authorises no publication. The style guide and constitution are not edited.

---

## D-2026-0094 - One Media Studio for image, audio and video: crew drafts, owner gates

- **Status:** confirmed
- **Gate:** none (Feature 030 Media Studio; amends D-2026-0082 point 1, D-2026-0085 and Feature 029's "never in the crew" rule)
- **Scope:** course teasers, Notebook Studio audio, video and documents, and figure images
- **Decided by:** curriculum owner, 2026-11-20 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **One Media Studio.** The three pipelines (teasers, Notebook Studio, figure images) share one
     job model, one ledger engine, one producer registry and shared quality gates (ADR-0037).
     Existing tools keep working through every phase.
  2. **Crew drafts, owner gates.** The crew may draft scripts, generate, check, assemble and upload
     as private for every media kind while a producer answers. Nothing runs in CI. The owner alone
     approves a script before any credit is spent, spot-checks each private upload and makes a
     video public.
  3. **Teaser recipe v2.** On-screen presenter (a Flow Character ingredient with a preset Flow
     voice) in shots 1 and 5, off-screen voice over action in shots 2-4, voice sped up 1.25x,
     energetic camera-move prompts, at most 18 Urdu words a shot.
  4. **gflow stays.** Its finished-clip detection is fixed or worked around; a clip that was made
     but not reported is recovered without paying again.
  5. **Site.** Public teasers embed on course overview pages and on home and catalogue course cards.
  6. **Batch 2** (six Urdu teasers) was uploaded private as made, before the new recipe.
- **Basis:** owner answers 2026-11-20: "upload as they are"; "apart from speeding up here upto
  1.25x, there must be improved prompt for veo"; "i would like to mix onscreen presenter and
  off-screen voice"; "Course overview page, Home or catalogue cards"; "i want to consolidate the
  systems to cater audio, video and image creation needs"; "Crew drafts, owner gates";
  "Spec + ADR, then phases"; "done, run adr".
- **Limits:** Certifies no content, qualifies no reviewer and authorises no publication beyond the
  owner's own spot-check (Art. VII.8). Account risk from automating Flow and NotebookLM stays the
  owner's. Documented as ADR-0037.

## D-2026-0095 - Teaser recipe v3: voice 1.4x to keep Shorts within 30 s
- **Scope:** course teaser Shorts (amends D-2026-0094 point 3)
- **Decided by:** curriculum owner, 2026-11-22 (board-direct, relayed through Claude Code)
- **Decision:** Teaser recipe `teaser@3` is `teaser@2` with the voice sped up 1.4x instead of 1.25x;
  the 30 s limit stays enforced. Batch 3 (GQUR-300, EFMP-305, GENG-301, GPKS-402, GQUR-301,
  GSOS-301) is assembled with it. Allowing 35 s at 1.25x and rewriting shorter lines (new credits
  and a new script approval) were the alternatives offered.
- **Basis:** batch-3 Veo Lite shots carry speech for about 7 of their 8 seconds, so at 1.25x the
  Shorts ran 30.4-33.1 s; at 1.4x they run 27.5-29.9 s. Owner answer 2026-11-22: "Faster voice to
  fit 30 s".
- **Limits:** Certifies no content and publishes nothing; every Short still waits for the owner's
  spot-check before it goes public.

## D-2026-0096 - Daily social update posts from deployed work, published by the crew
- **Scope:** Facebook Page, Instagram and LinkedIn posts announcing platform updates (Feature 031)
- **Decided by:** curriculum owner, 2026-11-22 (board-direct, relayed through Claude Code)
- **Decision:**
  1. One daily roundup; quiet days post nothing.
  2. Each post is a branded image card with a bilingual English/Urdu caption.
  3. **What counts:** new content, reviews and improvements to existing content, platform features
     and media. Only work that is merged green and deployed counts.
  4. **Approval:** content posts publish automatically after a one-time pilot approval; platform
     feature posts wait for the owner's approval (`crew post <id>`).
- **Basis:** owner answers 2026-11-22: "Auto for content, approve features"; "Daily roundup";
  "Branded image card + caption"; "New content, Platform features, Media, Review and
  improvements/updates to existing content".
- **Limits:** This extends D-2026-0094's "owner gates" with automatic publishing for content
  announcements only; teaser videos and Study Studio media still go public only on the owner's word.
  It certifies no content and claims no review that the tracker does not show.

## D-2026-0097 - Textbook visuals: which skills to adopt, animated figures, redrawing figures
- **Scope:** figures, animations, presentations, tables and interactive widgets (Feature 032)
- **Decided by:** curriculum owner, 2026-11-23 (board-direct, relayed through Claude Code)
- **Decision:**
  1. Adopt omkamal/animated-diagrams-skill: its authoring rules for static figures (done, PR #723),
     and animated figures, silent with on-screen captions, for Study Studio videos, Shorts and
     social, and an optional play-in-place version beside the static figure. Pilot EFMP-301 Unit 4.
  2. Of the ten skills reviewed, adopt frontend-slides (web decks), pptx, a light use of xlsx,
     dataviz for charts, and build flashcards, self-checks and charts as our own data-driven
     components; keep generate-figures over generic SVG skills; do not use excalidraw, runtime
     Mermaid or canvas-design for figures.
  3. Existing figures may be redrawn to the improved standard: uncertified units first, by a crew
     stage course by course; certified units only when they next re-open for review.
- **Basis:** owner answers 2026-11-23: "Both, in two PRs"; "Study Studio videos, Social and Shorts,
  On the topic page"; "Silent + on-screen captions"; "EFMP-301 Unit 4"; "we can rewrite existing
  figures and diagrams to improved versions"; "Uncertified first"; "Crew stage, course by course".
- **Limits:** No certified unit loses its certification; no review-bound file is rewritten to add
  a visual. Videos go public only on the owner's word.

## D-2026-0098 - Simple diagrams are SVG; complex diagrams are raster with a full description
- **Scope:** every figure, new and existing (Feature 032)
- **Decided by:** curriculum owner, 2026-11-23 (board-direct, relayed through Claude Code)
- **Decision:**
  1. Simple diagrams (labelled boxes, arrows, tables, timelines, cycles, axes, charts) stay SVG.
  2. Complex diagrams (scenes, people, rooms, objects, dense pictograms, anything whose Urdu
     version needs its drawing re-laid out) are raster illustrations with a proper description:
     alt text and caption in both languages naming every element a reader needs. One raster
     without readable text serves both locales.
  3. Broken figures may be fixed, or remade as rasters where complex, even when the fix re-opens
     a unit's G3 review.
- **Basis:** owner message 2026-11-23: "simple diagrams may be made as svg but complex diagrams
  such as The Urdu fig-U4-1 should be made raster images with proper description. approve . fix
  22 figure if they are complex, make raster images instead. it's okay to fix and reopen g3
  review."
- **Limits:** Raster production follows ADR-0024/0029/0036 (agy, gflow or Codex; imagery rules
  unchanged). Re-opened G3 reviews go through the normal independent review and owner sign-off.

## D-2026-0099 - Flow automation and media sign-ins move from the owner's PC to davinci
- **Status:** confirmed
- **Gate:** none (Feature 029/030 media; not video-studio)
- **Scope:** the host that runs `gflow-cli` (Google Flow: Veo clips, Nano Banana images) and the
  browser sessions media work needs (NotebookLM for `nlm`, meta.ai, Meta Business Suite)
- **Decided by:** curriculum owner, 2026-11-24 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Supersedes D-2026-0082 item 1 on the host only.** Flow is automated from **davinci**, a
     persistent localhost-only desktop the owner signs in to over VNC, not only from the owner's
     Windows PC. The owner's PC stays a manual fallback. Everything else in D-2026-0082 stands:
     Veo narration per language, the batch scope, script approval before credits, at most two
     retakes per shot, private-first uploads and the owner's spot-check before public.
  2. NotebookLM, meta.ai and Meta Business Suite sessions live in a workspace Chrome on the same
     desktop; `nlm` refreshes its login from it. Meta AI and Business Suite are used by hand;
     automating Meta AI as a producer needs its own spec.
  3. Nothing is exposed publicly and no OCI resource is added: the desktop, gflow and DevTools
     bind to localhost and are reached only through SSH (`media-tunnel` unit).
- **Basis:** owner message 2026-11-24: "is it practical to install light weight gui and chrome on
  dava to signin to flow and meta to be independent of my laptop? this will be more persistent for
  media"; plan approved; owner signed in over VNC; "merge 761 when green, you record the decision".
  Verified the same day: a Nano Banana still and an 8 s Veo Lite clip end to end (PHR 20261261).
- **Limits:** Certifies no content, qualifies no reviewer and authorises no publication beyond the
  owner's own spot-check (Art. VII.8). Account risk from automating Flow stays the owner's. The
  media stages still run only under the owner's existing gates (`crew media on`, script approval).

## D-2026-0100 - Media creation is paced: office hours, gaps, hourly and daily caps
- **Status:** confirmed; point 1 amended by D-2026-0101 (2026-11-25): media hours are every hour except 09:00-15:00 PKT; point 3 amended by D-2026-0108 (2026-12-10): wider Flow gaps, publishing and later edits paced
- **Gate:** none (Feature 029/030/031 media; not video-studio)
- **Scope:** every automated call to Google Flow (Veo, Nano Banana), Gemini (agy), Codex images,
  NotebookLM, YouTube uploads and Meta, TikTok and LinkedIn posts, by the crew or by scripts
- **Decided by:** curriculum owner, 2026-11-24 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Media hours are 09:00-15:00 PKT.** No automated media call is made outside them, and the
     crew does not launch media stages that call outside services then.
  2. **Veo budget:** 200 credits a day while the billing month's 1,000-credit pool lasts, then 50 a
     day until the monthly reset.
  3. **Every channel is paced** with a minimum gap plus random jitter and hourly and daily caps, so
     use looks like one person's working day. Defaults live in `scripts/media/pacing.mjs` and the
     media-studio skill ("Pacing"); the owner may tighten or loosen any of them in the host-local
     `~/.config/mega-book/media-limits.json`.
- **Basis:** owner message 2026-11-24: "impose safe and realistic limits on madia creation to avoid
  the accounts being flagged as misuse"; answers the same day: "200 a day and 50/day when 1000
  credits spent until reset" and "9 to 3 office hours".
- **Limits:** Adds limits only; changes no owner gate (script approval, private-first uploads,
  spot-check before public). Manual work over the davinci desktop is outside the automated ledger.

## D-2026-0101 - Media hours are every hour except the owner's 09:00-15:00 office hours
- **Status:** confirmed
- **Gate:** none (Feature 029/030/031 media; not video-studio)
- **Scope:** the media-hours window of D-2026-0100 point 1, for every automated media call by the
  crew or by scripts (`scripts/media/pacing.mjs` DEFAULTS.hours, the crew's media launches and
  producer lanes, the social roundup)
- **Decided by:** curriculum owner, 2026-11-25 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Media hours are 15:00-09:00 PKT**, every hour except 09:00-15:00, the owner's office hours.
     No automated media call is made between 09:00 and 15:00 PKT, and the crew does not launch
     media stages that call outside services then. The window runs across midnight.
  2. **Daily caps reset at 00:00 PKT**, which falls inside the window; the gaps, hourly and daily
     caps and the Veo budget of D-2026-0100 points 2 and 3 are unchanged.
  3. **The social roundup is due from 15:00 PKT**, the opening of media hours.
- **Basis:** owner message 2026-11-25: "what are the media hours, I asked to set allthe hours except
  9am to 3pm." D-2026-0100 recorded the answer "9 to 3 office hours" and was built as media running
  only 09:00-15:00; this corrects it to the owner's meaning. Implemented in PR #793 (PHR 20261271).
- **Limits:** Changes only the window. No owner gate changes (script approval, private-first
  uploads, spot-check before public). The owner may still override the window in the host-local
  `~/.config/mega-book/media-limits.json`.

## D-2026-0102 - Meta AI is an approved image producer (spec 033)
- **Status:** confirmed
- **Gate:** none (raster illustrations, ADR-0024/ADR-0029; Feature 033)
- **Scope:** `scripts/generate-illustration.mjs` and its producers; the crew's `meta` image lane
- **Decided by:** curriculum owner, 2026-11-28 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Meta AI (meta.ai, the owner's Meta account in the davinci workspace Chrome) may produce raster
     illustrations**, as the last producer after agy, agy2, gflow, gflow2 and Codex, through
     `generate-illustration.mjs` only (ADR-0029 point 4), with its own pacing channel `meta.image`
     (30 a day, 2-minute gaps, media hours) and lane `meta`.
  2. **Meta's terms of use allow this use**: the owner confirmed it is safe to use Meta AI images in the
     free textbook.
  3. Every Meta image passes the same inspection as any other producer's before it is placed.
- **Basis:** owner messages 2026-11-28: "yes do it." (smoke test, `specs/033-meta-ai-producer/smoke-test.md`:
  5/5 passed the hard rules, 1 pass and 4 pass-with-notes) and "go, its safe to use Meta's terms of use."
- **Limits:** Adds one producer; changes no review or placement rule. ADR-0029's "Claude never uses any
  other image generator" now reads with this exception (AGENTS.md updated).

## D-2026-0103 - Cloudflare Workers AI is not an image producer; it may transcribe and draft
- **Status:** confirmed
- **Gate:** none (Feature 037 planning)
- **Scope:** Cloudflare Workers AI on the owner's account (free allowance only)
- **Decided by:** curriculum owner, 2026-11-28 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **No Cloudflare image producer.** FLUX.1 schnell and FLUX.2 dev were tried and rejected.
  2. **Workers AI whisper may run the QG2 transcription**, with local whisper as the fallback, within the
     free 10,000 neurons a day; text models may draft captions and descriptions that Claude or the owner
     checks.
- **Basis:** owner messages 2026-11-28: "the image is not good, try ... flux-2-dev" and "reject
  cloudflare as image producer, test wisper". The whisper calibration on 24 teaser clips gave the same
  QG2 verdict as local whisper on all 24.
- **Limits:** Never upgrade to the Workers Paid plan; the token is scoped to Workers AI and stays host-local.

## D-2026-0104 - Content Pack v2: one topic, one teaching pack, international audience

- **Status:** confirmed
- **Gate:** none (Feature 038 planning; amends D-2026-0082, reverses D-2026-0083 for new work)
- **Scope:** all new video and Study Studio media for `docs/` and `licence/` topics
- **Decided by:** curriculum owner, 2026-11-28 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Packs, not adverts.** Each topic gets one long-form lesson video, several Shorts cut from it
     that each teach one thing, a slide deck, a mind map, an infographic, a site embed and a
     metadata pack. About 90% teaching value, 10% brand. New teasers are not planned; published
     teasers stay as they are.
  2. **International audience, English first.** Urdu becomes a second audio track, Urdu subtitles and
     Urdu versions of the best Shorts. D-2026-0083 (Urdu-only teasers) no longer governs new work.
  3. **A new cast** of 3-4 clearly stylised characters with a versioned bible; the Ustani Farzana and
     Bilal puppets are not used in new packs.
  4. **NotebookLM output is trimmed** of its intro and outro/logo frames and re-wrapped in our brand frame.
  5. **Visible watermarks** are removed only through the producer's official setting or by
     regenerating; our AI disclosure is the standard. SynthID and C2PA marks are never removed or
     defeated.
  6. The pipeline extends the live Media Studio (Feature 030); the one-page app is an admin page on
     the site backed by Supabase.
- **Basis:** owner messages 2026-11-28: "I want to revise the plan to create one comprehensive
  longform video per topic, the shorts will be high value clips and highlights from that long
  video", "we should go for international audiences as well", "videos made with notebook should
  crop the logo and initial few seconds and final loge view", "REmove any watermarks, our AI
  disclosure is enough", and the answers "Extend Media Studio", "New cast for v2", "Admin page on
  the site".
- **Limits:** Certifies no content and authorises no publication. The Supabase migration, the cast
  sheets, each pack script and each publication still need the owner's approval. PLAN-v2 approved
  and ADR-0040 adopted by the owner on 2026-11-28 ("approve plan, stage 1, run adr").

## D-2026-0105 - The Gemini app is a media producer on both Pro accounts, first for images

- **Status:** confirmed
- **Gate:** none (Feature 038; amends the producer order of ADR-0036 and ADR-0037 point 3, as D-2026-0102 did for Meta)
- **Scope:** images and lesson-video assembly through gemini.google.com in the davinci workspace Chromes
- **Decided by:** curriculum owner, 2026-11-28 (board-direct, relayed through Claude Code)
- **Decision:**
  1. `gemini` (profile 1, CDP 18802) and `gemini2` (profile 2, CDP 18803 through the media tunnel) are
     image producers through `scripts/generate-illustration.mjs` (ADR-0029 point 4 unchanged), first in
     the automatic order, paced on `gemini.image` / `gemini2.image`.
  2. Gemini Task runs (Neon) assemble lesson segments and Shorts from our own skill
     (`specs/studio/gemini/skills/pack-lesson/SKILL.md`) and our narration, through
     `scripts/media/pack/gemini-task.mjs`, paced on `gemini.task` / `gemini2.task`. Outputs are drafts
     that pass QG1, QG2 and the owner's spot-check like any other media.
  3. Gemini makes no spoken audio; narration stays with NotebookLM or Flow voices.
  4. Third-party skill files are never run; pack skills forbid outside research (spec FR-011).
- **Basis:** the spike of 2026-11-28 (`specs/studio/gemini/spike-2026-11-28.md`) and the owner's reply
  "yes, its better than others with more control".
- **Limits:** No paid plan changes. Visible watermarks only through official settings; SynthID and C2PA
  untouched (ADR-0040 point 5). Daily limits are not published, so the pacing caps are provisional
  until measured.

## D-2026-0106 - ElevenLabs free plan for sound effects and short voice lines

- **Status:** confirmed
- **Gate:** none (Feature 038)
- **Scope:** sound effects, Short hooks, cast skit lines and occasional Urdu Short voices
- **Decided by:** curriculum owner, 2026-11-28 (board-direct, relayed through Claude Code)
- **Decision:**
  1. The owner's ElevenLabs account (signed in in the davinci workspace Chrome, profile 1) is a producer
     for sound effects and short voice lines through `scripts/media/pack/elevenlabs.mjs`, on the FREE plan
     (10,000 credits a month), paced on `elevenlabs.credits` with a 9,000-credit monthly pool and a hard stop.
  2. Long-form narration stays with NotebookLM.
  3. Every upload that uses ElevenLabs audio carries the line "Some voices and sound effects:
     elevenlabs.io" in its description.
- **Basis:** owner messages 2026-11-28: "i have also logged in elevenlabs account on dava in chrome
  profile. it will be useful for audio and sound effects", and the answer "Free: SFX and short voices".
- **Limits:** The Free plan carries no commercial licence for speech and music: if the channel is
  monetised, the plan must be upgraded first or ElevenLabs audio removed from monetised videos. No plan
  changes or purchases by agents.

## D-2026-0107 - Teaser Shorts teach first: 90% value, 10% brand (recipe teaser@4)

- **Status:** confirmed
- **Gate:** QG0 (`node scripts/notebook-studio/teaser.mjs check`) through
  `specs/studio/recipes/teaser@4.json`
- **Scope:** the live Media Studio teaser Short lane (Feature 029/030): `specs/studio/teasers/*.json`,
  `scripts/media/recipes.mjs`, `scripts/notebook-studio/teaser.mjs` and `assemble-teaser.mjs`
- **Decided by:** curriculum owner, 2026-12-01 (board-direct, relayed through Qwen Code)
- **Decision:**
  1. **Value after the hook.** A teaser is hook then four to six teaching lines, never hook then an
     advert. Every shot after the hook teaches one thing a teacher can use the next day: a rule, a
     distinction, a number or a misconception, taken from a page named in `sources`. Syllabus inventory
     ("in this course you will learn") is retired.
  2. **About 90% teaching, 10% brand,** the same split D-2026-0104 set for the content pack, now
     applied to the teaser lane that is live while the pack system is still being built. No spoken line
     names the site, the price or a subscription; `brand_in_narration: false` and `brand_words` make QG0
     reject a script that does.
  3. **Branding is on screen, not in the voice:** a 3 s end card carrying the ask, plus a small logo
     shoutout pill (kit mark and address only, no ask) at 2.2 s in three windows.
  4. **Unit topic pages may be cited** as fact sources, so a value line is checkable against the corpus.
  5. **Five to seven shots, 30 to 60 s.** The reviewer's direction on PR #1039 (2026-12-02: "Change the
     hard 30 s limit to a range of 30 s to 60 s. Our aim is to make viewer feel usefulness and
     learnability of the unit within 60 seconds") retired the fixed length. Each script now picks its
     depth inside 5 to 7 shots, so a unit with six classroom-usable ideas teaches six. Veo Lite clips
     stay a fixed 8 s with no duration argument and 10 credits each, so a Short costs 50 to 70 credits;
     QG1 fails one over 60 s and warns under 30 s, because the clips are already paid for when the film
     is measured. 90/10 is still met by moving the brand off the voice, not by padding the Short.
  6. **teaser@4 is a new immutable recipe.** teaser@1-@3 are frozen and published teasers stay as they
     are, per D-2026-0104. The six scripts still at `scripted` were rewritten to v4 and rehashed; the
     nineteen already past approval were left alone.
- **Basis:** owner message 2026-12-01: "we have to ADD SOME VALUE FOR THE VIEWERS AFTER hook, here this
  flow feels awkward that we start advertising ourselves immediately after the hook, add some value for
  viewers, give some knowledge after it. follow 90/10 rule 90% value 10% CTA and branding, as already
  instructed for course pack flow", with the answers "Rewrite the 3 scripted only", "Allow unit topic
  pages" and "shot duration may be increased as per need, a three second endcard, and small shoutout
  pills during video with logo."
- **Limits:** Certifies no content and spends no credits. Each rewritten script needs the owner's fresh
  script approval against its new sha256 before any Veo shot is generated. ADR-0040 (Content Pack v2)
  still retires new teaser work in favour of packs; this ruling governs the teaser lane in the meantime.

## D-2026-0108 - Media pacing guards against bot flags: Flow gaps widened, publishing paced one video at a time

- **Status:** confirmed
- **Gate:** none (Feature 029/030/038 media; not video-studio)
- **Scope:** `scripts/media/pacing.mjs` defaults, the crew's publish lanes (`scripts/crew/resources.mjs`,
  `scripts/crew/crew.mjs`, `scripts/crew/media.mjs` briefs), `scripts/notebook-studio/yt-describe.mjs`,
  and the media-studio, studio-media and studio-teaser skills; amends D-2026-0100 point 3
- **Decided by:** curriculum owner, 2026-12-10 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **The reason is on record.** "The media hours were set for a purpose: uploading bulk videos would
     flag us as bot, also generating Flow without sufficient time gap would also do that." Media hours
     (D-2026-0101) and the pacing gaps stay, and no agent loosens or bypasses them to clear a queue.
  2. **Flow is slower.** Veo (`gflow.video`, `gflow2.video`): 6 min gap (+0-3 min), 5 clips an hour, the
     credit budget unchanged. Nano Banana (`gflow.image`, `gflow2.image`): 4 min gap (+0-2 min), 8 an
     hour, 30 a day.
  3. **Uploads are further apart.** `youtube.upload`: 60 min gap (+0-15 min), 1 an hour, 4 a day.
  4. **Publishing is paced.** New channel `youtube.publish`: one switch from private to public at a
     time, 40 min gap (+0-10 min), 1 an hour, 6 a day. A unit's approved videos go public over several
     hours. The crew launches a publish job only when the next switch is allowed.
  5. **Later edits are paced.** New channel `youtube.update` for thumbnail, description and playlist
     changes to videos already up: 3 min gap (+0-2 min), 10 an hour, 30 a day. The playlist and
     thumbnail set right after an upload belong to that upload.
  6. The owner may still tighten or loosen any value in `~/.config/mega-book/media-limits.json`.

## D-2026-0109 - Four media owner gates may relax to sampling after a clean run; desk certifications are signed CMY

- **Status:** confirmed
- **Gate:** none (Feature 038 content packs and the teaser lane; no content gate, G3/G5 unchanged)
- **Scope:** `specs/040-process-automation/gate-policy.md` rows 1-6, `scripts/crew/gate-ramp.mjs`,
  `scripts/crew/media.mjs`, `scripts/crew/crew.mjs`, `scripts/media/teaser-clips.mjs`,
  `specs/reviewers/human-reviewers.md`
- **Decided by:** curriculum owner, 2026-12-11 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Rows 1-4 confirmed as proposed.** Each gate starts at "every item approved" and may move to
     "accepted by the crew, 1 in n audited by the owner" after a run of the owner's clean approvals:
     - content pack cut points: 10 in a row, then 1 in 5 audited;
     - content pack Shorts selection: 10 in a row, then 1 in 4 audited;
     - content pack script: 20 in a row, then 1 in 3 audited;
     - teaser script: 20 in a row, then 1 in 3 audited.
  2. **What counts.** Clean means the owner approved the item as first presented: no earlier rejection
     of that item at that gate, and for Shorts every proposed candidate kept. Items the crew accepted
     without an audit are never evidence. The run starts counting at this ruling; earlier approvals
     are not back-filled.
  3. **What resets.** A rejection, an audit the owner rejects, or a later correction
     (`crew gate-miss <gate> <key> <note>`) sends that gate back to every item. A change to the files
     the gate depends on (its prompt, recipe, skill or script, hashed as the gate's basis) restarts the
     run.
  4. **How it is shown.** The draw (audit or accept) is random, made once per item and recorded. An
     accepted item is recorded as the crew's under this ruling, never as the owner's approval. Each
     day's accepted items are listed in the daily digest; `crew gates` shows every gate's run.
  5. **Rows 5 and 6 are kept.** Making a video public and posting on social media stay "every item
     approved by the owner". G3/G5, merges, rulings, credits and paid plans stay never-relax as in the
     gate policy.
  6. **Desk certification initials are CMY.** The curriculum owner signs G3/G5 desk certifications as
     CMY, the initials on 344 tracker rows. The 25 earlier rows signed YM are the same person and stay
     as written.
- **Basis:** owner message 2026-12-11: "confirm 1-4, keep 5-6, desk certification initials should be
  CMY", answering the proposed gate policy of Feature 040.
- **Limits:** Certifies no content and relaxes no content gate. A deputy G3/G5 reviewer is not named
  by this ruling. Credits are still spent only on a script the owner approved or one accepted under
  point 1 for that exact file.

## D-2026-0110 - Encoding jobs run on Kaggle CPU

- **Status:** confirmed
- **Gate:** none (media encodes; no content gate, no owner media gate, G3/G5 unchanged)
- **Scope:** `scripts/media/kaggle-encode.mjs`, `scripts/media/kaggle/encode.py`,
  `scripts/media/pack/frame.mjs`, `scripts/media/pack/pack.mjs`, `.claude/skills/studio-pack/SKILL.md`
- **Decided by:** curriculum owner, 2026-12-12 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **Encodes go to Kaggle CPU.** An ffmpeg encode of an input longer than a minute runs in a
     private Kaggle CPU kernel on the owner's free account, not on this host. `frame.mjs` is the first
     caller. Short encodes (Shorts, cards) stay local. `MEDIA_ENCODE=local|kaggle` forces either side.
  2. **CPU, not GPU.** The kernel has no accelerator, so the GPU quota is untouched, and it encodes
     with software x264 like the local path.
  3. **Nothing stays on Kaggle.** The inputs go up as a private dataset, and the kernel is private.
     The output comes back verified against the SHA-256 the kernel reported. The dataset and the
     kernel are deleted after every job, whether it succeeded or failed.
  4. **No silent fallback.** A Kaggle failure stops the step with `KAGGLE-HOLD`. The crew never
     retries the encode locally under the 3 GB cap.
- **Basis:** owner message 2026-12-12: "kaggle CPU is free and have plenty of usage, we should use it
  for encoding jobs". It answered the finding that the EFMP-301 4.1 longform encode peaks at
  3.35 GB, above the crew slice's 3 GB `MemoryMax`, and was killed twice.
- **Limits:**
  - Extends VS-ADR-0011 (Kaggle media runner) from the video studio to encodes. It is not a paid plan,
    and it adds no OCI resource.
  - Approvals, pacing, privacy-first uploads and publishing are unchanged.
  - Media still never enters git.

## D-2026-0111 - Public videos are cross-posted after the owner approves each, at least five hours apart

- **Status:** confirmed
- **Gate:** none (media publishing; no content gate, G3/G5 unchanged)
- **Scope:** `scripts/social/crossposts.mjs`, `scripts/notebook-studio/social-post.mjs`,
  `scripts/crew/owner-queue.mjs`, `scripts/crew/decisions-sync.mjs`, `scripts/crew/crew.mjs`,
  `scripts/crew/tick.sh`, the Decisions page, migration 0062
- **Decided by:** curriculum owner, 2026-12-12 (board-direct, relayed through Claude Code)
- **Decision:**
  1. **What goes where.**
     - Shorts (content pack Shorts and course teasers) go to Instagram Reels, Facebook Reels,
       TikTok and LinkedIn.
     - Lessons (content pack long-form videos and Study Studio videos) go to Facebook and
       LinkedIn as native video.
     - The public teasers still missing from a platform are cross-posted too.
  2. **The owner approves each video.** The crew lists every public YouTube video not yet on its
     platforms on the Decisions page. Nothing is posted before the owner's "Post". This keeps D-2026-0109
     row 6, social posts stay "every item approved".
  3. **Spacing.** An approved video goes out one platform at a time, at least five hours after that
     platform's previous post, the daily update cards included. Social pacing (media hours, caps)
     still applies on top.
  4. **TikTok** takes an inbox draft through its API. The owner taps Post in the TikTok app.
- **Basis:** the owner's answers 2026-12-12 to the cross-posting questions: Shorts to Reels and TikTok,
  lessons to Facebook and LinkedIn, finish the teaser backlog, "schedule them to publish when possible
  with at least 5 hours gap between them".
- **Limits:**
  - Publishing to YouTube is unchanged: private first, then the owner's spot-check.
  - Course playlists are separate work (#1177).
  - No paid plan or new account is involved.

## D-2026-0112 - The daily update card has its own posting slot on each platform

**Date:** 2026-12-13. **Decided by:** the owner ("add a separate slot for daily update only").

**Context:** social posting is capped at three posts a day per platform (D-2026-0100). On 2026-12-13
two approved cross-posts and an earlier post used all three on Facebook and LinkedIn, so the daily
update card was held until the next day.

**Decision:** Facebook, Instagram and LinkedIn each get one extra post a day that only the daily update
card (`kind: content`) may use. Cross-posts and feature posts keep the three. The most on a platform is
now four posts a day. The two-hour gap, one post an hour and media hours are unchanged and count every
post. If the dedicated slot is already used, a second card may use a free ordinary slot.

## D-2026-0113 - Shorts recipe teaser@5: hook first, kinetic Roman Urdu captions, a spoken subscribe ask

**Date:** 2026-12-15. **Decided by:** the owner (board-direct).

**Context:** the 24 public teaser Shorts total 691 views and the channel has 6 subscribers after five
weeks. YouTube Analytics (enabled by the owner 2026-12-15) shows the best Short losing viewers
fastest in seconds 5 to 10, where the 8 s talking shot ends, and only 1 of the 6 subscribers came
from a Short. The owner asked for "more refined shorts creating recipe: the hook in first two seconds
more impactful, audio and visual effects at key moments, subtitles that animate word by word in roman
Urdu, English and others, provide value and also ask them to subscribe".

**Decision:**
1. New recipe `teaser@5` (`specs/studio/recipes/teaser@5.json`), for new Shorts only; published Shorts
   are not re-cut.
2. **Length 40 to 60 s** (the owner: "quality matters, the timings may be 40 to 60 seconds"), 8 to 10
   shots, so 80 to 100 Veo Lite credits a Short. QG1's 60 s ceiling stays.
3. **Hook:** shot 1's first sentence is at most 8 words, and each locale supplies `hook_text` (3 to 6
   words) shown on screen from frame 1.
4. **Captions** are word by word with no box, in Roman Urdu (`narration_roman`, drafted by Claude and
   read by the owner with the script). The voice stays Urdu.
5. **Narrator in a circle:** up to four shots may show a screenshot full screen with the presenter in
   a corner circle. Screenshots are taken on davinci in a fresh signed-out browser context, from
   textbook.com.pk only unless the owner approves a named official source.
6. **Spoken subscribe ask in the last shot only.** This supersedes the "no spoken subscription" part of
   D-2026-0107 for that one shot. The site, the price and the course name stay out of the narration.
7. Titles, descriptions and the pinned comment carry search words and an A-or-B comment question.

**Limits:** uploads stay private first; pacing, media hours and the public switch are unchanged;
no new account or paid plan. Success is measured after 7 days on the first 6 Shorts against the
baseline (retention in seconds 5 to 10, average percentage viewed, subscribers per 1,000 views); the
sample is small and is reported as such.

## D-2026-0114 - GENG-300 has four units

**Date:** 2026-12-16. **Decided by:** the owner (board-direct).

**Context:** `D-2026-0019` records three units, one per numbered section of the course guide
(`Scheme-and-Course-guides/extracted-text/1st 2026.txt`). The intake evaluation escalated a four-unit
partition for owner confirmation, citing the placeholder `D-2026-00XX`, and the content spec, tracker
and published course use four. A G3 review (cycle 2) raised the conflict. The review also called the
entry a duplicate; it is not, `D-2026-0019` appears once.

**Decision:** the owner confirmed: "confirm 4 units". GENG-300 is: Unit 1 Foundations of Functional
English; Unit 2 Comprehension and Analysis; Unit 3 Effective Communication; Unit 4 Professional
Writing and Intercultural Communication. The partition stays a derived one under `D-2026-0012`: the
guide numbers three sections and Unit 4 is split from the third.

**Scope:** the partition only. It approves no unit content and marks no gate done.

## D-2026-0115 - teaser@5 is the default Shorts recipe; the pilot adds the licence headings

**Date:** 2026-12-18. **Decided by:** the owner (board-direct).

**Context:** `D-2026-0113` built the hook-first recipe teaser@5 but left teaser@4 as the default for new
scripts until the owner said otherwise. Only three teaser@5 scripts exist (GCCE-400, GUHQ-400, the
licence overview), because every other course already has a public Short, and the plan measures six
new Shorts against the 24 older ones. The owner was asked how to reach six and when to switch the
default, and answered "Licence headings" and "Switch now".

**Decision:**
- `CURRENT_TEASER_RECIPE` is teaser@5. New and rewritten scripts follow it: 8 to 10 shots, 40 to 60 s,
  80 to 100 Veo Lite credits a Short. Scripts that name teaser@4 or older still assemble as before (a
  used recipe is never edited).
- The pilot adds one Short per licence syllabus heading: `licence-a` to `licence-e` (kind `licence`,
  `heading` a to e, linking to that heading's page), beside the three existing scripts.
- The crew drafts new scripts from the teaser@5 brief and, for a script with circle shots, takes the
  davinci screenshots before assembling.

**Scope:** the default recipe, the licence heading Shorts and the crew briefs. It changes no pacing,
upload cap, media hours or public switch, and no script is approved or credit spent by this entry:
script approval before Veo credits stays with the owner, and check `gflow_get_credits` (floor 100 a
Flow account) before approving a batch.

## D-2026-0116 - Search moves to Pagefind (static, chunked); the Worker plan is dropped

**Context:** the Cloudflare free-plan check of the live site (19 Dec) found 14,962 files (limit 20,000)
but two files over the 25 MiB per-file limit: `search-index.json` (42.6 MiB, 10.7 MiB gzipped) and
`ur/search-index.json` (36.5 MiB, 8.7 MiB gzipped), the Lunr index of `@easyops-cn/docusaurus-search-local`.
Spec 039 had recorded a Cloudflare Worker over a sharded index (owner direction, 2026-11-30). The owner
was asked which route to take and whether a Cloudflare move is planned, and answered "Pagefind, static"
and "Yes, planned".

**Decision:**
- Search uses Pagefind: a static index built after `npm run build`, fetched in small pieces by the browser
  from the current origin. No Worker, no Cloudflare token, no new OCI resource; the Workers Paid plan
  stays forbidden. The plugin and its two large indexes are removed.
- Because the Cloudflare move is planned, the permanent fix goes before the interim one: T003 (#989,
  interim title suggestions) and T018 (#1005, the Worker) are superseded; T016 becomes the ADR
  amendment, T017 the Pagefind build, T019 the client wiring.
- Measured on the live site before the decision was recorded (read-only, output outside the repo):
  2,216 pages in 45 s at 0.9 GB peak, 1,390 files and 21 MiB of output at `max_fragments` 1000 (largest file
  184 KB), first query about 150 KB, later queries 26 to 140 KB, Urdu indexed as its own language,
  and the indexed page set matches the old index (none missing, six extra top-level pages).
- Urdu is matched by exact word (Pagefind has no Urdu stemming). The client normalises the Arabic-script
  letters kaf and yeh to their Urdu forms before searching, because "كلاس" (Arabic kaf)
  found nothing where the Urdu spelling found 304 pages.

**Scope:** site search only. It amends ADR-0002 ("Docusaurus and local search") and spec 039 FR-002; the
ADR amendment itself still needs the owner's consent (`/sp.adr`) and is not written here. Spec 001
FR-006 and SC-004 (search in both languages, placeholders excluded, 95% of searches find the page) still
apply and are checked in the PR.

---

## D-2026-0117 - The Urdu top bar keeps the English positions

**Date:** 2026-12-24. **Decided by:** the owner (board-direct).

**Context:** on 2026-07-19 the owner ruled that the top bar and course sidebar stay where they are on the
English site, so controls do not move when a reader switches language. The November UX audit (#996, spec
039 FR-008) asked for the top bar to be mirrored on `/ur/`. Asked which should stand, the owner answered
"Keep July ruling".

**Decision:** the Urdu top bar and course sidebar are not mirrored. The menus and text inside them still
read right to left. FR-008 and task T010 are amended to match; the rest of #996 goes ahead.

---

## D-2026-0118 - The owner's backlog of 47 issues is ruled on as seven decisions

**Date:** 2026-12-24. **Decided by:** the owner (board-direct), "Approved all", on the decision sheet of
the same day. The sheet checked all 47 open `blocked:owner` issues against the repository first.

**A. Nine issues are closed.** Done: #852 (the EFMP-302 figures pass `measure-figure-text.mjs`, and CI now
measures every changed figure), #825 (navbar and footer are in Urdu; what is left is mostly for a pricing
page that no longer exists). Overtaken: #832 by the style-guide freeze, #836 and #838 by content packs
(ADR-0040). Optional or too early: #829, #842, #1010, #1012.

**B. The pending changes to the rules and checking scripts are made in one batch, before any new review:**
#821, #828, #831, #839, #858, #1204. Gate-script changes share one PR with one evidence refresh. A change
to the constitution, the style guide or `contracts/` never shares a PR with content. Units already signed
have their check records refreshed; that is accepted.

**C. The faulty figures are fixed in the same window:** #811 (Urdu figures that keep English polygon
coordinates) and #859 (EFMP-302 `fig-U4-12`: the teacher stands at the front, the prompt says the back).

**D. After B and C, each unit still unsigned at G3 gets one fresh English review,** beyond ADR-0019's limit
of two cycles, with Urdu reviews to follow on the reviewed English: #845, #846, #848, #850, #853, #854,
#855, #856, #857. The earlier advisory reports are not accepted in place of it. Units the owner has signed
are not reviewed again for this reason alone.

**E. Content questions.** #847: the GICT-300 guide is silent on the week schedule, and the spec records
that (`D-2026-0012` permits it). #849: OpenStax *Elementary Algebra 2e* is added as the source for linear
inequalities (GQUR-300 U3-03). #844: the two unresolved EFMP-302 Unit 2 sources are replaced, or flagged
as unretrievable under `D-2026-0001`. #809: search titles are improved through
`src/data/seo-titles.json`; page titles and content are not edited. #824: the mark schemes stay as they are.
The edits to approved specs that E needs are made in the B window, because those files are bound inputs.

**F.** Claude drafts the Urdu register and terminology proposals (#817, #851) for the owner to mark up.
Nothing enters `terminology.csv` or the style guide before that.

**G. Automatic review signing is paused** until a second human reviewer is recorded in
`specs/reviewers/human-reviewers.md`: #830, #833, #834, #1160, #1161. Human sign-off is unchanged.

**Not decided here:** #1003 (the ADR amendment for search still needs the owner's own yes), and the owner's
own tasks #810, #815, #816, #835, #841, #1009, #1011, #1159. Narrowing what a review binds (#858) amends
ADR-0027, so its ADR text also comes to the owner before it is written.

**Limits:** certifies no content, signs no gate and qualifies no reviewer.

---

## D-2026-0119 - The textbook's Urdu becomes everyday Urdu

**Date:** 2026-12-24. **Decided by:** the owner (board-direct), from a before-and-after sample of EFMP-301
Topic 4.1 ("Yes, like this").

**Decision.**

1. **Everyday Urdu across the textbook,** in place of "academic-plain" (درسی مگر عام فہم). Short, natural
   sentences that say the idea, not word-for-word translation.
2. **The English term in brackets** beside the Urdu one, the first time it appears in each topic. This
   differs from Study Studio, which keeps the English term as the main word.
3. **Neutral address.** Sentences avoid gender; the slash form is used only where one cannot.
4. **`تشخیص` is assessment as a concept;** `جانچ` stays for an ordinary check or test (#817).
5. **GQUR-300 terms (#851):** exponent `قوت نما` (it was `وسیع`, "wide"), whole number `مکمل اعداد`, numeracy
   `عددی خواندگی`. The proposed change to the words for perimeter and sides was not approved, so they stay.
6. **Order.** One full unit is rewritten first for the owner to read. After that, each unit is rewritten once
   its English review has passed, so no unit is done twice.

**Applied in:** `.claude/skills/translate-unit/` now. The style guide, the G5 checklist and
`terminology.csv` are bound review inputs, so they change in the standards batch (D-2026-0118 B); until then a
G5 reviewer still reads "academic-plain" there and follows this ruling.

**Limits:** changes wording only. Every fact, hedge, number and source still crosses over, and each rewritten
unit still needs its own Urdu review. Signs no gate.

---

## D-2026-0120 - The standards batch: approved wording for ADR-0027, the constitution and one course spec

**Date:** 2026-12-24. **Decided by:** the owner (board-direct), who was shown each text and chose "Yes".

1. **ADR-0027 is amended** (#858, G-2026-71). A unit's evidence depends on its own course's catalogue entry;
   the licence page contract is an input of licence units only; the gate scripts, the constitution, the style
   guide and all other contracts still affect every unit.
2. **Constitution 5.1.0** (#839). Article VI.3 limits its later-phase rule to live video and states that
   recorded video is in scope under its own specs. Article III.2 names everyday Urdu as the register.
3. **Checklist topic numbers may be corrected to match the topic list** in approved specs (#831). The owner
   was told of 23 entries. That count was an error in a trial script, which read figure numbers as sub-topic
   numbers; the real check finds one, GENG-300 `U1-04` (1.3 becomes 1.2), and only that one is changed. The
   approval of GENG-300's intake stands.

**Applied with it** (D-2026-0118 B): #821, #828, #831 and #1204, style guide v4.7, the G5 rubric, and the
three GQUR-300 terms of D-2026-0119 in `terminology.csv`. The GQUR-300 pages take the new terms when each
unit is rewritten.

**Limits:** certifies no content and signs no gate. G2 evidence is refreshed once in the same pull request.

---

## D-2026-0121 - Compare teaser@6 with teaser@5 on three Shorts each

**Date:** 2026-12-27. **Decided by:** the owner (board-direct), who answered "Yes" to drafting three teaser@6
scripts to compare with three teaser@5 Shorts, and to adding picture scenes to the C06-1 lecture script.

**Decision:**
- LICENCE-A, LICENCE-B and LICENCE-C are rewritten on teaser@6 (one object, one place, one connected story). This
  replaces their teaser@5 scripts, which the owner had not approved, so it amends the pilot list of D-2026-0115.
- They are compared with the teaser@5 scripts GCCE-400, LICENCE and LICENCE-E: failed takes as soon as the clips are
  reviewed; views, average viewed and retention seven days after publication. The groups are small and the topics
  differ, so the result is a direction, not a finding.
- C06-1 gains six full-screen pictures (spec 041, FR-13).

**Limits:** teaser@5 stays the default. No script is approved, no credit spent and no video published by this entry.

---

## D-2026-0122 - Media hours lifted for two days

**Date:** 2026-12-30. **Decided by:** the owner (board-direct): "remove posting hours restriction for two days".

**Decision:** media hours (15:00-09:00 PKT) do not apply from 2026-12-30 09:06 PKT to 2027-01-01 09:06 PKT. It is set in
the host's override file (`~/.config/mega-book/media-limits.json`), not in code, and a scheduled job puts the hours back.

**Limits:** the window is one setting for every media channel, so generation is open in those hours too. The gaps, the
hourly and daily caps, the five hours between cross-posts on a platform and every approval stay as they are.

---

## D-2026-0123 - A lecture's one yes covers its cross-posts, and the owner sends each Facebook group post

**Date:** 2026-12-30. **Decided by:** the owner (board-direct), in answer to four questions and by approving the plan.

**Decision:**
1. For licence lectures, `crew publish lecture-<key>-<lang>` is also the yes for the Facebook Page and LinkedIn posts, whose exact
   text the owner reads first. This amends row 2 of D-2026-0111 for lectures only. Lecture Shorts and all other videos keep their own yes.
2. A public lecture is then shared in teacher groups the owner has joined and chosen. The script fills in the text; **the owner presses Post**.
3. At most five groups a day over all videos, at least an hour apart, each group once a video, no wording twice on a day.

**Basis:** Facebook ended its Groups API in April 2024 (TechCrunch, 5 February 2024; Meta's developer forum), and Meta's spam rules can limit an
account that repeats the same content at a low rate too.

**Limits:** the group list is private and stays outside git. The script reads the joined-groups page and the post box only. After a Facebook
warning it stops until the owner says to go on.

---

## D-2026-0124 - One weekly yes for the coming week

**Date:** 2027-01-01. **Decided by:** the owner (board-direct), who chose "one weekly approval" on 2026-12-31, approved the plan of
Feature 042 and said "Yes" to starting this step.

**Decision:**
1. Every Saturday at 09:00 PKT the Decisions page shows the plan for the coming Monday to Sunday: Short scripts, private Shorts, Study
   Studio units, a lecture's publish texts, cross-posts, feature posts, and dated posts kept by another crew.
2. The owner strikes out items and approves the rest once. Each item gets its own recorded yes, tied to the version shown.
3. A changed or new item is not covered. Without a yes, none of it goes out. A reminder comes on Sunday with the daily message.
4. This is the owner's yes that D-2026-0111 and the publish gates ask for. Each video still has its own recorded yes.

**Limits:** G3 sign-off, merging, spending, rulings, crew questions, content pack gates and Facebook group posts stay separate. Pacing,
media hours, daily caps and `crew stop` apply unchanged. Single decisions work at any time.

---

## D-2026-0125 - Reports, group posts and the daily look start now

**Date:** 2027-01-01. **Decided by:** the owner (board-direct), in answer to three questions and by approving the plan.

**Decision:**
1. The last two steps of Feature 042 (T005 and T006) start now. This lifts "the owner uses each step before the next one starts" for these two.
2. Two Facebook group posts are prepared a day, at 15:30 and 20:00 PKT. **The owner presses Post**, as in D-2026-0123.
3. The crew looks at one red or blocked item a day. It may open a fix pull request, which another model family reviews under the normal CI and
   merge rules. If only the owner can settle the item, it asks one question.

**Limits:** the posting hours of D-2026-0100 stay as they are, so the slots are 15:30 and 20:00 and not the 13:00 first offered. The daily look never
approves, publishes, or unblocks an item that waits for an owner ruling.
