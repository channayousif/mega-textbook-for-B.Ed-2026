---
version: "4.7"
---

# Content Style Guide

Shared reference for every course/unit produced through the content authoring pipeline
(Spec 006, extended by Spec 007). The Content gate (Constitution Art. VII) checks every
drafted unit against this document. `version` (front matter above) is the freeze marker for
**this document's rules**, and any further edit to them requires bumping the field.

`terminology.csv` is **data, not standard**, and versions by its own Git history (ADR-0021,
amending Spec 006 FR-007 / research.md R8, which froze the two together). Adding a term, or
widening one to an accepted pair, is a vocabulary edit and does **not** bump this field. A
change to how the bank is *used* is a rule and does. The shape checks that used to ride along
with a version bump now live in `scripts/check-pipeline-gate.mjs`, which rejects a duplicate
`term_en` and an empty `term_ur` rather than letting the second row silently shadow the first.

**v2.0** (2026-08-27, Spec 007) adds the `## Unit depth standard` and
`## What the depth gate checks vs. what the human Content gate checks` sections, proven on the
EFMP-302 Unit 1 proving unit. v1.0 was Spec 006's freeze.

**v3.0** (2026-08-30, Spec 008) adds the `## Unit structure standard`,
`## Answers and marking guidance policy` and `## Figure markers and manifests` sections below,
plus the extensions to `## Assessment blueprint defaults` and the depth-gate-vs-human table,
proven on the EFMP-302 Unit 1 proving unit (restructured to the per-topic layout and passed the
human Content gate, 2026-08-30 - Spec 008 FR-026 / SC-006).

**v3.1** (2026-08-30, Spec 009) rewrites `## Figure markers and manifests` for the **rendering**
pass: the `<Figure>` end-state, the `Kind` (`diagram`/`illustration`) split, the manifest v2
columns (`+Kind`, `+Src`) and the `prompt-only → generated → placed` lifecycle, the `.ur.svg`
bilingual-diagram rule, and the widened `check:figures` - proven by rendering EFMP-302 Unit 1's
four figures.

**v3.3** (2026-09-09, Spec 012, Constitution v2.8.0 amendment) raises the figure floor to
**>= 2 carriers per `topic-*.mdx`** and **>= 1 concept-map / flowchart / timeline per unit**, and
widens the manifest `Kind` vocabulary from `{diagram, illustration}` to the six archetypes,
proven on the EFMP-302 Unit 1 proving unit. *(Recorded retrospectively on 2026-09-11: the v3.3
bump shipped without its changelog paragraph. `check:docs-sync` now fails when the `version`
field and this record disagree, so a freeze cannot again be applied without being written down.)*

**v4.0** (2026-09-13, Feature 016) adds the **concept graph**, a fourth per-unit governance table
at `specs/content/<course>/concepts/unit-NN.md`, beside `coverage/`, `sources/` and `figures/`.
Those three record what a unit covers, what grounds it and what it shows; this records what a
learner must understand and in what order, which is the substrate any later sequencing or
diagnosis needs. See `## Concept graph (v4.0)` below and
`specs/016-concept-graph-v4/contracts/concept-graph.md`.

The layer is **additive by construction**: it adds no heading to any `topic-*.mdx` or
`unit-assessment.mdx`, so the EN/UR parity gate is untouched and no unit's `translation_status`
changes. Assessment item IDs are derived from the existing 10/10/5 numbering rather than authored
into prose. Proven on the EFMP-302 Unit 1 proving unit, then the EFMP-301 Unit 1 golden unit, both
of which kept their translation status exactly.

**v4.1** (2026-09-14) requires a `.ur.svg` to mirror its horizontal layout, not merely translate
its labels, and ships `scripts/mirror-figure-rtl.mjs` to do it. It is the one revision taken
during the freeze, for the reason recorded beside the rule: the cost of the gap compounds with
every unit authored, and at 2 units it was 17 files. `terminology.csv` is unchanged; the bump
re-freezes the pair per Spec 006 FR-007. **The freeze otherwise stands** - the v4.0 note below
still governs, and `specs/backlog.md` remains where improvements wait.

**v4.2** (2026-09-14) is a `terminology.csv` change only; this document's rules are unchanged.
The EFMP-301 Unit 1 G5 register pass found five terms where the unit's prose and the bank
disagreed. Four are recorded as **accepted pairs** (`term_ur` holds both, separated by ` / `)
rather than resolved to one term, because both readings are already live in reviewed content:
`جامع تشخیص` and `خود جائزہ` each appear in five EFMP-302 Unit 1 files that are signed at G5 and
carry `translation_status: reviewed`, so replacing either would have made signed content
non-conformant. `Readiness` is a pair for the same reason in reverse - the prose uses `تیاری`
while `fig-U1-1/6/7` display `آمادگی`. Only `Rubric` resolved to a single term, the prose's
`معیارِ جانچ`, because no figure and no other course used the former `معیارِ تشخیص`. No unit
prose, figure or `translation_status` changed. Per Spec 006 FR-007 the bump re-freezes the pair;
**the v4.0 freeze otherwise stands.**

**v4.3** (2026-09-14, ADR-0021) decouples `terminology.csv` from this document's freeze marker.
The bank is data: it grows whenever a translator meets a word, and coupling it to the standard
made every vocabulary edit a standard revision. v4.2, one day earlier, is the case in point - a
five-cell data edit forced a version bump, a changelog entry, and a gate that verifies the
changelog. The rules in this document are unchanged by that decoupling; what changed is that the
bank no longer drags them along. The shape checks the freeze was incidentally providing moved
into `check:pipeline-gate` (duplicate `term_en`, empty `term_ur`), and the accepted-pair syntax
v4.2 introduced is now documented under `## Terminology bank` and honoured by that gate, which
previously compared the bank value exactly and would have rejected either side of a pair.

**v4.4** (2026-09-14, ADR-0022) tracks Constitution 4.0.0: Urdu parity moves from a per-unit
publish gate to a corpus completion requirement. A unit may publish English-only under the
"Urdu translation not yet available" banner. Nothing else in `## UR register rules` changes, and
the parity gate still applies wherever an Urdu version exists - what changed is when the Urdu
version is owed, not whether it is.

**v4.7** (2026-12-24, D-2026-0118 B and D-2026-0119, one batch) makes four changes. The Urdu
register is **everyday Urdu** in place of "academic-plain", with the English term in brackets on
first use. A concept's prerequisites may now sit in another unit or course. `check:depth-gate`
compares the checklist's `Topic` column with the topic list. `check:no-answer-keys` also reads the
published Study Studio text. Units written before this version are not re-authored for it: English
pages are unaffected, and each Urdu unit moves to the new register when it is rewritten after its
English review passes.

**v4.6** (2026-10-13, EFMP-302 Unit 1 G5 follow-ups) settles two things the Urdu alt text of a
translated unit was deciding per figure. First, a **colon** introduces a result or elaboration
clause in Urdu alt text and in an Urdu `<desc>`; the spaced hyphen `" - "` is an English fallback
for the em-dash ban (Art. III.9) and Urdu is under no such constraint, while a mid-sentence hyphen
reads badly in RTL Nastaliq. Second, a figure's `<desc>` and its page `alt` MUST be the **same
string** in the same locale. Neither rule changes what assistive technology reads, because
`<Figure>` renders an `<img>` and an SVG behind an `<img>` never exposes its internal `<desc>` -
they are provenance rules, and the second is the one that matters: EFMP-302 Unit 1 shipped a
`کے خلاف` calque inside `fig-U1-1.ur.svg` for three weeks after the G5 verdict had removed it from
the page, because `check:figures` asserts only that `<desc>` is non-empty. Taken during the v4.0
freeze for the v4.1 reason: the drift was already systemic at 2 units (12 of 16 `<desc>` strings in
one unit), and every unit authored before the rule lands has to be re-checked by hand.

**v4.5** (2026-09-15, ADR-0024) assigns generated raster illustrations and raster edits to
Codex, whose built-in image-generation tool was verified against the existing WebP optimiser and
150 KB budget. Claude continues to own figure meaning, prompts, alt text and deterministic SVG
schematics. The marker and manifest row are the handoff contract. Asset formats, budgets,
bilingual reuse and figure-density rules are unchanged.

**v4.0's freeze note, which still governs. This was the last standard revision before the freeze.** Nine revisions in, each one has
invalidated finished work; `EFMP-301` Unit 1 has been authored three times. From here the standard
is frozen until 50 units exist, and improvements are recorded in `specs/backlog.md` and applied in
one batch. `terminology.csv` is unchanged; the bump re-freezes the pair per Spec 006 FR-007.

**v3.4** (2026-09-11, Spec 013) puts figure colour under a published token set. Figures are
themed by the site's own `[data-theme]`, never `prefers-color-scheme`, and the dark variant is
derived rather than authored; colour is drawn only from the token block and must stay redundant
with shape or label (Art. III.8); every figure carries a `textbook.com.pk` wordmark and a caption
credit. `check:figures` now reads the committed SVG bytes, so these are enforced rather than
advised. Proven on the EFMP-302 Unit 1 proving unit. `terminology.csv` is unchanged; the bump
re-freezes the pair per Spec 006 FR-007.

**v3.2** (2026-09-03, Constitution v2.7.0 amendment) adds the no-em-dash rule to
`## EN readability rules` and `## UR register rules` (Constitution Art. III.9), enforced by the
new `check:no-em-dash` CI gate over `docs/`, `guides/`, `i18n/`, `specs/content/`. A one-time
cleanup pass removed every existing em dash from those trees. No section is added or removed;
`terminology.csv` is unchanged (the version bump re-freezes the pair per Spec 006 FR-007).

## EN readability rules

- Target register: accessible to a fresh HSC/intermediate graduate (Constitution Art. III.1).
  No graduate-level jargon without a bilingual glossary entry (`glossary.json`).
- Prefer short sentences and active voice. One idea per paragraph.
- Define a technical term the first time it appears in a unit, then use it consistently -
  do not switch between synonyms for the same concept within a unit.
- **No em dash** (U+2014, and U+2015 / U+2E3A / U+2E3B). Restructure the sentence (comma,
  colon, parentheses, or two sentences) or use a spaced hyphen `" - "`. The en dash (U+2013)
  is for numeric ranges only (`5-8 items`). Enforced by `check:no-em-dash` (Constitution
  Art. III.9).

## UR register rules

- Register: **everyday Urdu** (عام فہم روزمرہ اردو) - what a Pakistani teacher would say to a class, not
  literary/archaic (Constitution Art. III.2, D-2026-0119). Short, natural sentences that say the idea;
  never a word-for-word translation. Every fact, number, hedge and source still crosses over.
- **The English term in brackets, once.** The first time a technical term appears in a topic, write the
  Urdu term and then the English: `توجہ (attention)`. After that, the Urdu alone.
- **Neutral address.** Phrase sentences so that no gender is needed. The slash form (`سکتا/سکتی`) is only
  for a sentence that cannot avoid it, such as an "I can" checklist line.
- `تشخیص` is assessment as a concept; `جانچ` is an ordinary check or test.
- The model unit is EFMP-301 Unit 4 (Urdu).
- Every student-facing unit MUST have a complete, human-reviewed Urdu version **before the
  corpus is complete**, except units belonging to a course flagged `bilingual: false`. Parity
  is a corpus completion requirement, not a per-unit publish gate (Constitution Art. III.2 as
  amended at 4.0.0, ADR-0022). A unit MAY publish English-only; the `ur` route then renders the
  "Urdu translation not yet available" banner (Spec 001 FR-003), and the unit MUST NOT be
  presented anywhere as a finished bilingual unit.
- Machine translation MAY draft; a human quality pass is mandatory before a unit is marked
  `translation_status: reviewed`.
- **No em dash** in Urdu prose either (Constitution Art. III.9). Use a comma, a full stop, or
  parentheses; a spaced hyphen `" - "` is the fallback. `check:no-em-dash` scans `i18n/` too.
- **Clause connectors in alt text and `<desc>` (v4.6).** A clause that states the result of, or
  elaborates on, what precedes it is introduced with a **colon** `:`, never a spaced hyphen. The
  hyphen in the English alt text exists only because Art. III.9 bans the em dash; Urdu has no
  such constraint, and a mid-sentence hyphen breaks the line badly in RTL Nastaliq. Where the
  clause is a continuation rather than an elaboration, end the sentence and start a new one
  (`... منصوبہ ایڈجسٹ کریں۔ پھر ...`) rather than reaching for a connector at all. Apply it to
  every figure in a unit at once: a unit split between the two conventions is the defect.

## Pakistan/Sindh localization rules

- Case studies and examples use Pakistani/Sindh classroom contexts wherever the subject allows
  (Constitution Art. III.4).

## Citation format

- All prose is original. Quotations under 15 words carry a citation to the course guide, HEC
  document, or a named academic source.
- A course guide's recommended readings are cited by reference only - never reproduced
  (Constitution Art. III.5, FR-010).

## Diagram conventions

- **Visual density (Constitution Art. III.10)**: every `topic-*.mdx` carries **at least two
  figures**, and every unit carries **at least one concept map, flowchart, or timeline**. A
  visual is worth a thousand words - prefer a figure over another paragraph whenever the prose
  describes a process, a sequence, a set of relationships, or a comparison.
- Every figure is classified by one **archetype**:

<!-- BEGIN GENERATED figure-kinds -->
`table`, `concept-map`, `flowchart`, `timeline`, `diagram`, `illustration`
<!-- END GENERATED figure-kinds -->

  `table` (comparison / matrix), `concept-map`
  (node-and-arrow web of related ideas), `flowchart` (decision or process flow), `timeline`
  (ordered sequence along time), `diagram` (any other schematic - triangle, Venn, quadrant,
  labelled illustration-as-schematic), `illustration` (a pictorial scene). The archetype is
  recorded in the manifest `Kind` column. Only `concept-map` / `flowchart` / `timeline` satisfy
  the per-unit schematic rule; a `table` or a plain `diagram` does not.
- Diagrams/images carry descriptive alt text (Constitution Art. III.8).
- No color-only meaning; semantic heading hierarchy throughout.

## Terminology bank

`specs/content/terminology.csv` (`term_en,term_ur,notes`) is the mandatory reference every
translator consults (FR-006). A conflict between a translator's term choice and the bank is
resolved by the curriculum owner, and the resolution updates the bank so later translators see
it (research.md R4).

`term_ur` may hold an **accepted pair**: two Urdu terms separated by ` / `, both conformant.
Use one only when both readings are already live in reviewed content and picking a single term
would make signed content non-conformant. `check:pipeline-gate` accepts a `key_terms` entry
matching either side. The `notes` column records which surface uses which, so a pair documents a
real split rather than hiding an unresolved decision.

## Answer-key marker patterns (FR-016d)

The CI gate's keyword/pattern scan (`scripts/check-no-answer-keys.mjs`) blocks a PR that adds a
committed file matching any of these markers, pending human confirmation it is a false positive
or removal of the content. This list is heuristic (can false-positive/negative) and is
maintained here alongside the scan itself:

- `answer_key:` / `answers:` / `marking_scheme:` / `rubric_answers:` (forbidden front-matter keys)
- "answer key"
- "marking scheme"
- "correct answer"

**Spec 008 bounded exception.** The three *prose* patterns ("answer key", "marking scheme",
"correct answer") are permitted **inside one bounded, final `## Answers and marking guidance`
section** of `unit-assessment.mdx` / `course-review.mdx` - see `## Answers and marking guidance
policy` below for the exact rule. The four **front-matter key** patterns are still forbidden
everywhere, including inside that section.

## Assessment blueprint defaults (FR-008/FR-009)

- Formative: 5–8 items, Remember → Understand → Apply.
- Summative: mixed constructed-response with a rubric, plus at least one Analyze-or-higher item.
- Weighting default: 60% summative / 40% formative (Constitution Art. III.7). A per-unit
  deviation is permitted only when justified in that unit's spec.

### Per-topic cycle assessments (Spec 008, per-topic layout)

Each `topic-NN.mdx` in a per-topic unit carries **both** a formative check and a summative task
inside its nine-part cycle:

- `## Check your understanding` - **≥ 3** top-level numbered items, Remember → Apply
  (retrieval practice, not recognition).
- `## Self-assessment checklist` - **≥ 3** `- [ ]` "I can …" statements (metacognition).
- `## Summative task` - one task with a mini-rubric; **at least one criterion demands
  Analyze-or-higher** (Constitution Art. III.3, held at the per-topic level).

### Unit-end assessment bank (Spec 008, per-topic layout)

`unit-assessment.mdx` carries a fixed bank, counted **per `###` band**:

- `### Multiple-choice questions (MCQs)` - **exactly 10**, Remember → Apply.
- `### Restricted-response questions (RRQs)` - **exactly 10**, Understand → Analyze.
- `### Extended-response questions (ERQs)` - **exactly 5**, Analyze → Evaluate/Create;
  **at least one ERQ rubric demands Analyze-or-higher**.
- Every item carries a Bloom tag. Model answers / mark schemes / rubrics live **only** in the
  final `## Answers and marking guidance` section (next section).

The end-of-course `course-review.mdx` practice bank (`### MCQs` / `### RRQs` / `### ERQs`) has
**no fixed count** - it is sized to the course; the human Content gate judges sufficiency.

## Unit depth standard (Spec 007)

> Applies to every unit whose `content-spec.md` `## Unit N` subsection carries a
> `### Sub-topic checklist` table. A unit without that table is grandfathered - this standard
> and its CI gate (`scripts/check-unit-depth.mjs`) simply skip it. **Adopting the standard for
> a new unit = add the checklist table to its content-spec subsection**; the gate then picks
> it up automatically.
>
> **Keep this section in sync with `.claude/skills/author-unit/references/structure-standard.md`** -
> that file is the authoring aid, this section is the human reference; when either changes, the
> other must be updated in the same branch, and `style-guide.md`'s `version` bumps.
>
> **Spec 008 note:** a unit that has *also* opted into the per-topic layout (a `### Topic list`
> table + `topic-*.mdx` files) is governed by `## Unit structure standard` below instead of the
> flat five-file rules in this section. This section continues to govern every legacy five-file
> unit unchanged.

**Concept coverage is the hard rule.** For every unit in scope, each guide sub-topic on that
unit's enumerated `### Sub-topic checklist` (leaf-bullet granularity, faithful to the course
guide - the curriculum owner's responsibility at the Content gate) MUST have its own **named
subsection** in the file it folds into per the FR-004 mapping. Sub-topics MAY share one
subsection only if each is still individually accounted for in the unit's coverage matrix
(`specs/content/<course-code>/coverage/unit-NN.md`). A checklist sub-topic with no mapped
subsection fails the gate.

**Length is soft - precise, not padded.** There is no word floor. Prose is complete over the
concept set and no longer than it needs to be; padding to look substantial is a defect. Aim
for roughly **one concrete, Pakistan-grounded example per sub-topic** (Constitution Art.
III.4) - enough to make the idea land, not a case-study anthology.

**Scholarly engagement.** Each unit paraphrases-and-cites the scholarly readings mapped to it
in the content-spec `## Reading list` (or a topically-related open-access substitute - never
an off-topic one). Every source actually used is recorded in
`specs/content/<course-code>/sources/unit-NN.md` with its exact URL/DOI and `Kind`
(`guide-required` / `open-access-substitute` / `no-external-source`). Where no source can be
found for a sub-topic, cover it from the guide text and general knowledge, record a
`no-external-source` row, and escalate the gap in `specs/gaps.md` - never invent a citation.

**Required blocks in `index.mdx`.** Both a `## Common misconceptions` block **and** a
`## Further reading` block (real citations) MUST be present. The gate fails if **either** is
missing.

**Formative floor.** The formative set MUST have **at least 5 items, written as a top-level
numbered list** (`1.`, `2.`, …) - this is the format the gate counts. Summative keeps a rubric
plus at least one Analyze-or-higher item (Constitution Art. III.3).

**Depth budget.** Each unit's content-spec subsection records
`**Depth budget**: N sub-topics; A–B reading-min`. The `N` count is authoring guidance only.
The `A–B` reading-minutes range **is** checked: the gate sums `est_reading_minutes` across the
unit's five English files and fails if the unit total falls outside `[A, B]`. Keep the band
tight - roughly ±25% of the target - so the check has teeth.

**Register is unchanged (Constitution Art. III.1).** The depth standard raises the depth of
*concepts*, not the complexity of *language*. Student-facing prose stays accessible to a fresh
HSC/intermediate graduate; any technical term still needs a bilingual glossary entry. Reaching
for graduate-level vocabulary to signal depth is a Content-gate failure.

## What the depth gate checks vs. what the human Content gate checks (FR-013)

`scripts/check-unit-depth.mjs` is a **structural** check only:

| Automated depth gate (CI) | Human Content gate (curriculum owner) |
|---|---|
| Every checklist sub-topic ID appears in the coverage matrix with a non-empty file / section / source | Whether the named section actually exists and genuinely covers that sub-topic |
| `## Common misconceptions` and `## Further reading` headings are present | Whether the misconceptions are real and the further-reading citations are apt |
| Formative set has ≥ 5 numbered items | Whether the items are good, correctly Bloom-levelled, and cover the unit |
| Unit-total `est_reading_minutes` is within the depth-budget band | Whether the prose is padded or genuinely that length |
| Coverage matrix and sources list are mutually consistent (every cited key exists, no orphan keys) | Whether an `open-access-substitute` is genuinely on-topic; whether a `no-external-source` row was escalated |
| - | Whether the HSC-graduate register held (Art. III.1) |

A green depth gate means the structure is in place; it does **not** mean the unit passed
review. Only the curriculum owner's Content-gate pass does that.

### Per-topic layout - additional automated vs. human split (Spec 008)

For a unit on the per-topic layout, the gate set (`check-unit-depth.mjs` new-shape path,
`check-figures.mjs`, `check-no-answer-keys.mjs` bounded exception, `validate-content.mjs`
new-shape branch) adds these **automated** checks:

| Automated (CI) | Human Content gate |
|---|---|
| `### Topic list` present; row count == number of `topic-*.mdx`; `topic-01…NN` contiguous from `01` | Whether the topic grouping is sensible and pedagogically coherent |
| The `### Topic list` `Sub-topic IDs` cells form a **total, disjoint partition** of the `### Sub-topic checklist` (names any ID assigned to zero or ≥2 topics) | Whether each sub-topic sits in the *right* topic |
| Each `topic-NN.mdx` has the **nine canonical cycle headings, in order** (names the first missing/out-of-place heading + the file) | Whether the real-life hook lands; whether the explanation manages cognitive load and shows a worked example first |
| Per topic: `## Check your understanding` ≥ 3 numbered items; `## Self-assessment checklist` ≥ 3 `- [ ]`; `## Further reading` ≥ 1 line | Whether the formative items are retrieval and correctly Bloom-levelled; whether the self-assessment items are real "can I …" statements |
| `index.mdx` `## In this unit` list length == topic count | Whether the unit opening orients the reader |
| `unit-assessment.mdx`: `## Unit summary` present; MCQ/RRQ/ERQ counts **exactly 10 / 10 / 5 per `###` band**; `## Answers and marking guidance` present, ≤1, and the file's **last** `##` section | Whether questions are well-constructed and the rubrics sound; whether the bank samples the whole unit |
| Coverage matrix v2: `File` ∈ the new-shape set; every `topic-NN.mdx` referenced by ≥1 row; for every checklist ID ≥1 coverage row names the exact `topic-NN.mdx` its `### Topic list` row assigns it to | Whether `Section` names a heading that genuinely covers the sub-topic; whether the cited source is apt |
| Reading-minutes sum across `index.mdx` + every `topic-*.mdx` + `unit-assessment.mdx` (+ `unit-teacher-notes.mdx`) ∈ the re-baselined `**Depth budget**` band | Whether the prose is padded |
| Figure marker ↔ manifest consistency + visual density (`check:figures`) - every topic **≥ 2** carriers; **≥ 1 concept-map / flowchart / timeline per unit**; every rendered row has a valid archetype `Kind`; well-formed unique `fig-U<n>-<seq>` IDs; non-empty prompt + alt; carrier set == manifest set both ways; each row's `Topic` == the carrier file's `topic_label` | Whether each figure prompt would produce a useful teaching aid; whether the alt text is a good description; whether the chosen archetype is the right one for the idea |
| Answer prose (`answer key` / `marking scheme` / `correct answer`) appears **only** below the `## Answers and marking guidance` line in `unit-assessment.mdx` / `course-review.mdx`; front-matter answer-key keys nowhere | Whether the model answers and rubrics are correct and sufficient |

## Unit structure standard (Spec 008 - per-topic layout)

> **Opt-in, additive.** A unit is on this standard **only** when *both* signals are present:
> a `### Topic list` table in its `content-spec.md` `## Unit N` subsection **and**
> `topic-*.mdx` files in its `docs/` folder. Exactly one signal present (or a row-count
> mismatch) is a **loud depth-gate failure**, never a silent fallback. Legacy five-file units
> that have neither signal are **unchanged and not required to migrate** - they keep the
> `## Unit depth standard` (Spec 007) rules above.
>
> **Keep this section in sync with
> `.claude/skills/author-unit/references/structure-standard.md`** - authoring aid vs. human
> reference; change one, change the other in the same branch, and bump `version`.

### The nested model

```
docs/semester-N/<course>/unit-NN/
├── index.mdx                 # unit opening - orientation only, no exposition body
├── topic-01.mdx … topic-NN.mdx   # one nine-part learning cycle each
├── unit-assessment.mdx       # chapter summary + 10/10/5 bank + bounded answers section
└── unit-teacher-notes.mdx    # OPTIONAL - teaching strategies + practical work, no assessment items
docs/semester-N/<course>/course-review.mdx   # OPTIONAL course-level end matter
```

**`index.mdx` (unit opening)** - required `##` sections: `## Unit learning outcomes`;
`## Prerequisite knowledge`; `## In this unit` (an ordered list, **one item per topic file**,
each linking `./topic-NN`); `## How to use this unit`. Keeps `<TranslationStatusBadge>`; **no**
`<PrintHandout />`, **no** exposition body. The Spec 007 `## Common misconceptions` /
`## Further reading` requirement does **not** apply to a new-shape `index.mdx` - it moves into
each topic file.

### The nine-part topic cycle - canonical `##` headings, checked for presence AND order

| # | Canonical heading | Gate minimum |
|---|---|---|
| 1 | `## A real classroom situation` | - (a FIGURE marker usually sits here) |
| 2 | `## Explanation` | - (this topic's misconceptions are named and corrected here) |
| 3 | `## Activity: <name>` | - (`## Activity:` matched as a prefix; the author names the activity) |
| 4 | `## Check your understanding` | ≥ **3** top-level numbered items |
| 5 | `## Summary` | - |
| 6 | `## Self-assessment checklist` | ≥ **3** `- [ ]` items |
| 7 | `## Try this at your practicum school` | - |
| 8 | `## Summative task` | mini-rubric; human gate checks ≥ 1 Analyze-or-higher demand |
| 9 | `## Further reading` | ≥ **1** citation or link line |

Other `##`/`###` headings MAY appear *between* the nine (e.g. `###` sub-headings under
`## Explanation`); the nine themselves MUST be monotonically ordered. The gate failure names
the first heading missing or out of place **and** the topic file. Full contract:
`specs/008-rich-unit-pedagogy/contracts/topic-cycle.md`.

### Topic-file front matter

The unit schema **plus** `topic_no` (integer ≥ 1, **==** the filename ordinal) and
`topic_label` (non-empty string, e.g. `"1.1"`) - required in practice on `topic-*.mdx`,
enforced by `validate-content.mjs` (JSON Schema cannot see the filename). `clo_refs` = the
subset of the unit's SLO refs this topic serves. **No `sidebar_position`.**

### File naming

- `topic-NN.mdx` - zero-padded single ordinal, contiguous from `01` (not `topic-1-1.mdx`;
  a two-part name re-introduces the `topic-1-10 < topic-1-2` sort bug and duplicates the
  folder's unit number). The human "Topic 1.1" label comes from `title` / `topic_label`.
- `unit-assessment.mdx`, `unit-teacher-notes.mdx` - the `unit-` prefix sorts them after every
  `topic-*.mdx`.
- `course-review.mdx` - course-level, sibling of `course-overview.mdx`.

### The one sanctioned `sidebar_position`

`course-review.mdx` MAY carry `sidebar_position: 900` - the **only** sanctioned
`sidebar_position` anywhere in content - so it sorts after the last `unit-NN`. Mirror the key
in the UR i18n copy. No `topic-*.mdx`, `index.mdx`, `unit-assessment.mdx` or
`unit-teacher-notes.mdx` may set `sidebar_position` (natural filename sort is relied on).

### Half-migration is blocked

`validate-content.mjs` rejects any legacy pooled file (`activities.mdx` / `formative.mdx` /
`summative.mdx` / `teacher-notes.mdx`) in a folder that also contains `topic-*.mdx`. Rename
`teacher-notes.mdx` → `unit-teacher-notes.mdx`; fold the other three into the topic cycles.

## Answers and marking guidance policy (Spec 008)

Self-study answer material (answer keys, model answers, mark schemes, analytic rubrics) is
permitted in **published content** - but only inside one tightly-bounded section, so the
`check-no-answer-keys.mjs` safety gate stays meaningful everywhere else.

**The bounded-block rule (verbatim):**

1. **One canonical heading**, case-sensitive, exact, no trailing text, after `.trimEnd()`:
   `## Answers and marking guidance`. `## Answers and marking guidance (teachers)` does **not**
   open the exception (and would then trip the gate on its own answer prose).
2. **Two file types only**: files whose path matches
   `/(?:^|\/)(unit-assessment|course-review)\.mdx$/`. Nowhere else.
3. **The file's final `##` section**: if any `## ` heading follows the canonical heading, the
   gate fails.
4. **At most one** such heading per file; two → failure.
5. Inside the block: **prose** answer keys / model answers / mark schemes / rubrics only. The
   four front-matter keys (`answer_key` / `answers` / `marking_scheme` / `rubric_answers`)
   remain forbidden **everywhere**, including inside the block (schema + gate).

**How `scripts/check-no-answer-keys.mjs` implements it** (so authors do not trip it): patterns
split into `FRONT_MATTER_PATTERNS` (the 4 key regexes) and `PROSE_PATTERNS` (`answer key`,
`marking scheme`, `correct answer`). A non-whitelisted file is scanned whole with all 7. A
whitelisted file: locate the canonical heading - `> 1` → error; `0` → whole-file scan; exactly
`1` at line *k* → error if any `^##\s` appears after *k*, else scan `[0, k)` with all 7 and
`[k, EOF)` with the front-matter patterns only. For `build/` HTML, only the prose patterns are
suppressed, and only for routes whose last path segment before `index.html` is
`unit-assessment` / `course-review` (and their `/ur/` mirrors).

This is a bounded, reversible carve-out (Constitution Art. V.2, amended v2.6.0). It is
**distinct** from the RLS-protected Spec 003 LMS quiz/answer-key store, which stays
backend-only and `verified_teacher`-gated.

## Concept graph (v4.0)

Every unit authored at v4.0 or later carries `specs/content/<course>/concepts/unit-NN.md`, the
fourth governance table. Enforced by `check:concept-graph`; the full contract is
`specs/016-concept-graph-v4/contracts/concept-graph.md`.

| Column | Rule |
|---|---|
| `Concept ID` | `CON:<COURSE>-<unit>-<n>`, unique in the unit, stable once assigned |
| `Label EN` | A short noun phrase naming the thing to be understood. Not a sentence |
| `Label UR` | The same in Urdu, from `terminology.csv` where the term is banked; authored labels are listed at the foot of the file for G5 review |
| `Prerequisites` | Comma-separated concept IDs, from any unit or course, or `-` |
| `Topic` | The `### Topic list` label the concept belongs to |
| `SLO refs` | As in the unit's front-matter `clo_refs` |
| `Assessment item IDs` | Derived IDs, or `-` |

**Granularity.** One concept is one thing a learner can be said to understand or not. The two
proving units landed at 15 and 17 concepts for 14 sub-topics, so roughly one per sub-topic with a
few splits where a sub-topic carries two genuinely separable ideas. A unit of 40 concepts is too
fine to maintain; a unit of 5 says nothing useful about order.

**Assessment item IDs are derived, never authored.** `unit-assessment.mdx` already numbers its
items beneath three named headings, so `MCQ-01 … MCQ-10`, `RRQ-01 … RRQ-10` and `ERQ-01 … ERQ-05`
read straight off the page. Nothing is added to prose, which is what keeps the parity gate and every
unit's `translation_status` untouched.

**Prerequisites may cross units and courses** (v4.7; they were within-unit only at v4.0). A
prerequisite must exist in some unit's concept table, must not sit in a later unit of the same
course, and must not close a cycle anywhere in the corpus. Add an edge only where the learner really
needs the earlier idea; "it was mentioned before" is not a prerequisite.

## Figure markers and manifests (Spec 008 authoring, Spec 009 rendering)

A teaching figure is **authored** as an inline MDX comment (Spec 008) and later **rendered** as
a committed image (Spec 009). The comment marks the spot and carries the generation prompt +
alt text; once the image exists, the comment is replaced by a `<Figure>` element and the
manifest row moves through `prompt-only → generated → placed`.

### Authoring - the marker (Spec 008)

Inside a `topic-*.mdx`, usually in `## A real classroom situation` or `## Explanation`:

```
{/* FIGURE[fig-U<unitNo>-<seq>]: <generation prompt>; alt: <alt text> */}
```

Extraction regex:
`/\{\/\*\s*FIGURE\[(fig-U\d+-\d+)\]:\s*([\s\S]+?);\s*alt:\s*([\s\S]+?)\s*\*\/\}/g`

- **`<id>`** matches `^fig-U\d+-\d+$`; the `U<n>` group **==** the unit-folder number; `<seq>`
  is a **unit-scoped** integer, unique within the unit (not per topic).
- **`<prompt>`** ≥ 10 non-space chars - subject; style ("clean flat vector, labelled, high
  contrast, no colour-only meaning"); aspect.
- **`<alt>`** non-empty - the accessible description that becomes the image `alt` (Art. III.8).
- **At least two figures per `topic-*.mdx`, and at least one `concept-map` / `flowchart` /
  `timeline` per unit** (Constitution Art. III.10). Plan two to three per topic; name the
  archetype for each in the content-spec `**Figure plan**`.

### Rendering - the `<Figure>` end-state (Spec 009)

When a figure is rendered, its comment marker is **replaced** at the same position by:

```mdx
<Figure id="fig-U1-1" src="/img/figures/efmp-302/unit-01/fig-U1-1.svg" alt="<the marker's alt, verbatim>" />
```

- `id` == the marker id / manifest `Figure ID`; `alt` == the marker's alt text verbatim;
  `src` == the manifest `Src` (root-absolute `/img/figures/<course-lowercase>/unit-NN/<figId>.<ext>`).
- `<Figure>` renders `<figure><img loading="lazy" decoding="async" …></figure>` - lazy, print-safe
  (`break-inside: avoid`), light/dark-aware. Registered globally in `src/theme/MDXComponents.tsx`.
- A **carrier** for figure `X` is a `{/* FIGURE[X] */}` comment **or** a `<Figure id="X" />`. The
  invariants below count carriers of either form.

**Archetypes (the `Kind` column, Spec 012).** Six values. The first five are **schematics** -
hand-authored as a self-contained SVG (`<title>` + `role="img"`, system-font stack, a
`@media (prefers-color-scheme: dark)` block, meaning by shape+label never colour, ≤ 20 KB):
`table` (comparison / matrix), `concept-map` (node-and-arrow web), `flowchart` (decision /
process flow), `timeline` (ordered sequence along time), `diagram` (any other schematic -
triangle, Venn, quadrant). The sixth, `illustration`, is a pictorial scene. Claude prepares its
prompt, alt text and `prompt-only` manifest handoff; Codex generates or edits it with its built-in
image-generation tool, inspects it and optimises it to WebP ≤ 150 KB with longest edge ≤ 1600 px.
Only `concept-map` /
`flowchart` / `timeline` satisfy the per-unit schematic rule.

**Bilingual.** A placed `diagram` also has `<figId>.ur.svg` with the labels translated; the UR
`topic-*.mdx` `<Figure src>` points at it. A placed `illustration` reuses the one `.webp` with a
translated `alt`. Enforced when the EN `index.mdx` is `translation_status: reviewed`;
written-and-wired but not gate-blocked while `draft`.

**`<desc>` and `alt` are one string, per locale (v4.6).** A schematic's `<desc>` MUST equal the
`alt` on the `<Figure>` that carries it, in that locale: `fig-U1-1.svg`'s `<desc>` equals the EN
page alt, `fig-U1-1.ur.svg`'s equals the UR page alt.

This is a provenance rule, not an accessibility one. `<Figure>` renders an `<img>`, and an SVG
behind an `<img>` never exposes its internal `<title>` / `<desc>` to assistive technology - the
`alt` attribute is the whole accessible name. So a corrected alt and a stale `<desc>` present no
defect to a reader and no failure to a gate (`check:figures` asserts only that `<desc>` is
non-empty), which is exactly why the drift survives review: EFMP-302 Unit 1 carried a ruled-wrong
`کے خلاف` calque inside `fig-U1-1.ur.svg` for three weeks after G5 had removed it from the page.

Two consequences for an author. Correcting an alt is **two** edits, the page and the asset, in
both locales. And the alt is the authority when they disagree: it is the string that was reviewed
at G3/G5 and the string a reader actually hears, so sync the `<desc>` to it rather than the other
way round. Re-derive the dark variants afterwards (`npm run figures:variants`); they are generated
from the light source and carry the same `<desc>`.

**Bilingual, part two: the layout is mirrored, not only the labels (v4.1).** A `.ur.svg` whose
labels are translated but whose geometry is untouched still reads left to right, and an Urdu
reader reads right to left. That is not a polish issue: a timeline drawn left to right tells them
the last stage happened first, and a table whose row-label column sits leftmost contradicts the
HTML table beside it on the same page, which mirrors correctly for free.

So a `.ur.svg` mirrors its **horizontal** layout: x coordinates reflect about the viewBox centre,
`text-anchor` `start` and `end` swap (an absent attribute means `start`, so it becomes `end`),
arrowheads follow their reversed path, and a `translate()` carries its x across too. Vertical
order is unchanged, because RTL does not invert top and bottom. Glyphs are never mirrored: the
coordinates are rewritten rather than a `scale(-1,1)` transform applied, which would produce
back-to-front Urdu.

Run `node scripts/mirror-figure-rtl.mjs <file>.ur.svg` rather than hand-editing; it is idempotent
only in the sense that running it twice returns the original, so mirror once from the English
geometry. Any `<desc>` or `alt` describing direction must be updated with it - several said
"بائیں سے دائیں" while the figure now reads the other way.

*Why this broke the freeze.* v4.0 was meant to be the last revision before the standard froze
until 50 units. This rule was added at 2 units, on 2026-09-14, because the exposure was 17 files
and growing: the same gap at 50 units is several hundred figures, each one already translated and
signed off. A defect that gets more expensive to fix the longer the freeze holds is the case the
freeze should yield to. Found by the advisory G5 agent review of EFMP-301 Unit 1 (finding F-24),
which is also the first evidence the freeze was holding a known defect in place.

### Manifest (v2)

`specs/content/<course>/figures/unit-NN.md`, one table:

```
| Figure ID | Topic | Kind | Prompt | Alt text | Src | Status |
```

- `Kind ∈ {table, concept-map, flowchart, timeline, diagram, illustration}` (Spec 012 widened
  this from the Spec 009 pair; the column name and 7-col header are unchanged). A `prompt-only`
  row MAY leave `Kind` blank or carry its **planned** archetype; a `generated` / `placed` row
  MUST carry a valid archetype. `Src` is the `/img/…` path, **blank iff `Status: prompt-only`**.
- `Status`: `prompt-only` (comment only, no asset) → `generated` (asset exists, still a comment)
  → `placed` (comment replaced by `<Figure>`, asset committed).
- Carrier-id set **==** manifest-id set both ways; each row's `Topic` **==** the carrier file's
  `topic_label`; **≥ 2 carriers per topic**; **≥ 1 `concept-map` / `flowchart` / `timeline`
  per unit** once any row is classified. Parser is column-aware (a 5-column Spec 008 manifest
  still parses).
- Full contract: `specs/009-figure-rendering/contracts/figure-manifest-v2.md` (supersedes the
  Spec 008 `figures-manifest.md`).

### Gate + tooling

- `npm run check:figures` (`scripts/check-figures.mjs`) - CI step in the `build` job. Legacy
  five-file units and non-topic pages are skipped. The ≥ 2 carriers/topic rule applies to every
  new-shape unit; the schematic-per-unit and archetype-validity rules apply once any manifest
  row carries a `Kind`. The Spec 009 rendering checks (carrier is a `<Figure>`; `Src` file
  exists; UR `<Figure>` + `.ur.svg`) apply from `generated`/`placed`.
- `npm run optimize:figure -- [--svg] <in> <out>` (`scripts/optimize-figure.mjs`) - offline
  raster resize + WebP encode, or SVG whitespace strip; hard-fails over budget.
- The `generate-figures` skill (`.claude/skills/generate-figures/`) runs the render loop.
