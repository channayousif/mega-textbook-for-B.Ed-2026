# G5 Urdu Review Summary - EFMP-305 Unit 3

- **Disposition:** `revise`
- **Report JSON:** `specs/content/efmp-305/reviews/unit-03/G5/crew-efmp-305-u03-review_ur.json`
- **Reviewer:** `agent:agy2-crew` (`Antigravity (Gemini Hydrogen Medium)`, run `8483deb9-6812-44ee-a6ce-ea482923d69d`)
- **Translator provenance:** `commit:2ae0681460063f11b34e7694b551d6d61cefa60b`
- **G3 reference:** `specs/content/efmp-305/reviews/unit-03/G3/crew-efmp-305-u03-review_en-r1.json` (all 6 EN file SHA-256 digests match; overall manifest is stale against current repo-wide governance/validator files)
- **Rendered input identity:** `https://textbook.com.pk` at deployed SHA `a87c4d9c65aade4c88c0fba7783f82e2fb6cda05` (`git diff` against `HEAD` empty for EN, UR, and Unit 3 figures)

## Deterministic and Render Checks

- `validate:content`, `check:depth-gate`, `check:figures`, `check:no-em-dash`, `check:no-answer-keys`, `check:docs-sync`, and `npm run check:content` (14 gates) all exited 0.
- `render-inspect.mjs EFMP-305 3 --locale ur --base https://textbook.com.pk --no-pdf` exited 0 with 0 defects across desktop (`1280x900`), narrow (`360x780`), A4 print (`794px`), and all 12 `.ur.svg`/`.ur.dark.svg` geometry checks.

## Criteria Outcomes

- **Pass:** `authority`, `sources`, `coverage`, `rtl`, `accessibility`
- **Fail:** `completeness`, `semantics`, `terminology`, `register`, `assessment`

## Blocking Findings Requiring Repair

1. **Assessment negation reversal (`unit-assessment.mdx` ERQ 2):** EN `"it is simply not realistic"` translated as `"یہ بے حقیقت نہیں"` ("it is not unrealistic").
2. **Numeric and day-of-week errors:** `32` pupils (`51 - 19`) mistranslated as `بیالیس` (`42`) in `topic-01.mdx` and `unit-assessment.mdx` ERQ 1 Band 4 rubric; `51` spelled `اکیاس` instead of `اکیاون`; `"Monday"` mistranslated as `اتوار` (Sunday) in `topic-03.mdx` and `unit-assessment.mdx`; `topic-02.mdx` Practicum reverses `"less material than planned"` to `"منصوبہ سے زیادہ مواد پڑھایا"`.
3. **Omissions and semantic distortions:** `index.mdx` omits `"and adapted assessment"` and garbles `"the school should adapt to the child"`; `topic-01.mdx` omits `"girls'"` in `"government girls' school"`, reverses `"The science is not beyond her; the paragraph is"`, and mistranslates `"question asked"` (`پچھلے سوال`) and `"fidgets"` (`چھینتی`); `unit-assessment.mdx` MCQ 9 drops `"text"`.
4. **Corrupted characters and typos:** Non-Urdu Unicode characters (`ٻ`, `ڒ`, `ښ`, `۬`, `ځ`, `U+FFFD`) and mixed/garbled tokens (`مmatched`, `slogans`, `Procedure`, `بات ہےے`, `نتیہ`, `جوائز`, `انگوفھا`, `ہسیہ`) appear across all six UR files and figure alt texts.
5. **Terminology and prose-vs-SVG drift:** `index.mdx` uses `تعلیمی نتائج` instead of `terminology.csv` `نتیجہ ہائے تعلم`; prose uses `پھوٹو نتھیس`, `سانا`, `کنزت`, `فکر تقسیم شیئر`, `جیگ سو`, `نمبر والے سر اکٹھے`, `جوڑے جانچیں` while the Urdu SVGs use `ضیائی تالیف`, `ثنا`, `کائنات`, `سوچیں، جوڑا بنائیں، بتائیں`, `جگ سا`, `نمبر والے سر ملائیں`, `جوڑوں میں جانچ`.
6. **Register (`style-guide.md` v4.7):** Technical terms lack English in brackets on first use, and prose relies on literal word-for-word translation with broken gender/number agreement instead of everyday Urdu.
