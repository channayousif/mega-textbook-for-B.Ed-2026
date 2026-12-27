# EFMP-301 Unit 5, G3 English review, cycle 2 (2026-12-27)

**Disposition: escalate.** Six blocking defects are open, and this is the second and last cycle ADR-0019
allows, so the owner decides what happens next. Every defect has a specific repair; with a cycle left, this
would have been "revise". The report is advisory. Nothing is certified and no tracker row was changed.

Reviewed commit `ceadc00c974557a5cf8e74ef7655601a2c0c7c37`; rendered input: textbook.com.pk at deployed commit
`ceadc00c974557a5cf8e74ef7655601a2c0c7c37`, whose Unit 5 English files and figures are identical to HEAD.

The earlier repairs held: 13 of the 16 prior findings are closed. The two older ones still open are the
Thurstone source and mixed spelling; the third is the author-provenance limit.

## Open findings (6 blocking, 1 uncertain, 15 advisory)

1. **blocking** - Unsupported attribution (carries prior finding 4). topic-01.mdx:63-69 credits Thurstone's primary mental abilities, with CHC, to Spielman, Jenkins & Lovett (2020). The name Thurstone and the phrase "primary mental abilities" appear nowhere in OpenStax 7.4 or 7.5, or in the Seifert PDF. The CHC half IS supported by 7.4. sources/unit-05.md declares no gap. fig-U5-1 repeats the name. The spec requires the name, so repair by binding a source that covers Thurstone, moving the citation so it covers only CHC, and recording the CHC passage in sources/texts/spielman2020.md; or obtain an owner decision on the spec.
2. **blocking** - Misattributed source. topic-02.mdx:105-108 credits "a mixture of challenge and structure: real problems rather than more repetitive worksheets, student choice in what is studied, and expectations kept high" to Seifert & Sutton (2009). Their passage "Supporting students who are gifted and talented" (Chapter 4, from printed p. 71) says support "usually involves a mixture of acceleration and enrichment", each working "only up to a point"; it mentions neither student choice nor high expectations. The bound excerpt does not contain the claim either. MCQ 10, RRQ 9 and ERQ 4 rest on this passage. Repair: report what the source says, including that acceleration is half of the usual support, cite it for the acceleration limit at :108-109, extend the bound excerpt, and mark any further advice as the unit's own.
3. **blocking** - Undeclared missing source. topic-02.mdx:51-57 states "Four parts are usually distinguished" (fluency, flexibility, originality, elaboration) with no citation. The set is not in OpenStax 7.4, the only source coverage/unit-05.md maps to U5-4, and sources/unit-05.md does not declare the gap. The four parts carry MCQ 4, MCQ 8, RRQ 4, ERQ 2 and fig-U5-3. Repair: bind an open source for the four-part account, or declare it under "## Unverifiable sources" as Art. VII requires.
4. **blocking** - fig-U5-2 teaches the opposite of the text. In the row "the score", the column "what it does NOT show" reads "a summary of performance on the sampled tasks". That is exactly what a score does show: topic-01.mdx:123-125, the next row but one of the same figure, and the RRQ 3 key all say so. Seen in the rendered page and in fig-U5-2.svg and fig-U5-2.dark.svg; the manifest prompt has the same error. Repair the cell (for example "abilities the test did not sample") in both EN files and the prompt. The Urdu figure needs the same check at G5.
5. **blocking** - fig-U5-2 alternative text is wrong (residue of prior finding 1). The alt at topic-01.mdx:143, the SVG <desc> and the manifest all list a row called "the prediction". The figure has no such row; the third row is "test scope". A screen-reader user is told of content that was removed as unsupported. The manifest prompt also still says "predicts school performance moderately well / almost nothing else a school grows". Align alt, desc and prompt with the figure.
6. **blocking** - A stated outcome is not taught. index.mdx:40-41 promises "what the mean and deviation mean", and RRQ 3 asks the learner to explain them. topic-01.mdx:115-119 gives only the numbers (mean 100, one standard deviation 15, band 85-115). No page in the unit says what a standard deviation is, and an HSC graduate cannot be assumed to know. Repair: add two or three plain sentences on average and typical spread, with one worked score such as 96 or 115.
7. **uncertain** - Partly unverified rendering. The captures at 360px show blank space for lazy-loaded fig-U5-6, fig-U5-2 and fig-U5-4, and in the A4 pass fig-U5-2 measured 2px wide, i.e. not loaded. All three were seen on desktop, and the live SVG bytes equal the repository. This is probably a capture-timing limit and is not reported as a content defect, but the narrow view of those three and the print view of fig-U5-2 were not actually seen. The host should confirm them.
8. **advisory** - Unsourced generalisation: "Most working psychologists work within a framework of this kind" (topic-01.mdx:69), repeated in the topic Summary and the assessment Unit summary. OpenStax calls CHC "the most comprehensive theory of intelligence to date" and makes no claim about how many psychologists hold it. Use the source's wording.
9. **advisory** - Inferred cause stated as fact: "Because of this history of misuse, strict professional guardrails were established" (topic-01.mdx:131-132), and RRQ 6 asks what the history "lead the profession to restrict". OpenStax 7.5 places the two facts side by side without a causal link. Reword both. Also say that Buck v. Bell was a United States Supreme Court case: a Pakistani reader will otherwise read "the Supreme Court" as their own, and may take the restriction to be local practice.
10. **advisory** - Spearman's g is overextended at topic-01.mdx:50-53: g describes scores on mental tests tending to rise together. It does not say mathematics marks predict conversation skill, or that test marks "predict her hands". Say "would lead us to expect" and limit it to mental tasks; Check your understanding 1 and RRQ 1 inherit the wording.
11. **advisory** - The classroom conditions for creativity (topic-02.mdx:69-74) are uncited, although the guide-required reading covers the subject (Seifert & Sutton, Chapter 9, "Creative thinking", printed pp. 186-187). It supports open-ended questions, but says creativity seems to flourish when the person "is relatively unconcerned with what others think of the results", which pulls against "real audiences" and against marking for originality. Cite it and acknowledge the tension.
12. **advisory** - Wrong chapter: the giftedness passage is in Chapter 4 (Student diversity) of the bound Seifert PDF, not Chapter 5. Affects topic-02.mdx Further reading, sources/unit-05.md and the heading in sources/texts/seifert2009.md. Chapter 9 is correct for creativity.
13. **advisory** - Rohrer & Pashler (2012) is cited in topic-01 and in the MCQ 6 key but is missing from topic-01 Further reading, so a learner cannot trace it.
14. **advisory** - Approved figure plan not followed. content-spec.md asks fig-U5-3 to link the parts to the classroom conditions and to giftedness (the figure has no conditions, and giftedness is an unlinked box), and fig-U5-4 to compare creativity with giftedness (the figure is a table of four observations). The current figures are usable. Owner to accept them or request changes. fig-U5-1 alt text also omits the Thurstone and CHC positions the figure shows.
15. **advisory** - Spec items not covered: the U5-3 worked example asks for the history of testing "in Pakistan and elsewhere", but only a United States case appears; the key terms Validity, Reliability and Achievement Test are never used in the unit.
16. **advisory** - Internal consistency: index.mdx:42-43 calls divergent and convergent thinking creativity's "observable parts", while topic-02 names four other parts and places the two modes behind them. topic-02.mdx:59 says these are "the two thinking modes of Unit 4, now with names", but Unit 4 Topic 4.3 names inductive and deductive reasoning and never mentions these two, which invites confusion.
17. **advisory** - index.mdx:25-26 presupposes that a talent show reveals creativity "more reliably than any examination". Nothing supports this, and it sits badly with the unit's own evidence caution.
18. **advisory** - Prose slips in topic-01: the Summary sentence "The tests measure what they sample - ... - sample specific cognitive tasks" has two main verbs, and :138-141 gives the same quotation twice in one paragraph.
19. **advisory** - MCQ key positions are uneven (a 2, b 5, c 3, d 0) and the keyed option is the longest in items 7 and 10. Rebalance when the bank is next edited.
20. **advisory** - Prior finding 9 remains: spelling is mixed (criticized/criticised, summarises/summarizes, standardised/standardized, organizes/organised). Direct quotations and the approved "recognizing" heading should stay as they are.
21. **advisory** - Further reading uses bare URLs as link text (four links); descriptive link text would serve screen-reader users better.
22. **advisory** - Provenance limit (prior finding 13): author_run_id is the unit's last content commit supplied by the brief, not an author session ID. This reviewer ran in a fresh session and did not write or repair the unit. The author's model family is not recorded, so independence rests on the separate session. The manifest was prepared in this session from a clean checkout of HEAD because no parent bundle was supplied.

## Closed prior findings

- Prior finding 1 verified repaired in prose, keys and figure cells: the multimodal claim is qualified (topic-01.mdx:108-110, Unit summary, RRQ 10 key, teacher notes) and the claims about what IQ predicts are gone. The leftover alt text and prompt are reported separately above.
- Prior finding 2 verified: MCQ and RRQ are both spread 5/5 across the two topics.
- Prior finding 3 verified: the text now says cognitive psychologists criticise the theory for lacking empirical evidence, which matches OpenStax 7.4, and no longer asserts measured independence.
- Prior finding 5 verified: ERQ 5 now combines the intelligence theories, measurement limits and creativity, with a matching 20-mark rubric.
- Prior finding 6 verified: the rohrer2012 reinforcement row points to the Multiple intelligences section, and the seifert2009 Unit 5 use note is limited to U5-5.
- Prior finding 7 verified: sources/unit-05.md and the teacher notes both describe the practical work as the unit's instantiation of a course-generic list.
- Prior findings 8 and 10 remain repaired (Kiran throughout; spielman2020 section list).
- Prior finding 11 verified: measure-figure-text exits 0 on all eight English SVGs, by default and with --ci-fonts, and the rendered fig-U5-1 shows no text outside its panels.
- Prior finding 12 largely closed: desktop, 360px and A4 print emulation were run on the live site at a deployed commit whose Unit 5 English files and figures equal HEAD. The remainder is the rendering finding above.
- Prior finding 14 closed: all 25 items were solved from the question half of the page before the key was opened. The earlier review's messages, which touch on five keys, had been read first and this is disclosed in assessment-solutions.md.
- Prior finding 15 verified: acceleration is qualified and early finishing is framed as a hypothesis to check. Its sourcing is covered by the misattribution finding above.
- Prior finding 16 verified: topic-01 now teaches the administration and purchase restrictions marked in RRQ 6, and every ERQ states 250-300 words.

## Criteria

| Criterion | Status |
|---|---|
| authority | pass |
| sources | fail |
| coverage | fail |
| assessment | pass |
| accessibility | fail |
| readability | fail |
| pedagogy | fail |

## Limits of this review

- The live site hides the answer section from signed-out readers, so the marking guidance and ERQ rubric
  tables were read in source, not seen rendered.
- Print was checked by A4 emulation measurements, without a PDF, as the job brief directs.
- The production build was the only render inspected; nothing was built or served locally.
- An attempt from 2026-12-18 left uncommitted files made on a base 583 commits older. None are used here.

## Owner decision needed

Authorise one repair and a further review cycle, or rule on the findings directly.
