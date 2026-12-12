# GUHQ-400 Unit 1 Urdu translation handoff

- English baseline: `1ebc7e719` (the commit that authored the English unit, its course overview, its governance files and its twelve placed SVGs). No English unit file, figure manifest, sources, coverage or concepts file was changed after that commit, so the G2 evidence prepared at this baseline is untouched.
- The English unit is `docs/semester-4/guhq-400/unit-01/`: `index.mdx`, `topic-01.mdx` to `topic-06.mdx`, `unit-assessment.mdx`. There is no teacher-notes file. The course-level `course-overview.mdx` and `_category_.json` are outside this unit job.
- Twelve schematic SVGs are placed under `static/img/figures/guhq-400/unit-01/` (`fig-U1-1` to `fig-U1-12`) with `.dark.svg` twins. The Urdu mirror needs twelve `.ur.svg` figures (labels translated, reading order mirrored) with `.ur.dark.svg` twins, wired into the six Urdu topics. Each SVG `<desc>` must equal the Urdu page alt text.
- `translation_status` stays `draft` in the English `index.mdx`. The Urdu `index.mdx` carries `key_terms` for the pipeline terminology check; the content-spec key terms are not in `terminology.csv`, so propose terms for the owner and the G5 reviewer rather than banking them.

## What the translator must know

- The unit is grammar-heavy. Keep the Arabic terms in Arabic script, vowelled where the vowels carry the teaching point, and keep the Latin transliteration beside them as the English does. Root letters stay spaced (ع ل م، ك ت ب، ر ز ق).
- The verses the unit quotes are listed in `sources/unit-01.md`. The English quotes the Saheeh International English translation; the Urdu gives an Urdu rendering of that meaning and says so. It is not a published Urdu translation of the Qur'an. **The G5 reviewer must check every rendered verse meaning**, along with the religious-content check in content-spec drafting note 7.
- The MCQ option letters are الف) ب) ج) د) in the same order; the key uses the Urdu letter. Bloom tags: یاد رکھنا، سمجھنا، اطلاق، تجزیہ، جائزہ، تخلیق. Western digits throughout; marks, word limits and rubric bands unchanged.
- Self-answered from the Urdu alone, the MCQ key is ب، ج، ا، ب، د، ا، ج، ا، د، ج, matching the English B, C, A, B, D, A, C, A, D, C.

## Figures

- Reading order is mirrored for Urdu: table label columns sit on the right, the concept map and the prefix diagram swap left and right, the flowcharts run right to left with reversed arrows. ViewBoxes and shape geometry are unchanged. The wordmark moves to the bottom left so it does not collide with right-anchored footer notes.
- No `direction` attribute (per `bilingual-figures.md`). Wrap each Urdu label in U+200F marks so trailing punctuation keeps its place.
- Run `npm run figures:variants` after adding the `.ur.svg` files, then `scripts/heavy.sh node scripts/measure-figure-text.mjs <ur svgs>` and again with `--ci-fonts` until both exit 0.

## Validation and limits

- The English unit passes `npm run check:content` except the G2 tracker row, which is completed by the gate-evidence commit. The Urdu mirror is a separate job; the parity gate skips `draft`.
- Not done here: any Urdu file, any `.ur.svg`, `npm run build`, or a rendered page inspection. Those belong to the translation job and G5.
