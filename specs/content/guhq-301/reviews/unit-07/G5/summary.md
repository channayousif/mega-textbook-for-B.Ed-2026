# GUHQ-301 Unit 7 - G5 Urdu review summary

- Reviewer: agent:claude-crew (crew job guhq-301-u07-review_ur), independent of the
  translation run (commit:c52fe010040dca0684985b5bbd668b2c68c39f72). Model:
  LongCat-2.6-Flash-Preview (Claude Code crew session; exact deployment version unavailable).
- Disposition: **pass** (advisory). All ten G5 criteria are verified and satisfied on the
  content, all seven required commands exit 0 (including `render-review`), and there is no
  unresolved blocking or uncertain finding. Advisory findings are recorded for the next
  author or the owner; none blocks.
- Rendered input: production https://textbook.com.pk, deployed SHA
  a87c4d9c65aade4c88c0fba7783f82e2fb6cda05. `git diff --quiet <deployed-sha> HEAD --
  docs/semester-3/guhq-301/unit-07 i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-07
  static/img/figures/guhq-301/unit-07/` exits 0, so the live site is this review's rendered
  input. No local build, dev server or browser run against a local server was used.
- G3 dependency: the tracker's latest G3 row is the human desk review
  `specs/content/guhq-301/reviews/unit-07/G3/20261227T142212Z-g3-desk-5aa393f7.json`
  (reviewer CMY, disposition pass, nine advisory findings). Its three English unit digests
  equal the G5 manifest's, so the G3 dependency is bound to the current English inputs. It is
  an unsigned human record; the automatic G5 acceptance path needs a fresh signed G3 report,
  so this G5 report is advisory.

## Criterion outcomes

| Criterion | Status | Basis |
|---|---|---|
| authority | pass | The Urdu mirror teaches and assesses the same SLO:GUHQ-301-7-1 outcomes as the accepted English unit: the five learning outcomes in index.mdx:34-40, the four sub-topics U7-01 to U7-04 in topic-01.mdx:46-145, and the 10/10/5 bank in unit-assessment.mdx:29-101. The guide leaves 7.1-7.3 and 7.6 (3rd 2026.txt:208-217) remain the authority; no new claim is added. |
| sources | pass | The Urdu keeps every citation (Abdelfattah et al., 2025; Abdul Kadir et al., 2022; Al-Hilali, 2026; Dukes et al., 2010; Quran.com; corpus.quran.com) and every Qur'anic reference. The three Arabic block quotes (103:1-3, 2:255 extract, 107:1-7) are byte-identical to the English. The Urdu renderings of 38:29, 83:1-3, 3:159, 17:23-24, 4:36, 30:21, 5:2, 42:38 and 49:11-12 retain the English meaning. The G3 source checks (source-checks.md) cover the underlying sources; this review re-read the Urdu against them. |
| coverage | pass | All four sub-topics are taught in the Urdu topic and sampled by the Urdu assessment: U7-01 (MCQ 1, 4; RRQ 1, 4; ERQ 1, 5), U7-02 (MCQ 2, 5, 6; RRQ 2, 5, 6; ERQ 2, 5), U7-03 (MCQ 3, 7; RRQ 3, 7; ERQ 3, 5), U7-04 (MCQ 8, 9, 10; RRQ 8, 9, 10; ERQ 4, 5). The reading estimate 3 + 16 + 10 = 29 minutes is inside the 20-32 band. |
| assessment | pass | The reviewer independently answered all ten Urdu MCQs before reading the Urdu key; the derived key is الف، ب، الف، ج، الف، د، ب، الف، ج، ب, identical to the supplied key and to the English key A, B, A, C, A, D, B, A, C, B. Option order, marks, word limits, Bloom tags and the 10/10/5 structure are preserved. Advisory divergences: the activity Step 3 and the summative task ask for a communicative Urdu rendering where the English asks for English; the mini-rubric says نحوی افعال for "grammatical functions"; RRQ 8 adds "Makkah merchants". |
| accessibility | pass | `render-inspect` exits 0 with 0 defects on the production build: no heading jumps, no missing alt, no broken or unserved image, no document overflow at 1280 or 360, no print clipping, every figure served and fitted at 360 and A4. `measure-figure-text` exits 0 in normal and `--ci-fonts` modes on all six Urdu SVG variants. Advisories: the interactive self-check widget shows literal markdown asterisks around Arabic terms (the English page shows the same), and the Urdu option key الف wraps in the 360px widget. |
| completeness | pass | All three pages are mirrored with the same heading-level vectors (index 5/5, topic 14/14, assessment 10/10), the same numbered-item counts (1/1, 28/28, 50/50), the same four topic figures and banner, the same 10/10/5 bank, the same five ERQ rubrics and the same Further reading list. No heading-only stub and no omitted section. |
| semantics | pass | Paired passages were compared across the index, topic, assessment and answers. No central claim, number, date, comparison, negation or hedge is reversed. Advisory shifts: the zay pause mark gains a preference ("بہتر ہے"); "the overwhelming majority" weakens to "ایک وسیع حصہ"; "dispute resolution" is omitted from one list; "assigning awards" is folded into "گریڈنگ"; "peers" gains "اہل قلم"; RRQ 8 adds "Makkah merchants"; RRQ 9 shifts a conditional to the present. |
| terminology | pass | The four banked terms are bound in the Urdu index `key_terms` (Assessment تشخیص, Summative Assessment مجموعی جائزہ, Rubric معیارِ جانچ, Self-Assessment خود جائزہ). The unit uses تشخیص for assessment as a concept and جانچ for an ordinary check. The five authored concept labels are sound. Advisory drift: تاملی ڈائری for the banked تاملی جریدہ; نحوی افعال for "grammatical functions"; قرات for "reading"; حکمرانی as a calque of "rule". |
| register | pass | Everyday Urdu throughout, with short natural sentences and neutral آپ address; the checklist's سکتا/سکتی is the permitted "I can" form. Technical terms carry an Arabic gloss on first use (تجوید، وقف، تدبر، عمل، شوریٰ، احسان، تَشَاوُر، مَوَدَّة، رَحْمَة). Advisory: a few academic-plain remnants (تفہیم حاصل کی، حکمرانی) and the v4.7 English-bracket convention is not followed for the Arabic terms. |
| rtl | pass | The production Urdu pages render in Nastaliq at 1280, 360 and A4 print. The three `.ur.svg` figures are mirrored for RTL (table columns reversed, concept map right-to-left, vertical flowchart), the dark variants are hidden by design, and the text geometry is clean. Advisory: the self-check widget's Urdu option key wraps at 360px, and its literal asterisks are a shared component issue. |

## Findings (all advisory, unresolved)

- F1 (accessibility/rtl, platform): the interactive self-check widget renders the MCQ stems
  and options as plain text, so the markdown emphasis around Arabic and transliterated terms
  appears as literal asterisks (for example `*ٱلْإِنسَـٰنَ*` in MCQ 4 and
  `*اَلْعِبْرَةُ بِعُمُومِ اللَّفْظِ لَا بِخُصُوصِ السَّبَبِ*` in MCQ 8). The English page
  shows the same defect (`*al-insana*`, `*makharij*`), so it is a shared component issue, not
  a translation error. The print view uses the static list and is clean.
- F2 (rtl, platform): in the 360px self-check widget the Urdu option key الف is a flex item
  about 22px wide and wraps, so the marker is split across lines. The English single-letter
  keys do not wrap. A `flex: none` or `white-space: nowrap` on `.self-check__key` would fix
  it; this is outside the unit's content scope.
- F3 (terminology): the reflective-journal item uses تاملی ڈائری (topic-01.mdx:196) where the
  frozen bank holds تاملی جریدہ (Reflective Journal, EFMP-304 owner-banked 2026-10-11).
- F4 (assessment/terminology): the mini-rubric renders "grammatical functions" as نحوی افعال
  (unit-assessment.mdx:211), which reads as "syntactic verbs"; نحوی مناصب or نحوی کردار would
  be exact.
- F5 (semantics): the zay pause mark is described as "ملا کر پڑھنا بہتر ہے" (topic-01.mdx:115)
  where the English says only "permissible to continue, but pausing is allowed"; the Urdu
  adds a preference the English does not state.
- F6 (semantics): "the overwhelming majority of Quranic injunctions" becomes "قرآنی احکام کا
  ایک وسیع حصہ" (topic-01.mdx:145), a weakening from "overwhelming majority" to "a large
  part".
- F7 (completeness): the list of Quranic injunctions omits "dispute resolution"
  (topic-01.mdx:145), and "assigning awards" is folded into "گریڈنگ" (topic-01.mdx:132).
- F8 (semantics): the Form VI explanation adds "اہل قلم" (topic-01.mdx:71) where the English
  says "among peers"; the addition is not in the English.
- F9 (assessment): RRQ 8's model answer adds "مکہ کے تاجروں" (unit-assessment.mdx:127) where
  the English says only "revealed about 7th-century marketplace fraud".
- F10 (assessment/localization): the activity Step 3 (topic-01.mdx:164) and the summative task
  (topic-01.mdx:206) ask for a communicative Urdu rendering where the English asks for a
  communicative English rendering. The cognitive demand is unchanged; the target language is
  localized.
- F11 (register): a few academic-plain remnants remain (تفہیم حاصل کی, topic-01.mdx:37;
  حکمرانی for "rule", topic-01.mdx:178), and the v4.7 English-bracket convention is not
  followed for the Arabic technical terms, which carry Arabic glosses instead.

## Deterministic checks (real exit codes)

validate:content 0, check:depth-gate 0, check:figures 0, check:no-em-dash 0,
check:no-answer-keys 0, check:docs-sync 0, render-review 0, check:content 0 (all 14 content
gates), measure-figure-text 0, measure-figure-text-ci-fonts 0. Logs are under
`logs-20261227T175057Z/`; render artifacts under `renders-20261227T175057Z/`.

## Boundary

Advisory only. G5 is NOT ticked, no initials, no signature. The reviewer is not in the
protected registry and holds no signing key. content-spec.md drafting note 7 requires a
qualified Islamic Studies scholar for the religious content; this independent agent review
checked the Urdu renderings against the English and the G3 source checks, but it is evidence
toward that check, not a substitute for the owner-labelled human qualification. Acceptance
(signed or provisional) is a separate trusted-host action, and any recheck needs a fresh
manifest and a fresh independent reviewer (ADR-0019, two-cycle limit).
