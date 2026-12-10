# G3 English review, cycle 2 - GUHQ-301 Unit 3

**Disposition: escalate.** Advisory only. G3 is not ticked, signed or initialled.

All twelve cycle 1 findings are fixed in the files. This review found 10 blocking faults that cycle 1 did not report, and 3 uncertain points. ADR-0019 allows no third cycle without the owner.

Rendered input: https://textbook.com.pk at 857b7a5ad26048dcae06d5328d7ce3c7247031c0, identical to the reviewed HEAD for this unit. The quiz widget loads from the database, so the SHA does not cover it.

## What the owner needs to decide

1. Re-import the live quiz now. It still shows a misquoted verse (2:284).
2. Authorise one more repair and review cycle (ADR-0019).
3. Have a qualified reader rule on ERQ 3, "with pride" in 2:91, and the reading of 2:2.

## Criteria

| Criterion | Status |
|---|---|
| authority | pass |
| sources | fail |
| coverage | pass |
| assessment | fail |
| accessibility | fail |
| readability | pass |
| pedagogy | fail |

## Blocking

1. SOURCES. The unit's own source contradicts its main example. topic-01.mdx:33 says al-kitabu in 2:2 is the khabar and that the Corpus labels are "exactly the shape of a mubtada' and khabar". The Corpus treebank says otherwise: it labels al-kitabu badal (in apposition to dhalika) and makes hudan the khabar. sources/unit-03.md says the 2:2 treebank page was read. The khabar reading is one possible reading, but the page presents it as settled and as confirmed by the Corpus, and it sends learners to check there. It also carries fig-U3-1, fig-U3-2, MCQ 2, RRQs 1 and 10, ERQ 2 and the Topic 3.1 summative task. Repair: use a verse whose treebank labels agree (2:157 does), or say that grammarians read 2:2 in two ways and stop marking one as wrong. Evidence: specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2/source-checks/corpus-treebank-2.2-tokens-1-5.png and corpus-treebank-2.2-tokens-6-7.png.
2. PEDAGOGY. The rule "the first word tells you which type" gives wrong answers on the unit's own verses (topic-01.mdx:31,41,80; unit-assessment.mdx:20,106; fig-U3-2 caption). 1:5 opens with the pronoun iyyaka, so the rule says nominal, but the Corpus marks it a verbal sentence with a fronted object, and the unit never says which it is. The Sort activity (topic-01.mdx:65) includes 2:148, which opens with a preposition, and 2:91, which opens with idha, and gives no answer for either. MCQ 6 option B opens with inna, which is never taught. Repair: judge the type by the base order, ignore prefixed wa- and fa-, say what a fronted object, a preposition, inna and a condition word do, and give the expected sort. Evidence: specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2/source-checks/corpus-treebank-1.5.png.
3. SOURCES. topic-02.mdx:41 says 2:282 "opens with" idha. It opens with "O you who have believed"; idha is the fourth word. A learner following the worked example on Quran.com meets a different opening. MCQ 3 ("the opening of 2:282") and the activity ("the first sentence") lean on the same error. Repair: say the conditional sentence begins after the opening address, and name the address.
4. SOURCES. unit-assessment.mdx:26 says "Translations are Saheeh International", but most are not. Compared with the retrieved text: 2:2, 2:25, 2:183, 2:282, 2:284, 99:1 and 99:2 all differ. This is a false attribution for scripture, the same class as cycle 1 F3. "When you borrow a debt" (2:282, also in fig-U3-3) is the most serious: Saheeh has "contract a debt", which covers lender and borrower, and "borrow a debt" is not English. "When you borrow a debt for a fixed term, so write it down" (topic-02.mdx:94, unit-assessment.mdx:22) is also ungrammatical. Repair: quote Saheeh exactly, or mark a rendering as the unit's own. Evidence: specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2/source-checks/quran-api-verses.txt.
5. PEDAGOGY. topic-02.mdx:48 says the passive "turns the sentence around, so the action or the person affected comes first". That is true of English, not Arabic. The unit's own pair shows it: in 99:1 (passive) and 99:2 (active) the verb comes first and al-ardu second. What changes is the verb's vowels and the role of al-ardu. The index and both summaries repeat "turns a verb around". Repair: say that the form of the verb changes and the word after it becomes the na'ib fa'il, with no change of order.
6. ASSESSMENT. 99:1 is taught only as a passive, but it opens with idha, which the unit teaches as a condition word. The Corpus marks it as the condition of a conditional sentence, and its result is not in 99:1-2. The Topic 3.2 summative task (topic-02.mdx:108) asks for "any condition and result" in 99:1, its rubric (line 120) credits only the passive, and the activity (line 79) gives 99:1-2 with no warning. A careful learner looks for a result that is not there, or is marked down for a right answer. Repair: say that 99:1 is a condition whose result comes later (99:4), and adjust the task and rubric. Evidence: specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2/source-checks/corpus-treebank-99.1.png.
7. ASSESSMENT. A required item is missing. The approved spec asks for a summative item in which the learner identifies sentence type and components in three verses and explains how word order affects meaning. No item does this: the Topic 3.1 task asks for parts in two verses and ERQ 5 uses one. unit-assessment.mdx:7 nevertheless claims it is included. Repair: widen ERQ 5 or the Topic 3.1 task to three verses, with a matching rubric.
8. ASSESSMENT. ERQ 2 (unit-assessment.mdx:97,133) asks why opening with "That is the Book" matters more than opening with a command. The surah opens with 2:1, the unit never teaches this comparison, and the rubric gives no marks for it. It also asks learners to rank ways the Qur'an could have begun. Repair: ask only what the sentence type contributes, and score what is asked.
9. ASSESSMENT (production data, not MDX). The live quiz still serves the bank from before the cycle 1 repair. MCQ 9 option b still shows the misquoted 2:284 (fatha on fi), and the printed key is wrong for items 1, 2 and 7: for item 1 the screen shows a = "A verb", b = "A noun", and the key says A. Repair: owner or ops re-runs scripts/quiz/import-assessment-mcq.mjs --apply --course GUHQ-301 --unit 3. The misquotation is reason to do this now; repeat it after any later change to the bank. Evidence: specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2/renders/crop-live-mcq9.png and crop-live-mcq1-2.png.
10. ACCESSIBILITY. MCQ 10's options are indented three spaces under "10." and need four (unit-assessment.mdx:75-79). Markdown therefore ends the question list before them. On the live page they appear again as a loose bullet list below the "Sign in to check your answers" button. Units 1 and 2 use four spaces. Repair: indent by four, in English and Urdu. Evidence: specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2/renders/crop-mcq10-orphan-options.png.

## Uncertain

1. ERQ 3 (unit-assessment.mdx:98,134) asks what is "lost" when the Qur'an does not name the doer, and marks learners for weighing it. Whether a textbook may ask for this is a religious judgement, which this agent cannot make. Needs a qualified reader; asking what the passive emphasises would avoid it.
2. topic-02.mdx:69 says the people in 2:91 answer "with pride". The verse does not say so, no source is given, and the unit does not say who "they" are. This is interpretation, not grammar. Remove it or have a qualified reader confirm it.
3. On the 1280px render some Qur'anic marks show as empty boxes (2:25, 2:91, 2:284), mostly where the Arabic wraps. The narrow render shows the same words correctly, and English pages set no Arabic font, so this may only be the fonts on this server. Not a content defect, but check it on an ordinary computer. Evidence: specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2/renders/crop-missing-glyphs.png.

## Advisory

1. 2:157 is written with a plain waw in ula'ika (topic-01.mdx:35, MCQ 6 option D); the Uthmani text has a small mark over the waw. Every other multi-word quotation matches. "It tells what is with them" should be "upon them".
2. Corpus labels are over-generalised. index.mdx:46 says a conditional word is marked "time adverb", but in (2:284) and law (2:20) are marked "conditional particle". topic-02.mdx:73 says each verb is marked active or passive; only passives are labelled.
3. topic-02.mdx:130 points to a section "on clauses" in Dukes et al. (2010). There is none. Section 3.1 covers the passive.
4. topic-01.mdx:75: the pupil's reason (book "is a thing, not an action") argues for a nominal sentence, so the question does not make sense. topic-01.mdx:41 "A verb that has a doer names the fa'il" conflicts with the misconception box below it.
5. Bloom labels run high. RRQs 3, 4, 7, 8 and 10 are marked Analyze but ask for passages the topics already work through; MCQ 10 is marked Apply but tests understanding; RRQ 2 is recall. ERQ 4 repeats the Topic 3.2 summative task. Use fresh verses.
6. unit-assessment.mdx:26 says "keep to the length stated", but most RRQs state none.
7. coverage/unit-03.md says MCQs 1-5 and RRQs 1-4 sample Topic 3.1. MCQs 3 and 4 are Topic 3.2; MCQ 6 and RRQ 10 are Topic 3.1. MCQ 10 is mapped to U3-06 but tests the passive.
8. The 2:20 exercise gives its answer straight away, so Topic 3.2 has no unaided comprehension exercise outside the activity.
9. The live quiz shows raw asterisks, for example "*al-kitabu*" (platform defect, all units).
10. tasks.md G6 row for Unit 3 still calls banner fig-U3-5 prompt-only; it is placed and live.

## Limits

- The bundle was prepared in this job from a clean tree; no separate parent froze it.
- The A4 view was measured in print media at 794px; no PDF was made, as the brief directs.
- The Urdu mirror is outside G3 and was not reviewed.
