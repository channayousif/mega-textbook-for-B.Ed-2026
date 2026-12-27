# EFMP-303 Unit 4 G5 Urdu review: findings

**Disposition: revise.** The Urdu is complete, and its numbers, options and answer key match the English. Six blocking
findings remain, mostly about how it names its central terms and its register. This is advisory evidence: G5 stays open and unsigned.

- Reviewer: `agent:g5-reviewer`, run `claude-session-7a9d6682-6c2e-4209-9c7d-dc90812de813`, model `claude-opus-5-6`. First G5 cycle for this unit.
- Translator provenance: `commit:e343e18cd9277cef0fba59473415f300fa7d6c41`. This session did not translate the unit.
- Locators are `file:line`. English and Urdu topic, assessment and teacher-notes files share line numbers. "Repair" is a suggestion for a separate translator.

## Blocking

**T1. Six defined terms appear in English only.** `topic-01.mdx:36`, `:38`, `:60`; `topic-02.mdx:36`, `:48`, `:60`
- `<Glossary term="..." />` has no Urdu child, so the live page reads `Monitoring سے مراد ...`, `Evaluation زیادہ گہری جانچ ہے`, and the same for Tool, Financial constraint, Political instability and Bureaucracy (`logs/render-probe.txt`, `renders/desktop-topic-01.png`).
- The sentence that defines each term never names it in Urdu. The next sentence switches to `نگرانی` or `جائزہ` without saying they are the same thing.
- Repair, as in the model unit (EFMP-301 `topic-01.mdx:40`): `<Glossary term="Monitoring">نگرانی (monitoring)</Glossary> سے مراد ...`. Do the same for the other five.

**T2. One word, `جانچ`, stands for both sides of the distinction the unit teaches.** `topic-01.mdx:38`, `:74`; `unit-assessment.mdx:146`
- EN calls evaluation a "judgement". The topic calls it `زیادہ گہری جانچ` and `وقفوں پر جانچ`. The answer to MCQ 10 then writes `جانچ، یعنی نگرانی` ("checking (monitoring)").
- Style guide v4.7 reserves `جانچ` for an ordinary check. The unit already has the right word elsewhere: `پرکھنا` (`topic-01.mdx:96`, `unit-assessment.mdx:150`).
- Repair: use `پرکھ` or `پرکھنا` for evaluation everywhere, and keep `جانچ` for checks.

**T3. `نتائج` stands for outcomes, findings and results.** `topic-01.mdx:36`, `:38`, `:40`, `:52`, `:54`, `:64`; `unit-assessment.mdx:113`
- EN separates outputs, outcomes and impact, then teaches a fifth stage, "use the **findings**". In Urdu, evaluation "looks at `نتائج`" (outcomes) and stage 5 is "use the `نتائج`" (findings), so the stage can be read as "use the outcomes". Outputs is `فوری حاصل`, which is not everyday Urdu.
- Repair: give each its own label with the English at first use, for example `حاصل ہونے والی باتیں (findings)`, `نتائج (outcomes)`, `فوری نتائج (outputs)`. The final choice is the owner's, because none of the three is banked.

**S1. Two sentences change meaning.**
- `topic-01.mdx:68`. EN: budget reports "are essential for detecting whether funds are reaching schools". UR: `ان سے معلوم کرنا ضروری ہے کہ ...` says that *finding out* is necessary. Repair: `یہ جاننے کے لیے یہ رپورٹیں بہت ضروری ہیں کہ ...`.
- `topic-02.mdx:68`. EN: "A school **may** have three teachers when it needs six". UR: `ایک اسکول میں ... تین ہوں، جبکہ ...` drops "may" and leaves an unfinished sentence. Repair: `ہو سکتا ہے کہ ایک اسکول میں چھ کی ضرورت ہو مگر تین استاد ہوں، جبکہ ...`.

**R1. The unit is still in the older academic register** (style guide v4.7, D-2026-0119). It was translated in October 2026, before the ruling.
- Besides T1, the English is missing at first use for indicator, stakeholder, leakage, input, output, outcome and impact. Only `(M&E)` appears in brackets.
- Literal or literary wording: `سراغ رکھنا` for "track" (it suggests tracing a clue; ten lines, for example `topic-01.mdx:74`, `unit-assessment.mdx:47`), `حسبِ ارادہ` (`index.mdx:29`, `topic-01.mdx:38`), `عدم اجرا` and `انسانی وسیلہ` (`topic-02.mdx:72`), `کارفرما` (`topic-02.mdx:115`), `متداخل` (`topic-02.mdx:28`). `نظر رکھنا` would do for "track".
- Case ending: `نگرانی اور جائزہ کا / کے / کی / میں` occurs 36 times and should be `جائزے` before a postposition. The same pages write `جائزے کے بغیر`, so the unit is inconsistent. The figures repeat it (`fig-U4-1.ur.svg`, `fig-U4-2.ur.svg`).

**R2. The self-assessment checklists use the masculine only.** `topic-01.mdx:100-102`, `topic-02.mdx:109-111`
- All six lines say `سکتا ہوں`. The style guide names this exact case. Repair: `سکتا/سکتی ہوں`.

## For the owner

- **G3 dependency.** The owner signed G3 today (`20261227T142212Z-g3-desk-205f9ef2.json`) and every English input it binds is unchanged. It is a desk sign-off without a detached signature, so it satisfies the human path but not the validator's automatic G5 path.
- **One source claim is unverified.** `topic-01.mdx:126` says Chapter 9 of the National Education Policy 2009 discusses monitoring and evaluation, and `topic-02.mdx:135` points to a section on implementation challenges. `sources/unit-04.md` claims title-level support only. The bound UNESCO link returned a web page instead of the PDF on 2026-12-27, and a second fetch route failed. The Urdu repeats the English accurately.
- **`جائزہ` does two jobs.** It is this unit's word for evaluation and also names the assessment (`یونٹ کا جائزہ`, `مجموعی جائزہ`; `unit-teacher-notes.mdx:56` sits under a heading that says `تشخیص`). The bank accepts `جامع تشخیص` for summative assessment, and it would be clearer here.
- **Unbanked terms.** The translator's proposals for monitoring, evaluation, tool, financial constraint, political instability and bureaucracy are sound. The eight Urdu labels in `concepts/unit-04.md` match the pages, apart from the case ending in R1.

## Advisory

- **Several names for one thing.** Head teacher: `ہیڈ ٹیچر`, `صدر معلم`, `سربراہ`. District education officer: `ضلعی افسرِ تعلیم`, `ضلعی تعلیمی افسر`. Kits: `کٹیں` in the text, `کٹس` in the alt text (`topic-02.mdx:24`).
- **Headings.** "A real classroom situation" is `جماعت کی ایک حقیقی صورتحال` in Topic 4.1 and `جماعت کا ایک منظرنامہ` in Topic 4.2, which drops "real".
- **Small assessment shifts.** RRQ 7 asks the learner to "explain" a consequence; `بیان کریں` only asks to state it, while the second mark is for explaining (`unit-assessment.mdx:109`). Its model answer drops "must" (`:162`). The ERQ instruction adds `عموماً`, "usually" (`:119`).
- **Carried over from English, already in the G3 report.** RRQ 1 asks for examples its marks do not reward. RRQ 4 asks for two tools but allows three marks, one per tool. Eight of ten MCQ answers are `ب`. Khan (2018) is still in the reading list although the content-spec could not resolve it.
- **fig-U4-4.** The circle outline runs through the heading `مالی`, and `رقم کی کمی کمزور کرتی ہے` ("shortage of money weakens") has no object. The first is a placement fault that `measure-figure-text` does not test for; the label is still readable.
- **Platform, not the translator.** On the assessment page the note says to use the answer check "above" (`اوپر`), but the card appears below it, and each question number sits beside option `الف` instead of the question. The English page also has no in-place slot for the card. The Urdu headings also lack the `(MCQs)`, `(RRQs)`, `(ERQs)` markers that `src/rehype/assessment-cards.mjs` looks for, so add them when the unit is revised.
- **Ranges and reading lists.** `80-120` in Urdu prose displays as `120-80` from left to right, while table cells show `0-3`; `80 سے 120` avoids the question. Full stops jump sides where Urdu follows an English citation.

## Assessment check

My answers to the ten Urdu MCQs: 1 ب, 2 ب, 3 ب, 4 ب, 5 ب, 6 ب, 7 ج, 8 ب, 9 ج, 10 ب. They agree with the Urdu and English keys, and option order is the same in both.
**This was not a blind solve:** the file was printed whole, so the key was on screen with the questions. I checked each answer against the topic text and found no second defensible option.
The ten RRQs and five ERQs match the English in task, Bloom level, marks and rubric bands, apart from the shifts above.

## What was checked

| Criterion | Result | Basis |
|---|---|---|
| authority | pass | Outcomes 4-1 and 4-2 and the approved content-spec apply unchanged; owner-signed G3 matches the current English |
| sources | unverified | Citations are carried over accurately; the NEP 2009 text could not be fetched |
| coverage | pass | U4-01 to U4-06 are all taught and assessed in Urdu |
| completeness | pass | All five files compared passage by passage; no omitted passage or stub |
| assessment | fail | T2 reaches the answer key |
| semantics | fail | S1, T2, T3 |
| terminology | fail | T1, T2, T3 |
| register | fail | R1, R2 |
| accessibility | pass | Alt text matches each figure and its `<desc>`; no clipping in the narrow or print views |
| rtl | pass | Nastaliq shapes correctly; wide figures scroll at 360px; table order runs right to left |

The live pages were the input: the deployed build has no difference from HEAD in this unit. `render-inspect` found 0 defects, both font runs of
`measure-figure-text` exited 0, and all 14 content gates passed. "Print" here means A4-width print emulation, not a printed PDF. The dark figure
variants were measured but not looked at. `logs/render-review.txt` lists which images were opened.
