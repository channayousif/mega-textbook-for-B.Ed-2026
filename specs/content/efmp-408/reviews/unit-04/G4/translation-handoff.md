# EFMP-408 Unit 4: Urdu translation handoff

- Translator: claude_crew, crew job `efmp-408-u04-translate`, 2026-12-07.
- English baseline: `5c29a31db` (ancestor of `origin/main`; the English unit files and the six English schematic SVGs are unchanged from it, verified with `git diff 5c29a31db HEAD -- docs/semester-4/efmp-408/unit-04/ static/img/figures/efmp-408/unit-04/`).
- Complete mirror: `index.mdx`, `topic-01.mdx`, `topic-02.mdx`, `topic-03.mdx`, `unit-assessment.mdx`, and `unit-teacher-notes.mdx` under `i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/`, resolved through `resolveUnit()`.
- Six schematic sources: `static/img/figures/efmp-408/unit-04/fig-U4-{1,2,3,5,6,7}.ur.svg`, with generated `.ur.dark.svg` twins. Layout and coordinates mirrored for RTL with `scripts/mirror-figure-rtl.mjs`; Urdu labels use the Nastaliq-first font stack. Each `.ur.svg` `<desc>` equals its Urdu carrier `alt`. Text geometry measured clean with `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/efmp-408/unit-04/*.ur.svg` and again with `--ci-fonts`.
- `translation_status` remains `draft` throughout. G3 is open; G5 has not happened. No certification, publication action or done mark is recorded.

## Terminology working set

The unit binds to the banked terms in `specs/content/terminology.csv`:

- `Assessment` -> `تشخیص`
- `Classroom Assessment` -> `جماعتی تشخیص`
- `Formative Assessment` -> `تشکیلی تشخیص`
- `Summative Assessment` -> `مجموعی جائزہ`
- `Rubric` -> `معیارِ جانچ`
- `Portfolio Assessment` -> `پورٹ فولیو تشخیص`
- `Peer Assessment` -> `ہم عمر تشخیص`
- `Self-Assessment` -> `خود جائزہ`
- `Formative Feedback` -> `تشکیلی تاثرات`
- `Validity` -> `صداقت`
- `Reliability` -> `اعتماديت`
- `Learning Outcome` -> `نتیجہ ہائے تعلم`

`key_terms` in the Urdu `index.mdx` lists exactly these, so `check:pipeline-gate` is clean when the unit is flipped to `reviewed`.

## Proposed terms for the owner and G5

The bank does not hold the unit's domain terms. They are used consistently in the mirror and are proposed here for the owner; they are not banked by this job.

| English | Urdu used | Where |
|---|---|---|
| Performance task | کارکردگی پر مبنی کام | Topic 4.1, concept CON:EFMP-408-4-1 |
| Performance-based assessment | کارکردگی پر مبنی تشخیص | Unit title and Topic 4.1 |
| Practical test | عملی آزمائش | Topic 4.1 and fig-U4-1 |
| Presentation | پیشکش | Topic 4.1 and fig-U4-1 |
| Project | پروجیکٹ | Topic 4.1, concept CON:EFMP-408-4-3 |
| Analytic rubric | تحلیلی معیارِ جانچ | Topic 4.2, concept CON:EFMP-408-4-4 |
| Holistic rubric | مجموعی معیارِ جانچ | Topic 4.2, concept CON:EFMP-408-4-5 |
| Quiz | مختصر آزمائش | Topic 4.3, concept CON:EFMP-408-4-6 |
| Classroom observation | جماعتی مشاہدہ | Topic 4.3 |
| Feedback | تاثرات | Topic 4.3, concept CON:EFMP-408-4-9 |
| Mark scheme | نمبروں کی تقسیم | Topics 4.2 and 4.3 |
| Criterion | معیار | Topic 4.2 and fig-U4-6 |
| Level | درجہ | Topic 4.2 and fig-U4-6 |
| Descriptor | وضاحت | Topic 4.2 and fig-U4-6 |
| Participation record | شرکت کا ریکارڈ | Topic 4.3 |
| Anecdotal note | واقعاتی نوٹ | Topic 4.3 |
| Exit ticket | ایگزٹ ٹکٹ | Topic 4.3 |
| Portfolio conference | پورٹ فولیو کانفرنس | Topic 4.1 |
| Milestone | سنگ میل | Topic 4.1 |
| Low stakes | کم اہمیت | Topic 4.3 |
| Verdict | حکم | Topic 4.3 and fig-U4-7 |

The concept labels in `specs/content/efmp-408/concepts/unit-04.md` already carry the Urdu forms used here; the remaining rows above are authored and need independent G5 review.

## Validation

- Baseline: all content gates passed on the untouched checkout, identical to `origin/main`.
- SVG text geometry: `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/efmp-408/unit-04/*.ur.svg` and the same command with `--ci-fonts` both passed with exit code 0 across all six `.ur.svg` files.
- Dark variants: `scripts/heavy.sh npm run figures:variants` generated the six `.ur.dark.svg` twins; `npm run figures:variants:check` passed clean.
- Temporary conditional check: both `index.mdx` files were flipped to `reviewed`; `npm run check:content` reported only the two expected open `G4 ur-translation` and `G5 ur-review` tracker rows for this unit and zero parity, figure, terminology, em-dash or answer-key findings. Both files were reverted to `draft` and verified.
- Final draft check: `npm run build:content-status && npm run check:content` passed all 14 content gates.

## Not done here

- Rendered-page inspection (`scripts/render-inspect.mjs`) was not run: the crew brief forbids a local build or dev server for this job, and the production base does not carry these changes. G5 should inspect the rendered Urdu at 1280x900, 360x780 and A4 print.
- The unit banner `fig-U4-4` stays `prompt-only` for the separate `illustrate` job.
- No English content, figure prompt, alt text or manifest row was changed.

## Next owner

Independent G5 reviewer: compare passage-level meaning against the English baseline `5c29a31db`, solve the Urdu assessment independently, and verify the rendered bundle.
