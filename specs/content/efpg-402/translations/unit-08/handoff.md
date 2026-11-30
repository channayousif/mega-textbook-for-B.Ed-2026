# EFPG-402 Unit 8 - G4 translation handoff

Date: 2026-11-27. Producer: crew agy worker (job efpg-402-u08-translate). Source: English Unit 8 as of commit d128e7371.

## Delivered

- Seven Urdu files: `index.mdx`, `topic-01.mdx` to `topic-05.mdx`, and `unit-assessment.mdx` (10/10/5 bank, same option order with Urdu option labels الف/ب/ج/د, and bounded answers section).
- Ten `.ur.svg` schematic figures mirrored right to left, verified with `measure-figure-text`, with derived dark twins (`.ur.dark.svg` via `npm run figures:variants`).
- Bank-bound `key_terms` in `index.mdx` fully verified against `specs/content/terminology.csv`.
- `translation_status` stays `draft`: independent G5 review has not happened yet. The English index still displays the "untranslated" badge pending G5.

## Checks

- `measure-figure-text` passes on all ten `.ur.svg` files (exit code 0).
- `build-figure-variants` generated all ten `.ur.dark.svg` twins; `figures:variants:check` OK.
- Zero em dashes (U+2014) in all authored Urdu files.
- Heading level vectors match byte-for-byte across all seven files.
- With both `index.mdx` files temporarily flipped to `reviewed`, conditional parity and terminology gates passed cleanly (reporting only the two expected findings for open G4/G5 rows). Reverted to `draft`.
- Rendered Urdu pages (360px and A4 print) were NOT inspected: this job is strictly prohibited from building the site or launching dev servers.

## Proposed terms (not in terminology.csv, for the owner)

تدریسی عملی تحقیق (classroom action research); پائیدار ترقی (sustainable development); پائیدار ترقی کے اہداف (Sustainable Development Goals / SDGs); پائیدار ترقی کے لیے تعلیم (Education for Sustainable Development / ESD); اسٹیم تعلیم (STEM education); اسٹیم (STEAM); عوامی سائنس (citizen science); ڈیجیٹل سمولیشن / شبیہ سازی (digital simulations); کثیر حسی سائنسی تعلیم (multi-sensory science education); سائنسی مزاج (scientific temper); شمولیتی ماڈل (infusion model); تدریسی مواد کا علم (Pedagogical Content Knowledge / PCK); حیاتیاتی تنوع (biodiversity); ماحولیاتی نظام (ecosystem).

## English points for the G3 reviewer (translated faithfully, not changed)

- Topic 8.1 and ERQ-01: The community water safety scenario links biological pathogens and filtration to local Sindh flood realities.
- Topic 8.2 and ERQ-02: the PCK concept and the Knowledge-Skills-Dispositions model are presented consistently across the topic and rubric (the unbound "Coined by Lee Shulman" attribution was removed in the 2026-11-30 repair_en job).
- Topic 8.3 and ERQ-03: The action-research cycle follows the classic Plan-Act-Observe-Reflect progression.
- Topic 8.4 and ERQ-04: The infusion model connects elementary science to six SDGs and uses UNESCO 2017's cognitive, socio-emotional, and behavioral domains.
- Topic 8.5 and ERQ-05: The historical timeline and low-cost STEM challenge design emphasize low-cost resourcefulness in underprivileged schools.

## Repair_en mirror (2026-11-30)

The crew repair_en job (efpg-402-u08-repair_en) applied the G3 report `reviews/unit-08/G3/crew-job-efpg-402-u08-review_en.json` to the English files and mirrored every edit into this Urdu draft: the action-research definition and four-era periodization are now the unit's synthesis, the Yadav scientific-temper and Shulman PCK attributions were removed, the heat-capacity wording was corrected, fig-U8-9 (EN and UR, light and dark) lists all five Es, the MCQ key was rebalanced to A2/B3/C2/D3 (Urdu option order mirrors English), ERQ 3 invites a placement-observed problem, and Further reading uses descriptive link text. `translation_status` stays `draft`; independent G5 review is still pending. The Urdu `.ur.svg` edits were verified with `measure-figure-text` (both default and `--ci-fonts`).
