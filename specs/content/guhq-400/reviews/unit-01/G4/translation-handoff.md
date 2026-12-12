# GUHQ-400 Unit 1: Urdu translation handoff (G4)

- Translator: claude_crew, crew job `guhq-400-u01-translate`, 2026-12-12.
- English baseline: `27cae5f52` (the last commit touching `docs/semester-4/guhq-400/unit-01/`; verified with `git diff 27cae5f52 HEAD -- docs/semester-4/guhq-400/unit-01/ static/img/figures/guhq-400/unit-01/`, empty). The English unit files and the twelve English schematic SVGs are unchanged from it.
- Complete mirror: `index.mdx`, `topic-01.mdx` to `topic-06.mdx`, `unit-assessment.mdx` under `i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-01/`, resolved through `resolveUnit()`. There is no teacher-notes file in English, so none in Urdu.
- Twelve schematic sources: `static/img/figures/guhq-400/unit-01/fig-U1-{1..12}.ur.svg`, with generated `.ur.dark.svg` twins. Layout and coordinates mirrored for RTL with `scripts/mirror-figure-rtl.mjs`; Urdu labels use the Nastaliq-first font stack; the wordmark keeps a Latin face. Each `.ur.svg` `<desc>` equals its Urdu carrier `alt`. Text geometry measured clean with `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/guhq-400/unit-01/*.ur.svg` and again with `--ci-fonts`.
- `translation_status` remains `draft` throughout. G3 is open; G5 has not happened. No certification, publication action or done mark is recorded.

## Terminology working set

The Urdu `index.mdx` `key_terms` lists exactly the banked terms the unit uses, so `check:pipeline-gate` is clean under the temporary `reviewed` flip:

- `Assessment` -> `تشخیص`
- `Summative Assessment` -> `مجموعی جائزہ`
- `Rubric` -> `معیارِ جانچ`
- `Self-Assessment` -> `خود جائزہ`

## Proposed terms for the owner and G5

The content-spec key terms are not in `specs/content/terminology.csv`. They are used consistently in the mirror and are proposed here for the owner; they are not banked by this job and are deliberately absent from `key_terms`.

| English | Urdu used | Where |
|---|---|---|
| present tense (mudari') | مضارع (muḍāriʿ) | whole unit |
| past-perfect | ماضی (māḍī) | whole unit |
| command | امر (amr) | whole unit |
| prohibition (nahy) | نہی (nahy) | Topic 1.3, assessment |
| condition | شرط (sharṭ) | Topic 1.4 |
| answer of the condition | جواب الشرط (jawāb al-sharṭ) | Topic 1.4 |
| conditional sentence | شرطیہ جملہ | Topic 1.4 |
| interpreted verbal noun (masdar mu'awwal) | مصدر مؤول | Topic 1.4 |
| lam of purpose | لام التعلیل | Topic 1.5 |
| lam of denial | لام الجحود | Topic 1.5 |
| imperative lam | لام الامر | Topic 1.5 |
| assertive lam | لام التاكید | Topic 1.5 |
| cause fa' | فاء السببیہ | Topic 1.5 |
| passive (majhul) | مجہول (majḥūl) | Topic 1.6 |
| deputy subject | نائب فاعل | Topic 1.6 |
| object (maf'ul bih) | مفعول | Topic 1.6 |
| attached pronoun | ضمیرِ متصل | Topics 1.1, 1.6 |
| detached pronoun | ضمیرِ منفصل | Topic 1.1 |
| verb mood | وجہ (مرفوع، منصوب، مجزوم) | Topics 1.1, 1.5 |
| non-human plural | غیر عاقل جمع | Topic 1.2 |

The concept labels in `specs/content/guhq-400/concepts/unit-01.md` carry the same Urdu forms (مضارع، نہی، شرطیہ جملہ، مصدر مؤول، لام الجحود اور لام التعلیل، مفعول اور متصل ضمیر، مجہول). `فعل کی وجہیں` (verb moods) is the concept label's own wording; the mirror uses `وجہ` for the category and the Arabic mood names for the three values.

## Validation

- Baseline: all content gates passed on the untouched checkout, identical to `origin/main`.
- SVG text geometry: `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/guhq-400/unit-01/*.ur.svg` and the same command with `--ci-fonts` both passed with exit code 0 across all twelve `.ur.svg` files.
- Dark variants: `npm run figures:variants` generated the twelve `.ur.dark.svg` twins; `npm run figures:variants:check` passed clean.
- Temporary conditional check: both `index.mdx` files were flipped to `reviewed`; `npm run check:content` reported only the two expected open `G4 ur-translation` and `G5 ur-review` tracker rows for this unit and zero parity, figure, terminology, em-dash or answer-key findings. Both files were reverted to `draft` and verified.
- Final draft check: `npm run build:content-status && npm run check:content` passed all 14 content gates.
- MCQ self-check: the Urdu key answered from the Urdu alone is ب، ج، ج، ب، د، الف، ج، الف، د، ج, matching the English B, C, C, B, D, A, C, A, D, C.

## Not done here

- Rendered-page inspection (`scripts/render-inspect.mjs`) was not run: the crew brief forbids a local build or dev server for this job, and the production base does not carry these changes. G5 should inspect the rendered Urdu at 1280x900, 360x780 and A4 print.
- No English content, figure prompt, alt text or manifest row was changed.

## Next owner

Independent G5 reviewer: compare passage-level meaning against the English baseline `27cae5f52`, solve the Urdu assessment independently, check every rendered verse meaning and the religious-content check, and verify the rendered bundle.
