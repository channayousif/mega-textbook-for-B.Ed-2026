# Curriculum Gaps & Discrepancies Log

Per Constitution Art. II.3, any ambiguity or mismatch between the **board Scheme of Study** and
the **course guides** is logged here and escalated to the curriculum owner (Yousif), never
invented or silently resolved.

Status: `open` (awaiting owner decision) · `resolved` (decision recorded).

> **Scheme of Study - final authority (2026-09-10).** The curriculum owner has designated
> `Scheme-and-Course-guides/B.Ed 4 Year 2026 revised after board.docx` as the **final authority**
> for the scheme of studies. `B.Ed 4 Year board.docx` is the superseded earlier scheme, retained
> for provenance only. What the revision changed (diff of the two extractions):
>
> | Course | Superseded scheme | **Revised scheme (authoritative)** |
> |---|---|---|
> | GPKS-402 Pakistan Studies 2(2-0) | Semester IV | **Semester II** |
> | GUHQ-301 Fehm-e-Quran I 1(0-1) | Semester II | **Semester III** |
> | GUHQ-400 Fehm-e-Quran II 1(0-1) | Semester III | **Semester IV** |
>
> Credit-hour totals move accordingly: **Sem II 18 -> 19**, **Sem IV 17 -> 16**; Sem III
> unchanged at 16; grand total still **132**. **Semester I is unchanged** by the revision.
>
> "Final authority" settles precedence *in general*, but each guide-vs-scheme conflict was still
> decided on its own merits by the owner, recorded per gap below.

---



---

## G-2026-01 - Sem I/II course guides extracted (was: pending PDF extraction)
- **Status:** resolved
- **Detail:** `1st 2026.pdf` and `2nd 2026.pdf` are text-extracted (via `pdfminer.six`/`pypdf` in a venv; `poppler-utils` needs root and was unavailable). Both follow the enriched 2026 structure: *Suggested Practical Activities (optional)*, *Suggested Instructional/Reading Materials*, *Teaching/Instructional Strategies*, *Practical Work*, *Assessment Criteria*, *Recommended Books*.
- **Confirmed course inventory (reconciled against the revised scheme, 2026-09-10):**
  - **Sem I (6, 18 CH):** GENG-300 Functional English · GNAS-301 Environmental Science · GICT-300 Application of ICT · GQUR-300 Quantitative Reasoning-I (Maths) · EFMP-301 Educational Psychology · EFMP-302 Teaching Profession.
  - **Sem II (7, 19 CH):** GQUR-301 Quantitative Reasoning-II (Statistics) · GSOS-301 Social Science (Sociology) · GENG-301 Expository Writing · EFMP-303 Educational Policies & Plans of Pakistan · EFMP-304 Critical Thinking & Reflective Practices · EFMP-305 Inclusive Education · **GPKS-402 Pakistan Studies** (moved in from Sem IV by the revision; the guide's "GPKS-302" is superseded, see G-2026-03).



---

## G-2026-02 - GNAS code mismatch (Sem I)
- **Status:** resolved (owner decision, 2026-09-10)
- **Detail:** Environmental Science is coded **GNAS-301** in the Sem I course guide but **GNAS-401** in both the superseded and the revised board scheme. The revision did not touch Semester I, so the conflict stands on its own.
- **Decision:** **GNAS-301** is authoritative. The Sem I course guide is the document teachers and students actually hold, the code is already the published content path (`docs/semester-1/gnas-301/`), and the scheme's `GNAS-401` is treated as a board-side numbering slip. This is the one case where the guide is taken over the scheme, decided deliberately rather than by the general precedence rule.
- **Credit-hour reconciliation:** the guide states only `Credit Hours 3` with no lab split; the scheme states `3 (2-1)`. The catalog previously carried an invented `3 (3-0)`. Resolved to **`3 (2-1)`** - code from the guide, split from the scheme, which is the same posture taken for GSOS-301 in G-2026-05.



---

## G-2026-03 - Pakistan Studies semester/code mismatch
- **Status:** resolved (revised scheme, 2026-09-10)
- **Detail:** The Sem II guide includes **GPKS-302 Pakistan Studies (2 CH)**. The superseded scheme listed Pakistan Studies as **GPKS-402** under **Semester IV**.
- **Decision:** **GPKS-402, Semester II, 2 (2-0).** The revised scheme moves Pakistan Studies into Semester II, which vindicates the guide on *placement* and the scheme on *code*. `GPKS-302` is a guide-side numbering slip and is not used anywhere.



---

## G-2026-04 - Fehm-e-Quran (GUHQ) code and semester
- **Status:** resolved (revised scheme, 2026-09-10)
- **Detail:** The superseded scheme listed **GUHQ-301 Fehm-e-Quran I (1 CH)** in Sem II, but the Sem II guide contained no such course; an "Understanding of Holy Quran I / **GUHQ-401**, Semester: 2nd" block appeared instead inside `3rd 2026.docx`.
- **Decision:** **GUHQ-301 Fehm-e-Quran I, Semester III, 1 (0-1)** and **GUHQ-400 Fehm-e-Quran II, Semester IV, 1 (0-1)**. The revision moves Fehm-e-Quran I from Sem II to Sem III, which explains both anomalies at once: the Sem II guide has no such course *because it moved*, and the block in `3rd 2026.docx` is where it now belongs. The guide's `GUHQ-401` is a guide-side numbering slip.



---

## G-2026-05 - GSOS-301 credit-hours mismatch (Sem II)
- **Status:** resolved (owner decision, 2026-09-10)
- **Detail:** Social Science (Sociology), GSOS-301, shows **3 CH** in the Sem II guide vs **2 (2-0)** in both the superseded and the revised scheme.
- **Decision:** **2 (2-0).** Credit-hour values are a property of the degree-awarding scheme, so the scheme governs. This is consistent with the Sem II total of **19 CH** in the revised scheme (3+2+3+3+3+3+2).

---



---

## G-2026-06 - EFMP-301 U1: no open-access source for "what education gives back to psychology"

- **Status:** **resolved** (owner decision `D-2026-0008`, 2026-09-20)
- **Decision:** accepted as disclosed. The prose already states the limit and attributes the claim to the guide bullet rather than to a source. If an open-access treatment is found, the improvement loop cites it.
- **Detail:** The EFMP-301 course guide's Chapter 1 lists "Relationship between psychology and
  education" as a bullet. The direction *psychology -> education* is well served by open-access
  material (Seifert & Sutton 2009). The reverse direction - what school practice contributes back
  to psychology - has no introductory-level open-access treatment I could verify. It is covered in
  `topic-02.mdx` from the guide bullet plus general knowledge, kept short and uncontroversial, and
  logged as a `no-external-source` row in `specs/content/efmp-301/sources/unit-01.md`
  (`author-unit` Step 1.4, Constitution Art. II.3).
- **Owner decision needed:** accept the general-knowledge treatment, supply a preferred source, or
  narrow the sub-topic (U1-6) at G1.

---

## Previously logged gaps

All five earlier discrepancies are resolved. New ambiguities found during G0 course intake for
Semesters III-VIII should be appended here as `G-2026-06` onward and escalated before any catalog
or content change (Art. II.3).

## EFMP-302 Unit 2 - two unresolved source references (2026-09-15, from the G3 review)

**Resolved 2026-12-25 (D-2026-0118 E).** (1) NACTE's own accreditation standards were read in full text
from `nacte.org.pk`: the 2009 edition (element 4.2, "Professional Conduct") and the edition in force since
January 2026 (Standard 6) both ask institutions for a code of ethics. They are bound as `nacte2009` and
`nacte2026`. They cover teacher-education institutions, not school teachers, and the unit says so. (2) The
four-step framework has no published source: a second search on 2026-12-25 found only this textbook. It stays
taught as guide-given and marked as unsourced. The two questions below are kept as the record.

**1. "NACTE guidelines" (sub-topic U2-09).** The course guide names these under Unit 2's codes of
conduct with no reference. A drafting note claimed they resolve to the *National Professional
Standards for Teachers* on the grounds that NACTE publishes no separate code of ethics. **That
claim was wrong and unsupported**: it was inferred from a search that returned nothing, not from a
document. G3 review evidence indicates NACTE publishes its own accreditation standards for teacher
education programmes, in which the national standards appear as a single indicator. That finding
could not be re-verified from the authoring host, which returns 404 for every `nacte.org.pk` path
tried, so it is recorded here rather than asserted in the unit.

**Needed**: the curriculum owner or a reviewer with access should identify which NACTE document
the guide means, confirm whether it contains conduct or ethics provisions, and either add it to
the course reading list or record that the guide's reference is unresolvable. The unit currently
tells the learner plainly that the reference is unverified and directs them to ask their tutor.

**2. The four-step Empathy, Context, Reflect, Action framework (sub-topic U2-11).** Named in the
guide's Unit 2 outline with no reference. It was mistakenly mapped to `ehrich2011` at drafting;
that paper contains a different five-part critical-incident model. No verifiable source has been
found. It is taught as guide-given and carries a `no-external-source` row in
`specs/content/efmp-302/sources/unit-02.md`.

**Needed**: identify the framework's origin, or confirm that it is the course guide's own
construction, so the unit can attribute it correctly.


**Unit 4 carried the same conflation (2026-09-19, from the G3 run-003 review).** Seven passages in Unit 4 asserted that Pakistani teacher education is *accredited against* the National Professional Standards. That states more than the `npst-pakistan-2009` declaration supports, which covers the ten standard names, the three-part division and the 2009 origin, and it collides with the finding recorded above that NACTE publishes its own accreditation standards. All seven now say the standards are what teacher education is *built to*, which the declaration does support. The underlying question is unchanged and still needs the decision described above.


---

## Intake evaluation, EFMP-302 (2026-09-19)

The following were raised by the first run of the intake evaluator (Constitution Art. VII.8),
in shadow mode, against the frozen bundle at commit `5debd4a`. Its record is at
`specs/content/efmp-302/intake/`. The evaluator recorded them rather than deciding them,
which is the correct outcome: none is determined by the course guide.



---

## G-2026-07 - EFMP-302 credit hours: two guide documents disagree with each other and one disagrees with the Scheme

- **Status:** **resolved** (owner decision `D-2026-0003`, 2026-09-20)
- **Decision:** `.specify/Course_guides_and_Scheme/` is a **superseded departmental variant set**,
  retained for provenance only. Credit hours for EFMP-301 and EFMP-302 stand at `3 (3-0)`, which
  `catalog/courses.json` already carries, so no content or catalog change follows. The Faculty
  guides' CLO numbering governs both courses' SLO traces, so those traces are unaffected too. A
  provenance README now sits in the folder, which is what stops this recurring for the six other
  courses with a file there.
- **Criterion:** `identity` (G0 intake). Constitution Art. II.3.
- **Detail:** The bundle binds two documents that both present themselves as the EFMP-302 course
  guide, and they are not the same document.

  | | `Scheme-and-Course-guides/1st 2026.pdf` | `.specify/Course_guides_and_Scheme/EFMP-302 Teaching Profession.pdf` |
  |---|---|---|
  | Issuing body | Faculty of Education, University of Sindh, Jamshoro | Dept of Early Childhood and Elementary Education, Elsa Qazi Campus, Hyderabad |
  | Credit hours | `3 (3-0)` (extract `extracted-text/1st 2026.txt:723`) | `03 (0-3)` (page 1) |
  | `Major:` line | `Professional Course- II` (extract `:718`) | absent |
  | CLO 1 / CLO 2 order | "Identify and exhibit" then "Define and explain" (`:748`, `:750`) | the reverse |
  | Unit outline 1.1 to 6.4 | identical between the two | identical |
  | Suggested Readings | the same 12 entries | the same 12 entries |

  The revised board Scheme, which the owner designated final authority on 2026-09-10
  (`Scheme-and-Course-guides/extracted-text/B.Ed 4 Year 2026 revised after board.txt:78-86`),
  gives `3 (3-0)`. `catalog/courses.json:45-50` carries `3 (3-0)`.
  `specs/content/efmp-302/content-spec.md:8` cites only the first guide document as its source
  and does not record that the second exists.

  `(3-0)` is three theory hours and no practical; `(0-3)` is the reverse. They describe different
  courses, and the difference bears on the Constitution Art. III.7 assessment default the spec
  falls back to at `content-spec.md:33-34`.

  Two consequences beyond the number itself. First, the **CLO numbering** differs between the two
  documents, and every unit in the spec traces its SLOs to CLOs **by number**
  (`content-spec.md:158, 277, 438, 562, 685-686, 807`), so those traces move if the standalone
  PDF is authoritative. Second, the general precedence rule the register's header records would
  give `3 (3-0)`, and G-2026-05 already decided for another course that "credit-hour values are a
  property of the degree-awarding scheme". That makes the answer look obvious, which is exactly
  the situation Art. VII.8.2 and the decision log's non-delegated boundary address: the register's
  own header states that each guide-vs-scheme conflict "was still decided on its own merits by the
  owner", and no entry adjudicates EFMP-302. **Not decided here.**

- **Needed, and from whom:** the curriculum owner, to state (a) which of the two documents is the
  authoritative EFMP-302 course guide, or that one is superseded and should be marked so, and
  (b) the credit-hour value that follows. If the standalone PDF is superseded, a provenance note
  in `.specify/Course_guides_and_Scheme/` would stop this recurring for every course in that
  folder, which has no README and no extracted text.
- **Blocks:** `catalog/courses.json` `credit_hours` for EFMP-302; the numeric CLO traces in all
  six unit sections; proposed `D-2026-0004` is written to exclude the credit-hour split for this
  reason.

- **Generalised after the evaluation (2026-09-20).** EFMP-302 is not the only case, and the
  pattern is cleaner than one course suggests. `.specify/Course_guides_and_Scheme/` holds a
  **departmental variant set** of guides, and where one exists it states `(0-3)`:

  | Course | `.specify/` departmental guide | Faculty guide (`1st 2026`) | Revised Scheme (authority) | `catalog/courses.json` |
  |---|---|---|---|---|
  | EFMP-301 | `03 (0-3)` | `03`, no split stated | `3 (3-0)` | `3 (3-0)` |
  | EFMP-302 | `03 (0-3)` | `3 (3-0)` | `3 (3-0)` | `3 (3-0)` |

  So for EFMP-302 two of the three authorities already agree on `(3-0)` and only the departmental
  guide dissents; for EFMP-301 the Faculty guide states no split at all, so the only conflict is
  the departmental `(0-3)` against the Scheme's `(3-0)`. **EFMP-301 Unit 1 is certified and
  published**, which is why this is recorded rather than left for whenever that course is next
  opened.

  This makes the question one decision rather than fourteen: **is
  `.specify/Course_guides_and_Scheme/` a superseded departmental variant set, or an authority?**
  One answer settles both courses and the six other files in that folder. The folder has no
  README, no extracted text and no provenance note, which is why nothing had noticed it.

  Still not decided here. G-2026-05 held that credit-hour values are a property of the
  degree-awarding scheme, which points at `(3-0)`, and the register's header records that each
  conflict is decided on its merits by the owner.



---

## G-2026-08 - EFMP-302 Unit 4: five sub-topics authored under bare guide headings, undisclosed

- **Status:** **resolved** (owner decision `D-2026-0009`, 2026-09-20)
- **Decision:** `U4-08` to `U4-12` confirmed as authored decompositions of bare guide headings 4.3 and 4.4, on the same footing as Units 2 and 5. Unit 4's preamble now carries the "expansion, not a transcription" disclosure; the same false claim was corrected in Units 1, 3 and 6.
- **Criterion:** `coverage` (G1 unit-spec).
- **Detail:** The spec's six `### Sub-topic checklist` tables carry 78 rows against 53 guide leaf
  bullets. No guide bullet is dropped, and most of the excess is legitimate decomposition of
  compound bullets. **Fourteen rows have no guide bullet ancestor**, because they sit under guide
  headings that carry no bullets at all: guide 2.1 (`U2-01` to `U2-04`), 4.3 (`U4-08`, `U4-09`),
  4.4 (`U4-10` to `U4-12`), 5.3 (`U5-11`, `U5-12`), 6.4 (`U6-12`, `U6-13`), plus `U6-01` taken
  from the 6.1 heading itself.

  Units 2, 5 and 6 disclose this in terms
  (`content-spec.md:300-305`, `:706-709`, `:830-832`), and Units 2 and 5 additionally carry
  recorded owner confirmations of their topic partitions. **Unit 4 discloses nothing.** It states
  at `content-spec.md:579` that its checklist is "One row per leaf bullet of course-guide sections
  4.1-4.4". Guide 4.3 and 4.4 have no leaf bullets, and 4.1 and 4.2 were split, so the statement
  is wrong, and a reader checking the spec against the guide is told not to expect what is there.

  `U4-12`, "What happens when a standard is used for a purpose it was not designed for", is the
  sharpest case: a substantive critical-perspective sub-topic with no guide ancestor of any kind.
  It is a good sub-topic. Criterion 4 is nonetheless explicit that additions are escalations, and
  the guide is silent on whether a course may teach the limits of the standards it teaches.

  Three further inaccuracies in the spec's own account of its derivation, reported together
  because they are the same class of error:
  - `content-spec.md:706-707` says the guide's Unit 5 outline "carries ten leaf bullets across
    three headings" with 5.3 contributing none. The actual count is **eight** (5.1 has six, which
    the same spec states correctly at `:731`; 5.2 has two).
  - `content-spec.md:458` makes the "one row per leaf bullet" claim for Unit 3, where guide 3.5's
    single bullet became three rows.
  - `content-spec.md:830` makes it for Unit 6 sections 6.1 to 6.3, where 6.1's two bullets became
    three rows.

- **Needed, and from whom:** the curriculum owner, to confirm or revise the five Unit 4 rows
  `U4-08` to `U4-12` as authored decompositions of bare guide headings 4.3 and 4.4, on the same
  footing as the confirmations already recorded for Units 2 and 5; and to direct that Unit 4's
  checklist preamble carry the same "expansion, not a transcription" disclosure the other expanded
  checklists carry. The four miscounted derivation notes are authoring corrections and need no
  owner decision, only a fix.
- **Blocks:** Unit 4's `### Sub-topic checklist`. Proposed `D-2026-0005` approves only the
  completeness half of criterion 3 for this reason.



---

## G-2026-09 - EFMP-302 reading list: one entry filed as guide-required is not in either guide, and one guide entry has no locator

- **Status:** **resolved** (owner decision `D-2026-0010`, 2026-09-20)
- **Decision:** `kwakman2003` re-filed to `### Curated-supplementary` (no guide lists it); `icka2024` stays guide-required with its locator recorded unresolvable, cited at bibliographic level only.
- **Criterion:** `readings` (G0 intake).
- **Detail:** Both bound guide documents list exactly **12** Suggested Readings
  (`Scheme-and-Course-guides/extracted-text/1st 2026.txt:923-990`, and the identical list in the
  standalone PDF). The spec's `### Guide-required` table carries **13**
  (`specs/content/efmp-302/content-spec.md:59-75`).

  1. **`kwakman2003`** (`:71`), Kwakman, K. (2003), *Teaching and Teacher Education* 19(2),
     149-170, is the extra entry. It is in neither guide. It is a real and correctly cited work,
     and its own note records that the bibliographic record was verified via OpenAlex on
     2026-09-15, so this is not a fabrication finding. It is a **filing** finding: the table
     asserts by its heading that the guide requires the entry, and it does not, and Unit 6 then
     carries it into `**Mapped readings**` (`:874`) and into a scope-discipline paragraph (`:877`)
     on that footing.
  2. **`icka2024`** (`:73`) gives "(open access - journal site)" and **no DOI and no URL**.
     Criterion 5 requires each entry to be resolvable to a real work, and this one is not
     resolvable from the bound inputs. The incomplete reference originates in the guide, not in
     the spec.
  3. **Monographs, recorded because `D-2026-0001` binds them.** Five guide-required entries are
     print books with no retrievable text: `brookfield2017`, `carr2000`, `day1999`, `guskey2000`,
     `hurst2009`. `D-2026-0001` is confirmed and corpus-wide, so an author may flag and proceed,
     but each binds the author to **title-level support only** unless a copy is obtained. They are
     mapped across Units 1, 2, 3 and 6, so four of six units rest part of their source base on
     title-level support. This is recorded so a G3 reviewer of those units inherits it rather than
     rediscovering it; no decision is requested on this item.

- **Needed, and from whom:** the curriculum owner, to decide whether `kwakman2003` moves to
  `### Curated-supplementary` or whether a guide document not in this bundle lists it; and to
  supply a resolvable locator for `icka2024`, or to record the guide's reference as unresolvable
  in the manner G-2026-06 uses.
- **Blocks:** the `### Guide-required` table. Criterion 5 is not approved.



---

## G-2026-10 - EFMP-302 CLO 4 has no unit whose guide topics deliver it

- **Status:** **resolved** (owner decision `D-2026-0011`, 2026-09-20)
- **Decision:** recorded as a guide drafting artefact. No content is invented for it, and the CLO list now states that Units 5 and 6 tracing to CLO 4 by number is not evidence of coverage.
- **Criterion:** `outcomes` (G1 unit-spec).
- **Detail:** Guide CLO 4 is "Develop skills to plan, implement, and evaluate teaching strategies
  for diverse learners" (`Scheme-and-Course-guides/extracted-text/1st 2026.txt:752-754`;
  `content-spec.md:26`). Unit 5 (`:685-686`) and Unit 6 (`:807`) both name it as an ancestor of
  their SLOs. Neither unit's guide topics support it: Unit 5 covers workload, burnout,
  multilingual and multi-grade classrooms, accountability, stakeholder expectations, status,
  digital professionalism and responding to challenges; Unit 6 covers CPD, career stages,
  development routes and a personal plan. Neither teaches planning, implementing or evaluating a
  teaching strategy, and no other unit claims CLO 4.

  This is a hole in the **guide**, not in the spec. The guide's own six-unit outline contains no
  instructional-planning content anywhere, so no faithful derivation of it can discharge CLO 4.
  The spec's response was to attach the outcome to the two units with the loosest fit, which
  produces a trace that reads as satisfied and is not.

  The guide therefore does not determine how CLO 4 is discharged, which is the condition for
  escalation rather than decision.
- **Needed, and from whom:** the curriculum owner, to decide whether CLO 4 is discharged elsewhere
  in the programme (EFMP-301 or a methods course), whether it is a drafting artefact in the guide
  that should be recorded as such, or whether EFMP-302 must carry content for it that the guide
  does not list. Until then, the Unit 5 and Unit 6 CLO traces should not be read as evidence that
  CLO 4 is covered.
- **Blocks:** the Unit 5 and Unit 6 CLO traces. Criterion 4 is not approved.



---

## G-2026-11 - `D-2026-0002`'s superseded Unit 6 design survives in EFMP-302's course review plan

- **Status:** **resolved** (owner decision `D-2026-0004`, 2026-09-20)
- **Decision:** `D-2026-0002` extends beyond Unit 6 for this course. The *One-term PD plan*
  practicum item in `content-spec.md` "## Course review plan" is corrected to the one-page design,
  with the superseded wording recorded rather than deleted.
- **Criterion:** `blueprint` (G1 unit-spec), and a scope question about an existing decision.
- **Detail:** `D-2026-0002` (confirmed, curriculum owner, 2026-09-19) settles Unit 6's activity
  design as the **one-page** development plan and records the competing **one-term** design,
  "which named one activity from each 'ways to continue developing' category", as superseded. The
  spec applies that inside Unit 6 and records the supersession openly
  (`content-spec.md:817-822`, `:886-887`).

  `content-spec.md:151-152`, in the course-level `## Course review plan`, still lists a practicum
  brief called *One-term PD plan*: "build a personal professional-development plan naming one
  activity from each 'ways to continue developing' category". That is the superseded design,
  verbatim.

  It survived legitimately. `D-2026-0002`'s **Applied in** field names only "`content-spec.md`
  '## Unit 6'", and its **Limits** say "Settles Unit 6 only", so the course-level section was
  outside its declared reach. `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md` states
  that `## Course review plan` is "Not parsed by any gate", and the spec repeats this at `:123`,
  so nothing deterministic could have flagged it.

  The substantive question is not clerical. `D-2026-0002`'s basis records that Unit 6's
  `topic-04.mdx` "argues directly against building a plan from one activity per category". A
  trainee who reaches the end-of-course review would therefore be set a practicum built on a
  design the unit they learned it from teaches against.
- **Needed, and from whom:** the curriculum owner, to decide whether `D-2026-0002` extends to the
  course review plan (in which case the *One-term PD plan* brief is superseded there too and a
  replacement brief is needed), or whether a course-level practicum may deliberately differ from
  the unit design. This is a scope extension of a confirmed decision, which Art. VII.8.2 places
  outside an evaluator's reach.
- **Blocks:** the `## Course review plan` practicum briefs, and, downstream, the eventual
  `course-review.mdx`.



---

## G-2026-12 - The intake bundle omitted inputs its own criteria depend on

- **Status:** resolved (developer fix, 2026-09-19)
- **Detail:** `intakeRoots()` in `scripts/prepare-intake-evidence.mjs` bound only
  `content-spec.md` from the course directory. The `coverage` criterion therefore could not see
  `coverage/unit-NN.md`, which the spec references in six places, and the `structure` criterion
  could never fully pass on any course because `contracts/` was unbound. The evaluator marked the
  affected clause `unverified` rather than let unbound material support an approval, and raised
  the omission against the bundle.
- **Fix:** the whole `specs/content/<code>/` tree and `contracts/` are now bound, taking the
  bundle from 48 inputs to 94. `bound()` additionally excludes `/intake/` alongside `/reviews/`,
  so an evaluator's own record cannot invalidate the evidence it rests on (ADR-0019 s3).
- **Note:** this is recorded rather than silently fixed because it is the class of defect that
  matters most in a governance tool - a criterion that cannot reach its own evidence still
  reports a verdict.

---

## Intake evaluation, EFMP-304 (2026-09-20)

Raised by the intake evaluator (Constitution Art. VII.8) against the frozen bundle at commit
`778b76e`, manifest `specs/content/efmp-304/intake/manifest.json`, manifest digest
`94eee898b92dc0c1bc9845fc06afe60629456bd35c0ff667ac04bfb142efd769` (56 inputs, recomputed with
`manifestFor()` and matching the bundle exactly). The evaluator's record is at
`specs/content/efmp-304/intake/evaluation.md`. Both items below are recorded rather than decided:
neither is determined by the course guide, and Art. VII.8.2 names both classes explicitly.



---

## G-2026-13 - EFMP-304 has no guide week schedule, but the content-spec contract requires the section

- **Status:** **resolved** (owner decision `D-2026-0012`, 2026-09-20)
- **Decision:** the contract is amended, not the spec. A guide-silent course may record the section as guide-silent, or record a derived distribution clearly labelled as derived with its basis stated. EFMP-304's existing schedule conforms without change.
- **Criterion:** `partition` (G0 intake / G1 unit-spec).
- **Detail:** The EFMP-304 guide block
  (`Scheme-and-Course-guides/extracted-text/2nd 2026.txt:609-756`) carries a course description,
  six course outcomes, a six-unit topic outline, a reading list and a marks table. It carries
  **no week table of any kind**. `specs/007-content-depth-standard/contracts/content-spec-v2.md:43`
  nonetheless makes `## Week schedule` a required course-level section, and
  `specs/008-rich-unit-pedagogy/contracts/content-spec-v3.md:115` carries it forward as a section
  the human Content gate reads.

  `specs/content/efmp-304/content-spec.md:130-147` supplies one, marked "Derived, not guide-given"
  and described as proportional to sub-topic count and technical density. It allocates a
  **16-week** term as 3/2/3/3/2/3 weeks across Units 1 to 6, and each `## Unit N` subsection
  repeats its band on its first line (`:201`, `:324`, `:418`, `:517`, `:611`, `:711`).

  Two things are undetermined, not one. First, the **term length**: nothing in the bundle states
  that an EFMP-304 term is 16 weeks. Second, the **distribution**: Unit 3 is given three weeks for
  four sub-topics while Unit 5 is given two weeks for five, on a density judgement the guide gives
  no basis for. The spec is candid that this is a judgement and asks for it to be escalated if the
  evaluator agrees; the evaluator does agree. The unit partition itself is guide-determined and is
  approved separately under `D-2026-0006`; only the calendar is at issue here.

- **Needed, and from whom:** the curriculum owner, to state the term length EFMP-304 is taught
  over and either to confirm the proposed 3/2/3/3/2/3 distribution or to supply another; or,
  alternatively, to direct that `## Week schedule` be recorded as guide-silent for this course in
  the manner Art. III.6 uses for the optional enrichment sections, in which case the contract's
  requirement needs amending rather than filling.
- **Blocks:** `## Week schedule` and the "Weeks N-M" line opening each of the six `## Unit N`
  subsections. Nothing else: `D-2026-0006` and `D-2026-0007` are written to exclude the calendar.



---

## G-2026-14 - EFMP-304's entire guide reading list is print-only, and Units 1 to 3 rest on one unopenable book

- **Status:** **resolved** (owner decision `D-2026-0013`, 2026-09-20)
- **Decision:** the G2 open-access floor is binding (2 sources per unit for Units 1-3, 1 for Units 4-6). Monographs cited at title level with the limit stated at point of use; `pendrey2022` method-only. Author now; deepen sourcing if texts are obtained.
- **Criterion:** `readings` (G0 intake).
- **Detail:** The guide lists seven works at
  `Scheme-and-Course-guides/extracted-text/2nd 2026.txt:720-741`. All seven are **monographs**.
  None carries a DOI, none is open access, and none served its text to this host. Every one of the
  seven nonetheless **resolves to a real work**, which the evaluator checked against Open Library
  on 2026-09-20 (an external registry, not a bound input):

  | Key | Resolves | Guide's record | Correction in the spec |
  |---|---|---|---|
  | bassham2010 | Bassham, Irwin, Nardone & Wallace, McGraw-Hill, 4th ed. 2010 | correct | edition added |
  | jasper2003 | Jasper, Nelson Thornes, 2003 | correct | none |
  | boud2013 | Boud, Keogh & Walker, Routledge 2013 (orig. Kogan Page 1985) | correct | editors and 1985 origin added |
  | pendrey2022 | Pendrey, Routledge / Taylor & Francis, 2022 | correct | none |
  | brookfield2017 | Brookfield, Jossey-Bass / Wiley, 2017 (2nd ed.; 1st 1995) | correct | edition and imprint added |
  | osterman2004 | Osterman & Kottkamp, **Corwin Press**, 2004 | "Thousand Oaks, CA: Crown" | publisher corrected |
  | taggart2005 | Taggart & Wilson, **Corwin Press**, 2005 | "Thousand Oaks, CA: Crown" | publisher corrected |

  The spec's claim at `specs/content/efmp-304/content-spec.md:101-102` and `:826-828` that the
  guide's "Crown" is a slip for Corwin Press is therefore **confirmed**, for both entries. That is
  recorded here for the owner's information and needs no decision: no bibliographic fact is in
  dispute.

  What needs a decision is **usability**. Article VII.8.2 requires an evaluator to escalate "an
  absent or unusable reading list" rather than decide it, and three findings bear on usability:

  1. **Units 1 to 3 are single-sourced on a book the host cannot open.**
     `content-spec.md:271`, `:375` and `:470` each map their whole unit to `bassham2010` alone.
     `D-2026-0001` permits an unretrievable source to be flagged and passed, but its Limits bind
     the author to what the declaration supports. The spec states the consequence itself at
     `:104-109`: title-level support "is not enough to carry the specific claims Units 1 to 3
     need (a named list of critical-thinking standards, named deductive patterns, a
     validity/strength distinction)". Those are the load-bearing claims of three of the six units.
  2. **`pendrey2022` is scoped against the guide's own stated audience.** The guide states twice
     that the course is for secondary teachers (`:632-633` "prospective secondary school
     teachers"; `:665` "at the secondary school level") and then requires a reading whose subtitle
     is "A practical guide to the early years" (`:730`). The spec confines it to method only
     (`:99`, `:567`, `:765`), which is a sound authoring discipline, but whether a guide-required
     reading may be used against the audience the same guide names is a question the guide does
     not answer, because the guide is where the tension sits.
  3. **The spec's remedy is a rule the guide does not contain.** `:118-128` sets a binding G2
     floor: Units 1 to 3 must each bind at least two verifiable open-access sources before
     authoring, Units 4 to 6 at least one, resolved through Crossref, OpenAlex, ERIC or DOAJ. The
     evaluator judges the floor **well designed and insufficient as a substitute for a decision**.
     It is well designed because it refuses to pre-write citations, which is what produced
     EFMP-302's `sources` failures. It is not a substitute because it converts a guide-level
     problem into an authoring obligation that no gate enforces, and because `D-2026-0005`
     (confirmed 2026-09-20) now holds ADR-0019's two-cycle repair limit with no blanket waiver.
     The spec's own risk note at `:109` says this is "the same failure mode that cost EFMP-302
     seven G3 cycles". Under `D-2026-0005` those seven cycles are no longer available, so a unit
     that reaches G3 under-sourced has two cycles and then routes to the content-improvement loop.

- **Needed, and from whom:** the curriculum owner, to decide (a) whether the seven print
  monographs constitute a usable basis for authoring EFMP-304 as they stand, or whether copies of
  `bassham2010` in particular must be obtained before Units 1 to 3 are drafted; (b) whether the
  proposed G2 open-access floor is adopted as a binding requirement, adopted with different
  numbers, or declined; and (c) whether `pendrey2022` is used method-only as the spec proposes, is
  set aside for this course, or is replaced.
- **Blocks:** `## Reading list` in full, and the `**Mapped readings**` line of every unit.
  Criterion 5 is **not approved**, and `D-2026-0007` is written to exclude it.



---

## G-2026-15 - Recording an intake decision invalidates the manifest that decision binds to

- **Status:** **resolved** (developer fix, 2026-09-20)
- **Fix:** `intakeRoots()` no longer binds `specs/decisions/log.md` or `specs/gaps.md`. They move
  to a separate `registers` field on the manifest, which records their digests at read time so an
  auditor can still see exactly what the evaluator read, but which does not bear on freshness.
  The principle is **bind what you do not write**: an evaluator reads those registers *and*
  records its result in them, so binding them made every approval void its own manifest the
  moment it was written. G3 review is the opposite case and keeps them bound in `manifestRoots()`,
  because a reviewer reads those rulings and never writes to them - that binding was added for a
  real reason (Unit 6's run-007 finding A1) and is unaffected.
- **Note:** this is the second bundle defect found by an evaluator on its own inputs, after
  G-2026-12. Both were found only by running the thing for real, which is the argument for the
  shadow-then-live sequence rather than either alone.
- **Criterion:** none. This is a defect in the intake bundle, raised against the tool, in the
  manner `G-2026-12` was.
- **Detail:** `intakeRoots()` in `scripts/prepare-intake-evidence.mjs:38-53` binds
  `specs/decisions/log.md` and `specs/gaps.md`. `bound()` in `scripts/lib/review-evidence.mjs`
  excludes `/reviews/`, `/intake/`, `tasks.md` and `/.staging/` so that "recording a result does
  not invalidate the evidence it rests on", and commit `778b76e` added `/intake/` for exactly that
  reason. **It does not exclude the two registers.**

  For G3/G5 that is correct: a reviewer reads `specs/decisions/log.md` and never writes to it. For
  intake evaluation it is not, because `.claude/skills/evaluate-intake/SKILL.md` **requires** the
  evaluator to append its approval to `specs/decisions/log.md` and its escalations to
  `specs/gaps.md`. The required act therefore voids the digests the approval binds to. Measured on
  this run, immediately after recording `D-2026-0006`, `D-2026-0007`, `G-2026-13` and `G-2026-14`:

  ```
  bound inputs whose digest now differs from the frozen manifest:
    [ 'specs/decisions/log.md', 'specs/gaps.md' ]
  newly bound paths not in the frozen manifest: (none)
  ```

  The other 54 of 56 inputs are unchanged. This did not surface on the EFMP-302 run because that
  run was shadow and wrote nothing; this is the first live run.

  The consequence is not cosmetic. Art. VII.8.5 makes an approval void when a bound input changes,
  so as it stands every intake approval is void the instant it is recorded, and a later reader
  cannot distinguish "the spec's guide was edited under this approval" from "the evaluator wrote
  the approval down".
- **Suggested fix:** exclude `specs/decisions/log.md` and `specs/gaps.md` from the intake bundle's
  bound set, or, better, bind them by the commit they were read at rather than by content digest,
  so that an owner ruling landing after the evaluation still visibly invalidates it while the
  evaluator's own record does not. The two exclusion lists in `review-evidence.mjs` and
  `prepare-intake-evidence.mjs` must stay identical, which is what `778b76e` established.
- **Blocks:** nothing substantive. `D-2026-0006` and `D-2026-0007` each carry a note pointing here
  so a reader checking their digests knows why two of 56 differ.



---

## G-2026-16 - EFMP-304's term length and week distribution are the spec's construction, not the guide's

- **Status:** **resolved** (owner decision, 2026-09-20)
- **Criterion:** `partition` (G0 intake / G1 unit-spec), calendar only. The unit partition itself
  **is** guide-determined and is approved separately under `D-2026-0015.2`; only the calendar is
  at issue here, exactly as `G-2026-13` was written.
- **Why this is not `G-2026-13` reopened.** `G-2026-13` asked whether a contract may require a
  section a guide cannot supply. The owner answered that in `D-2026-0012` by amending the
  contract, and that question is closed. But `D-2026-0012`'s own Decision text ends "**for an
  evaluator to approve or escalate**", and its Applied-in line says the schedule "conforms"
  without change, which settles the **form** and expressly leaves the **substance** to this gate.
  This entry is the second of the two dispositions that ruling reserved. Approving it would have
  meant asserting that the guide determines a sixteen-week term, and it does not.
- **Detail:** the EFMP-304 guide block
  (`Scheme-and-Course-guides/extracted-text/2nd 2026.txt:609-756`) carries a course description,
  six course outcomes, a six-unit topic outline, a reading list and a marks table. It carries
  **no week table of any kind**, and no statement of term length or contact hours. The revised
  board Scheme contains the word "week" **nowhere at all**.

  This silence is deliberate, not an extraction artefact. **The same guide file carries week
  tables for other courses**: EFMP-305 Inclusive Education is laid out week by week from
  `2nd 2026.txt:225` ("UNIT 1: Foundations of Inclusive Education(2 Weeks)", "Week-1 ...",
  "Week-2 ..."). The guide is able to express a calendar and does not do so for EFMP-304.

  `specs/content/efmp-304/content-spec.md:130-147` supplies one, correctly marked "Derived, not
  guide-given" and described as proportional to sub-topic count and technical density. It
  allocates a **16-week** term as 3/2/3/3/2/3 across Units 1 to 6, and each `## Unit N` subsection
  repeats its band on its first line (`:201`, `:332`, `:426`, `:525`, `:619`, `:719`).

  Two things are undetermined, not one. First, the **term length**: nothing in the 54 bound inputs
  states that an EFMP-304 term is sixteen weeks. Second, the **distribution**: the stated basis is
  "proportional to sub-topic count", but the allocation is not proportional to sub-topic count and
  the spec says so itself at `:146-147` - Unit 3 receives three weeks for four sub-topics while
  Unit 5 receives two for five. The work is therefore being done by "technical density", which is
  a pedagogical judgement, and the guide supplies no basis for it. The spec is candid that this is
  a judgement and asks for it to be escalated if the evaluator agrees. The evaluator agrees.
- **Needed, and from whom:** the curriculum owner, to state the term length EFMP-304 is taught
  over and either to confirm the proposed 3/2/3/3/2/3 distribution or supply another; or to direct
  that `## Week schedule` be recorded as guide-silent for this course, which `D-2026-0012` now
  expressly permits as the alternative.
- **Decision (2026-09-20):** the owner confirmed the spec as written. EFMP-304 is taught over a
  **16-week** term, distributed **3/2/3/3/2/3** across Units 1 to 6. The "Weeks N-M" line opening
  each `## Unit N` subsection and the `## Week schedule` table are therefore confirmed, not
  guide-given, and the derivation basis the spec itself states ("proportional to sub-topic count
  and technical density") stands as the pedagogical judgement. The distribution is retained as
  authored: Unit 3 carries the fewest sub-topics and the most weeks on purpose (four guide
  bullets on deductive and inductive form are denser per bullet than anything else in the
  course), and Unit 3's band was the very disproportion the evaluator flagged - it is confirmed
  deliberately, not in error.
- **Blocks:** ~~`## Week schedule` and the "Weeks N-M" line opening each of the six `## Unit N`
  subsections.~~ **Unblocked by the decision above.**



---

## G-2026-17 - `D-2026-0013`'s open-access floor is binding on paper and enforced by nothing

- **Status:** **resolved** (developer fix, 2026-09-20)
- **Fix:** `scripts/check-source-floor.mjs`, wired into `CONTENT_GATES` and CI. A course declares
  `open_access_floor` in its content-spec front matter; the gate counts rows in each unit's
  `sources/unit-NN.md` that name a registry (Crossref, OpenAlex, ERIC, DOAJ, ...) **and** carry an
  ISO date in the same row, and fails below the floor. EFMP-304 now declares `D-2026-0013`'s
  numbers: 2 for Units 1-3, 1 for Units 4-6. Opt-in, so courses with adequate guide reading lists
  are unaffected.
- **Both halves of the token are required, deliberately.** A registry name with no date is
  unfalsifiable; a date with no registry says nothing about what was checked. Seven fixture tests
  pin that, plus the missing-file and no-floor cases - without them "the gate passes" would prove
  nothing, since it is vacuous on the real tree until EFMP-304 has authored units.
- **What it does not do:** it proves an author looked something up, not that the source supports
  the sentence citing it. Only a reviewer establishes that. This is a floor, not a substitute for
  G3 - which matters more now that Art. VII.7(a) publishes before review.
- **Criterion:** `readings` (enforcement, not presence). The criterion itself **passes**: the
  guide's list is present at `2nd 2026.txt:720-741` and all seven entries resolve to real works.
  Whether that list is *usable* was escalated as `G-2026-14` and settled by the owner in
  `D-2026-0013`. **This entry does not reopen that ruling.** It reports that the mitigation the
  ruling rests on has no mechanism behind it.
- **Detail:** `D-2026-0013` accepted a print-only reading list on an explicit condition: at least
  two verified open-access sources bound per unit for Units 1 to 3 and at least one for Units 4 to
  6, "resolved through a named registry and recorded with the date of verification". Its own Basis
  says Units 1 to 3 need "a named list of critical-thinking standards and a formal definition of
  validity, which title-level support cannot carry". The floor is therefore the whole reason the
  ruling is safe. Three findings, each verified against the bound inputs:

  1. **No gate counts open-access sources.** `grep -rn "open-access-substitute" scripts/` returns
     **zero matches**. The `Kind` vocabulary is defined in
     `specs/007-content-depth-standard/contracts/sources-consulted.md` and parsed into `keyKind` at
     `scripts/lib/unit-depth.mjs:224-229` and `:451-454`, but only the value
     `no-external-source` is ever branched on. Nothing anywhere counts rows per unit, so
     "at least two" and "at least one" are enforced by no deterministic check.
  2. **The record the floor demands has nowhere to go.** `content-spec.md:119-121` requires the
     registry and the date of verification to be recorded in `sources/unit-NN.md`. That file's
     contract defines exactly five columns, `Key | Citation | URL/DOI | Supports | Kind`, and has
     **no column for a registry and none for a verification date**. A search of the depth-gate
     scripts and both content-spec contracts for "verification date", "date of verification",
     "verified on" or "registry" returns nothing. An author complying in full has no conformant
     place to put the evidence, and an auditor has no field to read it from.
  3. **The reader who would have caught it has been removed.** Constitution v5.0.0 Art. VII.7(a)
     publishes a unit on deterministic gates with **no reviewer having read it**, and
     `D-2026-0014` supplies the standing authorisation naming the 15 catalogued courses. EFMP-304
     is one of them (14 semester courses plus 1 track course in `catalog/courses.json`). The
     style guide is explicit that whether an `open-access-substitute` is genuinely on-topic is
     **human Content gate only**. On this course's actual publication path there is no human
     Content gate before readers.

  Taken together: a unit could be authored from the seven unopened monographs alone, bind zero
  open-access sources, pass every deterministic gate, and publish under the "Draft - expert review
  pending" notice, with the breach of `D-2026-0013` invisible to every mechanism in the
  repository. `D-2026-0014` already records the owner accepting that gates prove shape and not
  truth; this entry reports that for **this** course the accepted residual risk is larger than the
  ruling that created it assumed, because the compensating control does not exist.
- **Needed, and from whom:** the curriculum owner, to choose one of:
  (a) instrument the floor - add a per-unit minimum count of `open-access-substitute` rows to
  `scripts/check-unit-depth.mjs`, and add registry and verification-date columns to the
  sources-consulted contract, so `D-2026-0013` becomes checkable;
  (b) require a human read of EFMP-304 Units 1 to 3 before they leave the gate-checked tier,
  narrowing `D-2026-0014` for this course only; or
  (c) record that the floor is advisory, which would mean `D-2026-0013`'s Basis no longer holds
  and `G-2026-14` needs deciding again on different grounds.
- **Blocks:** **nothing at G0/G1, and not authoring.** The spec faithfully expresses the ruling it
  was given; the defect is in the instrumentation, not the derivation, so it is not a reason to
  withhold `status: approved`. It is recorded as a condition the owner should close **before any
  EFMP-304 unit is published** under `D-2026-0014`.



---

## G-2026-18 - An EFMP-304 decision entry invalidates EFMP-302's review evidence

- **Status:** **resolved** (developer fix, 2026-09-20)
- **Fix:** `specs/decisions/log.md` leaves the freshness-bearing manifest, and reports bind the
  **entries they cite** instead, through a new optional `rulings: {code: digest}` field that
  `validateReport` verifies with `rulingDigest()`.
- **Strictly stronger than what it replaces.** The whole-file digest proved a reviewer held *some*
  version of the register but never that the ruling it relied on was the one it read. Now a
  changed cited ruling invalidates the reports that rested on it, and an unrelated new entry
  touches nothing. Verified both directions in `tests/review/evidence.test.mjs`, and against the
  live case: appending a decision no longer moves EFMP-302's five gate-checked units.
- **Note:** this is the second half of the change `G-2026-15` began. The plan recorded that the
  two halves had to ship together or not at all; they were split, and this gap is what that cost -
  an EFMP-304 intake decision turned CI red across a different course.
- **Criterion:** none. This is a defect in the evidence-binding machinery, raised against the
  tool, in the manner `G-2026-12` and `G-2026-15` were. It does not affect any verdict in
  `D-2026-0015` or `D-2026-0016`.
- **Detail:** measured on this run. Before recording anything, `npm run check:pipeline-gate`
  exited **0** ("2 certified, 5 gate-checked"). Immediately after appending `D-2026-0015` and
  `D-2026-0016` to `specs/decisions/log.md`, the same command exits **1** with five findings:

  ```
  - EFMP-302 Unit 2 .. Unit 6: G2 en-draft: stale or incomplete input manifest
  ```

  The cause is `manifestRoots()` in `scripts/lib/review-evidence.mjs`, which binds
  `specs/decisions/log.md` for G3/G5 by **whole-file content digest**. That binding is deliberate
  and the comment beside it gives good reasons: owner rulings decide review outcomes, so a new
  ruling should re-open a review that rested on the old state. `G-2026-15` unbound the two
  registers for the **intake** bundle only, so that an evaluator's approval no longer voids its
  own manifest. It did not, and was not meant to, address the cross-course case.

  The consequence is that an EFMP-304-scoped entry invalidates the evidence of five **EFMP-302**
  units that are already published in the Art. VII.7(a) gate-checked tier, for a ruling that
  cannot possibly bear on them. This is the same blast-radius problem ADR-0027 already solved once
  for `content-spec.md`, where `sliceSpec()` replaces other units' sections with a placeholder so
  that editing Unit 6 does not invalidate Unit 3. The decision log has no equivalent slicing, so
  every entry is global.

  Left unaddressed, the effect is that CI goes red after every recorded decision and the five
  EFMP-302 units need their G2 evidence regenerated each time, which trains whoever is on the
  other end to regenerate evidence reflexively rather than ask what changed. That is the exact
  habit the binding exists to prevent.
- **Needed, and from whom:** a developer, to narrow the binding rather than remove it. Options,
  in preference order: (a) bind the decision log by the **commit** it was read at rather than by
  content digest, which is the fix `G-2026-15` already suggested and which keeps a later ruling
  visibly invalidating an earlier acceptance; (b) slice the log the way `sliceSpec()` slices the
  content-spec, so a review binds only the entries whose Scope names its course plus every
  corpus-wide entry; (c) leave it and accept the churn, recorded as a deliberate choice.
- **Blocks:** nothing in this evaluation. Reported because `check:pipeline-gate` is now red on
  `provisional-review-publication-tier` as a direct and expected result of recording these two
  decisions, and a reader who does not know why would reasonably read it as an EFMP-302 defect.



---

## G-2026-19 - Translating a unit invalidates its English review evidence

- **Found:** 2026-09-20, translating EFMP-302 Unit 2 into Urdu (the ADR-0022 rate probe).
- **What happened:** the G4 translation added 16 `.ur.svg` / `.ur.dark.svg` files. `manifestRoots`
  in `scripts/lib/review-evidence.mjs` binds `static/img/figures/<course>/<unit>` as a whole
  directory at **every** stage, so Unit 2's English G3 input manifest went from 103 bound files to
  119. Nothing changed and nothing was removed: 16 were added, and not one of them is an input an
  English review evaluates. `check:pipeline-gate` correctly reported both the G2 gate evidence and
  the G3 review report as stale, and Unit 2's provisional tier was revoked under Art. VII.4 hours
  after it was granted.
- **Why it matters beyond this unit:** this is not review history, it is scope. Under the current
  binding, **English review and Urdu translation are mutually exclusive for every unit in the
  corpus**: any unit that is translated loses its English certification at that moment, and
  re-review costs a cycle against ADR-0019's limit of two. Roughly 200 units are due translation
  under ADR-0022, so the corpus cannot reach a state where both hold. It is also the second
  revocation by a scope mechanism in one day (Unit 3 was the first, via an amended `g3.md`), which
  is the pattern ADR-0027 was written to stop.
- **Direct precedent for the fix:** ADR-0027 already narrowed three roots in this same function
  for this same reason, and the closest one is exact. `terminology.csv` is now bound for G4/G5
  only, and the recorded reason is that "`CRITERIA.G3` has no terminology criterion, so banking one
  Urdu term invalidated ~90 English units for a criterion their reviews never evaluated." The
  identical argument applies here: `CRITERIA.G3` has no Urdu-figure criterion.
- **Needed, and from whom:** a developer, to narrow rather than remove. Options in preference
  order: (a) bind `<figId>.svg` and `<figId>.dark.svg` at all stages but `<figId>.ur.svg` and
  `<figId>.ur.dark.svg` at G4/G5 only, mirroring the `terminology.csv` treatment exactly;
  (b) slice the figure directory the way `sliceSpec()` slices the content-spec; (c) leave it and
  accept that a translated unit must always be re-reviewed in English, recorded as a deliberate
  choice with its cycle cost acknowledged.
- **Deliberately not fixed here.** The session that produced the translation is the session that
  would benefit from the rule change, and re-validating one's own just-invalidated review by
  editing the evidence layer is the move the independence rules exist to prevent. Restoring green
  was done the rules-following way instead: G2 evidence regenerated, G3 tier revoked.
- **Independent assessment, 2026-09-20** (Antigravity, gemini-3.1-pro-high, agy conversation
  `4601a7a4`, asked adversarially and explicitly told that "do not narrow" was an acceptable
  answer). It **rejected option (a)** and proposed a better fix. All four of its load-bearing
  claims were checked against the repository and hold:
  - **The proposal's central factual claim is false.** `CRITERIA.G3` *does* contain a criterion
    that can rest on an Urdu figure: `g3.md:49-51` requires the reviewer to "check that a learner
    can recover each figure's instructional meaning" and to "record inspected render artifacts".
    Nothing in `check-figures.mjs` forbids an English carrier from pointing its `src` at a
    `.ur.svg`, so if one ever did, option (a) would unbind the very asset the G3 accessibility
    review inspected. That is a blind spot, not a saving.
  - **The ADR-0027 analogy is stretched.** `terminology.csv` was narrowed largely because one
    shared file invalidated ~90 units across the corpus. Figure assets are already unit-scoped,
    so the blast radius here is one unit and the precedent's main justification does not carry.
  - **Better option (d), with its own precedent in the same ADR.** ADR-0027 line 44 already
    establishes "`sources/texts/<key>.md` binds to a unit iff that unit cites `<key>`", and the
    machinery exists: `inScope()` takes `citedKeys` and `citedKeysFor()` is wired at
    `review-evidence.mjs:275`. Apply the identical rule to figures: **bind a figure asset iff the
    unit actually references it.** An unreferenced `.ur.svg` then stops invalidating the English
    review, while any figure a unit does render stays bound at every stage. This fixes the cycle
    cost without opening the blind spot.
- **Recommended:** option (d), not (a). Option (a) as originally written should not be adopted.
- **Resolved 2026-09-20** in `fac210b`, as option (d) **narrowed**. An Urdu figure variant now
  binds iff the stage's own locale renders it: G3 reads the English unit, G4/G5 read English and
  Urdu, and a rendered `x.svg` also binds the `x.dark.svg` that `Figure.tsx` derives. The
  assessment's general form ("bind a figure iff the unit cites it") was deliberately restricted to
  Urdu variants, because the error directions are not symmetric - over-binding costs a review
  cycle, under-binding is a blind spot, and a reference-extraction regex that misses a carrier
  under-binds silently. A stray or unreferenced **English** asset therefore still invalidates.
  The assessment's own objection is closed by construction: a `.ur.svg` an English carrier renders
  is bound at G3. Five tests; two fail against the old code and pin the change, three guard
  behaviour that must not move.
- **Known consequence, not worked around.** `review-evidence.mjs` is itself a bound input via
  `reviewScripts()`, so the fix invalidated every manifest computed under the old rule (Art. VI.1).
  EFMP-302 Units 2-6 had their deterministic G2 evidence regenerated. **Unit 2's cycle-2 G3 report
  is also invalidated** and cannot simply be re-accepted: its bound file set now matches exactly
  (0 added, 0 removed) and only this script's digest differs, but restoring the provisional tier
  needs a third review cycle, which ADR-0019 reserves to the owner. Unit 2 stays `gated`.
- **Blocks:** Unit 2's provisional tier, and the same for every unit translated hereafter.

---



---

## G-2026-20 - EED-313 intake: the four-unit partition drops the guide's Unit 5

- **Status:** **resolved** (owner decision, 2026-09-20)
- **Gate:** G0 intake (partition criterion)
- **Source:** `D-2026-0018`
- **Question:** The course guide numbers **five** units
  (`ClassroomMgmt_Sept13.txt:94-102` TOC, `:167`/`:192`/`:206`/`:218`/`:244` body): Unit 1
  Learning theories and classroom management; Unit 2 Curriculum and classroom management; Unit 3
  Routines, schedules, and time management in diverse classrooms; Unit 4 Creating shared values and
  community; **Unit 5 Course review** (`:244-248`, "How can I use what I have learnt to create the
  classroom I want?", peer critique and review of final projects, summary and close). The spec
  originally partitioned into **four** units (`content-spec.md:76-337`), dropping Unit 5.
- **Decision (2026-09-20):** add Unit 5 back and follow the guide's five numbered units. Unit 5 is
  carried as a review/synthesis capstone (Week 16): peer critique and review of the classroom
  management plans built across Units 1 to 4, plus summary and close. This makes the partition
  guide-determined. The course is now 16 weeks as 4/4/3/4/1 across Units 1 to 5.
- **Blocks:** ~~the `partition` criterion of `D-2026-0018`~~ **unblocked**.

---



---

## G-2026-21 - EED-313 intake: four of six guide-suggested resources are missing from the reading list

- **Status:** **resolved** (owner decision, 2026-09-20)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0018`
- **Question:** The guide lists **six** suggested resources
  (`ClassroomMgmt_Sept13.txt:250-274`): Canter; Evertson & Poole; Evertson & Emmer 2009; Henley
  2009; Marzano, Marzano & Pickering 2003; Vincent. The spec's reading list originally carried
  three (Canter, Evertson & Poole, Wong & Wong) and omitted Evertson & Emmer, Henley, Marzano and
  Vincent.
- **Decision (2026-09-20):** add all four omitted sources. The spec's reading list now carries all
  six guide-suggested resources plus Wong & Wong (drawn from the guide's in-session reading).
  Unretrievable print monographs bind the author to title-level support at point of use under
  `D-2026-0001`; no full-text access is required at G1.
- **Blocks:** ~~the `readings` criterion of `D-2026-0018`~~ **unblocked**.

---



---

## G-2026-22 - GNAS-301 intake: the six-unit partition is the spec's construction over a guide that gives only a week table

- **Status:** **resolved** (owner decision, 2026-09-23)
- **Gate:** G0 intake / G1 unit-spec (partition criterion)
- **Source:** `D-2026-0020`
- **Detail:** The GNAS-301 guide block (`Scheme-and-Course-guides/extracted-text/1st 2026.txt:143-366`)
  numbers its topical outline under explicit week headings only: Week 1 (`:195`) through Week 16
  (`:315`), sub-topics 1.1 to 16.2, with the mid-term at 7.1 (`:252`) and the final term at 16.2
  (`:318`). It carries **no unit headings of any kind**. The spec records the calendar as
  guide-given and derives a six-unit partition (Weeks 1-2 -> Unit 1, 3-4 -> Unit 2, 5-6 -> Unit 3,
  8-10 -> Unit 4, 11-12 -> Unit 5, 13-16 -> Unit 6), clearly labelled as derived per
  `D-2026-0012` with its basis stated (contiguous whole weeks; the mid-term divides the pre- and
  post-mid halves; boundaries where the guide's topics change character).

  What the guide **does** determine, and what the evaluator verified mechanically: the 16-week
  calendar, the mid-term and final placement, and the partition's structural properties -
  contiguous whole weeks, no guide topic reordered, no week split across units, the mid-term week
  excluded from teaching units, and 16.1 taught in the examination week per the guide's own
  placement (it is a teaching sub-topic the guide lists under Week 16, before the final
  examination entry).

  What the guide does **not** determine: the number of units (six) and the block boundaries. The
  guide gives no unit grouping, so any contiguous merge - three units, six, one per teaching week -
  is equally consistent with it. The spec's stated basis ("block boundaries fall where the guide's
  own topics change character") is a pedagogical judgement. `D-2026-0012` permits the section to
  be recorded as derived and labelled; it expressly leaves the substance "for an evaluator to
  approve or escalate", and the partition criterion's own text for week-table-only guides is that
  the partition is a judgement the guide does not determine. The spec anticipates this and asks
  for the finding ("if the evaluator judges a different merge better serves the guide's grouping,
  that is a G0/G1 finding to apply before authoring").
- **Needed, and from whom:** the curriculum owner, to confirm the six-block merge (2/2/2/3/2/4
  teaching weeks across Units 1 to 6) or supply another partition, in the manner `G-2026-16`
  settled EFMP-304's calendar. The week calendar itself needs no decision: it is guide-given.
- **Decision (2026-09-23):** the owner **confirmed the six-unit partition exactly as derived**:
  teaching weeks 2/2/2/3/2/4 across Units 1 to 6 (Weeks 1-2 -> Unit 1, 3-4 -> Unit 2, 5-6 ->
  Unit 3, 8-10 -> Unit 4, 11-12 -> Unit 5, 13-16 -> Unit 6). The partition is now
  owner-determined on the guide's week calendar, in the manner `G-2026-16` settled EFMP-304's.
- **Blocks:** ~~the `partition` criterion of `D-2026-0020`~~ **unblocked**. The "Weeks N-M" line
  opening each of the six `## Unit N` subsections stands as confirmed.



---

## G-2026-23 - GNAS-301's guide reading list: five of seven entries do not resolve as printed, and the spec's open-access floor is neither owner-adopted nor enforced

- **Status:** **resolved** (owner decision, 2026-09-23)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0020`
- **Detail:** The guide lists seven recommended books (`1st 2026.txt:352-366`). The spec
  transcribes all seven and files each as verified real or flagged. The evaluator verified each
  entry independently against Open Library on 2026-09-23 (an external registry, not a bound
  input):

  | Guide entry | Verification |
  |---|---|
  | *Planetary Health*, A. Haines and H. Frumkin | **resolves**: *Planetary Health*, Island Press; 1st ed. 2020 (Myers & Frumkin), 2nd ed. 2023 (Frumkin & Haines) - the guide's pair matches the second edition, as the spec records |
  | *Occupational Health*, J. M. Harrington / F. S. Gill | **resolves**: *Occupational health*, Harrington & Gill, Blackwell Scientific, 1983 |
  | *Oxford Textbook of Environmental Science, Vol. I & II*, W. W. Holland | does not resolve as printed; Holland's real multi-volume Oxford textbook is the *Oxford Textbook of Public Health* (with R. Detels, OUP, 1984-1997), confirming the spec's identification |
  | *Textbook of Preventive of Pollution*, J. E. Park, K. Park | does not resolve as printed; the closest real work is *Park's Textbook of Preventive and Social Medicine* (J. E. Park, Banarsidas Bhanot, 1970 onward), confirming the spec's identification |
  | *Environmental Science in South East Asia*, W. O. Phoon, P. C. Y. Chen | does not resolve as printed; W. O. Phoon is a real Singapore-based occupational-health author (*Occupational health in developing countries in Asia*, SEAMIC, 1985); the exact title with Chen is not locatable, confirming the spec's reading |
  | *Environmental Health Practice*, R. S. F. Shilling | not resolvable from this host either way: Open Library holds no Shilling records at all and web search returned nothing; the spec's identification (his real standard work is *Occupational Health Practice*) is consistent with the claim but unverified from here |
  | *Environmental Studies*, Clark and Henderson | does not resolve as printed: no Clark/Henderson environmental-studies textbook in Open Library's title matches set; a web-search candidate (*Environmental Studies: Critical Approaches*, Broadview Press) could not be verified on Open Library or at the publisher and is recorded here only as an unverified lead |

  So the spec's reading of its reading list is confirmed in substance: **two of seven verified
  real, five unresolvable as printed** and flagged per `D-2026-0001` with title-level support
  only. All seven are print monographs; none carries a DOI. Units 2 and 3 map only flagged
  sources, so some units have no verified-real guide reading at all.

  Three things need an owner decision, none of which the guide determines:

  1. **Usability.** This is the `G-2026-14` question again, on weaker ground: EFMP-304's seven
     entries all resolved to real works and only access was the problem; here five of seven do
     not resolve as printed. `D-2026-0013` settled EFMP-304's usability, and its Limits state it
     "does not set a corpus-wide floor, though it is the obvious precedent for any other course
     whose guide list is print-only". Whether GNAS-301 authors against this list as it stands is
     the owner's call.
  2. **The floor.** The spec sets a binding G2 requirement of at least two verifiable
     open-access sources per unit for **all six units** (stronger than EFMP-304's 2/2/2/1/1/1),
     resolved through a named registry and recorded with the date of verification, with an
     escalation path if a unit cannot meet it. The design follows the EFMP-304 precedent and,
     like that precedent, needs adoption: an evaluator approving it as binding would be
     extending `D-2026-0013`'s scope, which Art. VII.8.2 reserves.
  3. **Enforcement.** The floor is **not declared in `open_access_floor` front matter**, so
     `check:source-floor` - the `G-2026-17` fix built for exactly this - does not check GNAS-301
     at all. Verified on this run: the gate's only finding is GENG-300's; GNAS-301 is invisible
     to it. The spec's "binding requirement" is currently enforced by nothing. The fix is known
     and cheap (declare the floor in front matter in the form the gate reads, as EFMP-304 and
     GENG-300 already do), but wiring it should follow the owner's adoption decision, and the
     declaration is the author's action, not the evaluator's.
- **Needed, and from whom:** the curriculum owner, to (a) confirm the five flags and the
  closest-real-work identifications, or supply the real works the guide means (in particular for
  "Environmental Studies - Clark and Henderson" and "Environmental Health Practice - Shilling");
  (b) adopt the two-per-unit open-access floor for GNAS-301, adopt it with different numbers, or
  decline it; and (c) direct that the adopted floor be declared in `open_access_floor` front
  matter so `check:source-floor` enforces it.
- **Decision (2026-09-23):** the owner **confirmed all three items as the spec proposed them**:
  (a) the five `D-2026-0001` flags and the closest-real-work identifications are confirmed, and
  use of the verified open-access replacement source set (12 sources, listed in the spec's
  `### Curated-supplementary` table) is confirmed; (b) the two-verifiable-open-access-sources-
  per-unit floor is **adopted** for all six units, recorded as `D-2026-0021` on the
  `D-2026-0013` precedent; and (c) the adopted floor is declared in the content-spec's
  `open_access_floor` front matter so `check:source-floor` enforces it.
- **Blocks:** ~~the `readings` criterion of `D-2026-0020`; the `### Curated-supplementary`
  section's empty-with-floor posture~~ **unblocked**. The `**Mapped readings**` lines of all six
  units stand on the adopted floor.

---



---

## G-2026-24 - GNAS-301 Unit 1 G3: two advisory cycles consumed; the third is owner-gated

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G3 (English review), ADR-0019 two-cycle limit
- **Source:** GNAS-301 authoring session, 2026-09-23
- **Question:** Unit 1's G3 review has run two advisory cycles. Round 1
  (reviews/unit-01/G3/20260923T205300Z-g3-attempt-01.json) returned revise with 4 blocking
  findings; all were repaired. Round 2
  (reviews/unit-01/G3/round-02/20260923T214406Z-g3-attempt-02.json) verified all four
  repairs and returned revise with a single blocking finding, an excerpt-completeness gap
  in sources/texts/abbas2012.md, which the author repaired immediately after the report
  (commit "apply Unit 1 G3 round-2 repairs"). ADR-0019 reserves further review cycles to
  the owner after two.
- **Needed, and from whom:** the curriculum owner, to either accept the repaired state on
  the existing two advisory reports or authorise a third G3 cycle for Unit 1. The unit's
  G2 gates are green at the current commit; the G3 tracker row remains open either way.
- **Blocks:** a third G3 cycle for Unit 1; nothing else. G4 translation of Unit 1 may
  proceed on the gate-checked English (the G5 reviewer binds to the latest G3 report).

---



---

## G-2026-31 - GNAS-301 Unit 4 G3: two advisory cycles consumed; the third is owner-gated

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G3 (English review), ADR-0019 two-cycle limit
- **Source:** GNAS-301 authoring session, 2026-09-24
- **Question:** Unit 4 G3 ran two advisory cycles. Round 1 (reviews/unit-04/G3/agent-g3-gnas301-u4-run001.json) returned revise with 4 blocking findings. Round 2 (reviews/unit-04/G3/round-02/agent-g3-gnas301-u4-run002.json) verified the quotation rework and source declarations but returned revise with 2 remaining blocking findings: phantom abbasi2022 support for U4-08/U4-09 and phantom who-mental-health-work for U4-10. The author applied these repairs post-report (commit applying Unit 4 G3 round-2 repairs). ADR-0019 reserves further cycles to the owner after two.
- **Needed, and from whom:** the curriculum owner, to accept the repaired state on the two advisory reports or authorise a third G3 cycle for Unit 4.
- **Blocks:** a third G3 cycle for Unit 4; nothing else.

---



---

## G-2026-32 - GNAS-301 Unit 5 G3: two advisory cycles consumed; the third is owner-gated

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D). The owner has since signed Unit 5 G3
- **Gate:** G3 (English review), ADR-0019 two-cycle limit
- **Source:** GNAS-301 authoring session, 2026-09-24
- **Question:** Unit 5 G3 ran two advisory cycles. Round 1 (reviews/unit-05/G3/20260924T001055Z-g3-attempt-01.json) returned revise with 4 blocking findings. Round 2 (reviews/unit-05/G3/round-02/agent-g3-gnas301-u5-run002.json) found most round-1 repairs had not actually been committed and returned revise with 5 blocking findings: the 5.1 RRQ deficit, the PM2.5 bloodstream claims beyond what the WHO 2024 fact sheet supports, the fig-U5-3 connector arrows (and the untouched .ur.svg geometry), the coverage-matrix U5-07/U5-06 cells, and the incomplete alibhatti2017 author list. The author applied the full repair set post-report (commit applying the remaining Units 5-6 G3 round-2 repairs), and the G2 evidence was regenerated at the repaired commit. ADR-0019 reserves further cycles to the owner after two.
- **Needed, and from whom:** the curriculum owner, to accept the repaired state on the two advisory reports or authorise a third G3 cycle for Unit 5.
- **Blocks:** a third G3 cycle for Unit 5; nothing else.

---



---

## G-2026-33 - GNAS-301 Unit 6 G3: two advisory cycles consumed; the third is owner-gated

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G3 (English review), ADR-0019 two-cycle limit
- **Source:** GNAS-301 authoring session, 2026-09-24
- **Question:** Unit 6 G3 ran two advisory cycles. Round 1 (reviews/unit-06/G3/agent-g3-gnas301-u6-run001.json) returned revise with 4 blocking findings. Round 2 (reviews/unit-06/G3/round-02/agent-g3-gnas301-u6-run002.json) found the ERQ-04 rewrite and the RRQ-08 re-key had not actually been committed and returned revise with 4 blocking findings: ERQ-04 still covering only 6.4, the RRQ/MCQ surplus distribution off the blueprint, the misattributed WHO framing in topic-06, and the anwar2026 excerpt's verification claim. The author applied the full repair set post-report (commit applying the remaining Units 5-6 G3 round-2 repairs), and the G2 evidence was regenerated at the repaired commit. ADR-0019 reserves further cycles to the owner after two.
- **Needed, and from whom:** the curriculum owner, to accept the repaired state on the two advisory reports or authorise a third G3 cycle for Unit 6.
- **Blocks:** a third G3 cycle for Unit 6; nothing else.

---



---

## G-2026-34 - GNAS-301 Unit 2 G5: stale G3 dependency after post-pass advisory applications

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G5 (Urdu review), English dependency rule (G5 rubric); ADR-0019 advisory regime
- **Source:** GNAS-301 G5 round 1, 2026-09-24 (reviews/unit-02/G5/agent-g5-gnas301-u2-run001.json)
- **Question:** Unit 2's G3 round 2 returned PASS (2026-09-23T22:06Z), after which the
  round-2 advisories were applied (commit f514923, 22:13Z: linkified URLs, a softened
  topic-01 claim onto the bound excerpt, the park-park declaration). The G5 rubric requires
  accepted G3 evidence for the exact English inputs bound to the review, so the changed
  English digests invalidate the dependency even though the changes were the G3 reviewer's
  own advisories. The G5 round 1 therefore escalated (6 blocking, 12 advisory). The Urdu
  content defects it found are repaired at the current commit; the render-blocking MDX
  errors (unit-02 PrintOut import, unit-06 </Gloss>) are fixed so future renders work.
- **Needed, and from whom:** the curriculum owner, to either accept the advisory-applied
  English state (the delta is the G3 round-2 report's own advisory list, applied verbatim)
  or authorise a fresh G3 round binding the current bytes; a G5 round 2 then re-runs with
  working renders. The same dependency question applies to Units 1, 4, 5 and 6, whose
  post-report repairs are already recorded as G-2026-24, G-2026-31, G-2026-32 and
  G-2026-33.
- **Blocks:** G5 acceptance for Unit 2 (and, by the same rule, the other units); nothing
  else. G4 translation and the Urdu-side G5 findings stand on their own evidence.

---



---

## G-2026-25 - GICT-300's term length and week distribution are the spec's construction, not the guide's

- **Status:** resolved 2026-12-25 (D-2026-0118 E: the spec records the guide as silent; its week plan is a suggestion)
- **Gate:** G0 intake / G1 unit-spec (partition criterion, calendar only)
- **Source:** `D-2026-0030`
- **Question:** The GICT-300 guide block (`Scheme-and-Course-guides/extracted-text/1st 2026.txt:374-538`)
  carries a course description, eight learning outcomes, an explicit six-unit course outline, a
  "Teaching / Instructional Strategies" list, a "Practical Work" list and a "Recommended Books /
  References" list. It carries **no week table of any kind**, and no statement of term length or
  of how contact hours distribute across the term. The revised board Scheme contains the word
  "week" nowhere at all (verified: 0 matches in `B.Ed 4 Year 2026 revised after board.txt`). The
  same guide file carries no week table for the other Semester I courses either (GENG-300,
  `D-2026-0012`'s basis), so the silence is the guide's posture, not an extraction artefact.

  `specs/content/gict-300/content-spec.md:67-82` supplies a schedule, correctly marked "Derived,
  not guide-given" with its basis stated (the 3 (2-1) credit-hour split, a 16-week semester, and
  the relative weight of each guide unit "as judged by sub-topic count and cognitive demand") -
  the form `D-2026-0012` permits and reserves to this gate. It allocates a **16-week** term as
  **3/3/2/3/2/3** across Units 1 to 6, and each `## Unit N` subsection repeats its band on its
  first line (`:86`, `:147`, `:208`, `:267`, `:325`, `:377`).

  Two things are undetermined, not one. First, the **term length**: nothing in the 54 bound
  inputs states that a GICT-300 term is sixteen weeks. Second, the **distribution**: the stated
  basis is sub-topic count and cognitive demand, but the allocation is not proportional to
  sub-topic count (Unit 6 carries 7 sub-topics in 3 weeks while Unit 3 carries 4 in 2 and Unit 5
  carries 4 in 2; per-sub-topic weight varies from 0.43 to 0.6), so the work is done by a
  pedagogical judgement the guide supplies no basis for. The spec is candid that this is a
  judgement, and `D-2026-0012` expressly leaves the disposition to the evaluator; the evaluator
  escalates, exactly as `G-2026-16` did for EFMP-304.

  The owner has confirmed 16-week calendars for two courses individually (EFMP-304 in the
  `G-2026-16` decision; EED-313 in `G-2026-20`), but neither ruling sets a corpus-wide term
  length, so GICT-300's calendar still needs its own confirmation.
- **Needed, and from whom:** the curriculum owner, to state the term length GICT-300 is taught
  over and either to confirm the proposed 3/3/2/3/2/3 distribution or supply another; or to
  direct that `## Week schedule` be recorded as guide-silent for this course, which
  `D-2026-0012` expressly permits as the alternative.
- **Blocks:** the `## Week schedule` table and the "Weeks N-M (derived)" line opening each of the
  six `## Unit N` subsections. Nothing else: `D-2026-0030` is written to exclude the calendar,
  authoring does not depend on it, and no gate reads it.



---

## G-2026-26 - GICT-300 review cycles closed at the two-cycle budget with post-cycle repairs applied

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G3 en-review / G5 ur-review (advisory, ADR-0019)
- **Source:** 020-author-gict-300
- **Question:** The GICT-300 authoring feature's instructions cap each review stage at two
  cycles per unit, then escalate. Three units have reached that cap with repairs applied
  AFTER the second cycle, leaving those repairs verified only by the author:

  - **Unit 3 (G3):** run 001 revise (F1 sources-chain) -> repaired at a7200d2 -> run 002
    revise (F5 an ostep misquotation introduced by the repair; F6 buffer/spooling and
    metadata sub-claims) -> repaired at 90b097a (verbatim quote restored, ch 39 metadata
    passage bound, buffer/spooling disclosed as title-level). The run-002 repairs are
    mechanical but no third G3 cycle remains in budget.
  - **Unit 4 (G3):** run 001 revise (5 findings) -> repaired at a7200d2 -> run 002 revise
    (B1 an 11-character password labelled "twelve"; B2 a sources-preamble overclaim) ->
    repaired at aa2e7d0. Same posture.
  - **Unit 1 (G5):** run 001 escalated solely because its G3 run 001 pre-dated the
    English repairs; the G3 run 002 now passes over the current bytes, but no G5 run 002
    was run within budget (the shared sources/texts/bourgeois2019.md excerpt is bound by
    every unit's manifest, so each unit's repair stales every other unit's evidence and a
    fully-fresh chain would need more cycles than the budget allows).

  Every G5 run-001 Urdu finding across Units 1-4 has been repaired and committed. The
  reviews are advisory; nothing is certified and no tracker row was marked done. The
  question for the owner: accept the repaired state as the terminal state for this
  feature's advisory evidence, or commission further review cycles (and, if the latter,
  whether the shared-excerpt binding in `scripts/lib/review-evidence.mjs`'s citedKeys
  derivation - which also leaves the year-less keys `ostep` and `wipoIP` unbound, flagged
  by the Unit 3 and Unit 5 G3 run-002 reviewers - should be extended so a single-unit
  repair stops invalidating every unit's evidence).
- **Needed from:** curriculum owner (review-policy decision); developer (the tooling
  question, only if the owner wants the binding extended).


---

## G-2026-28 - GQUR-300 reading list: one guide-required entry unresolvable, one deferred with unverified additions, one false locator

- **Status:** **resolved** (owner ruling, relayed via the orchestrator session, 2026-09-23)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0040`
- **Criterion:** `readings` (G0 intake).
- **Detail:** The guide lists four readings at `Scheme-and-Course-guides/extracted-text/1st
  2026.txt:651-656`: Steen; Grawe; National Curriculum for Mathematics (Pakistan); HEC National
  Professional Standards for Teachers. The spec reproduces all four in `### Guide-required`
  (`specs/content/gqur-300/content-spec.md:70-77`). Presence is not in question; resolvability is:

  1. **`grawe` does not resolve from this host.** "Grawe, N. *Quantitative Literacy: Reasoning
     about Data.* Cognella Academic Publishing." Nathan D. Grawe is a real quantitative-literacy
     author (ERIC EJ981327, 2012, *Liberal Education*/AAC&U), but the specific title is absent
     from every registry reachable on 2026-09-23: Open Library's author search returns eight
     Grawe works and not this one; the Internet Archive has no record; ERIC has none; Cognella's
     own site answers HTTP 403 to this host. The spec marks it "to verify at unit authoring" and
     applies `D-2026-0001`, but `D-2026-0001` governs a source whose **text** cannot be obtained,
     not a work that cannot be shown to exist; the `G-2026-09`/`D-2026-0010` precedent (icka2024)
     is the matching case. The spec's added publisher detail is itself unverified.
  2. **`ncm2006` is deferred with unverified additions.** The guide names only "National
     Curriculum for Mathematics (Pakistan)". The spec expands it to "Government of Pakistan,
     Ministry of Education. (2006). *National Curriculum for Mathematics (Grades I-XII).*
     Islamabad." with "to verify at unit authoring". Nothing in the bound inputs verifies the
     year, the grade range or the imprint.
  3. **`steen2001`'s locator is false (repair, no ruling needed).** The work is real and verified
     (Open Library: Steen 2001, with a borrowable Internet Archive ebook), but the spec's added
     "ERIC ED459269, https://eric.ed.gov/?id=ED459269" points to "State Summary of West Virginia.
     Ed Watch Online." (Education Trust, 2001), verified against eric.ed.gov and the ERIC API.
     *Mathematics and Democracy* is not findable in ERIC at all. Recorded here for the owner's
     information because the intake briefing repeated the false number; the fix is mechanical and
     is listed as a repair in `D-2026-0040`.
  4. `npst2009` resolves (in-corpus: EFMP-302's `npst-pakistan-2009`, with the itacec.org
     retrieval limit already recorded under `D-2026-0001`).

- **Needed, and from whom:** the curriculum owner, to (a) supply a resolvable locator for Grawe's
  *Quantitative Literacy: Reasoning about Data* (or confirm the Cognella bibliographic record), or
  direct that it be recorded unresolvable in the `D-2026-0010` manner: guide-required, cited at
  bibliographic level only, limit stated at point of use; and (b) confirm or correct the 2006
  National Curriculum for Mathematics record, or direct the same unresolvable recording.
  `D-2026-0001` governs whatever texts cannot then be obtained.
- **Owner ruling (2026-09-23, relayed verbatim via the orchestrator session):**
  1. **(a) `grawe`: RECORD UNRESOLVABLE.** The owner confirms the `D-2026-0010` manner: keep the
     guide citation at title level flagged unresolvable, REMOVE the unverifiable "Cognella
     Academic Publishing" imprint, and cite the verified open-access replacements.
  2. **(b) `ncm`: CHECK THE NATIONAL CURRICULUM COUNCIL WEBSITE.** The owner directed a check of
     the National Curriculum Council (Pakistan) website (ncc.gov.pk) for the "National Curriculum
     for Mathematics" record; if a resolvable record is found there, cite it as the guide-required
     source; if nothing citable resolves, record exactly what was checked and re-escalate.
     **Check performed 2026-09-23:** the NCC Mathematics page
     (https://ncc.gov.pk/Detail/ZjgzYzg2MmMtZDc0Zi00NjEzLTk5ZmYtZGJiNjc5ODljOGUx, reached via
     ncc.gov.pk > Compulsory Subjects > Mathematics) lists and serves the national mathematics
     curriculum documents as open PDFs: "NCP - Math Progression Grid Grade (1-12)"
     (4_ NCP Mathematics PG 1-12.pdf, 15.9 MB, HTTP 200), "Math Suggested Guidlines Grade (1-8)"
     (Mathematics 1-8 - Suggested Guidelines.pdf, 5.2 MB, HTTP 200), "Math Suggested Guidlines
     Grade (9-12)" and "Functional Mathematics Grade (9-10)". PDF file modification dates are
     2023-11 and 2023-03; the listing page asserts no publication year, so none is cited. A
     resolvable record WAS found; it is cited as the guide-required source.
- **Blocks:** ~~the `### Guide-required` rows for `grawe` and `ncm2006`, and those two keys within
  the `**Mapped readings**` lines of Units 2-6~~ **unblocked** by the owner ruling of 2026-09-23
  and the NCC check. The `steen2001` locator repair landed at commit 139876c; the remaining
  mechanical repairs from `D-2026-0041` landed at c72199e.

---



---

## G-2026-29 - GQUR-300 Unit 3: Linear inequalities (U3-03) has no verifiable external source in the course's source set

- **Status:** resolved 2026-12-25 (D-2026-0118 E: OpenStax *Elementary Algebra 2e*, Section 2.7, read and bound as `openstax-elementary-algebra`)
- **Gate:** G3 English review (sources criterion), advisory
- **Source:** GQUR-300 Unit 3 G3 review run001 (2026-09-24)
- **Criterion:** `sources` (G3).
- **Detail:** The guide lists "Linear equations and inequalities" as one sub-topic
  (`Scheme-and-Course-guides/extracted-text/1st 2026.txt:585`). The Unit 3 G3 review
  (run001) verified that OpenStax *Prealgebra 2e* - the course's only algebra source -
  contains no inequalities chapter (11-chapter ToC checked), and the NCC documents' text
  layer cannot be read on this host to verify strand content beyond titles and grade
  coverage. The sub-topic is therefore covered from the guide text and general mathematics
  knowledge, recorded as a `no-external-source` row in `sources/unit-03.md` per the
  author-unit skill's rule, and escalated here rather than inventing a citation.
- **Needed, and from whom:** the curriculum owner, to either confirm an accessible source
  that covers linear inequalities at the right level (for example OpenStax *Elementary
  Algebra 2e*, which would need adding to the content-spec reading list), or accept the
  no-external-source posture for this sub-topic.
- **Blocks:** nothing in the automated gates; the G3 sources criterion for Unit 3 records
  the gap explicitly. The English content itself is complete and internally verified.

---



---

## G-2026-30 - GQUR-300: no accepted G3 evidence can cover the current English inputs (advisory chain needs an owner decision)

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G5 Urdu review (authority criterion), advisory; affects all six units
- **Source:** GQUR-300 G5 reviews run001, Units 1-6 (2026-09-24), each recording the
  dependency as an uncertain finding (Unit 1 U1, Unit 2 F11, Unit 3 F5, Unit 4 F5,
  Unit 5 B2, Unit 6 A12)
- **Criterion:** `authority` (G5); the G3 dependency clause of the review contract.
- **Detail:** ADR-0019 blocks agent certification, so no accepted (signed) G3 evidence
  exists in the reviewer registry. The best-available G3 evidence is the six advisory
  run001 reports (all dispositions: revise). The author applied every G3 repair the
  reports required, which changed the English inputs after each review (commits 93e6321,
  78f0366, 2d5cd6a), and rebound the G2 gate evidence at each step - so no G3 verdict,
  advisory or otherwise, covers the exact English bytes that the G5 reviews compared
  against. The G5 reviewers therefore proceeded with the bound English inputs as the
  authoritative comparison base and recorded this as a dependency finding per the
  contract, rather than aborting.
- **Needed, and from whom:** the curriculum owner, to either (a) accept the advisory
  chain (G3 run001 + verified repairs + rebound G2 gates) as sufficient for the G5
  stage, or (b) commission a fresh G3 pass over the current English inputs before the
  G5 findings are treated as more than advisory. Until then no G5 tracker row can be
  marked done from agent findings, which is the designed ADR-0019 posture.
- **Blocks:** the G5 tracker rows for Units 1-6 (all left unchecked, advisory); nothing
  in the automated gates. The Urdu content itself is complete and internally verified.

---



---

## G-2026-41 - GQUR-300: Urdu terminology and register rulings pending the curriculum owner

- **Status:** open; ruled in part 2026-12-24 (D-2026-0119: exponent, whole number, numeracy, reader address, English terms; the bank is edited in the standards batch)
- **Gate:** G5 Urdu review (terminology and register criteria), advisory; course-wide
- **Source:** GQUR-300 G5 reviews run001, Units 1-6 (2026-09-24), terminology and
  register findings (Unit 1 U2/U3/U4, Unit 2 F8/F9/F10, Unit 3 F6, Unit 4 F6/F7,
  Unit 5 A7-terminology, Unit 6 A2/A9)
- **Criterion:** `terminology`, `register` (G5); the style guide's rule that conflicts
  between translator choice and the bank are resolved by the curriculum owner.
- **Detail:** The frozen bank (specs/content/terminology.csv) covers the
  education-psychology courses only; none of GQUR-300's core mathematics terms are
  banked. The G5 reviews confirmed most authored labels as internally consistent and
  faithful, and the author adopted the banked terms wherever they exist (معیارِ جانچ
  for Rubric, گروہی for Group Work, حکمتِ تدریس for Teaching Strategy, خود جائزہ for
  Self-Assessment). The following need owner rulings, with the reviewers' proposals:
  (a) disputed coinages embedded in glossary.json and the concept tables - تمام اعداد
  vs مکمل اعداد for "whole number", وسیع vs قوت نما for "exponent", اثر vs الجبرائی
  عبارت for "expression", بڑھوٹر vs نمو for "growth", قیمت vs قدر for "value",
  ترازو ماڈل vs ترازو for "balance model"; (b) the crossed mapping Assessment =
  جائزہ vs the bank's تشخیص while Evaluate is also rendered تشخیص; (c) Tally = گنتی,
  which overlaps the ordinary word for counting; Records = رجسٹر, narrower than the
  method name; (d) numeracy rendered عددیت in Unit 4 but عددی خواندگی in Unit 6;
  (e) perimeter rendered three ways (اطراف کی پیمائش dominant), with اطراف also
  meaning "sides" - the reviewers propose perimeter = اطراف کی پیمائش, sides = اضلاع;
  (f) کینٹین proposed for banking (canteen); (g) the reader-gender policy - the Urdu
  prose addresses the reader exclusively in the feminine while the SVG figure labels
  use the masculine generic; (h) Latin technical terms kept in Urdu prose
  (substitution, brainstorming, Bloom tags, bank labels) - defensible but worth an
  explicit owner note; (i) Figure labels render in the OS Arabic fallback because
  SVG-as-img cannot use the page's Nastaliq webfont, and table figures scale to
  3.3-5.5 CSS px at the 360 px viewport (a site-wide pipeline property affecting the
  English variants equally).
- **Needed, and from whom:** the curriculum owner, to rule on each item, promote the
  surviving authored labels into specs/content/terminology.csv, and record the
  register policy. The author cannot edit the bank, the glossary entries, or the
  style guide.
- **Blocks:** nothing in the automated gates (the FR-016c terminology conformance
  check fires only at translation_status: reviewed, and the key_terms blocks now
  present in every UR index will surface every unbanked term at that flip, which is
  the intended signal); the human quality pass before any reviewed flip.

---



---

## G-2026-52 - EFMP-301 extension: the units 2+ partition is the spec's construction over a guide that gives only a week/chapter table

- **Status:** **resolved** (owner decision, 2026-09-24)
- **Gate:** G0 intake / G1 unit-spec (partition criterion)
- **Source:** `D-2026-0043`
- **Detail:** The EFMP-301 guide block (`Scheme-and-Course-guides/extracted-text/1st 2026.txt:1011-1204`)
  numbers its topical outline by week and chapter only: Week 1 (`:1042`) through Week 16 (`:1162`),
  Chapters 1-12, with **no unit headings of any kind**. Unit 1 (Weeks 1-2, Chapter 1) is settled
  already, by the approved Unit-1-only spec (commit `6158d25`) and the Art. VI.1 golden unit. The
  extension derives five further blocks, clearly labelled as derived per `D-2026-0012` with its
  basis stated (`content-spec.md:128-137`): Unit 2 = Weeks 3-4 (Chapter 2); Unit 3 = Weeks 5-7
  (Chapter 3); Unit 4 = Weeks 8-10 (Chapters 4-5); Unit 5 = Weeks 11-13 (Chapters 6-8); Unit 6 =
  Weeks 14-16 (Chapters 9-12 plus the course-review slot).

  What the guide **does** determine, and what the evaluator verified mechanically: the 16-week
  calendar and chapter sequence; contiguity (every week assigned to exactly one unit, in guide
  order, no gaps or overlaps); whole weeks only; no chapter split across units; and the
  contact-hour arithmetic (6+6+9+9+9+9 = 48 = 16 weeks x 3 credit hours).

  What the guide does **not** determine: the number of units (six) and the merge boundaries. The
  guide gives no chapter grouping, so a twelve-unit partition (one per chapter) or a three-unit
  one is equally consistent with it. The spec's stated basis ("block boundaries fall where the
  guide's own chapters change character", `content-spec.md:134-136`) is a pedagogical judgement.
  `D-2026-0012` permits the derived-and-labelled recording and expressly leaves the substance
  "for an evaluator to approve or escalate"; the partition criterion's own text for
  week-table-only guides is that the partition is a judgement the guide does not determine. Same
  posture as GNAS-301's `G-2026-22`, which the owner resolved (2026-09-23) by confirming the
  derived partition exactly as proposed.
- **Needed, and from whom:** the curriculum owner, to confirm the five derived blocks exactly as
  proposed (teaching weeks 2/3/3/3/3 across Units 2-6, after Unit 1's 2) or supply another
  partition, in the manner `G-2026-22` settled GNAS-301's.
- **Decision (2026-09-24):** the owner ruled **chapter-wise**: "chapterwise is good, consider
  chapters as units. follow the course guide". Each guide chapter is ONE unit; the course is
  **12 units** total: Unit 1 = Ch 1 (the existing golden unit, Weeks 1-2, untouched); Unit 2 =
  Ch 2 Human Growth and Development (W3-4); Unit 3 = Ch 3 Learning Theories (W5-7); Unit 4 =
  Ch 4 Cognitive Processes in Learning (W8-9); Unit 5 = Ch 5 Intelligence and Creativity
  (W10); Unit 6 = Ch 6 Motivation and Emotion (W11); Unit 7 = Ch 7 Individual Differences and
  Special Needs (W12); Unit 8 = Ch 8 Classroom Management (W13); Unit 9 = Ch 9 Assessment and
  Evaluation (W14); Unit 10 = Ch 10 Teaching-Learning Process (W15); Unit 11 = Ch 11 Mental
  Health and Well-being in Schools (W16); Unit 12 = Ch 12 Guidance and Counseling (W16 - the
  guide's calendar combines Chapters 11-12 in Week 16; recorded honestly in the partition
  note, but they remain separate units per the chapter rule). The partition is now
  **owner-determined** on the guide's chapter structure, superseding the five-block derived
  merge. The extension's unit blocks are reworked to this partition and re-evaluated
  (`D-2026-0044`).
- **Blocks:** ~~the `partition` criterion of `D-2026-0043`; authoring of Units 2-6~~
  **unblocked for the chapter-wise rework**: the spec must be reworked to the 12-unit
  partition and pass G0/G1 re-intake before authoring begins. The week calendar itself needs
  no decision: it is guide-given.

---



---

## G-2026-53 - EFMP-301 extension: flipping the content-spec to `status: draft` makes the published Unit 1 fail `check:pipeline-gate`

- **Status:** **resolved** (owner decision, 2026-09-24)
- **Gate:** G0 intake / G1 unit-spec (structure criterion, pipeline consequence)
- **Source:** `D-2026-0043`
- **Detail:** The Unit-1-only spec carried `status: approved` (commit `6158d25`); the extension
  flips it to `status: draft` (`content-spec.md:3`), which is the honest state for an extension
  awaiting evaluation and owner confirmation. But `check:pipeline-gate` (FR-016b) requires
  `status: approved` for **every** unit under the course in `docs/`, with no grandfather rule for
  a unit published under a previous approval of the same document. Verified on this run
  (2026-09-24): exit **1**, single finding - "EFMP-301 Unit 1
  (docs/semester-1/efmp-301/unit-01): course content-spec.md is not approved (status: 'draft')".
  All ten other content gates exit 0. The extension branch (`022-author-efmp-301`, commit
  `a104623`) is not yet on `main`, so CI has not failed yet; merging before resolution fails
  `FULL_GATES`. Neither the evaluator nor the author can resolve it unilaterally: setting
  `status: approved` is the curriculum owner's action under
  `contracts/content-spec-frontmatter.schema.json` (Spec 006 FR-002), and keeping `draft` is the
  correct honest state while the extension awaits confirmation. The spec nowhere acknowledges the
  consequence.
- **Needed, and from whom:** the curriculum owner, either (a) by confirming this extension
  (`D-2026-0043` plus the `G-2026-52` partition ruling) and setting the content-spec back to
  `status: approved`, which restores the gate; or (b) by directing a grandfather rule for units
  published under a previous approval of the same course (a `check-pipeline-gate.mjs` policy
  change, not a spec edit), if the extension is to merge before approval.
- **Decision (2026-09-24):** the owner **confirms the extension** (option a): once the evaluator
  approves the chapter-wise partition (`D-2026-0044`), the content-spec is set back to
  `status: approved`, recording `D-2026-0043`, `D-2026-0044` and this ruling in its front-matter
  note, which restores `check:pipeline-gate` for Unit 1. **No changes to gate code** (option b
  declined).
- **Blocks:** ~~merge of the extension branch to `main` (CI `check:pipeline-gate`)~~ **unblocked
  once the reworked spec passes re-intake and `status: approved` is set**; nothing in this
  evaluation itself, and nothing in the other content gates.

---

---



---

## G-2026-62 - EFMP-302: the b8f8ffe figure re-optimisation shipped overlapping text to production, and no gate can see text-on-text overlap inside a committed SVG

- **Status:** resolved (2026-12-24, D-2026-0118: the EFMP-302 figures pass the text measurement, and CI measures every changed figure)
- **Gate:** G3 (English review), accessibility criterion; affects all six EFMP-302 units
- **Source:** EFMP-302 Unit 3 G3 feat023-r1 (2026-09-24,
  `specs/content/efmp-302/reviews/unit-03/G3/agent-g3-efmp302-u3-feat023-r1.json`, blocking
  finding B-01), verified by feat023-r2
  (`agent-g3-efmp302-u3-feat023-r2.json`)
- **Question:** commit `b8f8ffe` (2026-09-21, "refresh G2 gate evidence manifests") silently
  included a mass SVG "re-optimisation" of all 132 figure files under
  `static/img/figures/efmp-302/`: a second CSS block enlarged every font (12.5-13px rules
  overridden by 16-18px rules) and long labels were re-wrapped into tspan blocks whose stacked
  baselines collide, so distinct strings printed on top of each other in nearly every figure
  (Unit 3 alone measured 18 full superpositions; a course-wide sweep estimated ~1000
  collisions). Every MDX carrier was also left 50px short of the enlarged viewBoxes. Because
  `b8f8ffe` is on `main` and the site auto-deploys from `main`, learners saw overlapping figure
  text in production from 2026-09-21 until the repair merges. The deterministic gates could not
  catch it: `check:figures` reads no glyph geometry, and `measure-figure-text.mjs` checks only
  viewBox overflow and the wordmark, not text-on-text overlap. Only a review that measures
  rendered geometry found it - and the Unit 2 feat023-r1 review, which ran the same gates but
  did not measure figure-internal geometry, passed the same broken figures on accessibility.
- **Action taken (author, feature 023):** all 132 files reverted to their pre-b8f8ffe geometry
  (commit `69bae9e`; no later commit had touched them, so nothing intentional was lost), and
  the one repair b8f8ffe had incidentally absorbed was re-applied (run-007 A-01, the fig-U3-6
  wordmark collision). Unit 3's cycle-2 review verified the repair four independent ways,
  including a negative control that reproduces the superpositions on the b8f8ffe bytes.
  `measure-figure-text` now reports fig-U3-6 clean; 10 pre-existing cosmetic shape-wordmark
  grazes remain (the reported-not-failed class prior reviews accepted).
- **Needed, and from whom:** the owner, to (a) extend `measure-figure-text.mjs` (or add a gate)
  so text-on-text overlap inside committed SVGs fails CI, closing the blind spot for every
  course; (b) note that a "cosmetic" asset-wide re-optimisation is a content change that needs
  review, not a chore commit - the commit message here described only manifest refreshes; and
  (c) confirm the production exposure window (2026-09-21 to merge) is acceptable to close by
  merge rather than an out-of-band hotfix.
- **Blocks:** nothing in the automated gates (all green on the repaired bytes); the Unit 2
  feat023-r1 accessibility pass is superseded by a cycle-2 re-run against the repaired figures.

---



---

## G-2026-63 - EFMP-302 Unit 2 G3: two advisory cycles consumed; the post-report figure repair is unverified

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G3 (English review), ADR-0019 two-cycle limit
- **Source:** EFMP-302 Unit 2 G3 feat023-r2 (2026-09-24,
  `specs/content/efmp-302/reviews/unit-02/G3/agent-g3-efmp302-u2-feat023-r2.json`), in the
  G-2026-24 pattern
- **Question:** Unit 2's feature-023 G3 review ran two advisory cycles. Cycle 1 (feat023-r1)
  returned pass, but its accessibility pass was earned against the b8f8ffe-broken figures
  without figure-internal geometry measurement (G-2026-62). Cycle 2 (feat023-r2), run against
  the repaired figures with exactly that measurement, returned **revise** on one blocking
  finding: fig-U2-5 (both EN variants) superposed the "was outweighed" and "did not follow
  through" failure-branch labels - pre-existing damage from the original figure commit,
  invisible to every gate and to cycle 1. The author repaired it post-report (rewrapped
  step-4's label as two lines right of its path line; measure-figure-text clean on both
  variants; the cycle-2 report's own negative-control instrument class confirms the geometry),
  rebound the G2 evidence, and per ADR-0019 the repair is unverified by a reviewer. Cycle 1's
  two advisory repairs (MCQ 6 key caveat, figures-manifest note) are verified landed by
  cycle 2; the MCQ key was re-derived blind at 10/10; three advisories carry (U2-12's
  indirect summative coverage, bebeau1999's text-level limit, the fig-U2-1 cosmetic graze).
- **Needed, and from whom:** the curriculum owner, to either accept the repaired state on the
  two advisory reports or authorise a third G3 cycle for Unit 2. The unit's G2 gates are green
  at the repaired commit; the G3 tracker row remains open either way.
- **Blocks:** a third G3 cycle for Unit 2; nothing else. G4 translation of Unit 2 is already
  complete (the rate probe), and the G5 review binds the current English inputs as its
  comparison base.

---



---

## G-2026-64 - EFMP-302 Unit 6 G3: the sources blockers are owner decisions; the fresh review escalates

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G3 (English review), sources criterion
- **Source:** EFMP-302 Unit 6 G3 feat023-r1 (2026-09-24,
  `specs/content/efmp-302/reviews/unit-06/G3/agent-g3-efmp302-u6-feat023-r1.json`), disposition
  escalate
- **Question:** the fresh feature-023 review of Unit 6 passes six of seven criteria on current
  bytes but fails `sources` on two blocking findings that predate this feature and were already
  marked owner-judgement in run 007: (S1) seven `coverage/unit-06.md` rows (U6-05/06 in day1999,
  U6-07/08/10 in villegas2003, U6-12/13 in guskey2000) assert a grounding the prose never cites
  in the named sections - repairing requires deciding whether the coverage claim or the citation
  is wrong, and adding citations to unretrievable texts would invent attributions; (S2)
  topic-01's Guskey (2000) multi-level evaluation attribution and Villegas-Reimers (2003)
  principles-convergence attribution carry no level-of-support declaration, and the texts are
  declared unretrievable, so the declaration's content is itself an owner judgement under
  D-2026-0001. The reviewer dispositioned escalate rather than revise because an author repair
  cycle for these is not authorised. Also verified this run: the 4a3a789 repairs hold (the
  decision register is a bound input via the rulings map; fig-U6-5's caption is consistent), and
  two of run-007's four owner findings are RESOLVED in current bytes - A2 by D-2026-0004's
  course-wide extension and P2 by 9972d70's Bloom relabelling (check:bloom-bands green over 400
  items). S3 (no bound source text for any of Unit 6's six keys) carries uncertain; figure
  geometry is clean across all 16 EN files.
- **Needed, and from whom:** the curriculum owner, to rule on S1 (correct the coverage rows or
  direct the prose citations) and S2 (the level-of-support declarations for guskey2000 and
  villegas2003, in the D-2026-0001 manner), and to decide whether a further G3 cycle for Unit 6
  is wanted after those rulings. G4 translation proceeds on the current English bytes; the G5
  review binds them as its comparison base.
- **Blocks:** G3 closure for Unit 6 (row stays open); nothing else - the unit's deterministic
  gates are green and its Urdu mirror is unaffected.

---



---

## G-2026-65 - EFMP-302: no accepted G3 evidence can cover the current English inputs for G5 (course-wide)

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G5 Urdu review (authority criterion), advisory; affects Units 2-6
- **Source:** EFMP-302 G5 feat023-r1, Unit 2 (2026-09-24,
  `specs/content/efmp-302/reviews/unit-02/G5/agent-g5-efmp302-u2-feat023-r1.json`, uncertain
  finding U-01), in the G-2026-30/G-2026-34 pattern; the same dependency is recorded by every
  subsequent feat023 G5 report
- **Criterion:** `authority` (G5); the G3 dependency clause of the review contract.
- **Detail:** ADR-0019 blocks agent certification, so no accepted (signed) G3 evidence exists in
  the reviewer registry. The best-available G3 evidence per unit is the feat023 advisory chain
  (Unit 2: cycle-1 pass earned against the b8f8ffe-broken figures, cycle-2 revise with the
  fig-U2-5 label collision repaired post-report at 8db9943; Unit 3: cycle-2 pass on the
  reverted figures; Units 4-5: cycle-1 passes; Unit 6: cycle-1 escalate with owner-gated
  sources findings, G-2026-64). The English bytes have in several cases changed after the
  relevant G3 report (post-report repairs), so no single G3 verdict covers the exact English
  bytes the G5 reviews compare against. The G5 reviewers therefore proceeded with the bound
  English inputs as the authoritative comparison base and recorded the dependency as an
  uncertain finding per the contract, rather than aborting. Unit 1 is excepted: its G5 row
  carries accepted human sign-off (2026-09-09) and its mirror was untouched by feature 023.
- **Needed, and from whom:** the curriculum owner, to either (a) accept the advisory chains
  (feat023 G3 reports + verified repairs + rebound G2 gates) as sufficient for the G5 stage, or
  (b) commission fresh G3 passes over the current English inputs before the G5 findings are
  treated as more than advisory. Until then no G5 tracker row can be marked done from agent
  findings, which is the designed ADR-0019 posture.
- **Blocks:** the G5 tracker rows for Units 2-6 (all left open, advisory); nothing in the
  automated gates. The Urdu content itself is complete and internally verified.

---



---

## G-2026-66 - EFMP-302 Unit 4 G5: two cycles consumed; the post-report residual repairs are unverified

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G5 Urdu review, ADR-0019 two-cycle limit
- **Source:** EFMP-302 Unit 4 G5 feat023-r2 (2026-09-24,
  `specs/content/efmp-302/reviews/unit-04/G5/agent-g5-efmp302-u4-feat023-r2.json`), in the
  G-2026-63 pattern
- **Question:** Unit 4's feature-023 G5 review ran two advisory cycles. Cycle 1 (feat023-r1)
  returned revise with 13 blocking Urdu-side findings; all were repaired at a483c9e. Cycle 2
  (feat023-r2) verified 12 of the 13 repairs fully and found 4 residual defects of the same
  classes at loci cycle 1 had not pinned: "integrative" still rendered مجموعی at three loci
  (the blooms summary, the ERQ-2 rubric title, the teacher notes); fig-U4-8's Urdu captions
  still weakening Isoré's "rarely" to "perhaps" (the repair commit touched no SVG); خلاصی for
  "Abstract" in the ERQ-1 rubric; and the non-word ثبٹ for ثبوت twice. The author applied
  these four repairs post-report (prose loci plus both fig-U4-8 Urdu variants regenerated with
  شاذ و نادر); all content gates, figures:variants:check and measure-figure-text are green on
  the repaired bytes, but the repairs are unverified by a reviewer. ADR-0019 reserves further
  cycles to the owner after two.
- **Needed, and from whom:** the curriculum owner, to either accept the repaired state on the
  two advisory reports or authorise a third G5 cycle for Unit 4. Six advisories (register
  garbles, minor semantic shifts, concept-label reworks for CON:4-12/CON:4-15) also carry.
- **Blocks:** a third G5 cycle for Unit 4; nothing else. The G3 dependency (G-2026-65) blocks
  G5 acceptance independently.

---



---

## G-2026-67 - EFMP-302 Unit 5 G5: two cycles consumed; the register batch and the G3 dependency need the owner

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G5 Urdu review, ADR-0019 two-cycle limit
- **Source:** EFMP-302 Unit 5 G5 feat023-r2 (2026-09-25,
  `specs/content/efmp-302/reviews/unit-05/G5/agent-g5-efmp302-u5-feat023-r2.json`), in the
  G-2026-63 pattern
- **Question:** Unit 5's feature-023 G5 review ran two advisory cycles. Cycle 1 returned revise
  with 9 blocking Urdu-side findings; all were repaired at 219960c. Cycle 2 verified all nine
  repairs three ways (source, served build, rendered crops) with nothing regressed, and
  escalated on two things: (a) the G3 dependency (G-2026-65; English verified byte-identical to
  the advisory G3 pass, 105/105 shared paths), which alone forbids a pass; (b) the register
  criterion, which fails on the unrepaired cycle-1 advisory batch - 7 typos, 9+ gender-agreement
  slips, 4 code-mixed "quote" verbs, شہادت for "evidence", ورک لوڈ/کام کا بوجھ alternation - all
  advisory-severity, none inverting meaning, clearable by one proofreading pass the reviewer
  judged beyond its two-cycle budget. The smaller semantic advisories (MCQ 3 "اصول" strengthening
  "default"; MCQ 7 key dropping خود مختاری; the لچک elasticity-vs-resilience polysemy; the
  carried G3 advisories mirrored in Urdu) also carry.
- **Needed, and from whom:** the curriculum owner, to either authorise a third G5 cycle after a
  directed proofreading pass or accept the repaired state on the two advisory reports; and to
  resolve the G3 dependency per G-2026-65 (signed G3 or owner-accepted equivalent) before any
  certified G5 pass.
- **Blocks:** a third G5 cycle for Unit 5; nothing else. The Urdu content is semantically
  verified; the register items are presentational.

---



---

## G-2026-68 - EFMP-302 Unit 6 G5: two cycles consumed; advisories and the G3 dependency need the owner

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G5 Urdu review, ADR-0019 two-cycle limit
- **Source:** EFMP-302 Unit 6 G5 feat023-r2 (2026-09-25,
  `specs/content/efmp-302/reviews/unit-06/G5/agent-g5-efmp302-u6-feat023-r2.json`), in the
  G-2026-63 pattern
- **Question:** Unit 6's feature-023 G5 review ran two advisory cycles (cycle 2 completed by a
  re-spawned reviewer after a transient harness classifier outage; same inputs, same port,
  same instrument). Cycle 1 returned revise on one figure defect - fig-U6-7's Urdu variants
  carried 19 of the English figure's 22 text elements, dropping two margin-note boxes - plus
  six wrong-word findings; all repaired at e99c1a2. Cycle 2 verified the figure repair four
  ways (source bytes 22/22, served build, in-render DOM, pixel ink 0.088-0.107 in both
  note-box regions of both variants) and all six word repairs, with the only bound-input
  changes since r1 being the seven Urdu-side paths of e99c1a2; every English path is
  byte-identical to what the G3 and the r1 G5 reviewed. All ten criteria pass on the current
  bytes; the disposition is escalate on (a) the G3 dependency (G-2026-65; no signed G3 exists,
  and Unit 6's advisory G3 carries the owner-gated S1/S2 sources blockers, G-2026-64) and
  (b) nine unresolved advisories: a register bundle (پسائی x2, اوپر کا شکل x5,
  ناکام نہیں ہے رہی, ایسی نظریہ in fig-U6-4.ur, "quote" x2, فریمنگ x4, استادِ تربیت calque);
  comparative/nuance drops (topic-04:76 "harder than" weakened to "as difficult as",
  teacher-notes "at least three" dropped and "polite" rendered جھوٹی, topic-02 "not unlucky"
  for "not unusual"); an added topic-03 parenthetical distinguishing this unit's غور و فکر
  from Unit 2's banked term (owner decision); the CON:6-6 preservice label (owner term
  decision); a stale figures/unit-06.md preamble; and a corrected instrument finding that
  fig-U6-2's dashed rules-out boxes overflow in both locales (inherited from the English
  design, cosmetic, G3 advisory class).
- **Needed, and from whom:** the curriculum owner, to either accept the repaired state on the
  two advisory reports or authorise a third G5 cycle after a directed register/nuance pass; and
  to resolve the G3 dependency per G-2026-65 (signed G3 or owner-accepted equivalent) before
  any certified G5 pass. The CON:6-6 label and the fig-U6-2 bilingual overflow are owner-side
  design decisions.
- **Blocks:** a third G5 cycle for Unit 6; nothing else. The Urdu content is semantically
  verified; the register items are presentational.



---

## G-2026-69 - Licence track pages are not assignable in classes

- **Status:** open (accepted limitation)
- **Gate:** none; product scope
- **Source:** Feature 024 (`specs/024-licence-topic-design/spec.md`), 2026-09-26
- **Question:** Feature 024 removed course codes from the licence track at the owner's direction;
  it is now a STEDA Part II topic list. Classes, assignments, unit progress and the content index
  all key on `course_code`/`unit_no`, so licence pages cannot be assigned, tracked or offered in
  the class-creation dropdown (`walkCourses` yields nothing for the licence track and
  `catalog/courses.json` lists no licence courses).
- **Needed, and from whom:** the owner, only if licence preparation should become assignable;
  that would need a page-keyed (not unit-keyed) assignment target, which is a later spec.
- **Blocks:** nothing in Feature 024.

---



---

## G-2026-70 - EFMP-302: fifteen illustrations were inserted into three already-reviewed units, and no reviewer has seen any of them

- **Status:** open; ruled 2026-12-24 (D-2026-0118 D: one fresh review after the standards batch)
- **Gate:** G3 English review (freshness, Art. VII.4); publication tier
- **Source:** TEX-27 QC clearance of Units 3, 4 and 5, 2026-10-04 (`D-2026-0046`); commit
  `08ac3ff1` "feat(figures): Gemini illustrations for EFMP-302 Units 2-4 (15 images)"
- **Question:** `08ac3ff1` added five raster illustrations to Unit 2, six to Unit 3
  (`fig-U3-11` to `fig-U3-16`) and four to Unit 4 (`fig-U4-9` to `fig-U4-12`), editing
  `index.mdx` and every affected topic file to carry them. Units 3 and 4 had already returned a
  **passing** feature-023 G3. The insertion is therefore post-review content change: it
  invalidates both G3 manifests (`stale or incomplete input manifest`, measured at `71dfa698`)
  and it puts learner-facing images into published units that **no independent reviewer has ever
  looked at**. The curriculum owner inspected all ten of the Unit 3 and Unit 4 images on
  2026-10-04 and found no map, flag, emblem or implausibly non-Sindh classroom, with one
  advisory fidelity drift (`fig-U4-12` places the teacher at the front where its prompt says the
  back). That inspection is the owner's own and is not independent review. ADR-0029 authorises
  Claude to produce and inspect rasters; it does not make a produced raster reviewed, and nothing
  in the gate set can read an illustration for pedagogical meaning.
- **Needed, and from whom:** the curriculum owner, to commission one fresh G3 cycle per unit over
  the current bytes (`D-2026-0046` item 3 does this for Units 3 and 4; Unit 2's G3 is separately
  open under `G-2026-63`). More generally: a rule that inserting a figure into a unit whose G3
  has passed re-opens that G3, stated where the figure skills can see it, so this does not recur
  silently on the remaining ~84 units.
- **Blocks:** the `provisional` publication tier for EFMP-302 Units 3 and 4. Nothing in the
  automated gates - every content gate is green on the inserted images.

---



---

## G-2026-71 - A licence-track feature invalidated EFMP-302's review evidence; ADR-0027's narrowing is incomplete

- **Status:** resolved 2026-12-24 (ADR-0027 amended: per-course catalogue entry, licence contract bound to licence units only; the gate scripts stay bound to every unit)
- **Gate:** G3/G5 evidence binding (`manifestRoots()` in `scripts/lib/review-evidence.mjs`)
- **Source:** TEX-27 QC clearance of Unit 5, 2026-10-04 (`D-2026-0046`); commit `cac3204c`
  "feat(licence): Feature 024 platform - licence track as a code-free STEDA topic list"
- **Question:** EFMP-302 Unit 5's passing feature-023 G3 no longer validates, and the entire
  cause is `cac3204c`: it changed `catalog/courses.json`, `scripts/lib/gates.mjs`,
  `scripts/lib/content-roots.mjs` and `scripts/check-no-answer-keys.mjs`, and added
  `contracts/licence-page.schema.json`. Zero bound paths were removed and **zero content paths
  changed** - the English bytes the reviewer read are byte-identical today. This is `G-2026-18`
  and `D-2026-0017` recurring with a third distinct trigger. ADR-0027 narrowed the bound set to
  stop per-unit churn and left the cross-feature class untouched: a feature that adds a new
  content *track* has no bearing on whether an EFMP-302 English unit was reviewed well, yet it
  voids every outstanding review in the repository. At ninety units with fourteen courses still
  to author, this is the dominant cost of holding review evidence at all.
- **Needed, and from whom:** the owner and [WebLeadAgy](/TEX/agents/weblead), to decide whether
  `manifestRoots()` should bind `catalog/courses.json`, `contracts/` and the gate-script closure
  whole, or only the slices a given course's review could rest on. Any narrowing is an amendment
  to ADR-0027 and a change to a bound script, so it is Tier A and it re-invalidates every
  outstanding manifest once, by design. Until it is decided, each recurrence costs one review
  cycle per affected unit (`D-2026-0046` item 2 spends one on Unit 5).
- **Blocks:** the `provisional` tier for EFMP-302 Unit 5 until its granted cycle runs. Nothing in
  the automated gates.

---

## EFMP-302 Unit 4 (TEX-30) - fig-U4-12 raster illustration contradicts prompt

**Status:** `resolved` 2026-12-24 (owner: the picture stays; the prompt on file now says the front, as drawn)
**Reported by:** Antigravity (G3 review cycle 1)
**Date:** 2026-10-04

The generated raster illustration `fig-U4-12.webp` places the teacher at the front beside the board, which contradicts its prompt specifying a landscape scene of a male teacher "at the back of his own classroom". A repair or regeneration is needed before G3 can pass.

---



---

## G-2026-77 - EFMP-303 intake: the six-unit partition is the spec's construction over a guide that gives only a week table

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (`partition` criterion)
- **Source:** `D-2026-0048`
- **Detail:** The EFMP-303 guide block (`Scheme-and-Course-guides/extracted-text/2nd 2026.txt:1171-1358`)
  lays its contents out under explicit week headings only, Week 1 (`:1215`) through Week 16
  (`:1343`), three bullets per teaching week for Weeks 1-15 and a review week at 16. It carries
  **no unit headings of any kind**. The spec groups the weeks into six units:
  Weeks 1-2 -> Unit 1, 3-5 -> Unit 2, 6-8 -> Unit 3, 9-10 -> Unit 4, 11-12 -> Unit 5,
  13-15 -> Unit 6 (read from each unit's "Topics (from guide Weeks N-M)" line, `content-spec.md:111`,
  `:176`, `:238`, `:300`, `:355`, `:414`, and from the `Guide ref` column of every checklist).

  What the guide **does** determine, verified mechanically on this run: the merge uses contiguous
  whole weeks in guide order, no week is split across units, every one of the 45 Week 1-15
  bullets lands in exactly one unit, and the unit titles track the guide's own week headings.

  What the guide does **not** determine: the number of units (six) and the block boundaries. Any
  contiguous merge is equally consistent with a week table. The spec states no basis for its
  merge beyond "the task's unit plan" (`:77-78`), which is not a bound input. This is the
  `G-2026-22` (GNAS-301) and `G-2026-52` (EFMP-301) condition exactly, and the partition
  criterion's text for week-table-only guides requires escalation.
- **Needed, and from whom:** the curriculum owner, to confirm the six-block merge
  (2/3/3/2/2/3 teaching weeks across Units 1 to 6, as above) or supply another partition.
- **Blocks:** the `partition` criterion of `D-2026-0048`, and therefore the spec's move to
  `status: approved`. If the owner supplies a different partition, every per-unit block
  (checklists, topic lists, figure plans, blueprints) must be re-cut and re-evaluated.



---

## G-2026-78 - EFMP-303's `## Week schedule` says the guide has no week table, and its calendar contradicts the guide's

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (`partition` calendar, `structure`, `decision-residue` against `D-2026-0012`)
- **Source:** `D-2026-0048`
- **Detail:** `content-spec.md:77-78` states "The guide carries no week table. The distribution
  below follows the task's unit plan across a 16-week term: 3/3/3/2/3/2 across Units 1 to 6."
  The first sentence is false: the guide gives a full sixteen-week table at `2nd 2026.txt:1215-1347`.
  The calendar that follows (`:80-87`, and the opening "Weeks N-M" line of every unit at `:105`,
  `:170`, `:231`, `:295`, `:349`, `:407`) assigns Unit 1 to Weeks 1-3, Unit 2 to 4-6, Unit 3 to
  7-9, Unit 4 to 10-11, Unit 5 to 12-14 and Unit 6 to 15-16. That contradicts the guide, which
  teaches Unit 1's content in Weeks 1-2 and puts Unit 2's early policies in Week 3 (`:1233`), and
  it contradicts the spec's own `Guide ref` column and its own "Topics (from guide Weeks N-M)"
  lines, which follow the guide correctly. Two calendars now sit in one spec, one of them the
  guide's and one from an unbound task document.

  `D-2026-0012` (confirmed, corpus-wide) permits a guide-silent course to record the section as
  guide-silent or as a labelled derivation, and forbids presenting an invented calendar as though
  the guide supplied it. This spec has the inverse defect: it applies the guide-silent pattern to
  a course whose guide is not silent and substitutes an outside calendar for the guide's.

  The guide's **Week 16** ("Course review", `:1345`; "Student presentations and discussions",
  `:1347`) is not routed anywhere. The spec's `## Course review plan` (`:89-101`) plausibly serves
  the first slot but does not say so; the second slot appears nowhere. `D-2026-0043` item 2 shows
  the accepted pattern: route the review slot to the course review and disclose it.
- **Needed, and from whom:** the curriculum owner, to say which calendar governs: the guide's week
  table (which the evidence supports, and which would make Unit 1 = Weeks 1-2 ... Unit 6 = Weeks
  13-15, with Week 16 as course review), or the "task's unit plan" 3/3/3/2/3/2, if the board did
  issue that plan as an override. The evaluator cannot tell whether the task plan carries owner
  authority, so it does not decide this. Also needed: how Week 16's "student presentations and
  discussions" is recorded (routed to the course review, or disclosed as an in-class activity
  outside the textbook). After the ruling the author corrects `:77-87` and the six "Weeks N-M"
  lines; the evaluator does not repair the spec.
- **Blocks:** `## Week schedule`, the six "Weeks N-M" unit opening lines, and the spec's move to
  `status: approved`. Depends on `G-2026-77` for the unit boundaries.



---

## G-2026-79 - EFMP-303 reading list: three of five entries do not resolve as printed, both policy locators are false, and the open-access floor is declared as zero

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake (`readings` criterion)
- **Source:** `D-2026-0048`
- **Detail:** The guide lists four recommended readings (`2nd 2026.txt:1349-1357`). The spec
  transcribes them as five keys, splitting "National Education Policies (2009 & 2017)" into two
  (`content-spec.md:60-66`), which is a faithful reading. The evaluator checked each entry
  independently on 2026-10-10 (Open Library search API, web search, direct HTTP; none of these
  are bound inputs):

  | Key | Guide line | Verification |
  |---|---|---|
  | `nep2009` | `:1351` | **resolves** to a real work (Government of Pakistan, Ministry of Education, 2009), attested in the literature and hosted at itacec.org and planipolis. Neither copy was retrievable from this host (itacec HTTP 401, the same refusal `D-2026-0001` records; planipolis served a bot challenge). The spec's locator `https://moe.gov.pk` is **false**: it serves a page titled "MoFEPT Skills Courses - Cisco NetAcad Free Enrollment", not the policy, so the spec's "open-access PDF from the Ministry" note is unsupported |
  | `nep2017` | `:1351` | **resolves** to a real work (Ministry of Federal Education and Professional Training). The ministry's copy is filed at a URL naming it "Draft National Educaiton Policy 2017"; whether a final edition supersedes the draft is unestablished. The spec's locator `https://mofept.gov.pk` is a bare domain and did not connect from this host |
  | `unesco-epg` | `:1353` | **does not resolve as printed**. There is no Open Library match for "Education Planning and Policy Guidelines" and web search finds no UNESCO or IIEP work with that title. IIEP publishes related but different titles. The spec gives no year and links only the IIEP homepage. The bound `sources/` files bind this one key to **two different IIEP web pages** (Units 1 and 3: "What is educational planning?", as an open-access substitute; Unit 4: "Planning education, building the future", as guide-required), so the key does not name one work |
  | `andrabi-pak` | `:1355` | **does not resolve as printed**. No Open Library title match; Open Library's T. R. S. Andrabi records are economics working papers (for example *Religious school enrollment in Pakistan*, 2005); web search finds nothing. No year, no publisher |
  | `khan2018` | `:1357` | **does not resolve as printed**. No Open Library title match (the nearest is K. Bengali, *History of educational policy making and planning in Pakistan*, SDPI 1999); web search finds nothing. "Khan, A." is too common to identify |

  So **two of five** spec entries are real works, neither retrievable here at a document URL, and
  **three of five** do not resolve. By the spec's `**Mapped readings**` lines, **Units 1, 3 and 4
  map only to entries that do not resolve** (U1 `unesco-epg`, `andrabi-pak`; U3 the same pair;
  U4 `unesco-epg` only), so those units have no verified guide reading at all.

  `D-2026-0001` covers sources that exist but cannot be retrieved. It does not cover works that
  may not exist, and `G-2026-23` (GNAS-301) needed an owner ruling for that case. The spec's own
  remedy is a floor, "Each unit MUST bind at least one verifiable open-access source before
  authoring" (`:70-73`), but its front matter declares `open_access_floor` as **0 for every unit
  and the default** (`:4-11`). `check:source-floor` therefore passes EFMP-303 without checking
  anything (exit 0 on this run). Prose and front matter contradict each other, and the floor is
  unadopted: `D-2026-0013`'s Limits make it a precedent only, and `D-2026-0021` shows that
  adopting one is an owner act.
- **Needed, and from whom:** the curriculum owner, to (a) confirm that `unesco-epg`,
  `andrabi-pak` and `khan2018` are flagged as unresolvable with title-level support at most, or
  supply the real works the guide means; (b) adopt an open-access floor per unit for EFMP-303
  (the spec's prose proposes at least one per unit; the `D-2026-0013` and `D-2026-0021`
  precedents used two for the units that lean on unopenable books), adopt it with other numbers,
  or decline it; and (c) direct that the adopted floor be declared in `open_access_floor` front
  matter so `check:source-floor` enforces it. Author repairs needing no ruling: replace the two
  policy locators with document-level URLs that actually serve the policies, and settle
  `unesco-epg` on one identified work.
- **Blocks:** the `readings` criterion of `D-2026-0048`; the `**Mapped readings**` lines of all
  six units (Units 1, 3 and 4 most of all), and the spec's move to `status: approved`.


---

## G-2026-72 - EFMP-305 credit hours: the Faculty guide states `03 (0-3)`, the revised Scheme and the catalog state `3 (3-0)`

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake, `identity` criterion. Constitution Art. II.3.
- **Raised by:** agent:evaluator, 2026-10-10, under `D-2026-0047` (manifest
  `scratchpad/intake/EFMP-305/manifest.json`, digest
  `e3bcd12fc5ccddfd907816905a55b030b08c4a8082a4622fb83f95fe5b8f5f65`, commit `00c49f1a`).
- **Detail:** the EFMP-305 course guide is the Faculty of Education block in
  `Scheme-and-Course-guides/2nd 2026.pdf`, page 4. It reads "Course No.: EFMP-305 ... Credit
  Hours: 03 (0-3)" (extract `extracted-text/2nd 2026.txt:190`, `:196`; re-extracted directly from
  the PDF with pypdf this run, same text). The revised board Scheme, the designated final
  authority, gives `EFMP-305 / Inclusive Education / 3 (3-0) / Major: Professional Course - V`
  (`B.Ed 4 Year 2026 revised after board.txt:166-172`), and so does the superseded Scheme
  (`B.Ed 4 Year board.txt:85-88`). `catalog/courses.json` carries `3 (3-0)`.
  `(3-0)` is three theory hours and no practical; `(0-3)` is the reverse.

  This is **not** covered by `D-2026-0003`. That ruling settled the `.specify/Course_guides_and_Scheme/`
  departmental variant set, whose files say `(0-3)`; EFMP-305 has no file in that folder, and the
  `(0-3)` here comes from the **Faculty** guide, the document `D-2026-0003` treated as governing.
  `G-2026-05` held for GSOS-301 that "credit-hour values are a property of the degree-awarding
  scheme", which points at `(3-0)`, but this register's header records that each guide-vs-scheme
  conflict is decided on its own merits by the owner. **Not decided here.**

  Consequences in the spec: `content-spec.md:8` states "3 (3-0) credit hours. Source:
  `Scheme-and-Course-guides/2nd 2026.pdf`", attributing the Scheme's value to a guide that says
  the opposite, without disclosure. `:49-51` records "Practical work: none listed in the guide"
  and reads the guide's "lots of practice" (`2nd 2026.txt:298`) as non-practical; if `(0-3)` were
  authoritative the course would be wholly practical and that reading would not stand.
- **Needed, and from whom:** the curriculum owner, to state the credit-hour split for EFMP-305,
  and whether the guide's `(0-3)` is a drafting slip (as the departmental `(0-3)` was found to be
  for EFMP-301/302).
- **Blocks:** the `identity` criterion; `content-spec.md:8`; the course-wide "Practical work" and
  "Teaching strategies" items (`:32-34`, `:49-51`); `catalog/courses.json` `credit_hours` is
  unaffected unless the owner rules for `(0-3)`. Blocks `status: approved`.



---

## G-2026-73 - EFMP-305 has no reading list in its course guide

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake, `readings` criterion.
- **Raised by:** agent:evaluator, 2026-10-10, under `D-2026-0047` (same manifest).
- **Detail:** the EFMP-305 guide block (`2nd 2026.txt:189-345`) carries a description, five
  outcomes, a sixteen-week outline, a teaching-learning paragraph, a class-participation paragraph
  and a marks table. It carries **no** "Recommended Books", "Suggested Readings" or reference list
  of any kind. Under the evaluate-intake skill a course with no reading list cannot pass
  `readings`; authoring against no sources is what produced EFMP-302's `sources` failures.

  The spec (`content-spec.md:15-21`, `:52-54`, `:78-107`) records the silence, then supplies a
  per-unit open-access binding floor modelled on `D-2026-0013`. Three things the guide does not
  settle:
  1. **Whether a floor stands in for a guide list at all, and at what level.** `D-2026-0013`
     (EFMP-304) and `D-2026-0021` (GNAS-301) were each owner rulings scoped to one course; neither
     extends to EFMP-305. The spec's floor (two sources for Units 1, 2 and 5; one for 3, 4 and 6)
     is its own construction and is not machine-declared (`open_access_floor` absent from the front
     matter, so `check:source-floor` cannot see it).
  2. **The spec's framing is wrong on the precedent.** `:20-21` says "As with EFMP-302/304 this is
     guide silence on *optional* enrichment sections". EFMP-302 has a 12-entry guide reading list
     and EFMP-304 seven monographs (`D-2026-0013`); neither was guide-silent on readings.
  3. **The three "course-wide anchors" are search targets, not resolvable entries.**
     "UNESCO (2020). *Inclusive education: All means all. Education 2030*" misstates the title:
     the 2020 Global Education Monitoring Report is *Inclusion and education: All means all*
     (unesco.org/gem-report, checked 2026-10-10). "National Education Policy of Pakistan (latest
     available; 2009 or successor)" names no edition. Only UNCRPD (2006) Article 24 resolves as
     written. No row carries a key, DOI or URL, and every unit's "Mapped readings" cell is a topic
     description, not a key.

  For the owner's information only, not adopted: `extracted-text/3rd 2026.txt:290-295` carries an
  inclusive-education reference list (Booth and Ainscow 2016; Mittler 2019; Loreman, Deppeler and
  Harvey 2020; UNESCO 2017; Government of Pakistan 2018) attached to the **EFMP-406 Contemporary
  Literacy** block, beside an "inclusive lesson plan" assessment that does not match that course.
  It may be a misplaced list. Whether it belongs to EFMP-305 is a question about the world.
- **Needed, and from whom:** the curriculum owner, to rule (a) whether EFMP-305 authors against a
  binding open-access floor and at what per-unit level, as was ruled for EFMP-304 and GNAS-301, or
  (b) supply or designate a reading list (including whether the `3rd 2026` list belongs to this
  course). The drafter then repairs the anchors (correct UNESCO title, a named NEP edition, keys and
  locators) and declares the floor in front matter.
- **Blocks:** the `readings` criterion; `## Reading list` (`:78-107`); every unit's `Mapped
  readings` column; G2 source binding for all six units. Blocks `status: approved`.



---

## G-2026-74 - EFMP-305: three checklist sub-topics have no guide ancestor

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G1 unit-spec, `coverage` criterion.
- **Raised by:** agent:evaluator, 2026-10-10, under `D-2026-0047` (same manifest).
- **Detail:** every guide week item (`2nd 2026.txt:227-294`) appears in the spec's checklists
  exactly once, and 27 of the 30 rows are faithful decompositions (recorded in `D-2026-0047`).
  Three rows trace to no guide week item, no guide sub-topic and no phrase of the course
  description:
  - **U1-5** "Common misconceptions about inclusion" (`content-spec.md:176`), Unit 1 Topic 1.2.
    Weeks 1-2 list only meaning and concept, principles, and importance in Pakistan
    (`:227`, `:231`). A misconceptions block is a structural requirement of every topic file; making
    it an assessed sub-topic is an addition.
  - **U3-5** "Putting the three strategies together in one lesson" (`:276`), which is the **whole**
    of Topic 3.3 (`:284`). Weeks 5-7 list three strategies (`:264`, `:266`, `:270`) and no
    synthesis. CLO 3 ("apply inclusive teaching strategies", `:217`) is an outcome ancestor, not a
    sub-topic one.
  - **U5-5** "From policy to practice: closing the gap" (`:374`), assigned to Topics 5.1 and 5.3.
    Weeks 10-13 (`:280-286`) carry no implementation-gap item.
  Under Art. II.2 and the skill's coverage rule, an addition is an escalation, not an evaluator
  decision. The owner has previously confirmed authored decompositions under bare headings
  (`D-2026-0009`), but these are not decompositions of any heading.
- **Needed, and from whom:** the curriculum owner, to rule for each row: keep it as a disclosed
  expansion (with its basis stated in the spec), fold it into a guide-anchored row, or remove it.
  U1-5 is already authored in Unit 1 (`docs/semester-2/efmp-305/unit-01/topic-02.mdx`), so a
  removal ruling reaches authored content.
- **Blocks:** U1-5 and Unit 1 Topic 1.2's row; U3-5 and Unit 3 Topic 3.3 entirely; U5-5 and
  Unit 5 Topics 5.1 and 5.3. Blocks `status: approved`.



---

## G-2026-75 - EFMP-305: the formative/summative reading of the guide's marks table is not guide-given

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake, course-wide assessment (Constitution Art. III.7).
- **Raised by:** agent:evaluator, 2026-10-10, under `D-2026-0047` (same manifest).
- **Detail:** the guide's marks table (`2nd 2026.txt:312-345`) gives Mid-Term 30, Final-Term 50,
  Assignment/Presentation/Sessional 10, Attendance 10, Total 100. The spec transcribes it
  correctly (`content-spec.md:38-44`) and that transcription is approved in `D-2026-0047`. It then
  states (`:46-48`) that Assignment/Presentation **and Attendance** are formative, so "the split is
  therefore 80 summative / 20 formative, which the guide specifies directly". The guide uses neither
  word; attendance is not an assessment instrument; and Art. III.7 allows a deviation from 60/40
  "justified in the unit spec", which this sentence asserts rather than justifies. `D-2026-0007`
  recorded the identical bucketing for EFMP-304 as "a bucketing judgement the guide does not state"
  and left it unsettled.
- **Needed, and from whom:** the curriculum owner, to state whether a guide's own marks table
  displaces the Art. III.7 default for EFMP-305 and how attendance is classified, or to accept the
  table as the weighting with no formative/summative label.
- **Blocks:** only the sentence at `content-spec.md:46-48`. No unit-end bank and no gate depend on
  it.



---

## G-2026-76 - EFMP-305 tracker records G1 as done on a spec that has never been approved

- **Status:** **resolved** (2026-12-12, issue sweep): the spec reached `status: approved` under `D-2026-0065` (owner, 2026-10-10) after the third intake, so the tracker's G1 row now rests on an approved spec. No content changed.
- **Gate:** G1 unit-spec (record integrity). Spec 006 FR-002.
- **Raised by:** agent:evaluator, 2026-10-10, under `D-2026-0047` (same manifest).
- **Detail:** `specs/content/efmp-305/tasks.md` (not a bound input; read for context) marks
  `Unit 1 | G1 unit-spec | ✅ | auto:gates | content-spec status: approved` and the same for Unit 2,
  and its Unit 1 note says "G1 unit-spec affirmed at intake". At commit `00c49f1a` the spec's
  front matter is `status: draft` (`content-spec.md:3`), no `D-` entry approves EFMP-305 at any
  gate, and `check:pipeline-gate` exits 1 with "course content-spec.md is not approved (status:
  'draft')" for both units. Units 1 and 2 are authored on disk although the spec itself says
  (`:11-13`) that no unit may be authored until G0/G1 sets `status: approved`. The tracker also
  says Unit 2 is "not started" while `docs/semester-2/efmp-305/unit-02/` holds five files.
  `D-2026-0047` is the first G0/G1 record for this course and does not approve the spec.
- **Needed, and from whom:** the curriculum owner, to decide the disposition of the two G1 rows
  (this evaluator does not edit the tracker) and of the pre-approval authoring of Units 1 and 2,
  which will need re-checking against whatever the owner rules on `G-2026-72` to `G-2026-74`.
- **Blocks:** nothing further in the spec; it blocks reliance on the tracker's G1 rows for EFMP-305.



---

## G-2026-102 - EFMP-305 Unit 5: the guide's "Rights of Persons with Disabilities Act (2018)" does not resolve to one enacted Pakistani statute

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake `readings`; G1 unit-spec, Unit 5. Constitution Art. II.3 (which external
  instrument is meant is a question about the world).
- **Raised by:** agent:evaluator, 2026-10-10, under `D-2026-0054` (manifest
  `scratchpad/intake2/EFMP-305/manifest.json`, digest
  `13d09407ed3ff1cbf2b04fbf5e83455517b4013b5d8bb85ba65143385353567a`, commit `bc61ff7a`).
- **Detail:** the guide names the instrument at Week 11 (`2nd 2026.txt:282`, "Rights of Persons
  with Disabilities Act (2018)"). The spec makes it the "primary national legal framework and the
  spine of Unit 5" (`content-spec.md:139-141`) and builds `U5-2`, `U5-3`, `fig-U5-1` to `fig-U5-4`
  and Topic 5.2 on it. No federal Pakistani statute of that name and year was enacted: the
  federal instrument is the ICT Rights of Persons with Disabilities Act, 2020 (tabled as a bill in
  2018; Ministry of Human Rights brief, mohr.gov.pk); the 2018 statute is provincial, the Sindh
  Empowerment of Persons with Disabilities Act, 2018. The guide's name matches the first and its
  year matches the second. Which one Unit 5 teaches, or whether it teaches both (and the other
  provincial Acts), is a choice the guide does not determine. `D-2026-0053` item 2 permits the
  author to bind verified works where a guide entry is ambiguous, but it also requires that
  unresolvable or misattributed entries be corrected, not validated; and this one fixes what a
  four-week unit's legal content is, not only which source supports it.
- **Separately (author repair, not part of the question):** `content-spec.md:140-141` says the
  guide "lists no specific statute". It does (`:282`).
- **Needed, and from whom:** the curriculum owner, to rule which statute(s) Unit 5 teaches under
  the guide's Week 11 item and Week 12 "School responsibilities under legal requirements".
- **Blocks:** `readings` for EFMP-305; Unit 5 Topics 5.1 (`fig-U5-1`, `fig-U5-2`) and 5.2 (`U5-2`,
  `U5-3`, `fig-U5-3`, `fig-U5-4`); `## Standards & frameworks anchors` second bullet; Unit 5 key
  term "Rights of Persons with Disabilities Act (RPwD)". Units 1-4 and 6 are not blocked by it.


---

## G-2026-92 - GSOS-301 intake: the six-unit partition and the Unit 6 topic split are the spec's construction over a guide that gives only a week table

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (partition criterion)
- **Source:** `D-2026-0051`
- **Detail:** The GSOS-301 guide block (`Scheme-and-Course-guides/extracted-text/2nd 2026.txt:776-968`)
  carries a 16-week table and no unit headings: Weeks 1-7 (`:802-874`), Week 8 mid-term review
  and exam (`:876-879`), Weeks 9-15 (`:881-935`), Week 16 final review and exam (`:937-942`). The
  spec builds six units from it. By sub-topic membership, which matches the guide exactly:
  Unit 1 = Weeks 1-3, Unit 2 = Weeks 4-5, Unit 3 = Weeks 6-7, Unit 4 = Weeks 9-10, Unit 5 =
  Weeks 11-12, Unit 6 = Weeks 13-15 (teaching weeks 3/2/2/2/2/3).

  What the guide **does** determine, verified: contiguous whole weeks, no guide topic reordered,
  no week split across units, the mid-term and final weeks excluded from teaching units. Units
  1-5 also split into topics exactly on the guide's week lines (one topic per week).

  What the guide does **not** determine: the number of units and the boundaries. Any contiguous
  merge is equally consistent with it. Two boundary choices in particular are judgements:
  (a) Week 3 "Sociological Perspectives" joins Unit 1 rather than standing alone; (b) Unit 6
  merges Week 14 "Social Problems" (`:921-927`) and Week 15 "Society and Contemporary Issues"
  (`:929-935`) into one Topic 6.2 titled as "social problems", so media, human rights and the
  environment are framed as social problems, which the guide does not do. A week-aligned
  alternative is three topics in Unit 6 (Weeks 13/14/15).

  Note: the spec's own `## Week schedule` (`content-spec.md:58-69`) does not record this
  partition; it presents a "derived" 11-week calendar that contradicts the guide. That is a repair
  item under `D-2026-0051` (decision residue), not part of this question.
- **Needed, and from whom:** the curriculum owner, to confirm the six-unit merge (teaching weeks
  3/2/2/2/2/3) or supply another, and to rule whether Unit 6 keeps two topics (Weeks 13 | 14-15)
  or splits three ways on the guide's week lines. Precedent: `G-2026-22` (GNAS-301), `G-2026-52`
  (EFMP-301).
- **Blocks:** the `partition` criterion of `D-2026-0051`; `status: approved` for GSOS-301; the
  Unit 6 `### Topic list`.



---

## G-2026-93 - GSOS-301 reading list: the guide's two entries are missing from the spec, and the four "Guide-required" rows are not the guide's and do not resolve as printed

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0051`
- **Detail:** The guide's "Recommended Books" (`2nd 2026.txt:964-968`) are two bare URLs:
  1. `https://api.pageplace.de/preview/DT0400.9781135034900_A24760348/preview-9781135034900_A24760348.pdf`
     resolves (HTTP 200, `application/pdf`, 6,270,766 bytes, sha256 `ff612d5a30956f899c08e7ecf58598a7c67db3d1f096f096f6f1ac8def9c7b24`, fetched
     2026-10-10). The PDF metadata names **Harry M. Johnson, *Sociology: A Systematic
     Introduction*** (ISBN 9781135034900, a Routledge ebook reissue). It is a publisher
     **preview** of roughly 70 pages, not the full text: a monograph under `D-2026-0001`, binding
     authors to title-level support unless a copy is obtained.
  2. `https://www.slideshare.net/slideshow/introduction-of-sociology-238865842/238865842` resolves
     to a 31-slide deck "Introduction of Sociology" uploaded by Bhavesh Singh, framed around
     sociology in nursing. It is not a scholarly work and is of doubtful use as a citable source.

  The spec's `### Guide-required` table (`content-spec.md:39-46`) lists **neither**. It lists four
  works the guide does not name, all labelled guide-required:
  - `givens2023` "Givens & White (Eds.) (2023), *Sociology*, OpenStax": the URL resolves to
    OpenStax *Introduction to Sociology 3e* by **Conerly, Holmes & Tamang (2021)**. Authors,
    year and title as printed do not match the work at the URL.
  - `henson2022` "Henson (2022), *Sociology: An introduction*, LibreTexts": the URL resolves to a
    LibreTexts "Introduction to Sociology" bookshelf; no Henson attribution was found on the page.
    Unverified as printed.
  - `lindsey2020` "Lindsey, D. (2020), *Sociology* (7th ed.), Routledge": not found. Open Library
    has Linda L. Lindsey & Stephen Beach, *Sociology*, Prentice Hall (1999-2003 editions).
  - `anderson2016` "Anderson & Dolphin (2016), *Sociology: The essentials* (8th ed.), Cengage":
    not found as printed. The real work is Margaret L. Andersen, Howard F. Taylor (& Kim A. Logio),
    *Sociology: The Essentials*, Wadsworth/Cengage.
  Authored Units 1-2 (before intake) already cite `givens2023` and `henson2022` as
  `guide-required` in `sources/unit-0{1,2}.md`.
- **Needed, and from whom:** the curriculum owner: (a) whether the two guide URLs constitute the
  course reading list, and whether the slide deck is admitted as a source at all; (b) whether
  Johnson is cited at title level only (`D-2026-0013` posture) or a copy is to be obtained;
  (c) whether corrected open-access substitutes (OpenStax *Introduction to Sociology 3e*, the
  LibreTexts text with its real attribution) may stand as `open-access-substitute`, not
  `guide-required`; (d) that `lindsey2020` and `anderson2016` are removed or replaced with
  correctly cited works. Correcting the misattributed citations is a repair once (a)-(c) are ruled.
- **Blocks:** the `readings` criterion of `D-2026-0051`; `status: approved`; every unit's
  `### Mapped readings`; G3 for authored Units 1-2 until their sources files are relabelled.



---

## G-2026-94 - GSOS-301's "binding" G2 open-access floor is self-declared, not owner-adopted, and not enforced

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0051`
- **Detail:** `content-spec.md:48-56` states the spec "sets a binding requirement on G2
  source-binding": at least one verifiable open-access source per unit for Units 1-6, resolved
  through Crossref, OpenAlex, ERIC or DOAJ. A floor is binding only when the owner adopts it, as
  `D-2026-0013` (EFMP-304) and `D-2026-0021` (GNAS-301) did; both are course-scoped and neither
  extends to GSOS-301. The spec front matter declares no `open_access_floor`, so
  `check:source-floor` exits 0 without checking anything for this course. Same pattern as
  `G-2026-23`. Given `G-2026-93` (the guide's only book is a preview-only monograph), a floor is
  the obvious mitigation, but adopting it is not an evaluator's call.
- **Needed, and from whom:** the curriculum owner, to adopt, amend or reject the floor (count per
  unit, registries), and if adopted, to have the front matter declare it so the gate enforces it.
- **Blocks:** the `readings` criterion of `D-2026-0051`; `status: approved`; G2 source binding for
  Units 3-6.

## Intake evaluation, GPKS-402 (2026-10-10)

Recorded by `agent:evaluator` under `D-2026-0052`, bound to
`intake/GPKS-402/manifest.json` (manifest digest
`513a177525d45102d39c8d4cee3a52d9f1c3b333575535987465988ed6c4512a`, commit `26ecd199`). Guide:
`Scheme-and-Course-guides/extracted-text/2nd 2026.txt:972-1153`. Spec:
`specs/content/gpks-402/content-spec.md` (status: draft). Evaluation record:
`intake/GPKS-402/evaluation.md`.

## G-2026-97 - GPKS-402 intake: the six-unit partition is the spec's construction over a guide that gives only a week table, and the spec's week schedule misstates the guide's weeks

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (partition criterion)
- **Source:** `D-2026-0052`
- **Detail:** The guide's "Course Contents / Weekly Breakdown" (`2nd 2026.txt:1008-1141`) numbers
  sixteen weeks: teaching Weeks 1-8 (`:1010-1083`), "Week 9: Mid-Term Examination" (`:1085`),
  teaching Weeks 10-15 (`:1087-1135`) and "Week 16: Review and Final Assessment" (`:1137-1141`).
  It carries **no unit headings of any kind**. The spec derives six units. Reading the spec's own
  sub-topic checklists (`Guide ref` column), the proposed partition is:

  | Unit | Guide weeks (from the checklists) | Teaching weeks |
  |---|---|---|
  | 1 Introduction and Ideological Foundations | 1-2 | 2 |
  | 2 Reform Movements and the Pakistan Movement | 3-4 | 2 |
  | 3 Constitutional Development | 5-6 | 2 |
  | 4 Governance, (Fundamental) Rights and Geography | 7, 8 and 10 (spans the Week 9 mid-term) | 3 |
  | 5 Economy and Society | 11-12 | 2 |
  | 6 Foreign Policy, Contemporary Issues and (the Role of) Education | 13-15 | 3 |

  What the guide **does** determine, and the evaluator verified mechanically: the week numbers,
  the mid-term and review placement, and that the checklist partition uses contiguous guide weeks,
  reorders no guide topic and splits no week across units. What the guide does **not** determine:
  the number of units (six), the block boundaries, and in particular the choice to join Weeks 7-8
  (political structure, rights) with Week 10 (geography) across the mid-term. `G-2026-22`
  (GNAS-301) is the precedent: the owner confirmed a comparable merge there, but that ruling is
  course-specific and does not bind GPKS-402.

  **Separate defect, guide-determined, for the author to repair (not an owner question):** the
  spec's `## Week schedule` table (`content-spec.md:49-58`) does not match the guide or the spec's
  own checklists. It gives Unit 4 as Weeks "7-8" (its checklist cites Week 10 at `:220-222`),
  Unit 5 as "9-10" (guide Weeks 11-12, `:1095-1109`) and Unit 6 as "11-12" (guide Weeks 13-15,
  `:1111-1135`); it omits the Week 9 mid-term and Week 16 entirely; and it presents this as guide
  content with no "derived" label, which the content-spec contract as amended by `D-2026-0012`
  forbids. The unit opening lines repeat the conflict in self-contradicting form:
  `:256` "Weeks 9-10 (guide Week 11-12)" and `:303` "Weeks 11-15 (guide Week 13-15)". Unit titles
  also drift between the table and the headings for Units 4 (`:56` vs `:199`) and 6 (`:58` vs
  `:301`).
- **Needed, and from whom:** the curriculum owner, to confirm the six-block partition above
  (2/2/2/3/2/3 teaching weeks, Unit 4 spanning the mid-term) or supply another. The week
  numbering itself needs no decision: it is guide-given, and the schedule table and unit opening
  lines must be corrected to it by the author before re-intake.
- **Blocks:** the `partition` criterion of `D-2026-0052`; the `## Week schedule` table and the
  "Weeks N-M" line opening each `## Unit N` subsection. It does not block the sub-topic checklists,
  whose `Guide ref` weeks are correct.

## G-2026-98 - GPKS-402 reading list: one guide entry is ambiguous, all four are print-only, no open-access floor is declared, and both curated supplements are defective

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0052`
- **Detail:** The guide lists four "Recommended Readings" (`2nd 2026.txt:1143-1153`); the spec
  transcribes all four (`content-spec.md:33-40`). Verified by the evaluator on 2026-10-10 against
  external catalogues (not bound inputs):

  | Guide entry | Verification |
  |---|---|
  | Government of Pakistan. *Pakistan Studies Curriculum (HEC)* (`:1145`) | **ambiguous**: HEC publishes more than one document that fits (a 2007-08 Pakistan Studies degree curriculum and a 2025-26 "Pakistan Studies (AD, BS, MPhil/MS)" degree curriculum on hec.gov.pk's Revised Curricula page, plus an undergraduate compulsory-course outline). The guide does not say which; the spec gives no year or locator, and `sources/unit-01.md:17` records "no stable URL resolves from this host", although hec.gov.pk URLs for both degree curricula were located on this run |
  | Ikram Rabbani. *Pakistan Studies* (`:1149`) | **resolves**: M. Ikram Rabbani, *Pakistan Studies*, Caravan Book House, Lahore; multiple editions, print only; edition unspecified |
  | Hamid Khan. *Constitutional and Political History of Pakistan* (`:1151`) | **resolves**: Oxford University Press Pakistan, several editions (4th ed. ISBN 9780199060986); print only |
  | Shahid Javed Burki. *Pakistan: Fifty Years of Nationhood* (`:1153`) | **resolves**: Westview Press, 3rd ed. 1999, ISBN 9780813336213; print only |

  All four are monographs or official documents with no DOI. Under `D-2026-0001` an author is
  bound to title-level support unless a copy is obtainable. Unlike EFMP-304 (`D-2026-0013`) and
  GNAS-301 (`D-2026-0021`), the spec declares **no** open-access floor and no `open_access_floor`
  front matter, so `check:source-floor` does not see GPKS-402 (exit 0 with no GPKS mention on this
  run; the `G-2026-17` condition).

  The `### Curated-supplementary (open access)` table (`:42-47`) has two entries, both defective:
  - `ziad-pak-foreign-policy`: "Zia, S. (2020). Pakistan's foreign policy: Challenges and
    opportunities. *Journal of the Research Society of Pakistan*, 57(2)." **Not locatable**: no
    such article was found; similarly titled articles exist in other venues (e.g. CISS Insight).
    The key ("ziad") and the author ("Zia") disagree, and the entry claims open access with no
    URL.
  - `goe-bloom`: Goe, Bell and Little (2008), ERIC ED521228, **is real**, but its subject is
    approaches to evaluating teacher effectiveness, not "civic education in nation building" as
    the note claims; it is tagged to Units "4, 8" and the course has no Unit 8; the key implies a
    Bloom source it is not.

  The reading list's `Units` column also disagrees with the per-unit `**Mapped readings**` lines:
  `hamid-khan-const` is listed for Units 3-4 but mapped in Unit 2 (`:139`); `hec-pak-studies` is
  listed for Units 1-3 but mapped in Unit 4 (`:238`) and not in Unit 2; `goe-bloom` is listed for
  Units 4 and 8 but mapped only in Unit 6 (`:339`). The `burki-fifty-years` note says "first fifty
  decades" (`:40`).
- **Needed, and from whom:** the curriculum owner, to (a) name which HEC document the guide's
  first entry means (or accept title-level citation of a named one); (b) decide whether GPKS-402
  authors against this print-only list as it stands, and whether to adopt an open-access floor on
  the `D-2026-0013` / `D-2026-0021` precedent, declared in front matter so `check:source-floor`
  enforces it. The supplement defects and the Units-column inconsistencies are the author's to
  repair, and a replacement for the unlocatable journal entry needs verifying before it is bound.
- **Blocks:** the `readings` criterion of `D-2026-0052`; the `## Reading list` section and the
  `**Mapped readings**` line of every unit. Units 1 and 2 are already authored against this list
  (see `G-2026-100`).

## G-2026-99 - GPKS-402 SLO 6-1 (foreign policy) traces to no stated course objective

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake (outcomes criterion)
- **Source:** `D-2026-0052`
- **Detail:** The guide states five course objectives (`2nd 2026.txt:996-1006`): ideological
  foundations; the historical evolution of the Pakistan Movement; constitutional and political
  developments; Pakistan's geography, economy and society; and national integration and civic
  responsibility through education. The guide teaches foreign policy in Week 13 (`:1111-1117`),
  but no objective names it. The spec traces `SLO:GPKS-402-6-1` (principles of foreign policy;
  relations with neighbours; role in international organisations) to objectives 4 and 5
  (`content-spec.md:305`). Neither covers foreign policy on its wording; the nearest reading is
  objective 3's "political developments", which the spec does not cite. The SLO has a guide
  ancestor in the week table, so it is not an added outcome, but its objective trace is the spec's
  construction and the guide does not settle it. The guide gives no objective-to-week mapping
  anywhere, so the trace is an interpretation either way.
- **Needed, and from whom:** the curriculum owner, to state which objective Week 13 serves (3, 4,
  another, or "content without a stated objective, retained because the guide teaches it"), in the
  manner `D-2026-0011` settled EFMP-302's unmatched CLO 4.
- **Blocks:** the `outcomes` criterion of `D-2026-0052` for `SLO:GPKS-402-6-1` only (the Unit 6
  `**CLO/SLO refs**` line). The other thirteen SLO traces are approved.

## G-2026-100 - GPKS-402 Units 1 and 2 were authored (EN and UR) against an unapproved spec, before G0/G1, and the spec has defects that reach them

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (process)
- **Source:** `D-2026-0052`
- **Detail:** At the bound commit `26ecd199`, `docs/semester-2/gpks-402/unit-01/` and `unit-02/`
  exist with Urdu mirrors under `i18n/ur/.../semester-2/gpks-402/`, while the spec is
  `status: draft`. `contracts/content-spec-frontmatter.schema.json` (bound) describes `approved` as
  set by the owner "before any unit under this course may be drafted". `check:pipeline-gate`
  reports this for both units (exit 1: "course content-spec.md is not approved (status:
  'draft')"; no G2 en-draft row); `check:figures` also exits 1 on both units (every topic carries
  prompt-only figure markers, none rendered). This evaluation judged the spec only and treated the
  authored units as context. But three spec defects found here reach the authored units: the
  ERQ blueprint arithmetic (`D-2026-0052`, blueprint criterion: "one per topic plus one integrative"
  gives 3 ERQs for two-topic units, not the required 5), the reading list (`G-2026-98`) Units 1-2
  were sourced from, and the unit week lines (`G-2026-97`).
- **Needed, and from whom:** the curriculum owner, to decide the disposition of the two authored
  units: retain them and re-check them against the repaired, re-approved spec, or withdraw them for
  re-authoring after approval. Repairing the spec changes a bound input, so `D-2026-0052` is void
  on repair and a fresh intake bundle is needed either way.
- **Blocks:** any gate progress for GPKS-402 Units 1 and 2 (G2 onward) until the spec is approved.
  It does not block the spec repairs themselves.

## G-2026-82 - GQUR-301 intake: the six-unit partition is the spec's construction over a guide that gives only week-mapped chapters

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (`partition` criterion)
- **Source:** `D-2026-0049`
- **Detail:** The GQUR-301 guide block (`Scheme-and-Course-guides/extracted-text/2nd 2026.txt:371-580`)
  gives a **Course Outline** of 16 chapters, each mapped to exactly one week: Chapter 1 Week 1
  (`:405`) through Chapter 16 Week 16 (`:524`). It carries **no unit headings of any kind**. The
  spec (`specs/content/gqur-301/content-spec.md:34-37`, `:107-117`) merges the chapters into six
  units: Ch 1-2 (Weeks 1-2) -> Unit 1, Ch 3-5 (Weeks 3-5) -> Unit 2, Ch 6-8 (Weeks 6-8) -> Unit 3,
  Ch 9-11 (Weeks 9-11) -> Unit 4, Ch 12-13 (Weeks 12-13) -> Unit 5, Ch 14-16 (Weeks 14-16) ->
  Unit 6, labelled as derived on every unit's weeks line.

  What the guide **does** determine, and the evaluator verified: the 16-week calendar, the
  chapter-to-week mapping, and the partition's structural properties - contiguous whole chapters,
  no chapter split across units, no chapter reordered, every chapter placed exactly once.

  What the guide does **not** determine: the number of units (six) and the block boundaries
  (2/3/3/3/2/3 chapters). Any contiguous merge, including one unit per chapter, is equally
  consistent with the guide. Two boundaries in particular are judgements: Unit 3 joins
  dispersion (Ch 6) to counting techniques (Ch 7-8), and Unit 6 folds the guide's
  course-integration chapter (Ch 16, "Quantitative Reasoning Applications") into the inference
  unit. This is the same condition as `G-2026-22` (GNAS-301) and `G-2026-52` (EFMP-301), both
  owner-settled.
- **Needed, and from whom:** the curriculum owner, to confirm the six-unit merge exactly as
  derived (2/3/3/3/2/3 chapters across Units 1 to 6) or supply another partition. The week
  calendar itself needs no decision: it is guide-given.
- **Blocks:** the `partition` criterion of `D-2026-0049`, and with it the unit grouping of all
  six `## Unit N` subsections and the "Weeks N-M (derived)" line opening each. Units 1 and 2 were
  authored before intake on this unconfirmed partition.

## G-2026-83 - GQUR-301 CLO 3's "appropriate computational tools" has no ancestor in the guide's outline, and no unit delivers it

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (`outcomes` criterion)
- **Source:** `D-2026-0049`
- **Detail:** The guide's third course outcome reads "It is an ability to critically evaluate
  quantitative information to make evidence-based decisions through appropriate computational
  tools" (`2nd 2026.txt:399-401`). None of the guide's 16 chapters (`:405-527`) names a
  computational tool (calculator, spreadsheet, statistical software), and neither does its
  Teaching Strategy (`:531-535`). The spec reproduces the outcome (`content-spec.md:41-47`) and
  cites CLO 3 for Units 4, 5 and 6 (`:399`, `:482`, `:558`), but no unit's topics, activities,
  figure plan or blueprint plans any use of a computational tool (zero hits for "calculator",
  "spreadsheet" or "software" in the spec). The trace is therefore asserted, not delivered, for
  the "computational tools" component; the "critically evaluate ... evidence-based decisions"
  component is plausibly carried by Units 4-6. This is the `G-2026-10` / `D-2026-0011` condition
  (EFMP-302 CLO 4), which the owner settled as a guide drafting artefact.
- **Needed, and from whom:** the curriculum owner, to rule whether (a) CLO 3's computational-tools
  component is a guide drafting artefact and the traces stand as written, or (b) one or more units
  must plan explicit computational-tool work (and if so, which units and what tools), which would
  be an addition the guide's outline does not contain.
- **Blocks:** the `outcomes` criterion of `D-2026-0049`; specifically the CLO 3 refs of Units 4,
  5 and 6. The CLO 1 and CLO 2 traces are not blocked.

## G-2026-87 - GENG-301: checklist rows that go beyond the guide bullet they cite

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (`coverage` criterion)
- **Source:** `D-2026-0050`
- **Detail:** Each row below cites a real guide bullet but adds matter the bullet does not contain.
  Whether these are acceptable elaborations or out-of-scope additions is a scope judgement the guide
  does not settle, so it is not approved and not rejected here:
  - `U2-04` (`content-spec.md:123`) names the three drafting stages "rough, structured, refined";
    the guide says only "three stage process of drafting techniques" (`2nd 2026.txt:56`) and names
    no stages.
  - `U2-05` (`content-spec.md:124`) adds "writing for a purpose and audience" to drafting; purpose
    and audience are the guide's Unit 5 (`:86-91`), so the row may duplicate it.
  - `U2-06` (`content-spec.md:125`) adds "argument strength" to revising; the guide's revising
    bullet lists grammar, clarity, coherence, conciseness (`:57`).
  - `U3-03`/`U3-04` (`content-spec.md:175-176`) require the thesis to be "arguable" and judge it on
    "debatability"; the guide asks for "a clear and focused central idea" (`:64`). An arguable
    thesis is an argumentative-essay criterion and changes what an expository thesis is taught to be.
  - `U5-06` (`content-spec.md:282`) adds named public forms (opinion columns, newsletters, blogs);
    the guide bullet (`:90`) names none.
- **Needed, and from whom:** the curriculum owner, to rule each row in or out of scope (or to
  name the source an author must ground the U2-04 stage names in). The drafter then repairs and the
  spec is re-evaluated.
- **Blocks:** those rows in Units 2, 3 and 5, and the `coverage` criterion for GENG-301.

---

## G-2026-88 - GENG-301: the derived week distribution and the "16 weeks" term length are not the guide's

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake / G1 unit-spec (week schedule, `decision-residue`)
- **Source:** `D-2026-0050`
- **Detail:** The guide block (`2nd 2026.txt:3-154`) carries no week table and no term length. The
  spec labels its per-unit weeks as derived (`content-spec.md:29-31`, and "(derived)" on each
  unit's weeks line: Unit 1 weeks 1-3, Unit 2 weeks 4-7, Unit 3 weeks 8-10, Unit 4 weeks 11-13,
  Unit 5 weeks 14-15, Unit 6 week 16), which `D-2026-0012` permits, but states no basis beyond "a
  reasonable partition"; `D-2026-0012` requires the basis to be stated. The allocation is not
  proportional to the spec's own depth budgets (Unit 6 gets one week for 7 sub-topics and
  78-90 reading-min; Unit 2 gets four weeks for 9 sub-topics). Separately, `content-spec.md:8`
  states "16 weeks" under the guide citation as though the guide supplied it. There is no
  `## Week schedule` section.
- **Needed, and from whom:** the owner, to accept a derived distribution with a stated basis or to
  direct the section to be recorded as guide-silent; the drafter then repairs line 8 and adds the
  section.
- **Blocks:** the course-wide week schedule. Does not block any unit's sub-topic content.

---

## G-2026-89 - GENG-301: an all-print reading list with no open-access floor, and `D-2026-0001` read as a licence to proceed

- **Status:** resolved (owner decision, 2026-10-10, D-2026-0053)
- **Gate:** G0 intake (`readings`, `decision-residue`)
- **Source:** `D-2026-0050`
- **Detail:** All ten guide readings (`2nd 2026.txt:108-126`) are real and present, but every one is
  a print monograph. The spec says "flag and proceed per D-2026-0001" (`content-spec.md:362-363`)
  and declares no `open_access_floor`. `D-2026-0001` is a G3 `sources` ruling whose Limits state
  that the declaration is not a substitute for reading the source; it does not authorise authoring
  against unopened books. This is the condition `D-2026-0013` (EFMP-304) and `D-2026-0021`
  (GNAS-301) resolved by an owner-chosen binding open-access floor, and `D-2026-0013` names itself
  the precedent for any print-only course but sets no corpus-wide floor. Context only, not judged:
  the six `sources/unit-NN.md` files already bound at this commit record 23 rows, every one a print
  monograph with no URL and none open-access.
- **Needed, and from whom:** the owner, to decide whether GENG-301 adopts a binding open-access
  floor (and its size per unit), or accepts title-level-only support with that limit stated at the
  point of use. The drafter then records the ruling in the spec and the reading list's keyed table.
- **Blocks:** reading-list sufficiency for all six units, and therefore every unit's G2/G3
  `sources` posture. Does not block presence of the guide list, which `D-2026-0050` approves.

---

## G-2026-90 - GENG-301: G1 recorded complete by the drafting agent before any intake evaluation

- **Status:** **resolved** (2026-12-12, issue sweep): the spec reached `status: approved` under `D-2026-0062` (owner, 2026-10-10) after the third intake, so the G1 record now rests on an intake evaluation. No content changed.
- **Gate:** G0 intake / G1 unit-spec (process)
- **Source:** `D-2026-0050`; bound commit `513894b1` ("update GENG-301 tasks.md - G1/G2 complete for
  all units")
- **Detail:** `specs/content/geng-301/tasks.md` (the tracker, unbound and not edited here) marks
  G1 unit-spec done for all six units with reviewer `BilingualAuthor`, the agent that drafted the
  spec, and note "intake complete". The spec is `status: draft` and this is the first intake
  evaluation, which does not approve coverage or structure. All six units were authored before
  intake, while `contracts/content-spec-frontmatter.schema.json` describes `status: approved` as
  the condition for drafting any unit. A drafter recording its own G1 is the self-evaluation the
  evaluate-intake skill forbids.
- **Needed, and from whom:** the owner (and whoever maintains the tracker), to decide how the six
  G1 rows are corrected and whether the pre-intake units must be re-checked against the repaired
  spec once it is approved.
- **Blocks:** nothing in the spec itself; the tracker's G1 claims are unsupported by any recorded
  decision until a re-evaluation approves the spec.

---

## G-2026-91 - `check:depth-gate` does not cross-check the checklist `Topic` column against the topic list

- **Status:** resolved 2026-12-24 (`check:depth-gate` compares the column; one live mismatch, GENG-300 U1-04, corrected)
- **Gate:** G1 unit-spec (`structure` tooling)
- **Source:** `D-2026-0050`
- **Detail:** The content-spec v3 contract says the gate checks the checklist's `Topic` column
  against the `### Topic list` cells. GENG-301 assigns `U4-04` to Topic 4.3 in the checklist
  (`content-spec.md:231`) and to Topic 4.2 in the topic list, and `node scripts/check-unit-depth.mjs`
  exits 0 at the bound commit. `scripts/lib/unit-depth.mjs` validates the topic-list partition but
  never reads the `Topic` column, so the contract promises a check that does not exist.
- **Needed, and from whom:** the owner and the gate maintainer, to either implement the check or
  correct the contract text. A change to a gate script is a bound-script change and invalidates
  outstanding manifests once.
- **Blocks:** nothing directly; the GENG-301 instance is reported as a `structure` failure under
  `D-2026-0050`.

---

## Intake evaluation, GPKS-402 (2026-10-23)

Recorded by `agent:evaluator` under `D-2026-0071`, bound to
`specs/content/gpks-402/intake-20261023/manifest.json` (manifest digest
`f496696957bb67e338afdbea40ebb613108119ed6788f11cc0a930ab4062a7a0`, commit `413d76ea`). Guide:
`Scheme-and-Course-guides/extracted-text/2nd 2026.txt:972-1153`. Evaluation record:
`specs/content/gpks-402/intake-20261023/evaluation.md`.

## G-2026-154 - Style guide: the unit "formative 5-8 items" default cannot hold for a per-topic unit with three or more topics

- **Status:** resolved (owner decision, 2026-10-23, D-2026-0072)
- **Gate:** G1 unit-spec (blueprint criterion)
- **Source:** `D-2026-0071`
- **Detail:** `specs/content/style-guide.md:227` sets the blueprint default "Formative: 5-8 items".
  The per-topic layout (`:234-237`) requires every `topic-NN.mdx` to carry `## Check your
  understanding` with >= 3 numbered items, and the depth gate enforces that floor
  (`scripts/lib/unit-depth.mjs:342-343`). A unit with three topics therefore carries >= 9
  formative items, above the 8 the default allows. GPKS-402 Units 4 and 6 have three topics and
  state "formative 5-8 items" (`specs/content/gpks-402/content-spec.md:214`, `:316`), so their own
  items must breach the band their spec sets. Two-topic units (>= 6) are unaffected. The style
  guide does not say which rule governs, and the course guide is silent on formative counts. The
  same "formative 5-8" wording appears in specs already approved (for example
  `specs/content/efmp-304/content-spec.md:226`), so the question is corpus-wide.
- **Needed, and from whom:** the curriculum owner (as owner of the style guide), to say whether in
  the per-topic layout the 5-8 default counts something other than the per-topic checks, is
  superseded by the per-topic floor (so a three-topic unit states ">= 3 per topic"), or is to be
  amended. A style-guide edit re-opens bound manifests corpus-wide, so a ruling recorded in the
  decision log may be the cheaper instrument.
- **Blocks:** the `**Assessment blueprint**` formative wording of GPKS-402 Units 4 and 6 only.
  It blocks nothing else in this spec.

---

```markdown
## G-2026-155 - EFMP-406 title: the guide says "Contemporary Literacy", the revised Scheme says "Contemporary Literacies"

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0075`: the spec is approved as drafted)
- **Gate:** G0 intake, `identity` criterion (Art. II.3)
- **Raised by:** agent:evaluator, 2026-10-31, under `D-2026-0075`
  (`specs/content/efmp-406/intake/manifest.json`, digest `0888f607...53faf`)
- **Detail:** the Faculty course guide titles the course "Contemporary Literacy"
  (`Scheme-and-Course-guides/extracted-text/3rd 2026.txt:235`). The revised board Scheme (final
  authority) lists "Contemporary Literacies" (`B.Ed 4 Year 2026 revised after board.txt:248`), and
  so does the superseded scheme (`B.Ed 4 Year board.txt:130`). The guide's own body uses the
  singular throughout (`:242`, `:245`, `:269`, `:277`). The spec's proposed catalog entry follows
  the Scheme (`content-spec.md:12-14`). The gaps-log header (`:23-24`) holds that each
  guide-vs-scheme conflict is decided by the owner on its merits, and no ruling covers this title.
  The difference changes no content.
- **Needed, and from whom:** the curriculum owner, to state the course's English title of record.
- **Blocks:** the `identity` criterion for EFMP-406 and the `title_en` of its catalog entry.

---

## G-2026-156 - EFMP-406 has no `catalog/courses.json` entry; adding one re-opens every bound G2/G3 manifest

- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`: the entry was inserted by `5beb6f285` on 2026-11-02)
- **Gate:** G0 intake, `identity` criterion
- **Raised by:** agent:evaluator, 2026-10-31, under `D-2026-0075`
- **Detail:** `catalog/courses.json` Semester 3 is empty. The `_note` calls Semesters 3-8
  "placeholders pending G0 course intake", and EFMP-406 is not listed. The `identity` criterion
  compares the catalog with the guide and Scheme, so it cannot pass while there is no entry. The spec
  states a proposed entry instead (`content-spec.md:12`): `EFMP-406`, `3 (3-0)`,
  "Major: Professional", Semester 3. This evaluation found the code, credit hours, semester and
  category consistent with guide and Scheme. The title is `G-2026-155`. `title_ur` ("عصری خواندگیاں")
  is not determined by any bound input, and "literacy" is not in `specs/content/terminology.csv`.
  Every G2/G3 manifest binds `catalog/courses.json` whole (open `G-2026-71`), so adding this course
  stales all outstanding review evidence. The same applies to every other Semester 3 course whose
  intake runs now.
- **Needed, and from whom:** the curriculum owner, to rule whether and when Semester 3 entries are
  added (singly or as one batch), and to approve `title_en` and `title_ur`. Possibly the owner and
  WebLead together, if `G-2026-71`'s narrowing of the catalog binding is decided first.
- **Blocks:** the `identity` criterion for EFMP-406; any G2 authoring for the course (`docs/`
  validation keys on the catalog).

---

## G-2026-157 - EFMP-406: the guide's unit bullets are unnumbered, so `D-2026-0070` item 1 does not settle the topic grouping

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0075`: the spec is approved as drafted)
- **Gate:** G1 unit-spec, `partition` criterion (topic level)
- **Raised by:** agent:evaluator, 2026-10-31, under `D-2026-0075`
- **Detail:** the guide gives six named units, each with four **unnumbered** bullets
  (`3rd 2026.txt:249-278`). `D-2026-0070` item 1 requires "each topic is one of that chapter's
  numbered sections (Topic N.k teaches guide section N.k)". The spec groups each unit's four
  bullets two-and-two into two topics (`### Topic list` in each `## Unit N`; drafting note 3,
  `content-spec.md:350`). That grouping is the drafter's construction. Under the alternative
  reading (a bullet is a section, one topic per bullet), each unit has four topics, and the
  blueprint breaks against itself:
  - "2 ERQs per topic + 1" would need 9 ERQs in a bank of 5;
  - the per-topic formative floor gives 12 items, above "5-8", and `D-2026-0072` rules only on
    three-topic units;
  - the figure plan would need 8 figures per unit.
- **Needed, and from whom:** the curriculum owner, to rule whether unnumbered guide bullets count
  as "sections" under `D-2026-0070` item 1. If they do, the owner should also rule the formative
  count for four-topic units, which `D-2026-0072` leaves open. Other Semester 3 guides with
  unnumbered bullets raise the same question.
- **Blocks:** the `### Topic list` of all six EFMP-406 units. `D-2026-0075`'s blueprint and
  structure approvals are contingent on the grouping as drafted.

---

## G-2026-158 - EFMP-406: the guide block's reading list, project and school-visit strategy are about inclusive education, not literacy

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0075`: the spec is approved as drafted)
- **Gate:** G0 intake, `readings` criterion (Art. II.3: which document is authoritative)
- **Raised by:** agent:evaluator, 2026-10-31, under `D-2026-0075`
- **Detail:** the EFMP-406 block's outline (`3rd 2026.txt:248-278`) and outcomes (`:242-246`) are
  about literacy. Its references (`:290-295`) are about inclusive education: Booth and Ainscow 2016;
  Mittler 2019; Loreman, Deppeler and Harvey 2020; UNESCO 2017; Government of Pakistan 2018. So are
  its 30% project, "Developing an inclusive lesson plan" (`:288`), and its "Visits to inclusive
  schools" strategy (`:283`). The spec concedes the list supports one checklist row of 24 (U6-02)
  and relies on it for no literacy claim (`content-spec.md:39`). `G-2026-73` already reported this
  list "may be a misplaced list" (EFMP-305 has none), for information only, and `D-2026-0053` did
  not rule on it. Two entries also carry years that resolve to no edition in Crossref or OpenAlex:
  Mittler 2019 (Crossref `10.4324/9780203386149` is the 2012 Routledge reissue of the 2000 work)
  and Loreman et al. 2020 (2005 and 2010 editions only).
- **Needed, and from whom:** the curriculum owner, if necessary with the Faculty, to say:
  - whether the inclusion material in the EFMP-406 block belongs to EFMP-406 or was carried over
    from another course (EFMP-305);
  - if it does belong, whether the 30% project stays an inclusive lesson plan;
  - which editions the two unresolved years stand for.
- **Blocks:** the `readings` criterion for EFMP-406; `## Reading list` "Guide-listed" (`:37-47`);
  Unit 6 `**Mapped readings**`. It informs, but does not block, the course-wide assessment line.

---

## G-2026-159 - EFMP-406: author-selected readings and the open-access floor rely on `D-2026-0053` item 2, which is scoped to Semester 2

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0075`: the spec is approved as drafted)
- **Gate:** G0 intake, `readings` criterion
- **Raised by:** agent:evaluator, 2026-10-31, under `D-2026-0075`
- **Detail:** with the guide's list unusable for Units 1-5 (`G-2026-158`), the spec binds eleven
  author-selected open-access works and declares `open_access_floor: {default: 1}`, both "under
  `D-2026-0053` item 2" (`content-spec.md:35`, `:51`). `D-2026-0053`'s scope is "Semester 2 courses
  EFMP-305, EFMP-303, GQUR-301, GENG-301, GSOS-301, GPKS-402", and no confirmed decision extends it.
  The eleven works themselves check out: each DOI resolves in Crossref to the cited work, each is
  open access in OpenAlex, and every unit maps at least one. Only the authority to use them is in
  question.
- **Needed, and from whom:** the curriculum owner, to rule whether `D-2026-0053` item 2 (verified
  author-selected readings, labelled as such, with at least one open-access source per unit in the
  mapping form) extends to EFMP-406, or to all Semester 3 courses. The other Semester 3 intakes
  running now may raise the same question, and one ruling can answer them all.
- **Blocks:** the `readings` criterion for EFMP-406; `## Reading list` "Author-selected" (`:49-65`);
  every unit's `**Mapped readings**`; the front-matter `open_access_floor` declaration.
```

IDs used: `D-2026-0075`; `G-2026-155`, `G-2026-156`, `G-2026-157`, `G-2026-158`, `G-2026-159`.
`G-2026-160` to `G-2026-164` are unused.

---

## G-2026-165 - EFMP-407 is not in `catalog/courses.json`, and adding it re-opens every bound G2/G3 manifest

- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`: the entry was inserted by `5beb6f285` on 2026-11-02)
- **Gate:** G0 intake (identity criterion)
- **Source:** `D-2026-0076`
- **Detail:** The identity criterion compares `catalog/courses.json` with the guide and the
  Scheme. The catalog's Semester 3 group is empty, so the spec states a proposed entry instead
  (`specs/content/efmp-407/content-spec.md:12`). The proposed values agree with the guide
  (`3rd 2026.txt:316-324`) and the revised Scheme (`B.Ed 4 Year 2026 revised after
  board.txt:258-264`), and `D-2026-0076` item 1 approves those values. Every G2 and G3 evidence
  manifest binds `catalog/courses.json` whole, so adding any course voids the evidence of every
  reviewed unit. This is a question about process and timing, which the guide cannot answer. The
  same question applies to every Semester 3 spec in this intake batch (EFMP-406, EFPG-401,
  GICP-400, GISS-401, GUHQ-301), which have no catalog entries either. The proposed `title_ur` is
  not guide-given and not banked in `terminology.csv`.
- **Needed, and from whom:** the curriculum owner, to decide when and how Semester 3 courses
  enter the catalog. For example, the owner could add them all in one change before Semester 3
  authoring, or narrow what G2/G3 manifests bind from the catalog first. The owner should also
  confirm the Urdu title.
- **Blocks:** authoring and publication of any unit under `docs/semester-3/efmp-407/`. It does not
  block the other approved criteria of `D-2026-0076`.

## G-2026-166 - EFMP-407's author-selected readings and open-access floor cite `D-2026-0053` item 2, which is scoped to Semester 2

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0076`: the spec is approved as drafted)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0076`
- **Detail:** The spec adds 14 author-selected open-access works (`content-spec.md:57-70`) and
  declares `open_access_floor: {default: 1}`. Its stated authority is `D-2026-0053` item 2
  (`:34`, `:53`). `D-2026-0053`'s scope line names only the Semester 2 courses EFMP-305,
  EFMP-303, GQUR-301, GENG-301, GSOS-301 and GPKS-402. The course guide does not determine
  author-selected readings. The guide's own list (`3rd 2026.txt:380-387`) exists but is defective
  (`G-2026-167`), which is the condition item 2 addresses, but applying the ruling here would
  extend an owner ruling past its declared scope. The 14 works themselves all verify:
  - Crossref metadata and OpenAlex IDs match;
  - every licence or open-access claim matches OpenAlex;
  - every unit maps at least one open-access source;
  - the `Units` column agrees with every `**Mapped readings**` line.

  The same citation of `D-2026-0053` appears in at least the `efmp-406`, `efpg-401` and
  `gicp-400` specs.
- **Needed, and from whom:** the curriculum owner, to say whether `D-2026-0053` item 2 (and,
  if wanted, item 4) extends to Semester 3 or corpus-wide.
- **Blocks:** the readings criterion for all eight EFMP-407 units, and with it every unit's
  open-access floor.

## G-2026-167 - EFMP-407 guide reading list: entries that do not resolve as printed

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0076`: the spec is approved as drafted)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0076`
- **Detail:** All lookups below use Crossref and OpenAlex, 2026-10-31.
  1. **Jones, Selby & Sterling (2010)** (`3rd 2026.txt:381`). The guide's DOI
     `10.4324/9781849770712` is Poore, *Changing Landscapes* (Routledge, 2012). The book cited is
     `10.4324/9781849776516` (Routledge, 2010), which the spec substitutes.
  2. **Orr (1992)** (`:383`). The entry mixes two works:
     - Orr, *Ecological Literacy: Education and the Transition to a Postmodern World* (SUNY, 1992;
       OpenAlex W1567553845) matches the author, publisher and year.
     - Stone & Barlow (eds.), *Ecological Literacy: Educating Our Children for a Sustainable World*
       (2005; OpenAlex W351659903) matches the subtitle.

     The spec picks Orr and does not name the other candidate.
  3. **Tilbury & Wortman (2004)** (`:384`). The work is real: a 2005 review has DOI
     `10.1017/s0814062600001026`. The drafter reports that the guide's IUCN URL (node 8327) is an
     unrelated record. The evaluator did not test this.
  4. **UNESCO (2014) DESD final report** (`:386`). There is no Crossref or OpenAlex record, and
     unesdoc returns HTTP 403 to this host (`D-2026-0001`).
  5. **Government of Pakistan (2021) National SDG framework** (`:382`). The guide gives no locator
     and qualifies its own citation. There is no registry record, and the year is unverified.

  The guide is internally inconsistent on items 1 and 2 and silent on item 5's locator.
  Correcting a guide citation against an external registry is not something the guide determines.
  For Semester 2 the owner directed such corrections (`D-2026-0053` item 2), but that direction
  does not reach this course.
- **Needed, and from whom:** the curriculum owner, to rule four things:
  - whether the spec may carry corrected locators for guide entries;
  - which *Ecological Literacy* the guide requires;
  - whether UNESCO 2014 and the Government of Pakistan framework may stand flagged under
    `D-2026-0001`;
  - whether the guide's misprints should be reported to the Faculty.
- **Blocks:** the readings criterion. The rows affected are jones-selby-sterling-2010,
  orr-1992-ecoliteracy, tilbury-wortman-2004, unesco-2014-desd-final and
  gop-national-sdg-framework (Units 1, 2, 3, 4, 7, 8).

## G-2026-168 - EFMP-407 Topic 3.2 teaches Pakistan's National SDG Framework with no retrievable source for it

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0076`: the spec is approved as drafted)
- **Gate:** G0 intake (readings criterion); G1 unit-spec for Unit 3
- **Source:** `D-2026-0076`
- **Detail:** Guide section `3rd 2026.txt:351` is "Pakistan's National SDG Framework", so the
  document is the topic itself. Its only bound reading is gop-national-sdg-framework, which has no
  working locator (`content-spec.md:44`). Unit 3's other mapped readings (akkari-maleq-2020-gce,
  khoo-jorgensen-2021, unesco-2017-esd-objectives) are not about Pakistan's framework.
  - fig-U3-3 plans "how the national framework passes priorities from federal to provincial plans
    and to schools", and fig-U3-4 plans "selected national priority goals" (`:221-222`). Both
    need the framework's content.
  - Drafting note 2 (`:466`) says "No unit relies on a figure from it", and the row note says "no
    unit relies on it for a specific figure" (`:44`). Both statements are contradicted by these
    figures and by Topic 3.2.
  - Unit 7's policy timeline fig-U7-1 also maps to the framework (`:404`, `:407`).

  The style guide (`:290-293`) allows a sub-topic with no findable source to be covered from the
  guide and general knowledge with a `no-external-source` row, but it requires the gap to be
  escalated, which this entry does.
- **Needed, and from whom:**
  - The curriculum owner, to choose one of three routes: provide a retrievable copy of the
    framework; authorise a verified substitute that describes it (which depends on
    `G-2026-166`); or rule that Topic 3.2 is taught at title level with that limit disclosed and
    the figure plans narrowed.
  - The author, to correct drafting note 2 and the row note whichever route is chosen.
- **Blocks:** Unit 3 Topic 3.2 (U3-03, fig-U3-3, fig-U3-4), and the sourcing of fig-U7-1.

## G-2026-169 - EFMP-407 Unit 1: the guide lists "Brundtland" as a global conference; the spec teaches that as a misconception

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0076`: the spec is approved as drafted)
- **Gate:** G1 unit-spec (coverage criterion, framing only)
- **Source:** `D-2026-0076`
- **Detail:** The guide's section 1.2 is "Major global conferences (Stockholm, Brundtland,
  Rio+20)" (`3rd 2026.txt:343`). The spec covers the item once (U1-03, `content-spec.md:104`),
  and the row is approved. Its framing departs from the guide in four places:
  - U1-03 names it "The Brundtland Report, *Our Common Future* (1987)".
  - The topic keeps the title "The global conferences that shaped the idea" (`:113`).
  - fig-U1-4 compares "the three milestones" on "who met" (`:128`).
  - The unit lists "the Brundtland Report was a conference" as a common misconception (`:120`).

  So the unit would teach the guide's own wording as an error, and student-teachers examined
  against the guide may meet the guide's framing. Whether to teach against the guide's text is a
  guide-versus-world question the guide does not settle. The precedent is `G-2026-102` (EFMP-305
  statute), which the owner ruled in `D-2026-0053` item 7. Relatedly, the spec correctly does
  not add the 1992 Rio Earth Summit as a sub-topic. The owner may wish to say whether U1-01's
  "evolution of SD" prose and the fig-U1-3 timeline may mention it.
- **Needed, and from whom:** the curriculum owner, to rule how Topic 1.2 presents Brundtland.
  The options include: as the 1987 commission report, noting the guide's wording; as the guide
  words it; or as a report placed among conferences, without a misconception line.
- **Blocks:** Unit 1 Topic 1.2: U1-03's wording, the topic title, fig-U1-3, fig-U1-4 and the
  Brundtland misconception line.

---

## G-2026-175 - EFPG-401 is not in `catalog/courses.json`; its entry and `bilingual` flag need an owner ruling

- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`: the entry was inserted by `5beb6f285` on 2026-11-02)
- **Gate:** G0 intake (identity criterion)
- **Source:** `D-2026-0077`
- **Detail:** The guide (`3rd 2026.txt:6-15`) and the revised Scheme (`B.Ed 4 Year 2026 revised
  after board.txt:268-278`) agree on EFPG-401, "Teaching of English", 3 (3-0), Major Pedagogy
  Course - I, Semester III, and the spec's proposed entry (`specs/content/efpg-401/content-spec.md:12`)
  matches them. But `catalog/courses.json` Semester 3 is empty, so the identity criterion, which
  reads the catalog, cannot be checked. Adding the entry changes a file every G2/G3 evidence
  manifest binds whole, which re-opens reviewed units corpus-wide. Separately, whether this course
  carries an Urdu mirror is not guide-determined: the course teaches the teaching of English, and
  GENG-301, an English-language course, is catalogued `"bilingual": false`.
- **Needed, and from whom:** the curriculum owner, to (a) authorise adding the EFPG-401 entry (and
  say when, given the manifest re-opening), and (b) say whether it is bilingual.
- **Blocks:** the identity criterion and the spec's move to `status: approved`. Nothing else.

## G-2026-176 - Units with four to seven topics: the formative item count is ruled by neither the style guide nor D-2026-0072

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0077`: the spec is approved as drafted)
- **Gate:** G1 unit-spec (blueprint criterion)
- **Source:** `D-2026-0077`
- **Detail:** `specs/content/style-guide.md:227` sets "Formative: 5-8 items"; the per-topic floor
  (`:236-237`, enforced by the depth gate) requires >= 3 items per topic. `D-2026-0072` resolved
  the clash for three-topic units only and states it "Does not rule on units with four or more
  topics". Because `D-2026-0070` makes each guide section a topic, EFPG-401 has Units 1 (4 topics),
  2 and 6 (5), 3 (6) and 5 (7). The spec states 12, 15, 15, 18 and 21 formative items,
  "3 per topic (extends D-2026-0072 ...)" (`content-spec.md:89, 154, 372, 208, 307`). The
  extension may well be what the owner wants, but no bound input decides it. Other Semester 3
  specs following `D-2026-0070` are likely to raise the same question.
- **Needed, and from whom:** the curriculum owner (as owner of the style guide), to say whether
  `D-2026-0072`'s "3 per topic" extends to units of four or more topics, or what governs them.
- **Blocks:** the `**Assessment blueprint**` formative line of EFPG-401 Units 1, 2, 3, 5 and 6
  only.

## G-2026-177 - EFPG-401 Unit 4 derives two checklist rows under D-2026-0053 item 4, which is scoped to Semester 2

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0077`: the spec is approved as drafted)
- **Gate:** G0 intake (coverage, outcomes)
- **Source:** `D-2026-0077`
- **Detail:** Guide section 4 has one line, "4.1. Functional approach towards grammar teaching"
  (`3rd 2026.txt:72`). The spec adds U4-02 "Presenting grammar inductively and deductively" and
  U4-03 "Practising grammar through meaningful tasks" (`content-spec.md:273-274`), each naming its
  derivation (objective 3, `:23`; `celce-murcia-1991`; `koca-2024-grammar`), and SLO 4-1 adds
  "with its presentation and practice" (`:263`). The rows comply with the form `D-2026-0053` item
  4 permits, but that decision's scope is the six Semester 2 courses. Applying it to a Semester 3
  course is a scope judgement, not something the guide settles.
- **Needed, and from whom:** the curriculum owner, to say whether `D-2026-0053` item 4 (derived
  sub-topics naming their outcome or reading) applies to EFPG-401, or corpus-wide.
- **Blocks:** rows U4-02 and U4-03 and SLO 4-1's "with its presentation and practice". U4-01 and
  the rest of Unit 4 are approved.

## G-2026-178 - EFPG-401 reading list: two guide-required books cannot be shown to exist, and Cook's edition is undetermined

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0077`: the spec is approved as drafted)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0077`
- **Detail:** The guide lists five print books (`3rd 2026.txt:94-101`). Checked 2026-10-31:
  1. **Mohammad, T. (1998)**, *Modern Approaches to the Teaching of English as Second Language*,
     Lahore: Majeed Book Depot (`:96-97`): not found in Open Library by title, author or
     publisher. `D-2026-0001` covers a text that cannot be obtained, not a work that cannot be
     shown to exist (`G-2026-28`); the spec's "title-level support only" (`content-spec.md:43`)
     presumes the work is real.
  2. **Sheikh, N. A. (1998)**, *Teaching of English as a Second Language*, Lahore: "Carvan Book
     House" (`:101`): not found. The spec silently prints "Caravan" (`content-spec.md:46`).
  3. **Cook, V. (1991)**, "2nd ed." (`:95`): the work resolves (Open Library OL2943629W), but 1991
     is the first edition and the 2nd edition is 1996. The guide does not say which it means, and
     page-level citation differs between them.
  The other two entries resolve (Celce-Murcia 1991, OL16476622W; Nolasco & Arthur 1987,
  OL4682039W) and need only determined repairs, listed in `D-2026-0077`. The 13 author-selected
  open-access rows all resolve and are open access.
- **Needed, and from whom:** the curriculum owner, to (a) supply a resolvable record for Mohammad
  and Sheikh or direct that they be recorded unresolvable in the `D-2026-0010` / `G-2026-28`
  manner (guide-required, bibliographic level only, limit stated at point of use); and (b) say
  which Cook edition authors cite.
- **Blocks:** the readings criterion for EFPG-401. Authoring may not bind claims to Mohammad or
  Sheikh until ruled.

## G-2026-179 - EFPG-401: the guide's dated media (cassette player, video cassettes, VCR) are glossed with modern equivalents the guide does not name

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0077`: the spec is approved as drafted)
- **Gate:** G0 intake (coverage)
- **Source:** `D-2026-0077`
- **Detail:** The guide names "Cassette-player" and "Video-Cassettes" for listening
  (`3rd 2026.txt:35-36`) and "Radio, Cassette player, Language Laboratory" and "Television, VCR,
  Movies" as AV aids (`:86-87`). The spec keeps these items and adds parenthetical readings:
  "(audio recordings)" U1-03, "(video)" U1-04, "(audio player)" U6-03, "(video)" U6-04
  (`content-spec.md:97-98, 380-381`), and plans figures on them (fig-U6-5 "radio, cassette
  player, mobile phone audio", `:407`; fig-U6-8 video sources, `:410`). The drafter's own note
  (`:467`) asks for owner confirmation. Whether units teach the named equipment, its present-day
  equivalent, or both is a scope reading the guide does not determine.
- **Needed, and from whom:** the curriculum owner, to say whether authors may teach the guide's
  media through their modern equivalents (and whether the obsolete equipment is still to be
  taught).
- **Blocks:** the parenthetical glosses on U1-03, U1-04, U6-03 and U6-04 and figures fig-U6-5 and
  fig-U6-8 insofar as they rest on them. The guide-worded rows themselves are approved.

---

## G-2026-185 - GICP-400 has no `catalog/courses.json` entry; adding one re-opens every bound G2/G3 manifest

- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`: the entry was inserted by `5beb6f285` on 2026-11-02)
- **Gate:** G0 intake (identity criterion)
- **Source:** `D-2026-0078`
- **Detail:** The `catalog/courses.json` Semester 3 group is empty. The spec states a "Proposed
  catalog entry" instead (`specs/content/gicp-400/content-spec.md:12`), because every G2 and G3
  evidence manifest binds the catalog whole, so adding a course stales them all.
  - **Approved under `D-2026-0078`:** the entry's code, title, credit hours `2 (2-0)`,
    Semester 3 and category General Education match the guide (`3rd 2026.txt:573-574`) and the
    revised Scheme (`B.Ed 4 Year 2026 revised after board.txt:234-240`).
  - **Not guide-given:** the Urdu title `نظریہ اور آئینِ پاکستان`, which is a translation choice.
  - Likely common to all six Semester 3 intakes run on 2026-10-31.
- **Needed, and from whom:** the curriculum owner, to rule:
  1. whether and when Semester 3 courses enter the catalog, given the manifest cost (one batched
     addition, or a change to what G2/G3 manifests bind);
  2. on confirming the Urdu title.
- **Blocks:** the identity criterion's catalog record. Unit authoring and any G2 manifest for
  GICP-400 cannot bind a catalog entry that does not exist.

## G-2026-186 - GICP-400 intake: the seven-unit partition is the spec's construction over a guide that gives only a week table

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0078`: the spec is approved as drafted)
- **Gate:** G0 intake / G1 unit-spec (partition criterion)
- **Source:** `D-2026-0078`
- **Detail:** The guide (`3rd 2026.txt:583-646`) gives 16 titled weeks and no unit or chapter
  headings. The spec (`content-spec.md:61-74`) groups them as:

  | Unit | Weeks | Teaching weeks |
  |---|---|---|
  | 1 Ideology, Constitution and the Ideological Foundations of Pakistan | 1-2 | 2 |
  | 2 Muslim Political Thought and the Pakistan Movement | 3-4 | 2 |
  | 3 Constitution-Making, 1947-1962 | 5-6 | 2 |
  | 4 Constitutional Crises and the Making of the 1973 Constitution | 7-9 | 3 |
  | 5 The 1973 Constitution: Features, Fundamental Rights and Principles of Policy | 10-12 | 3 |
  | 6 Structure of Government and Constitutional Amendments | 13-14 | 2 |
  | 7 Education for Ideology and the Constitution | 15 (single topic) | 1 |
  | - Review and final assessment | 16 | - |

  **Verified, and determined by the guide:** the blocks are contiguous; no week is reordered or
  split; each week is one topic carrying its guide title; and the unit opening lines, the schedule
  and the checklist `Guide ref` cells agree.

  **Not determined by the guide:** the number of units, the boundaries, and the single-week
  Unit 7. The spec cites:
  - `D-2026-0053` item 1, which confirms only six named Semester 2 groupings;
  - `D-2026-0070` item 1, which permits grouping where a guide gives only weeks but chooses no
    grouping.
- **Needed, and from whom:** the curriculum owner, to do one of:
  - confirm the 2/2/2/3/3/2/1 grouping above;
  - supply another grouping;
  - extend `D-2026-0053` item 1 to Semester 3.
- **Blocks:** the `## Week schedule` table and the boundaries of all seven units. It does not
  block the sub-topic checklists, whose rows and `Guide ref` weeks are guide-determined.

## G-2026-187 - GICP-400 reading list: the guide's "Ishtiaq Husain Qureshi. The Pakistan Movement" does not resolve to a work

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0078`: the spec is approved as drafted)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0078`
- **Detail:** `3rd 2026.txt:650` lists "Ishtiaq Husain Qureshi. The Pakistan Movement". On
  2026-10-31, Open Library listed 36 works by Qureshi and none had that title; a title-plus-author
  search returned 0. The spec binds key `qureshi-struggle` to *The Struggle for Pakistan*
  (University of Karachi, 1965; OL11551W) "pending the owner's confirmation" (`content-spec.md:43`;
  drafting note 3, `:410`). Other candidates exist, among them *A Nation Born of Sacrifice* (1976)
  and *Pakistan* (1950). Which work the guide intends is not determined by the guide.
- **Needed, and from whom:** the curriculum owner (or the guide's issuing department), to name the
  intended work, or to rule that the entry be dropped as unresolvable.
- **Blocks:** the `qureshi-struggle` row (`:43`) and Unit 2's Mapped readings (`:155`).

## G-2026-188 - GICP-400 binds author-selected readings and an open-access floor under `D-2026-0053` item 2, a ruling scoped to Semester 2

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0078`: the spec is approved as drafted)
- **Gate:** G0 intake (readings criterion)
- **Source:** `D-2026-0078`
- **Detail:** The spec's `### Author-selected (open access)` table (`content-spec.md:46-59`) cites
  `D-2026-0053` item 2 as its authority (`:36`, `:48`), as does its
  `open_access_floor: {default: 1}` front matter (`:4-5`). That ruling's Scope is six named
  Semester 2 courses. All seven rows are real and open access: the DOIs resolve on Crossref, the
  W-IDs on OpenAlex, and the Act at legislation.gov.uk returns HTTP 200. Their *authority* is the
  question, not their reality. Likely common to all six Semester 3 intakes run on 2026-10-31.
- **Needed, and from whom:** the curriculum owner, to extend `D-2026-0053` item 2, the
  author-selected readings and the per-unit open-access floor, to Semester 3 (or to GICP-400), or
  to rule otherwise.
- **Blocks:** the author-selected rows and the open-access floor, and with them the open-access
  coverage of every unit. Separately, the two author repairs listed in `D-2026-0078` (the Unit 3
  Constitution mapping, and a post-2018 source for U6-05) are guide-determined and need no ruling.

## G-2026-189 - GICP-400: objective 4 and the course description name "duties of citizens", but no week of the guide teaches them

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0078`: the spec is approved as drafted)
- **Gate:** G0 intake / G1 unit-spec (outcomes and coverage criteria)
- **Source:** `D-2026-0078`
- **Detail:** This is a within-guide inconsistency:
  - Course Objective 4 reads "Understand fundamental rights and duties of citizens"
    (`3rd 2026.txt:581`), and the Course Description names "the rights and duties of citizens"
    (`:576`).
  - The weekly breakdown (`:585-646`) teaches fundamental rights (Week 11, `:624-627`) and no
    duties.
  - The spec follows the weekly breakdown: "duties" appears only in the reproduced objective
    (`content-spec.md:22`) and in a figure about state duties (`:310`).

  Adding a citizens' duties sub-topic (for example under Topic 5.2) would be an addition. The
  outcome-derived sub-topic permission in `D-2026-0053` item 4 is scoped to Semester 2. This is
  not a numbering slip the evaluator may resolve.
- **Needed, and from whom:** the curriculum owner, to rule whether citizens' duties are taught as
  a derived sub-topic, and where, or whether objective 4 is met by the rights content alone.
- **Blocks:** any duties-of-citizens checklist row or SLO wording. It does not block the
  approved SLO traces or the existing 44 checklist rows.

---

## G-2026-195 - GISS-401 intake: the seven-unit partition is the spec's construction over a guide that gives only a week table

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0079`: the spec is approved as drafted)
- **Gate:** G0 intake / G1 unit-spec (partition criterion)
- **Source:** `D-2026-0079`
- **Detail:** The guide's "Course Contents / Weekly Breakdown" (`3rd 2026.txt:407-469`) gives
  sixteen titled weeks, Week 16 "Review and Final Assessment" (`:467-469`), and no unit or
  chapter headings. The spec (`content-spec.md:61-70`) proposes:

  | Unit | Guide weeks | Topics |
  |---|---|---|
  | 1 Introduction to Islamic Studies and the Fundamental Beliefs of Islam | 1-2 | 2 |
  | 2 Sources of Islamic Knowledge: the Qur'an and the Sunnah | 3-5 | 3 |
  | 3 Worship and the Moral System of Islam | 6-7 | 2 |
  | 4 The Social System and the State in Islam | 8-9 | 2 |
  | 5 The Economic and Political Systems of Islam | 10-11 | 2 |
  | 6 Islam, Education, Civilization and Contemporary Issues | 12-14 | 3 |
  | 7 Islamic Ethics in Professional Life | 15 | 1 |
  | none | 16 (review) | - |

  Verified: contiguous weeks, no week split, no topic reordered, each topic one guide week under
  its guide title, all line references correct. Not determined by the guide: seven units, the
  boundaries, the single-week Unit 7, and Week 16 carried as no unit. `D-2026-0070` item 1 permits
  grouping a bare week table but confirms no particular grouping; `D-2026-0053` item 1, which the
  spec cites (`:59`), confirmed named Semester 2 groupings only. Fifteen one-week units is an
  equally guide-faithful alternative.
- **Needed, and from whom:** the curriculum owner, to confirm the seven-unit grouping above,
  choose one unit per week, or supply another; and to say how Week 16's course review and student
  presentations are carried.
- **Blocks:** the `partition` criterion of `D-2026-0079`; the `## Week schedule` and unit
  boundaries of GISS-401. Not the checklists, whose guide references are correct.

## G-2026-196 - GISS-401 has no `catalog/courses.json` entry; adding one re-opens bound evidence corpus-wide

- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`: the entry was inserted by `5beb6f285` on 2026-11-02)
- **Gate:** G0 intake (identity criterion)
- **Source:** `D-2026-0079`
- **Detail:** `catalog/courses.json:109-113` lists Semester 3 with `"courses": []`. The spec
  states a proposed entry instead (`content-spec.md:12`): `{"code": "GISS-401", "title_en":
  "Islamic Studies", "title_ur": "اسلامیات", "credit_hours": "2 (2-0)", "category": "General
  Education"}`. Code, title, credit hours, semester and category match the guide (`3rd
  2026.txt:397-398`) and the revised Scheme (`:218-226`) and are approved in `D-2026-0079`.
  `title_ur` is not guide-given. The Scheme pairs GETH-401 "Ethics for non-Muslims" as the
  alternative in the same row (`:228-230`), and the catalog has no field for an alternative.
  The spec notes that every G2/G3 evidence manifest binds `catalog/courses.json` whole, so
  adding a course voids existing review evidence. The same question applies to the other
  Semester 3 specs evaluated in this batch.
- **Needed, and from whom:** the curriculum owner, to rule whether and when Semester 3 courses
  are added to the catalog (given the evidence re-open), to confirm `title_ur`, and to say how
  the GETH-401 alternative is represented.
- **Blocks:** the catalog leg of the `identity` criterion of `D-2026-0079`; authoring any
  GISS-401 unit (no catalog entry for the content tree to hang from).

## G-2026-197 - GISS-401 relies on `D-2026-0053` item 2 (author-selected readings, open-access floor), whose scope is Semester 2

- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0079`: the spec is approved as drafted)
- **Gate:** G0 intake / G1 unit-spec (readings criterion)
- **Source:** `D-2026-0079`
- **Detail:** The guide gives four readings (`3rd 2026.txt:470-474`): the Qur'an (translation and
  tafseer), Sahih Bukhari and Sahih Muslim, *Islami Nazriya-e-Hayat* (no author given; resolves
  to Khurshid Ahmad, University of Karachi, 1st ed. 1960), and Maududi, *Towards Understanding
  Islam*. All four resolve. The spec adds six author-selected open-access articles
  (`content-spec.md:48-55`, all verified real against Crossref and OpenAlex) and declares
  `open_access_floor: {default: 1}`, citing `D-2026-0053` item 2 (`:33`, `:46`). That ruling's
  scope is the six named Semester 2 courses. The guide does not determine adding sources beyond
  its list, and `G-2026-94` (a self-declared floor) was resolved for Semester 2 only. The
  question likely recurs for every Semester 3 spec.
- **Needed, and from whom:** the curriculum owner, to say whether `D-2026-0053` item 2 (and item
  1, see `G-2026-195`) extends to Semester 3 and later courses, or to rule for GISS-401 alone.
  Two determined repairs stand regardless: the Unit 1 open-access floor source (needed only if
  the floor applies) and the Maududi ISBN/edition row.
- **Blocks:** the `readings` criterion of `D-2026-0079`; the `## Reading list` and every unit's
  `**Mapped readings**` line.

---

## G-2026-205 - GUHQ-301 has no `catalog/courses.json` entry; adding one re-opens bound G2/G3 manifests
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`: the entry was inserted by `5beb6f285` on 2026-11-02)
- **Raised by:** `D-2026-0080` (agent:evaluator, 2026-10-31), GUHQ-301 intake
- **Detail:**
  - The identity values are settled: `G-2026-04` rules GUHQ-301, Fehm-e-Quran I, Semester III,
    1 (0-1). The spec's proposed entry (`specs/content/guhq-301/content-spec.md:14`) matches it and
    the Scheme (`B.Ed 4 Year 2026 revised after board.txt:281-289`, General Education).
  - `catalog/courses.json` lists no Semester 3 courses, so the intake `identity` criterion cannot
    be checked against the catalog.
  - Every G2 and G3 evidence manifest binds `catalog/courses.json` whole, so adding the entry
    stales them all.
  - The proposed `title_ur` "فہمِ قرآن - I" is given by neither the guide nor the Scheme.
- **Needed from the owner:**
  - whether and when to add the GUHQ-301 catalog entry, given the corpus-wide manifest
    invalidation;
  - confirmation of the Urdu title.
- **Blocks:** the catalog entry; authoring any GUHQ-301 unit under `docs/semester-3/guhq-301/`.

## G-2026-206 - GUHQ-301 topic partition: weeks as topics, against `D-2026-0070` item 1's "Topic N.k teaches guide section N.k"
- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0080`: the spec is approved as drafted)
- **Raised by:** `D-2026-0080` (agent:evaluator, 2026-10-31), GUHQ-301 intake
- **Detail:**
  - The guide names seven units (`3rd 2026.txt:135-217`). `D-2026-0070` item 1 (confirmed,
    every course) makes each topic one of the unit's numbered sections.
  - The spec makes each guide **week** a topic instead (`content-spec.md:59-69`; drafting notes
    4-5, `:410-411`). That gives units of 2, 4, 2, 3, 2, 1 and 1 topics. Topic 7.1 spans two
    weeks, despite the "one per week" column.
  - The guide's numbering is partial, so literal application needs positional numbering the guide
    does not print:
    - Unit 1 Week 1 (`:138-140`), Unit 2 Weeks 5-6 (`:158-164`) and Unit 3 Week 8
      (`:172-174`) are unnumbered;
    - Unit 4 (`:178-189`) is wholly unnumbered;
    - numbered items are one-line points.
  - A literal application gives units of 6, 12, 6, 9, 6, 4 and 4-6 topics.
  - Whether the ruling reaches one-line items in a week-divided guide is a scope question about
    an owner ruling.
- **Needed from the owner:** one of the following.
  - (a) Apply `D-2026-0070` item 1 literally (one topic per guide item, unnumbered items numbered
    by position).
  - (b) Confirm weeks as topics for GUHQ-301, stating how Week 15-16 is handled.
  - (c) Another grouping.
- **Blocks:** every unit's `### Topic list`, the `## Week schedule` topic column, the figure plans,
  reading-minute bands and per-topic bank distributions for Units 1-7. `G-2026-207` depends on it.

## G-2026-207 - GUHQ-301 Unit 2 formative count for a four-topic unit is not ruled
- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0080`: the spec is approved as drafted)
- **Raised by:** `D-2026-0080` (agent:evaluator, 2026-10-31), GUHQ-301 intake
- **Detail:**
  - Unit 2's blueprint states "formative 12 items, 3 per topic" for four topics
    (`content-spec.md:124`), extending `D-2026-0072`.
  - `D-2026-0072` "does not rule on units with four or more topics" (`specs/decisions/log.md:3921-3922`).
  - `style-guide.md:227` gives "5-8". The per-topic floor (`style-guide.md:237`) forces at least
    12.
  - The figure is internally consistent, but no ruling authorises it.
- **Needed from the owner:** the formative count for units of four or more topics (corpus-wide or
  for GUHQ-301), after `G-2026-206` fixes Unit 2's topic count.
- **Blocks:** the Unit 2 `**Assessment blueprint**` line.

## G-2026-208 - GUHQ-301 reading list: none of the guide's six entries identifies a single work
- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0080`: the spec is approved as drafted)
- **Raised by:** `D-2026-0080` (agent:evaluator, 2026-10-31), GUHQ-301 intake
- **Detail:** the guide's list (`3rd 2026.txt:219-224`):

  | Line | Entry | Problem |
  |---|---|---|
  | `:219` | "MuallimUl Quran (Vol 3) & related volumes" | no author or publisher |
  | `:220` | Fehmul Quran translations and commentaries, "various authors/editions" | a category, not a work |
  | `:221` | "Books on Asbāb al-Nuzūl ... and Seerah texts" | a category, not a work |
  | `:222` | "Rahman, U. (2025). Muallimul Quran (Vols. 3-5). [Course Book]." | no publisher |
  | `:223` | "TafseerTalim-ul-Quran (2 Vols.). Maktaba-tul-Madinah" | no author or edition |
  | `:224` | "Mafhoom-al-Quran (2nd ed.)" | no author; more than one Urdu work has a similar title |

  The spec:
  - merges `:219` and `:222` into one key (`content-spec.md:42`), a drafter judgement the guide
    does not make;
  - leaves `mafhoom-al-quran` bound to no unit (`:46`);
  - treats all six as print-only and title-level under `D-2026-0001`.
- **Needed from the owner:**
  - the intended work and edition (author, publisher, year) for `:219`, `:222`, `:223` and
    `:224`;
  - whether `:219` and `:222` are one series;
  - whether the two category entries may stand as categories;
  - whether any copy is obtainable, so that authors are not bound to title-level support.
- **Blocks:** the `## Reading list` Guide-listed table; the readings criterion for every unit.

## G-2026-209 - GUHQ-301 relies on `D-2026-0053` item 2 (author-selected sources, open-access floor), which is scoped to Semester 2
- **Status:** resolved (owner decision, 2026-11-02, `D-2026-0080`: the spec is approved as drafted)
- **Raised by:** `D-2026-0080` (agent:evaluator, 2026-10-31), GUHQ-301 intake
- **Detail:**
  - The spec binds author-selected open-access sources and an `open_access_floor` `default: 1`
    "under `D-2026-0053` item 2" (`content-spec.md:34`).
  - That ruling's scope is "Semester 2 courses EFMP-305, EFMP-303, GQUR-301, GENG-301, GSOS-301,
    GPKS-402" (`specs/decisions/log.md:2541-2543`). GUHQ-301 is Semester 3.
  - The rows themselves check out:
    - `dukes-2010-treebank` (DOI `10.63317/5ca39mfekwbt`, OpenAlex `W48549471`) and
      `kadir-2022-asbab` (DOI `10.6007/ijarbss/v12-i6/13322`, OpenAlex `W4283369090`, diamond OA)
      resolve as cited;
    - every unit maps at least one OA row.
  - Units 1, 4 and 7 meet the floor only with Quran.com and the Leeds Quranic Arabic Corpus,
    which are primary-text and reference tools rather than scholarship.
- **Needed from the owner:** whether `D-2026-0053` item 2 extends to Semester 3 courses
  (corpus-wide or for GUHQ-301), and whether primary-text and reference tools satisfy the
  open-access floor.
- **Blocks:** the `## Reading list` Author-selected table and the `open_access_floor` front matter
  as a binding floor.

## G-2026-210 - Arts, Craft and Calligraphy: guide says EFID-604 Semester 3, scheme says EFPG-607 Semester VII
- **Status:** resolved (owner decision, 2026-11-03: follow the final-authority scheme)
- **Raised by:** board-direct session, 2026-11-03, while cutting the Semester 3 course-guide PDFs
- **Detail:**
  - `Scheme-and-Course-guides/3rd 2026.docx` pages 21-22 (PDF export) carry a guide headed
    "B. Ed (Elementary 4 Year)", "Course.EFID-604", "Semester- 03", "Teaching of Arts, Craft and
    Calligraphy", 3 credit hours.
  - The final-authority scheme `B.Ed 4 Year 2026 revised after board.docx` lists "Teaching of Arts,
    Craft and Calligraphy" as **EFPG-607**, 3 (3-0), Major: Pedagogy Course-VI, under SEMESTER VII
    (`extracted-text/B.Ed 4 Year 2026 revised after board.txt:597-603`), and uses **EFID-604** for
    "Science Technology and Society" (`:679-683`).
- **Ruling:** the catalog follows the scheme. EFPG-607 is added to Semester 7 of
  `catalog/courses.json`, and its course guide is the 3rd-semester file's pages 21-22
  (`static/guides/semester-7/efpg-607.pdf`). The guide's own code and semester are not used.
- **Still open:** confirmation from the university of which code and semester are current; the
  course still needs G0 intake (content-spec) before any unit is authored.

---

## G-2026-211 - Semester 4: six courses have no `catalog/courses.json` entry; adding them re-opens bound evidence
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086`, `D-2026-0087`, `D-2026-0089`, `D-2026-0090`, `D-2026-0091`,
  `D-2026-0092` (agent:evaluator, 2026-11-18), Semester 4 intakes
- **Detail:**
  - `catalog/courses.json` Semester 4 lists only `EFMP-408` (whose entry agrees with guide and
    Scheme). The intake `identity` criterion reads the catalog, so it cannot pass in full for the
    other six.
  - Proposed entries, each from its spec's line 14 (all `title_ur` values are drafter proposals,
    given by neither guide nor Scheme):
    - GCCE-400 "Civics and Community Engagement", 2 (1-1), General Education, "شہریات اور سماجی شمولیت";
    - GENT-401 "Entrepreneurship", 2 (2-0), General Education, "کاروباری صلاحیت" (credit value
      subject to `G-2026-219`);
    - EFMP-409 "Foundations of Education", 3 (3-0), Major: Professional, "تعلیم کی بنیادیں";
    - EFPC-411 "School Observation", 2 (0-2), Major: Practical, "اسکول کا مشاہدہ" (code subject to
      `G-2026-227`);
    - MFPG-402 "Teaching of Science", 3 (3-0), Major: Pedagogy, "سائنس کی تدریس" (code subject to
      `G-2026-230`);
    - GUHQ-400 "Fehm-e-Quran - II", 1 (0-1), General Education, "فہمِ قرآن - II".
  - For Semester 3 the owner approved each proposed entry and deferred insertion "until review
    evidence binds each course's own catalog entry" (`D-2026-0075` to `D-2026-0080`, owner ruling
    2026-11-02). That ruling names those six courses only.
- **Needed from the owner:** approval of the six entries (and their Urdu titles and `bilingual`
  flags), and whether the Semester 3 insertion rule applies.
- **Blocks:** the catalog entries, and with them authoring under `docs/semester-4/` for those six
  courses.

## G-2026-212 - Semester 4: author-selected readings and the open-access floor rely on `D-2026-0053` item 2, scoped to Semester 2
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086` to `D-2026-0092` (agent:evaluator, 2026-11-18), all seven Semester 4
  intakes
- **Detail:**
  - Every Semester 4 spec binds author-selected open-access sources and declares
    `open_access_floor: {default: 1}` "under `D-2026-0053` item 2" (GCCE-400 `:48`, GENT-401 `:38`,
    EFMP-408 `:391`, EFMP-409 `:56`, EFPC-411 `:39`, MFPG-402 `:38`, GUHQ-400 `:35`).
  - That ruling's scope is six Semester 2 courses (`specs/decisions/log.md:2541`). The owner
    accepted the same reliance for six Semester 3 courses by approving each spec as drafted
    (owner ruling 2026-11-02 under `D-2026-0075` to `D-2026-0080`, "for Semester 3"). No ruling
    reaches Semester 4.
  - The DOI-bearing rows checked resolve on Crossref as cited; each evaluation record lists them.
  - In GUHQ-400 Unit 2 the floor is met only by Quran.com and the Leeds Quranic Arabic Corpus,
    primary-text and reference tools (the question `G-2026-209` raised for GUHQ-301).
- **Needed from the owner:** whether `D-2026-0053` item 2 extends to Semester 4 (or corpus-wide),
  and whether primary-text and reference tools satisfy the floor.
- **Blocks:** the Author-selected tables and `open_access_floor` as a binding floor in all seven
  specs.

## G-2026-213 - Semester 4: derived sub-topics rely on `D-2026-0053` item 4, scoped to Semester 2
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086`, `D-2026-0087`, `D-2026-0089` (agent:evaluator, 2026-11-18)
- **Detail:** checklist rows with no guide line, each derived "under `D-2026-0053` item 4" and
  naming an outcome:
  - GCCE-400 U4-07 "The school as a community institution: school-community relationship and
    parental involvement" (outcome 2; licence rows E-1, E-3, CRQ 10);
  - GENT-401 U2-03 "intrapreneurship and women's entrepreneurship", filling the truncated guide
    line "Entrepreneurship" (`4TH SEMESTER.txt:337`; outcome 1);
  - EFMP-409 U2-04 "The historical foundations of education" (outcome 4; licence objective 5),
    U3-11 "Dewey and the active-learning principle" (outcome 3; CRQ 2), U3-19 "Writing a personal
    teaching philosophy statement" (outcome 2; CRQ 8).
  `D-2026-0053` is scoped to Semester 2 (`specs/decisions/log.md:2541`); the owner accepted the
  same reliance for EFPG-401 (`G-2026-177`) only by approving that spec as drafted. The licence
  blueprint maps these objectives at "course-level", which does not of itself require a row.
- **Needed from the owner:** whether item 4 extends to Semester 4 (or whether licence-driven rows
  are wanted), row by row if preferred.
- **Blocks:** the five rows and the SLO clauses that name them.

## G-2026-214 - Semester 4: formative item counts for units of four to seven topics
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086`, `D-2026-0088` to `D-2026-0092` (agent:evaluator, 2026-11-18)
- **Detail:**
  - `D-2026-0072` (corpus-wide) gives 9 formative items to three-topic units and "does not rule on
    units with four or more topics" (`specs/decisions/log.md:3922`); `style-guide.md:227` says
    "5-8"; the per-topic floor (`style-guide.md:237`) forces 3 per topic.
  - `G-2026-176` was marked resolved only by approving EFPG-401's spec as drafted; GUHQ-301's
    `G-2026-207` likewise.
  - Semester 4 lines that state "3 per topic" for four or more topics: GCCE-400 Unit 7 (12);
    EFMP-408 Units 3 and 6 (12); EFMP-409 Unit 3 (18); EFPC-411 Units 1-3 (12 each); MFPG-402
    Units 1-8 (15, 15, 21, 15, 15, 18, 15, 15); GUHQ-400 Unit 1 (18) and Unit 3 (12).
  - The figures are internally consistent; no ruling authorises them. Several depend on open
    topic-partition gaps (`G-2026-215`, `G-2026-221`, `G-2026-222`, `G-2026-224`, `G-2026-228`,
    `G-2026-233`); MFPG-402's do not, because its topics are guide-determined.
- **Needed from the owner:** a corpus-wide rule for the formative count of units with four or more
  topics (for example, extend `D-2026-0072`'s 3 per topic), ideally recorded as a decision so it
  stops recurring at every intake.
- **Blocks:** the formative line of each unit listed.

## G-2026-215 - GCCE-400 topic partition: a week/section hybrid, where `D-2026-0070` item 1's "Topic N.k teaches guide section N.k" cannot apply literally
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086` (agent:evaluator, 2026-11-18), GCCE-400 intake
- **Detail:**
  - The guide's seven units are approved. Its numbered sections are numbered by week, not by unit
    (2.1-2.3 in Week 2 of Unit 1; 10.1-10.3 in Week 10 of Unit 5), and Weeks 1, 8 and 9 are
    unnumbered (`4TH SEMESTER.txt:118-120`, `:147-153`).
  - The spec makes each week a topic in Units 1-4 and each numbered section a topic in Units 5-7
    (`specs/content/gcce-400/content-spec.md:80`, drafting note 4). Topic counts 3, 2, 2, 2, 3, 3, 4.
  - One topic per section everywhere would give 8, 6, 4, 6, 3, 3, 4; one topic per week
    everywhere would give 3, 2, 2, 2, 1, 1, 1.
  - Weeks-as-topics was accepted for GUHQ-301 only, by approving that spec as drafted
    (`G-2026-206`, `D-2026-0080`). No ruling covers a hybrid.
- **Needed from the owner:** confirm the hybrid for GCCE-400, or name the rule (per section, or
  per week) the topic partition must follow.
- **Blocks:** every `### Topic list`, the `## Week schedule` topic column, per-topic figure plans,
  reading-minute bands and bank distributions, Units 1-7; with them `G-2026-214`'s Unit 7 count.

## G-2026-216 - GCCE-400: the guide schedules Weeks 1-12 only
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086` (agent:evaluator, 2026-11-18), GCCE-400 intake
- **Detail:** the guide's schedule ends at Week 12 (`4TH SEMESTER.txt:165-169`). The spec invents
  nothing for Weeks 13-16 (drafting note 2) and suggests they may be practical weeks for this
  2 (1-1) course. The guide does not say.
- **Needed from the owner:** whether Weeks 13-16 carry content (and if so, what), practical work,
  or nothing.
- **Blocks:** nothing in the spec as drafted; only the completeness of the course calendar.

## G-2026-217 - GCCE-400 assessment: the guide gives marks the spec says it does not, and its essay wording names philosophy
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086` (agent:evaluator, 2026-11-18), GCCE-400 intake
- **Detail:**
  - The guide allots participation 10, reflection papers 10, a mid-term essay "on a selected
    philosophical topic" 30 and a final paper "applying philosophical concepts" 50 marks
    (`4TH SEMESTER.txt:187-192`).
  - The spec says "No weighting is given" and applies the 60/40 default (`content-spec.md:26`);
    every unit's blueprint repeats "Weighting: 60/40 default".
  - Which components are formative and which summative is not guide-determined, and the
    "philosophical" wording looks carried over from another outline (drafting note 3).
- **Needed from the owner:** the formative/summative weighting for GCCE-400 (the guide's 10/10/30/50
  read as 20/80, the 40/60 default, or other), and whether the essays are read as essays on civic
  topics.
- **Blocks:** the "Weighting" clause of every unit's `**Assessment blueprint**` and `:26`.

## G-2026-218 - GCCE-400 reading list: three of seven guide entries cannot be shown to exist
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0086` (agent:evaluator, 2026-11-18), GCCE-400 intake
- **Detail:**
  - Pike and Selby, "Globalization and Citizenship: In the Pursuit of a Cosmopolitan Education"
    (`4TH SEMESTER.txt:183`); Feldpausch and Omilian, "Community Engagement: Principles, Strategies,
    and Practices" (`:184`); Clarke and Steckel, "Creating Social Change: A Blueprint for a Better
    World" (`:185`): Open Library search returns 0 results for each (2026-11-18). The spec leaves
    them unbound (`content-spec.md:60-62`).
  - Of the four real entries: "Civics Today" (`:179`) names no edition and is a United States
    school text; Youniss and Levine (`:181`) resolve only under the title "Engaging young people in
    civic life" (Open Library `OL18582528W`). All four are print-only (title-level under
    `D-2026-0001`).
- **Needed from the owner:** the intended works for `:183-185` (or confirmation they may stay
  unbound), the edition of "Civics Today", and confirmation that `:181` is the Vanderbilt 2009 book.
- **Blocks:** the `## Reading list` Guide-listed table and the readings criterion.

## G-2026-219 - GENT-401 credit hours: guide 03, Scheme 2 (2-0)
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0087` (agent:evaluator, 2026-11-18), GENT-401 intake
- **Detail:** the guide gives "Credit Hours 03" (`4TH SEMESTER.txt:311`); the revised Scheme gives
  `2 (2-0)` for GENT-401, Semester IV row 2 (`B.Ed 4 Year 2026 revised after board.txt:321-331`).
  Code and title agree. The spec adopts the Scheme value, citing `D-2026-0053` item 3, which
  ruled EFMP-305 only (`specs/content/gent-401/content-spec.md:12`). Article II.3: which document
  governs is the owner's ruling. The Scheme's Semester IV total of 16 assumes 2.
- **Needed from the owner:** the credit hours for GENT-401.
- **Blocks:** the catalog `credit_hours` value and the spec's depth budgets.

## G-2026-220 - GENT-401 intake: the seven-unit partition is the spec's construction over a bare week table
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0087` (agent:evaluator, 2026-11-18), GENT-401 intake
- **Detail:** the guide gives sixteen titled weeks and no unit headings (`4TH SEMESTER.txt:326-391`).
  The spec groups the fourteen content weeks into seven units of two weeks (1-2, 3-4, 5-6, 7+9,
  10-11, 12-13, 14-15), one topic per week, joining Weeks 7 and 9 across the mid-term because the
  guide splits "Business Plan Development" there (`content-spec.md:62-72`, drafting note 2).
  `D-2026-0070` item 1 allows grouping for such guides but confirmed only the Semester 2 groupings.
- **Needed from the owner:** confirm the grouping or give another.
- **Blocks:** every unit's composition and topic list; the coverage, outcome and blueprint
  approvals in `D-2026-0087` hold for the partition as drafted.

## G-2026-221 - EFMP-408 Topic 6.4 rests on an "owner decision 2026-09-13" that no register records
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0088` (agent:evaluator, 2026-11-18), EFMP-408 intake
- **Detail:**
  - Topic 6.4 "Assessment policy and practice in Pakistan" (U6-10 policy and practice in government and private schools,
    U6-11 NPSTP Standard 5, U6-12 test-based versus assessment-based cultures) and SLO 6-4 are not
    in the 2026 guide (`4TH SEMESTER.txt:216-280`); the spec says so and marks them enrichment for
    licence objective 5 (`specs/content/efmp-408/content-spec.md:67-85`, `:357-359`, drafting
    note 4).
  - The spec cites an "owner decision, 2026-09-13". No such entry exists in
    `specs/decisions/log.md` or in any bound input; the 2026-09-13 notes in
    `specs/content/licence-blueprint.md` concern supplying and storing the 2025 guides.
  - The named sources exist (`course-guides-2025/ClassroomAssess_Sept13.txt:264-296`, `:345`),
    and the blueprint maps objective 5 to `EFMP-408; EFMP-303` (`licence-blueprint.md:254`).
- **Needed from the owner:** confirm (and record) that Topic 6.4 is carried in EFMP-408 as
  enrichment, or move objective 5 to `EFMP-303`.
- **Blocks:** Topic 6.4, its three rows, SLO 6-4 and figures fig-U6-7/8; with them Unit 6's
  four-topic formative count (`G-2026-214`).

## G-2026-222 - EFMP-408 intake: the six-unit partition is the spec's construction over a bare week table
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0088` (agent:evaluator, 2026-11-18), EFMP-408 intake
- **Detail:** the guide gives sixteen titled weeks and no unit headings (`4TH SEMESTER.txt:216-280`).
  The spec groups the fourteen content weeks into six units (Weeks 1-2, 3-4, 5-7, 9-10, 11-12,
  13-15) and splits Weeks 2, 4, 7, 9 and 12 into two topics each (drafting note 2), giving 3, 3,
  4, 3, 3 and 4 topics (Unit 6 including Topic 6.4). The grouping dates from the 2026-09-14 draft
  and has never been ruled.
- **Needed from the owner:** confirm the grouping and topic split, or give another.
- **Blocks:** every unit's composition and topic list; the coverage, outcome and blueprint
  approvals in `D-2026-0088` hold for the partition as drafted.

## G-2026-223 - EFMP-408 reading list: one of the guide's four links identifies a work
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0088` (agent:evaluator, 2026-11-18), EFMP-408 intake
- **Detail:** the guide prints four bare links (`4TH SEMESTER.txt:299-302`). `:299` is a copy of
  Scheerens, Glas and Thomas, *Educational Evaluation, Assessment, and Monitoring* (verified from
  the PDF), on an unrelated repository and very likely unauthorised; `:300` (Utkal DDCE "CORE_5")
  refuses scripted access and is unidentified; `:301` is an anonymous Scribd upload and `:302` a
  SlideShare deck, neither citable. The spec's substance rests on author-selected sources,
  chiefly the two 2013 HEC course guides (`content-spec.md:391-412`).
- **Needed from the owner:** whether the course may be authored against the author-selected list
  with Scheerens as the one guide-listed work; what `:300` is (a hand check); and whether the
  guide's list should be corrected at source.
- **Blocks:** the `## Reading list` Guide-listed table and the readings criterion.

## G-2026-224 - EFMP-409 topic partition: unlabelled list groups read as weeks and as topics
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0089` (agent:evaluator, 2026-11-18), EFMP-409 intake
- **Detail:**
  - The guide's five units are approved. In `Scheme-and-Course-guides/4TH SEMESTER.docx` each
    unit's numbered items are divided by empty numbered paragraphs into groups of three, 16 groups
    in all (2, 2, 6, 3, 3), verified by the evaluator. The guide prints no week labels and no
    N.k section numbers (`4TH SEMESTER.txt:434-510`).
  - The spec reads each group as a week and makes each group a topic
    (`specs/content/efmp-409/content-spec.md:90-100`, drafting note 2), leaving no review or
    examination week and giving Unit 3 six topics.
  - Under `D-2026-0070` item 1 a topic is a numbered section; here the alternative is one topic
    per item (6, 6, 18, 9, 9 topics).
- **Needed from the owner:** confirm groups as weeks and as topics, or give another rule.
- **Blocks:** every unit's topic list and the week column; Unit 3's topic count and with it
  `G-2026-214`.

## G-2026-225 - EFMP-409: two guide items reworded or identified by the drafter
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0089` (agent:evaluator, 2026-11-18), EFMP-409 intake
- **Detail:**
  - U4-06 renders the guide's "A critical analysis of the Last Sermon" (`4TH SEMESTER.txt:492`)
    as "An analysis of the Last Sermon's educational principles" (drafting note 8).
  - U5-06 reads the guide's "A critical review of the 1978-80 policy" (`:506`) as the National
    Education Policy 1979; PIE also lists a "National Education Policy 1972-1980" (drafting
    note 6).
- **Needed from the owner:** confirm or correct both readings.
- **Blocks:** rows U4-06 and U5-06 and the SLOs and figures that use them.

## G-2026-226 - EFMP-409 reading list: two guide books do not resolve as printed, one is left unbound, and none covers Units 4-5
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0089` (agent:evaluator, 2026-11-18), EFMP-409 intake
- **Detail:**
  - `4TH SEMESTER.txt:514` "Canestrari & Marlowe (2009) Foundations of education: An anthology of
    critical readings": Open Library holds "Educational foundations" (2003, 2010), no 2009 record
    under the printed title.
  - `:517` "Murphy (2005) Foundations: Introduction to Teaching": the only match is a video-workshop
    companion (`OL24163943W`).
  - `:516` Holt & Kysilka is real but left unbound by the drafter as fitting no topic.
  - `:518` Provenzo is printed 2005; the record is 2006. `:522` is a broken URL.
  - No guide entry treats Unit 4 (Islamic perspectives) or Unit 5 (Pakistani reports and
    policies).
- **Needed from the owner:** the intended Canestrari/Marlowe edition and Murphy work; whether a
  guide-listed book may stay unbound; confirmation that Units 4-5 rest on author-selected sources.
- **Blocks:** the `## Reading list` Guide-listed table and the readings criterion.

## G-2026-227 - School Observation: the Scheme prints "EFPC-4--", the guide "EFPC-411"
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0090` (agent:evaluator, 2026-11-18), EFPC-411 intake
- **Detail:** the final-authority Scheme lists "EFPC-4--, School Observation, 2 (0-2), Major:
  Practical Course-I, All departments" in Semester IV (`B.Ed 4 Year 2026 revised after
  board.txt:357-367`); the guide gives "EFPC- 411", 02 (0-2), 4th semester
  (`4TH SEMESTER.txt:544-546`). Title, credits and semester agree; the Scheme gives no number. The
  spec and the licence blueprint use EFPC-411. Later semesters' practicums are also blank in the
  Scheme ("EFPC-", "EFPC-6--", `:584`, `:667`, `:775`), so the ruling may recur.
- **Needed from the owner:** the course code for School Observation (and, if convenient, a rule for
  the other blank EFPC codes).
- **Blocks:** the catalog entry, the `docs/semester-4/<code>/` path and the spec's `course_code`.

## G-2026-228 - EFPC-411 partition: a third unit from unheaded portfolio weeks, and Weeks 13-16
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0090` (agent:evaluator, 2026-11-18), EFPC-411 intake
- **Detail:** the guide heads "Task - 01" (Weeks 1-4, `4TH SEMESTER.txt:558`) and "UNIT # 02"
  (Weeks 5-8, `:587`); Weeks 9-12 (portfolio, `:618-691`) carry no heading, so read literally they
  belong to UNIT # 02. The spec makes them a third unit (drafting note 2) and makes each week a
  topic (four topics per unit). Weeks 13-16 are not in the guide; the viva (`:711`) may fall
  there.
- **Needed from the owner:** two or three units; topics per week or otherwise; and whether Weeks
  13-16 carry anything.
- **Blocks:** Unit 3's existence, every topic list, and with them the four-topic formative
  question (`G-2026-214`) for this course.

## G-2026-229 - EFPC-411 reading list: three guide entries left unbound, ELT texts used in part, one imprint unverified
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0090` (agent:evaluator, 2026-11-18), EFPC-411 intake
- **Detail:** the guide's list (`4TH SEMESTER.txt:693-705`) resolves for the HEC 2013 guides (PDFs
  HTTP 200), Richards & Lockhart (`OL15053472W`) and the ELT texts. The spec leaves HEC
  Foundations (`:702`), HEC Teaching Literacy Skills (`:701`) and the unlinked HEC 2016 practicum
  guides (`:694-695`) unbound as matching no topic, and uses Harmer, Brown and Scrivener only for
  general chapters. McBurney-Fry (`:696`, "Thomson Social Science Press", 2002) returns no Open
  Library record; the spec reports a 2005 Social Science Press edition.
- **Needed from the owner:** whether guide-listed entries may stay unbound; the McBurney-Fry
  edition.
- **Blocks:** the `## Reading list` Guide-listed table and the readings criterion.

## G-2026-230 - Teaching of Science code: guide EFPG-402, Scheme MFPG-402
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0091` (agent:evaluator, 2026-11-18), MFPG-402 intake
- **Detail:** the guide gives "Course code: EFPG-402", 3 (3+0), "Pedagogy Course"
  (`4TH SEMESTER.txt:719-722`); the final-authority Scheme gives "MFPG-402, Teaching of Science,
  3 (3-0), Major: Pedagogy Course - II, STE" (`B.Ed 4 Year 2026 revised after board.txt:369-380`).
  Title, credits and category agree. The spec follows the Scheme (`specs/content/mfpg-402/content-spec.md:12`);
  the guide's prefix matches the EFPG pedagogy series (EFPG-401, EFPG-505, EFPG-506). Article II.3:
  the owner rules guide-vs-scheme code conflicts case by case (cf. `G-2026-02`).
- **Needed from the owner:** the course code.
- **Blocks:** the catalog entry, the `docs/semester-4/<code>/` path, the spec's `course_code` and
  every SLO identifier.

## G-2026-231 - Teaching of Science reading list: Indian sources, three books bound title-level with no registry record, NCERT replaced by Pakistan's curriculum
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0091` (agent:evaluator, 2026-11-18), MFPG-402 intake
- **Detail:**
  - The guide's books, journals and websites are Indian, apart from Khan Academy
    (`4TH SEMESTER.txt:814-833`).
  - Das (`OL13678681W`) and Yadav (`OL10226886W`) resolve. Kochhar (`:818`) and Aggarwal (`:820`)
    return no matching Open Library record (re-checked 2026-11-18), nor, per the spec, does Vaidya
    (`:819`); the spec binds all three "title-level only (`D-2026-0001`)". `D-2026-0001` covers an
    unretrievable source, not one that cannot be shown to exist.
  - The spec leaves the NCERT position paper, NCERT textbooks and Indian journals unbound and
    binds Pakistan's National Curriculum 2022-23 and the Sindh DCAR curriculum instead (drafting
    note 4).
- **Needed from the owner:** whether unverified guide books may be bound title-level; whether
  Pakistan's curriculum may stand in for the guide's NCERT material.
- **Blocks:** the `## Reading list` Guide-listed table and the readings criterion.

## G-2026-232 - Teaching of Science: the guide says "secondary level" in an elementary programme
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0091` (agent:evaluator, 2026-11-18), MFPG-402 intake
- **Detail:** objective 2 (`4TH SEMESTER.txt:731`), section 1.3 (`:742`), 2.2 (`:749`) and 6.1
  (`:782`) name "secondary" level; the programme is B.Ed (Elementary). The spec keeps "secondary"
  in U1-05 and U2-02 with a note, rewrites 6.1 as "in school education" (U6-01), and sets examples
  in Grade 4-8 General Science (drafting note 3).
- **Needed from the owner:** the level the course teaches to, and whether guide wording may be
  changed to match it.
- **Blocks:** U6-01's wording and the framing of U1-05, U2-02 and objective 2.

## G-2026-233 - GUHQ-400 topic partition: weeks as topics over partially numbered items
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0092` (agent:evaluator, 2026-11-18), GUHQ-400 intake
- **Detail:** the guide's four units are approved. Its items are numbered only in places (1.5,
  1.12-1.13, 2.1-2.2, 2.7-2.8; `4TH SEMESTER.txt:25`, `:41-42`, `:46-47`, `:56-57`), so
  `D-2026-0070` item 1 cannot apply literally. The spec makes each week a topic, with identical
  Weeks 9-10 as one topic (2.3), giving 6, 3, 4 and 2 topics (`specs/content/guhq-400/content-spec.md:65-72`,
  drafting notes 2 and 6). The same design was accepted for GUHQ-301 only, by approving that spec
  as drafted (`G-2026-206`).
- **Needed from the owner:** confirm weeks as topics for GUHQ-400 (and Topic 2.3 spanning Weeks
  9-10), or give another rule; or say whether `G-2026-206`'s acceptance extends to Fehm-e-Quran II.
- **Blocks:** every unit's topic list and the week column; the Unit 1 and Unit 3 formative counts
  (`G-2026-214`) for this course.

## G-2026-234 - GUHQ-400 reading list: six guide entries shared with GUHQ-301 still identify no single work
- **Status:** resolved (owner decision, 2026-11-18, `D-2026-0093`)
- **Raised by:** `D-2026-0092` (agent:evaluator, 2026-11-18), GUHQ-400 intake
- **Detail:** the guide's list (`4TH SEMESTER.txt:86-99`) repeats GUHQ-301's six entries
  (Muallim-ul-Quran in five forms, two categories, Tafseer Talim-ul-Quran, Mafhoom-al-Quran) and
  adds three real works (Badawi & Abdel Haleem, Ibn Kathir, Maududi). `G-2026-208` was resolved by
  approving GUHQ-301's spec as drafted; the GUHQ-400 spec carries that treatment over
  (`content-spec.md:39-47`), including leaving Mafhoom-al-Quran unbound.
- **Needed from the owner:** whether the GUHQ-301 acceptance extends to the same entries in
  GUHQ-400, or the intended works and editions.
- **Blocks:** the `## Reading list` Guide-listed table and the readings criterion.

## G-2026-235 - EFMP-408 Unit 5: the grade point average scale has no verifiable source
- **Status:** resolved 2026-11-27 (owner ruling on #862: cite HEC's CGPA equivalence letter of 24 March 2017, Ref. 1-22 (NQAC)/QAD/2017/HEC/03-360, via the IIU-hosted copy; percentage bands from HEC's uniform semester system guidelines, section 13.1; both bound as `hec-2017-cgpa-equivalence` and `hec-uss-guidelines`)
- **Raised by:** agent:claude, crew job `efmp-408-u05-author` (2026-11-24)
- **Detail:** the 2026 EFMP-408 guide names "GPA, percentages" in its Week 11 outline without defining a grade-point scale, and the HEC `Test Development and Evaluation` guide it derives from reports grades as percentages (`4TH SEMESTER.txt:258-261`; `TestDevEval_Sept13.txt` Unit 3 and the grading-policy table). A four-point scale (A = 4.0 down to F = 0.0) is used in Topic 5.1 purely as an illustration, and the prose says at the point of use that it is a general convention rather than a guide rule. No verifiable topically-related open-access source for a Pakistani grade-point scale was located from this host. The sub-topic is otherwise grounded: percentages are covered by `hec-2013-testdev`, and `no-external-source` in `specs/content/efmp-408/sources/unit-05.md` records the gap.
- **Needed from the owner:** either a citable source for the grade-point scale used in Pakistani universities, or confirmation that the illustrative scale may stand as general knowledge with the existing disclosure.
- **Blocks:** U5-02 only, and only the grade-point half of it; the percentage half is fully sourced.

## G-2026-236 - EFMP-408 Unit 6: factual descriptions of external assessment bodies and policies
- **Status:** open
- **Raised by:** agent:agy, crew job `efmp-408-u06-repair_en` (2026-11-26)
- **Detail:** Specific factual statements regarding Pakistani assessment institutions (NTS established 2002 with NAT/GAT, NEAS Grade 4/8 diagnostic cycles, STEDA and the Sindh Teaching Licence, FPSC CBT adoption, SEF and PEAC assessment programs), international programs (CIE O/A Levels, IB), computer-adaptive testing mechanisms, and academic integrity breach classifications are taught from general educational and policy knowledge without an independent scholarly source. The course guides (HEC 2012 TestDev and Classroom Assessment) and NPSTP (2009) do not cover these specific institutional histories and technical mechanisms. The gap is declared under `no-external-source` in `specs/content/efmp-408/sources/unit-06.md` per style-guide.md:293.
- **Needed from the owner:** confirmation that standard descriptive facts about Pakistani testing bodies and academic integrity classifications may stand as general knowledge with the existing disclosure, or direction on citable primary sources.
- **Blocks:** None; the unit is fully grounded by its guide-required sources for core competencies.
