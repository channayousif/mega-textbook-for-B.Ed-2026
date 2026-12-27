# EFMP-303 Unit 4, G5 Urdu review: findings

**Disposition: revise.** The Urdu is complete and faithful in its numbers, options and answer key, but
six blocking findings remain. Most concern how the unit names its central terms, and one is a register
problem across the whole unit. This is advisory evidence only: G5 stays open and unsigned.

- Reviewer: `agent:g5-reviewer`, run `crew-20261227T170558Z-efmp-303-u04-g5-attempt2`, model `LongCat`.
  This session did not translate the unit.
- Translator provenance: `commit:e343e18cd9277cef0fba59473415f300fa7d6c41`.
- Locators are `file:line`. English and Urdu topic, assessment and teacher-notes files share line
  numbers; the Urdu index is longer because it carries a `key_terms` block, so only that file has its
  own line numbers.
- "Repair" is a request to a separate translator, not an edit made here.

## Blocking

**T1. The six defined terms are visible in English only.** `topic-01.mdx:36`, `:38`, `:60`;
`topic-02.mdx:36`, `:48`, `:60`

`<Glossary term="..." />` has no Urdu child, so the live page reads `Monitoring سے مراد ...`,
`Evaluation زیادہ گہری جانچ ہے`, and the same for Tool, Financial constraint, Political instability
and Bureaucracy. The Urdu explanation exists only in the hover title; the defining sentence never
names the term in Urdu. Repair, following the model unit EFMP-301 `topic-01.mdx:40`:
`<Glossary term="Monitoring">نگرانی (monitoring)</Glossary> سے مراد ...`, and the same for the
other five.

**T2. One word, `جانچ`, covers both sides of the distinction the unit teaches.**
`topic-01.mdx:38`, `:74`; `unit-assessment.mdx:146`

The English calls evaluation a judgement. The Urdu calls it `زیادہ گہری جانچ` and `وقفوں پر جانچ`,
and the answer to MCQ 10 writes `جانچ، یعنی نگرانی` (checking, that is monitoring). Style guide v4.7
reserves `جانچ` for an ordinary check and uses `تشخیص` for assessment; the unit already uses
`پرکھنا` for evaluation in its summary (`topic-01.mdx:96`). Repair: use `پرکھ`/`پرکھنا` for
evaluation everywhere, and keep `جانچ` for a check.

**T3. `نتائج` stands for outcomes, findings and results.** `topic-01.mdx:36`, `:38`, `:52`, `:54`;
`unit-assessment.mdx:113`; `fig-U4-1.ur.svg`

The English separates outputs, outcomes and findings, and teaches a fifth stage, "use the findings".
In Urdu, evaluation "looks at `نتائج`" (outcomes) and stage 5 is "use the `نتائج`" (findings), so the
stage can be read as "use the outcomes". Outputs is `فوری حاصل`, which is not everyday Urdu. Repair:
give each its own label with the English at first use, for example `حاصل ہونے والی باتیں (findings)`,
`نتائج (outcomes)`, `فوری نتائج (outputs)`. None of the three is in the terminology bank, so the owner
should confirm the final choice.

**S1. Two sentences change meaning.**

- `topic-01.mdx:68`. The English says budget reports "are essential for detecting whether funds are
  reaching schools". The Urdu, `ان سے معلوم کرنا ضروری ہے کہ ...`, says that finding out is necessary,
  which moves "essential" from the reports to the act of finding out. Repair:
  `یہ جاننے کے لیے یہ رپورٹیں بہت ضروری ہیں کہ ...`.
- `topic-02.mdx:68`. The English says "A school **may** have three teachers when it needs six". The
  Urdu, `ایک اسکول میں چھ اساتذہ کی ضرورت کے مقابلے میں تین ہوں، جبکہ ...`, drops "may" and leaves
  an unfinished clause. Repair: `ہو سکتا ہے کہ ایک اسکول میں چھ اساتذہ کی ضرورت ہو مگر تین ہوں، جبکہ ...`.

**R1. The unit is still in the older academic register** (style guide v4.7, D-2026-0119). It was
translated in October 2026, before the ruling.

- The English term is missing at first use for indicator, stakeholder, leakage, input, output,
  outcome and impact. Only `(M&E)` appears in brackets: `topic-01.mdx:36`, `:38`, `:70`;
  `topic-02.mdx:42`.
- Literal or literary wording: `سراغ رکھنا` for "track" (`topic-01.mdx:74`, `unit-assessment.mdx:47`
  and ten more), `حسبِ ارادہ` (`index.mdx:29`, `topic-01.mdx:38`), `عدم اجرا` and `انسانی وسیلہ`
  (`topic-02.mdx:72`), `کارفرما` (`topic-02.mdx:115`), `متداخل` (`topic-02.mdx:28`). `نظر رکھنا`
  would do for "track".
- Oblique case ending: `جائزہ کے` occurs 15 times and `جائزہ کی` twice, where the oblique `جائزے`
  is required (`جائزے کے`, `جائزے کی`). The same pages write `جائزے کے بغیر`, so the unit is
  inconsistent. `جائزہ کا` and `جائزہ میں` are grammatical and need no change. The figures repeat
  the vocabulary (`fig-U4-1.ur.svg`, `fig-U4-2.ur.svg`).

**R2. The self-assessment checklists use the masculine only.** `topic-01.mdx:100-102`,
`topic-02.mdx:109-111`

All six lines say `سکتا ہوں`. The style guide names this exact case and allows the slash form for an
"I can" checklist line. Repair: `سکتا/سکتی ہوں`.

## Uncertain

**G3 dependency.** The owner desk sign-off `20261227T142212Z-g3-desk-205f9ef2.json` covers the
current English inputs, but it carries no `author_run_id` and no detached signature, so
`review-evidence.mjs validate` rejects it and the automatic G5 binding cannot use it. The human path
still applies. The owner needs to decide how agent G5 reports bind to a desk sign-off.

**NEP 2009 chapter claim.** `topic-01.mdx:126` says Chapter 9 of the National Education Policy 2009
discusses monitoring and evaluation, and `topic-02.mdx:135` points to a section on implementation
challenges and resource constraints. `sources/unit-04.md` declares that source for title-and-catalogue
support only. The bound UNESCO URL could not be fetched from this host on 2026-12-27: `curl -sSI`
ended with `Connection reset by peer`. A repository copy of the same 73-page PDF in the licence track
does have Chapter 9, "Implementation Framework" (printed page 53), with paragraphs 144, 148 and
150-156 discussing monitoring, feedback and review. That copy is outside this review's input manifest,
so the binding stays unverified rather than failed.

## Advisory

- **Not a blind solve.** The assessment file was printed whole, so the answer key was on screen with
  the questions. The ten MCQ answers were checked against the topic text and agree with the Urdu and
  English keys, and the option order matches in both languages: 1 ب, 2 ب, 3 ب, 4 ب, 5 ب, 6 ب, 7 ج,
  8 ب, 9 ج, 10 ب.
- **Small assessment shifts.** RRQ 7 asks the learner to "explain" a consequence; `بیان کریں` asks
  only to state it, and the model answer drops "must" (`unit-assessment.mdx:109`, `:162`). The ERQ
  instruction adds `عموماً` ("usually") to the word range (`unit-assessment.mdx:119`).
- **Several names for one thing.** Head teacher: `ہیڈ ٹیچر`, `صدر معلم`, `سربراہ`. District education
  officer: `ضلعی افسرِ تعلیم`, `ضلعی تعلیمی افسر`. Kits: `کٹیں` in the text, `کٹس` in the alt text
  (`topic-02.mdx:24`).
- **Headings.** "A real classroom situation" is `جماعت کی ایک حقیقی صورتحال` in Topic 4.1 and
  `جماعت کا ایک منظرنامہ` in Topic 4.2, which drops "real".
- **fig-U4-4.** The circle outline runs through the heading `مالی`, and
  `رقم کی کمی کمزور کرتی ہے` ("a shortage of money weakens") has no object. The first is a placement
  fault that `measure-figure-text` does not test for; the label is still readable.
- **Platform, not the translator.** The Urdu assessment headings read `کثیرالانتخاب سوالات`,
  `محدود جواب کے سوالات` and `تفصیلی جواب کے سوالات`, without the `(MCQs)`, `(RRQs)` and `(ERQs)`
  markers that `src/rehype/assessment-cards.mjs` matches, and the rendered page shows no self-check
  card at the MCQs. The questions and options themselves render correctly.
- **Ranges.** `80-120` in Urdu prose displays as `120-80` when read left to right; `80 سے 120`
  avoids the ambiguity. Full stops jump sides where Urdu follows an English citation.
- **Carried over from English.** RRQ 1 asks for examples its marks do not reward; RRQ 4 asks for two
  tools but allows three marks; eight of ten MCQ answers are `ب`; Khan (2018) stays in the reading
  list although the content spec could not resolve it.

## Assessment check

The ten Urdu MCQs were answered independently of the key as far as the file layout allowed, and
compared with the English. Their meaning, options, marks and cognitive demand match. The ten RRQs and
five ERQs match in task, Bloom level, marks and rubric bands apart from the shifts above. The MCQ
key uses `جانچ` in its explanation, which is T2 reaching the answer key.

## What was checked

| Criterion | Result | Basis |
|---|---|---|
| authority | pass | Outcomes 4-1 and 4-2 and the approved content spec apply unchanged; the English and Urdu both teach them |
| sources | unverified | Citations are carried over accurately; the NEP 2009 text could not be fetched |
| coverage | pass | U4-01 to U4-06 are all taught and assessed in Urdu |
| completeness | pass | All five files compared passage by passage; no omitted passage or stub |
| assessment | fail | T2 reaches the answer key |
| semantics | fail | S1, T2, T3 |
| terminology | fail | T1, T2, T3 |
| register | fail | R1, R2 |
| accessibility | pass | Alt text matches each figure; no clipping at 360px or A4 print width |
| rtl | pass | Nastaliq shapes correctly, `dir="rtl"` on every page, wide figures scroll at 360px |

`render-inspect` against the production build at deployed SHA
`a87c4d9c65aade4c88c0fba7783f82e2fb6cda05` reported 0 defects; the unit diff against HEAD was
empty. Both `measure-figure-text` font runs exited 0. All 14 content gates passed. "Print" here
means A4-width print emulation, not a printed PDF. The dark figure variants were measured but not
looked at.
