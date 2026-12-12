# GUHQ-400 Unit 4: Urdu translation handoff (G4)

- Translator: claude_crew, crew job `guhq-400-u04-translate`, 2026-12-13.
- English baseline: `956de91e1` (the commit that authored the English unit and its four placed SVGs). Verified with `git diff 956de91e1 HEAD -- docs/semester-4/guhq-400/unit-04/ static/img/figures/guhq-400/unit-04/`, empty before this job's Urdu files were added. The English unit files are unchanged from it.
- Complete mirror: `index.mdx`, `topic-01.mdx`, `topic-02.mdx`, `unit-assessment.mdx` under `i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-04/`, resolved through `resolveUnit()`. There is no teacher-notes file in English, so none in Urdu.
- Four schematic sources: `static/img/figures/guhq-400/unit-04/fig-U4-{1..4}.ur.svg`, with generated `.ur.dark.svg` twins. Layout and coordinates mirrored for RTL with `scripts/mirror-figure-rtl.mjs`; Urdu labels use the Nastaliq-first font stack; the wordmark keeps a Latin face. Each `.ur.svg` `<desc>` equals its Urdu carrier `alt`. Text geometry measured clean with `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/guhq-400/unit-04/*.ur.svg` and again with `--ci-fonts`.
- `translation_status` remains `draft` throughout. G3 is open; G5 has not happened. No certification, publication action or done mark is recorded.

## Terminology working set

The Urdu `index.mdx` `key_terms` lists exactly the banked terms the unit uses, so `check:pipeline-gate` is clean under the temporary `reviewed` flip:

- `Assessment` -> `تشخیص`
- `Summative Assessment` -> `مجموعی جائزہ`
- `Rubric` -> `معیارِ جانچ`
- `Self-Assessment` -> `خود جائزہ`

## Proposed terms for the owner and G5

The content-spec key terms and the concept labels are not in `specs/content/terminology.csv`. They are used consistently in the mirror and are proposed here for the owner; they are not banked by this job and are deliberately absent from `key_terms`.

| English | Urdu used | Where |
|---|---|---|
| Tafsir | تفسیر | whole unit |
| Theme-based tafsir | موضوعاتی تفسیر | whole unit |
| Sources of tafsir | تفسیر کے مآخذ | Topic 4.1, assessment |
| The interpretive method | تفسیر کا طریقہ | Topic 4.1, assessment |
| Asbab al-nuzul | اسباب النزول | whole unit |
| Context | سیاق و سباق | whole unit |
| Application | عمل | whole unit |
| Conduct at home, school and society | گھر، مدرسہ اور معاشرے میں عمل | Topic 4.2, assessment |
| Knowledge and action | علم اور عمل | Topic 4.2, assessment |
| The teacher as a model | معلم بطور نمونہ | Topic 4.2, assessment |
| Reviewing the course | کورس کا جائزہ | assessment |
| Tawhid / Nubuwwah / Akhirah / Adab | توحید / نبوت / آخرت / ادب | whole unit |
| tafsir bi'l-ma'thur | تفسیر بِالماثور | Topic 4.1, assessment |
| tafsir bi'l-ra'y | تفسیر بِالرأی | Topic 4.1, assessment |
| taqwa | تقویٰ | Topic 4.2, assessment |
| Nazara (Qur'an reading) | ناظرہ قرآن | Topics 4.1, 4.2 |

The concept labels in `specs/content/guhq-400/concepts/unit-04.md` carry the same Urdu forms (تفسیر، تفسیر کے مآخذ، موضوعاتی تفسیر، اسباب النزول، تفسیر کا طریقہ، عمل، گھر، مدرسہ اور معاشرے میں عمل، علم اور عمل، معلم بطور نمونہ، کورس کا جائزہ). The G5 reviewer should check them.

## Validation

- Baseline: all content gates passed on the untouched checkout, identical to `origin/main`.
- SVG text geometry: `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/guhq-400/unit-04/*.ur.svg` and the same command with `--ci-fonts` both passed with exit code 0 across all four `.ur.svg` files.
- Dark variants: `npm run figures:variants` generated the four `.ur.dark.svg` twins; `npm run figures:variants:check` passed clean.
- Temporary conditional check: both `index.mdx` files were flipped to `reviewed`; `npm run check:content` reported only the two expected open `G4 ur-translation` and `G5 ur-review` tracker rows for this unit and zero parity, figure, terminology, em-dash or answer-key findings. Both files were reverted to `draft` and verified.
- Final draft check: `npm run build:content-status && npm run check:content` passed all 14 content gates.
- Heading parity: the EN and UR heading-level vectors match exactly in all four files.
- MCQ self-check: the Urdu key answered from the Urdu alone is ب، ج، د، ب، الف، د، ج، ب، د، الف, matching the English B, C, D, B, A, D, C, B, D, A.

## Not done here

- Rendered-page inspection (`scripts/render-inspect.mjs`) was not run: the crew brief forbids a local build or dev server for this job, and the production base does not carry these changes. G5 should inspect the rendered Urdu at 1280x900, 360x780 and A4 print.
- No English content, figure prompt, alt text or manifest row was changed.

## Next owner

Independent G5 reviewer: compare passage-level meaning against the English baseline `956de91e1`, solve the Urdu assessment independently, check every rendered verse meaning and the religious-content check (content-spec drafting note 8), and verify the rendered bundle.
