# GUHQ-400 Unit 2 Urdu translation handoff

- English baseline: the commit that authored the English unit and its governance files; the exact SHA is the `reviewed_commit` recorded in `specs/content/guhq-400/reviews/unit-02/G2/20261212T152720753Z-gates.json`. (the commit that authored the English unit, its governance files, its six placed SVGs and its G2 gate evidence). No English unit file, figure manifest, sources, coverage or concepts file was changed after that commit, so the G2 evidence prepared at this baseline is untouched.
- The English unit is `docs/semester-4/guhq-400/unit-02/`: `index.mdx`, `topic-01.mdx` to `topic-03.mdx`, `unit-assessment.mdx`. There is no teacher-notes file. The course-level `course-overview.mdx` and `_category_.json` are outside this unit job.
- Six schematic SVGs are placed under `static/img/figures/guhq-400/unit-02/` (`fig-U2-1` to `fig-U2-6`) with `.dark.svg` twins. The Urdu mirror needs six `.ur.svg` figures (labels translated, reading order mirrored) with `.ur.dark.svg` twins, wired into the three Urdu topics. Each SVG `<desc>` must equal the Urdu page alt text.
- `translation_status` stays `draft` in the English `index.mdx`. The Urdu `index.mdx` carries `key_terms` for the pipeline terminology check; the content-spec key terms (Madi, third person, dual, first person, second person) are not in `terminology.csv`, so propose terms for the owner and the G5 reviewer rather than banking them.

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
