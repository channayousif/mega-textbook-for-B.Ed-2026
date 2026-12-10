# G3 English review, cycle 2 - GUHQ-301 Unit 2

**Disposition: escalate.** Advisory only. G3 is not ticked, signed or initialled.

All five cycle 1 findings are fixed. A fresh check of the teaching, figures and sources found 11 blocking faults that
cycle 1 did not report, and 3 uncertain points. This was the last cycle ADR-0019 allows, so another repair needs the owner's word.

Rendered input: https://textbook.com.pk at aefecd9440ed508a7ab5c549068d94b443a4b1c1, identical to the reviewed HEAD for this unit.

## What the owner needs to decide

1. Authorise one more repair and review cycle for this unit (ADR-0019).
2. Have a qualified reader settle uncertain points 1 and 2 below, and the wording for lan in 7:143.
3. Re-import the live self-check items after the repair; the on-screen questions do not match the printed key now.

## Criteria

| Criterion | Status |
|---|---|
| authority | pass |
| sources | fail |
| coverage | pass |
| assessment | fail |
| accessibility | pass |
| readability | pass |
| pedagogy | fail |

## Blocking

1. SOURCES. Wrong corpus counts. topic-01.mdx (table "Pronouns, relatives and particles"; "wa alone accounts for over 20,000 occurrences") and unit-assessment.mdx MCQ key 1 say wa occurs over 20,000 times. An independent count over the Corpus morphology gives 9,594 wa segments; 24,970 is the count of the LETTER waw. Also ʿalima "over 850" and amana "over 800" are the counts of the whole ROOTS (854 and 879); the verbs themselves occur 382 and 537 times. The page states "The figures are rounded from the Quranic Arabic Corpus", so this misreports a bound source. Repair: wa "over 9,000"; ʿalima "over 380"; amana "over 530"; re-check hum and alladhina ("over 1,200" each was not reproduced); correct sources/unit-02.md. Evidence: specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1/logs-20261210T061651Z/corpus-counts.txt.
2. SOURCES. Misquoted verse on a contested doctrinal point. topic-04.mdx negation table quotes 7:143 lan tarani as "You will never see Me" and teaches lan = "will never". The bound Saheeh International text reads "You will not see Me", and the same verse goes on "then you will see Me". Whether lan here means "never" is a classical dispute about seeing Allah in the Hereafter, so the textbook must not settle it through a grammar gloss. The same gloss is in fig-U2-7 ("never (future)") and fig-U2-8 ("he will never write"). Repair: teach lan as "will not" (firm negation of the future), quote Saheeh exactly or choose another verse, and correct both figures, their .ur twins, dark variants and manifest prompts. Evidence: specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1/logs-20261210T061651Z/verse-api-check.txt, 7:143.
3. PEDAGOGY. topic-04.mdx says qad before a present verb means "may (expressing possibility)", with no Qur'anic warning. In the Qur'an the normal sense is certainty, including where Allah is the subject: 24:63, 24:64 and 33:18 "Already Allah knows", 2:144 "We have certainly seen", 6:33 "We know". A learner following the rule would translate qad yaʿlamu Allah as "Allah may know". Repair: limit the rule to qad before the past, or add that qad with a present verb about Allah is certainty.
4. PEDAGOGY. topic-02.mdx worked example 1:5 labels naʿbudu and nastaʿinu "verb with attached subject pronoun -u (we)". The final -u is the indicative mood ending, not a pronoun (Corpus 1:5:2: "indicative mood"); "we" comes from the prefix na-. The paragraph under the table says so, so the page contradicts itself, and -u would then mean "he" in yaktubu. Repair: "verb with prefix na- (we)".
5. PEDAGOGY. Pronouns and relatives are never placed in the three kinds. topic-01.mdx lists huwa, hum, alladhina apart from nouns, says there are "three kinds, not more", and gives noun signs (al-, tanwin) that all of them fail. fig-U2-2 then states "A word that fails the noun and verb signs is a particle", which makes huwa a particle. The bound Corpus says the opposite: nominals (ism) "include nouns, pronouns, adjectives and adverbs". A learner gets wrong answers in the al-Fatiha word-sort (iyyaka, alladhina), in retrieval question 1, and against learning outcome 2 ("Classify any Qur'anic word"). Repair: state that pronouns and relatives count as ism, and drop or correct the fig-U2-2 caption (EN, .ur, dark).
6. PEDAGOGY. The fig-U2-6 flowchart gives the wrong tense for verbs this unit teaches. Its first test is "Does the word have a prefix letter (ya-, ta-, a-, na-)?" -> present. aṭaʿna (2:285), amana, aslama, aflaha (23:1) and nazzala all begin with those sounds and are past, so the chart calls them present. The self-assessment tells learners to use it for "a verb I have not seen before". Repair: test the ending or the root first (a past verb keeps its form when the past endings are removed), or add a check step for Form IV and for roots that start with t/n.
7. SOURCES. fig-U2-7 cites 2:255 as the verse example for ʿala. Verse 2:255 contains no ʿala (only the name al-ʿAliyy). Repair: 2:20, as in the topic table, or 2:286. Correct EN, .ur and dark variants.
8. SOURCES. Dukes, Atwell & Sharaf (2010) does not support what it is cited for. topic-01.mdx cites it for "divides every word into exactly three kinds", and Further reading sends learners to "the section on the three parts of speech" (2.1), "the section on verb morphology" (2.3) and "the sections on particles and negation" (2.4). None of these exists in the paper. sources/unit-02.md repeats the claim while its own bound note says the paper "does not set out the three-part taxonomy". Repair: cite the Corpus documentation page (tagset or nominal), and point readers to sections that exist (2.1 Traditional Arabic Grammar; 3.1 Verbs, Subjects and Objects; 3.3 Preposition Phrase Attachment) or remove the pointers. Evidence: specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1/logs-20261210T061651Z/bound-source-checks.txt.
9. SOURCES. topic-02.mdx gives samaʾ (sky) as the example of the feminine marker alif mamduda. Its hamza comes from the root s-m-w (Corpus 2:22:6), so it is not that marker; samaʾ is feminine by usage, like ard. Retrieval question 1 asks for this example. Repair: use a true case from the Qur'an such as safraʾ (2:69) or baydaʾ (7:108), and write the label in transliteration ("Alif mamduda"), which is now half Arabic script.
10. ASSESSMENT. unit-assessment.mdx ERQ 3 rubric (added in the cycle 1 repair) says -hum in rabbuhum, 3:195, refers to "the workers in 3:195". It refers to the believers praying in 3:191-194, whom "their Lord" answers; ʿamil (worker) appears later, inside the answer, in the singular. A correct script would lose marks. Repair the rubric.
11. ASSESSMENT (production data, not MDX). The MCQs a learner sees on the live page do not match the printed answer key. The on-screen self-check loads options from self_check_items, which still hold the order before the cycle 1 rebalance; the plain MDX list is hidden on screen. The printed key letter is wrong for the displayed options in 7 of 10 items (1, 2, 6, 7, 8, 9, 10): for example item 1 shows A = kitab, B = wa and the key says A. Repair: owner or ops re-runs scripts/quiz/import-assessment-mcq.mjs --apply --course GUHQ-301 --unit 2 after the content repair (it needs the service-role key, so this run did not). Any unit whose key was rebalanced after import may have the same fault. Evidence: specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1/renders/desktop-unit-assessment.png.

## Uncertain

1. topic-04.mdx states that if 112:3 had used la it "would mean 'He does not beget' (present), which is also true", and that lam "makes it about the nature of Allah". This is theological comment with no source, not grammar. sources/unit-02.md asks for a qualified reviewer's religious-content check, which this agent is not. Remove the comment or have it confirmed.
2. topic-03.mdx says the past tense in samiʿna wa aṭaʿna (2:285) means "finished actions - ... what they have already done", and ERQ 2 rewards the same reading. The bound translation, quoted in Topic 2.4, is present: "We hear and we obey". Say that a past form can also make a declaration, or have a qualified reader confirm the claim.
3. topic-02.mdx: yawm is "masculine in Arabic while Urdu does not give it a clear gender". Urdu dictionaries normally mark yawm masculine; not checked against a bound source. topic-01.mdx also gives yawm no Urdu cognate ("-"), although it is common in Urdu. Verify or drop.

## Advisory

1. topic-01.mdx: "Working from those tags, this course estimates ..." implies a calculation that is not recorded anywhere. This review's own count puts the top 300 roots and rootless lemmas at about 85% of words, so the estimate is safe; record a calculation or say "a common teaching estimate". ERQ 1 should not give marks for naming it.
2. ERQs 2, 4 and 5 repeat work already done in the topics: ERQ 2 is the fully worked 2:285 table of Topic 2.4, ERQ 4 is the Topic 2.3 summative task, ERQ 5 is the Topic 2.4 summative task. Use fresh verses.
3. Mark schemes: RRQ 9 gives 2 of 4 marks for a distinction the question does not ask for; RRQ 4 asks "whose Lord" but gives no mark for it.
4. The assessment says translations are Saheeh International, but 2:286 ("does not burden"), 94:5 ("comes ease"), 23:1 ("Certainly, the believers have succeeded") and 112:3 ("He did not beget") are not its wording. Quote exactly or mark them as the unit's own.
5. topic-02.mdx "kitab -> kutub" and "rasul -> rusul": the arrow sits between two Arabic words, so the page shows it pointing from the plural to the singular (narrow360-topic-02.png). Write "plural" in words.
6. fig-U2-4 gives only the detached meanings (-hum "they", -hu "he"), the same error ERQ 3 asks learners to correct; add "their/them". fig-U2-5 shows the past only in Arabic and the present only in transliteration, though its prompt asks for both. fig-U2-1 cites 3:195 for standalone hum (attached there) and 2:65 for ʿalima (ʿalimtum there).
7. topic-03.mdx "The past uses vowel endings" does not cover -ta, -tum or -na taught on the same page, and "clearly about finished actions" is too strong for Qur'anic use.
8. All four activities need Quran.com and the Corpus online; none gives a printed alternative for a school without internet.
9. The live self-check shows raw markdown asterisks in stems and options, e.g. "(*kitab*)", "*Lam* changes ..." (platform defect, all units).
10. render-inspect exits 1 on fig-U2-2 and fig-U2-6 "did not load". Both are lazy-load false positives: HTTP 200, byte-identical to the checkout, and loaded after scrolling (lazy-load-diagnostic.txt, scrolled-fig-U2-*.png). The cycle 1 .webp false positives are gone. A pass still needs the inspector to scroll, or an owner ruling.
11. content-spec.md Unit 2 blueprint still reads "Apply-or-higher" (D-2026-0080); the authored summative tasks are at Analyze or above, so content is sound.
