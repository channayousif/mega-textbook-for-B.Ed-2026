# G3 English review: GUHQ-400 Unit 2 (cycle 2 of 2)

- Disposition: **escalate**. This is an advisory, unsigned report. G3 is not marked done.
- Reviewer: agent:claude (claude-opus-5-5), run crew-guhq-400-u02-review_en-r1. Author: commit:4f7e9cef32f1fd5116d1f70e5198a9cf4df6f4fa (repair). Figures fig-U2-1, -3, -4 and -5 were redrawn later in ce8ac3f6d.
- Reviewed HEAD: ceb8edb605ec0355e05fcf0a9ef33bd5e6a0a72e. Supersedes `crew-guhq-400-u02-review_en.json`.
- Independence: this is a fresh session that did not draft or repair the unit. The authoring commits credit Claude models, so author and reviewer share a model family.
- Criteria: authority pass, sources fail, coverage pass, assessment pass, accessibility fail, readability pass, pedagogy pass.
- The six mandatory content checks and measure-figure-text (both font modes) exit 0. render-review is **unavailable**: the deployed SHA 0014efd8 differs from HEAD in 16 Unit 2 figure files, so the live site is not the reviewed input.

## Why escalate

1. This is the last repair/review cycle ADR-0019 allows. Two blocking defects remain (N1, N2). Another cycle needs owner authorisation recorded in `specs/decisions/log.md`.
2. No rendered evidence exists for the reviewed bytes (N3), so the narrow view, print view and dark-mode figures are unverified.

## Previous findings

All 21 blocking findings (B1 to B21) are resolved in the current files. I checked each against the Quran.com Uthmani text, the Saheeh International translation and the Quranic Arabic Corpus (`logs/source-checks.txt`). B4 and B20 are resolved in the SVG source, but nobody has seen them rendered. Of the advisories, A1, A5, A6, A7, A8 and A11 are resolved. A2, A3, A4 and A9 are partly resolved, and A10 is unresolved or unverified.

## Remaining blocking (2) and uncertain (1)

- N1 (sources). topic-02.mdx:21 and :51 quote 2:14 as قَالُوا۟ إِنَّا مَعَكُمْ without the madd sign. The Uthmani text reads قَالُوٓا۟ إِنَّا مَعَكُمْ, as the same topic itself quotes at :71 and :79. Restore it here and in the Urdu mirror.
- N2 (accessibility). The fig-U2-3 column headed "Ending" holds whole verbs, so no ending appears in the figure, but its alt text, desc and manifest promise "the ending each form carries". "not in this root" for عَلِمَا should read "not in the Qur'an". Fix the light, dark and Urdu variants.
- N3 (uncertain). The rendered pages for this input could not be inspected.

## Advisory (open)

- A2: the worked example at topic-02.mdx:65 does not parse āmanū in ٱلَّذِينَ ءَامَنُوا۟.
- A3: the 3:18 gloss sits under its own exercise (topic-01.mdx:68). Passive forms are used before the passive is taught.
- A4: the pupil's reason in topic-01.mdx:86 Q4 ("present because it ends in a fatḥa") does not make sense.
- A9: ERQ 1 and 2 repeat the summative tasks of Topics 2.1 and 2.2.
- A10: MCQ 9 has "qutil'tum". The bidi check of verse references is unverified.
- N4: the RRQ 10 marks do not add up clearly, and the model gives no translations.
- N5: MCQ 8 option B is nearly correct.
- N6: topic-02.mdx:41 cites second-person verses for a third-person point.
- N7: khalaw (2:14), which ends in -aw, is drilled without a note.
- N8: an unclear sentence at topic-02.mdx:35.
- N9: a "boys' school" with a girl pupil (topic-02.mdx:21).
- N10: the index attribution note. The unverifiable-source declarations lack attempts and owner authorisation.

## Repair order (if the owner authorises a further cycle)

1. N1 (Qur'anic text), then N2 (fig-U2-3, all four variants, measure-figure-text in both modes).
2. The advisories above, then the Urdu mirror.
3. Deploy, then run a fresh G3 with render-inspect against the deployed reviewed bytes.
