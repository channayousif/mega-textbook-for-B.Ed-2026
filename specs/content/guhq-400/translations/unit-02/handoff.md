# GUHQ-400 Unit 2 Urdu translation handoff

- English baseline: the English unit files as authored on this branch, bound by the G2 gate evidence named in the Unit 2 tracker row.
- The English unit is `docs/semester-4/guhq-400/unit-02/`: `index.mdx`, `topic-01.mdx` to `topic-03.mdx`, `unit-assessment.mdx`. There is no teacher-notes file. The course-level `course-overview.mdx` and `_category_.json` are outside this unit job.
- Six schematic SVGs are placed under `static/img/figures/guhq-400/unit-02/` (`fig-U2-1` to `fig-U2-6`) with `.dark.svg` twins. The Urdu mirror needs six `.ur.svg` figures (labels translated, reading order mirrored) with `.ur.dark.svg` twins, wired into the three Urdu topics. Each SVG `<desc>` must equal the Urdu page alt text.
- `translation_status` stays `draft` in the English `index.mdx`. The Urdu `index.mdx` carries `key_terms` for the pipeline terminology check; the content-spec key terms (Madi, third person, dual, first person, second person) are not in `terminology.csv`, so propose terms for the owner and the G5 reviewer rather than banking them.

## Translator's record (2026-12-12)

- Translated from the English unit at commit `5568ae941` (branch `crew/guhq-400-u02-translate`), bound by the Unit 2 G2 gate evidence `reviews/unit-02/G2/20261212T152823185Z-gates.json`. Five Urdu files: `index.mdx`, `topic-01.mdx` to `topic-03.mdx`, `unit-assessment.mdx`. There is no teacher-notes file in the English unit.
- Six `.ur.svg` figures authored and wired, with `.ur.dark.svg` twins derived by `npm run figures:variants`; `measure-figure-text.mjs` exits 0 both normally and with `--ci-fonts`.
- The `key_terms` block uses terms the bank already holds (`Assessment`, `Summative Assessment`, `Rubric`, `Self-Assessment`), so the pipeline terminology check passes without a bank edit. The content-spec key terms are proposed to the owner below and are deliberately not banked.
- Proposed terms for the owner (not banked, awaiting owner resolution): `Madi (past tense)` -> ماضی, `Third person` -> غائب, `Dual` -> مثنیٰ, `First person` -> متکلم, `Second person` -> حاضر, plus `Past stem` -> ماضی کا ساق and `Present stem` -> مضارع کا ساق. The concept graph at `concepts/unit-02.md` already carries authored Urdu labels for these; the G5 reviewer should check them.
- `translation_status` stays `draft` in both `index.mdx` files. Only an accepted G5 may set `reviewed`; this job did not review its own output.
- The figure `<desc>` of each `.ur.svg` equals the Urdu page alt text, as `check:figures` requires.

## What the translator must know

- The unit is grammar-heavy. Keep the Arabic terms in Arabic script, vowelled where the vowels carry the teaching point, and keep the Latin transliteration beside them as the English does. Root letters stay spaced (ع ل م، ر ز ق، ك ت ب).
- The verses the unit quotes are listed in `sources/unit-02.md`. The English quotes the Saheeh International English translation; the Urdu gives an Urdu rendering of that meaning and says so. It is not a published Urdu translation of the Qur'an. **The G5 reviewer must check every rendered verse meaning**, along with the religious-content check in content-spec drafting note 7.
- The MCQ option letters are الف) ب) ج) د) in the same order; the key uses the Urdu letter. Bloom tags: یاد رکھنا، سمجھنا، اطلاق، تجزیہ، جائزہ، تخلیق. Western digits throughout; marks, word limits and rubric bands unchanged.
- Self-answered from the Urdu alone, the MCQ key is ج، ب، ب، ج، الف، ج، ب، ج، الف، د, matching the English C, B, B, C, A, C, B, C, A, D.

## Figures

- Reading order is mirrored for Urdu: table label columns sit on the right, the stem diagram swaps left and right, and the flowchart runs right to left with reversed arrows. ViewBoxes and shape geometry are unchanged. The wordmark moves to the bottom left so it does not collide with right-anchored footer notes.
- No `direction` attribute (per `bilingual-figures.md`). Wrap each Urdu label in U+200F marks so trailing punctuation keeps its place.
- Run `npm run figures:variants` after adding the `.ur.svg` files, then `scripts/heavy.sh node scripts/measure-figure-text.mjs <ur svgs>` and again with `--ci-fonts` until both exit 0.

## Validation and limits

- The English unit passes `npm run check:content`. The Urdu mirror is a separate job; the parity gate skips `draft`.
- Not done here: any Urdu file, any `.ur.svg`, `npm run build`, or a rendered page inspection. Those belong to the translation job and G5.
