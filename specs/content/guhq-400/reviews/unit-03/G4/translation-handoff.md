# GUHQ-400 Unit 3: Urdu translation handoff (G4)

- Translator: claude_crew, crew job `guhq-400-u03-translate`, 2026-12-12.
- English baseline: `4f58acaea` (the last commit touching `docs/semester-4/guhq-400/unit-03/`). Verified with `git diff 4f58acaea HEAD -- docs/semester-4/guhq-400/unit-03/ static/img/figures/guhq-400/unit-03/`, empty before this job's Urdu files were added. The English unit files are unchanged from it.
- Complete mirror: `index.mdx`, `topic-01.mdx` to `topic-04.mdx`, `unit-assessment.mdx` under `i18n/ur/docusaurus-plugin-content-docs/current/semester-4/guhq-400/unit-03/`, resolved through `resolveUnit()`. There is no teacher-notes file in English, so none in Urdu.
- Eight schematic sources: `static/img/figures/guhq-400/unit-03/fig-U3-{1..8}.ur.svg`, with generated `.ur.dark.svg` twins. Layout and coordinates mirrored for RTL with `scripts/mirror-figure-rtl.mjs`; Urdu labels use the Nastaliq-first font stack; the wordmark keeps a Latin face. Each `.ur.svg` `<desc>` equals its Urdu carrier `alt`. Text geometry measured clean with `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/guhq-400/unit-03/*.ur.svg` and again with `--ci-fonts`.
- `translation_status` remains `draft` in all six files. G3 is open; G5 has not happened. No certification, publication action or done mark is recorded.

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
| past passive (fi'l madi majhul) | ماضی مجہول (فعل ماضی مجہول) | whole unit, Topic 3.1 |
| deputy subject (na'ib al-fa'il) | نائب فاعل | Topic 3.1, assessment |
| translating longer passive verses | طویل آیات مجہول کا ترجمہ | Topic 3.1 |
| imperative (amr) | فعل امر | Topic 3.2, assessment |
| the audience of a command | حکم کا مخاطب | Topic 3.2, assessment |
| conditions, vocatives and particles | شرطیہ جملہ، نداء اور حروف | Topic 3.3 |
| theme-based vocabulary | موضوعی الفاظ | Topics 3.3, 3.4 |
| contextual interpretation | سیاق میں تفسیر | Topic 3.4 |
| the four themes | چار موضوعات | Topic 3.4, assessment |
| thematic analysis of a passage | آیت کا موضوعی تجزیہ | Topic 3.4, assessment |
| Tawhid / Nubuwwah / Akhirah / Adab | توحید / نبوت / آخرت / ادب | whole unit |
| conditional clause (jumla shartiyya) | شرطیہ جملہ | Topic 3.3 |
| condition (shart) / answer (jawab al-shart) | شرط / جواب شرط | Topic 3.3 |
| vocative (nida') | نداء | Topic 3.3 |
| advanced particles | اعلیٰ حروف | Topic 3.3 |
| jussive | مجزوم | Topics 3.2, 3.3 |
| damma / kasra / fatha | ضرب / کسرہ / فتحہ | Topic 3.1, assessment |
| past passive pattern (fu'ila) | صیغہ fuʿila | Topic 3.1, assessment |
| root (radicals) | جڑ / جذری حرف | Topic 3.1 |
| the Qur'anic imperative | قرآنی فعل امر | Topic 3.2 |

The concept labels in `specs/content/guhq-400/concepts/unit-03.md` carry the same Urdu forms (ماضی مجہول (فعل ماضی مجہول)، نائب فاعل، طویل آیات مجہول کا ترجمہ، فعل امر، حکم کا مخاطب، شرط، نداء اور حروف، موضوعی الفاظ، سیاق میں تفسیر، چار موضوعات، آیت کا موضوعی تجزیہ). The G5 reviewer should check them.

## Verse renderings

The unit quotes the Saheeh International English translation. The Urdu gives an Urdu rendering of that meaning; it is not a published Urdu translation of the Qur'an. **The G5 reviewer must check every rendered verse meaning**, along with the religious-content check in content-spec drafting note 7. The verses the unit quotes are listed in `sources/unit-03.md`.

## Assessment

- MCQ option letters are الف) ب) ج) د) in the same order; the key uses the Urdu letter. Option order is unchanged from the English.
- Bloom tags: یاد رکھنا، سمجھنا، اطلاق، تجزیہ، جائزہ، تخلیق.
- Western digits throughout; marks, word limits and rubric bands unchanged.
- Self-answered from the Urdu alone, the MCQ key is ب، ب، ب، ج، الف، د، الف، ج، الف، د, matching the English B, B, B, C, A, D, A, C, A, D.

## Validation

- Baseline: all 14 content gates passed on `origin/main` in a separate worktree at `461da8db6`; all 14 pass on this branch too, so this job introduced no finding that main does not already report.
- SVG text geometry: `scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/guhq-400/unit-03/*.ur.svg` and the same command with `--ci-fonts` both passed with exit code 0 across all eight `.ur.svg` files.
- Dark variants: `npm run figures:variants` generated the eight `.ur.dark.svg` twins; `npm run figures:variants:check` passed clean (2063 figures).
- Temporary conditional check: both `index.mdx` files were flipped to `reviewed`; `npm run check:content` reported only the two expected open `G4 ur-translation` and `G5 ur-review` tracker rows for this unit and zero parity, figure, terminology, em-dash or answer-key findings. Both files were reverted to `draft` and verified.
- Final draft check: `npm run build:content-status && npm run check:content` passed all 14 content gates.
- Heading parity: the EN and UR heading-level vectors match exactly in all six files.
- Component parity: `<Figure>` 8 EN and 8 UR, `<PrintHandout>` 5 and 5; no other component is used.
- Item counts: 50 numbered items in each assessment (10 MCQ + 10 RRQ + 5 ERQ), the same 10/10/5 blueprint.
- Gate evidence: `node scripts/prepare-gate-evidence.mjs guhq-400 3` wrote `reviews/unit-03/G2/20261212T231455725Z-gates.json` at commit `c269dcb9d`. The pre-existing tracker row's `20261212T161103530Z` evidence is still current (`--refresh-stale` reports none), so the G2 row was left pointing at it; this job's evidence is an additional draft-gate record, not a repoint.

## Not done here

- Rendered-page inspection (`scripts/render-inspect.mjs`) was not run. The brief forbids a local build or dev server, and production does not carry these changes yet: `https://textbook.com.pk/ur/semester-4/guhq-400/unit-03/` returns 200 but `https://textbook.com.pk/img/figures/guhq-400/unit-03/fig-U3-1.ur.svg` returns 404, so there is no served bundle to inspect. G5 should inspect the rendered Urdu at 1280x900, 360x780 and A4 print once the branch is deployed.
- No English content, figure prompt, alt text or manifest row was changed.
- No `.ur.svg` label was left untranslated; every figure's visible text, `<title>` and `<desc>` are Urdu.

## Next owner

Independent G5 reviewer: compare passage-level meaning against the English baseline `4f58acaea`, solve the Urdu assessment independently, check every rendered verse meaning and the religious-content check (content-spec drafting note 7), and verify the rendered bundle.
