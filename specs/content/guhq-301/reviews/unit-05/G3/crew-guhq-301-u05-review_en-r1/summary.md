# G3 English review, cycle 2 - GUHQ-301 Unit 5

**Disposition: escalate.** Advisory only. G3 is not ticked, signed or initialled.

All ten cycle 1 findings are fixed in the files. This review found seven blocking faults that cycle 1 did not report and two points that need a qualified scholar. ADR-0019 allows no third cycle without the owner (D-2026-0005).

Rendered input: https://textbook.com.pk at 17ee1f96633172438945385b2d5db5de43687896, identical to the reviewed HEAD for this unit. The quiz widget loads from the database, so the SHA does not cover it.

## What the owner needs to decide

1. Re-import the live quiz now. It still makes a wrong statement about the wording of Surah 113.
2. Authorise one more repair and review cycle (ADR-0019).
3. Have a qualified scholar read the unit (spec drafting note 7) and choose a commentary for learners to use.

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

1. PEDAGOGY. The unit's main worked example traces its lesson to the wrong verses. topic-02.mdx:45-54 limits Surah al-Duha to 93:1-8, draws the lesson "care for the orphan and the poor" and says "verses 6-8 carry it". Verses 6-8 say what God did for the Prophet. The duty is commanded in 93:9-10 ("So as for the orphan, do not oppress", "as for the petitioner, do not repel") and gratitude in 93:11. The unit never cites 93:9-11. The RRQ 5 model (unit-assessment.mdx:123) repeats the error, and fig-U5-4 takes its al-Duha lesson from the same uncited verses. This teaches the opposite of the rule the topic is about: trace the lesson to the verse that carries it. Repair: extend the example to 93:1-11, say that 6-8 give the reason and 9-11 give the duty, and correct RRQ 5, Further reading and the sources list, in both languages. Evidence: specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1/logs/quran-api-check.txt.
2. SOURCES. A rule from Kadir et al. (2022) is reported without its limit. topic-01.mdx:62 says "an occasion may cover situations before or after it, as long as the verse's wording includes them". The article's rule ends "as long as it is in the period of Qur'anic revelation" (p. 1472; repeated p. 1472 with the 61:4 example). Without that limit a learner may call a modern event an occasion of revelation. The bound note texts/kadir-2022-asbab.md records the limit, so the page departs from its own source. "Before or after it" should also refer to the verse, not the occasion. Repair: add the limit. Evidence: specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1/logs/source-passage-checks.txt.
3. SOURCES and ASSESSMENT. 92:17-18 is taught one-sidedly, and ERQ 2 then marks what was not taught. topic-01.mdx:58 gives only the reading specific to Abu Bakr. The article (p. 1471) says Shihab, the commentator the unit relies on, holds the general reading to be more accurate, and that Ibn Kathir supports him; the authors then prefer al-Suyuti, and add that a general lesson can still be learned. The unit leaves out all three points. It also says al-Suyuti argued "on the grammar of al-atqa" without giving the argument (a singular superlative with a definite article pointing to someone known). ERQ 2 (unit-assessment.mdx:97, :133) asks for both readings and gives 4 of 10 marks for applying the rule "to the grammar of al-atqa". Repair: teach both readings with their holders and the grammar in plain words, and let the rubric credit a reasoned case for either reading. Evidence: specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1/logs/source-passage-checks.txt.
4. SOURCES. Two of the three principles are credited to a source that does not contain them. topic-01.mdx:46 says Kadir et al. "review" the rules in Shihab's work and "Three principles matter". The article has two rules, both about occasions of revelation. It contains neither "interpret the Qur'an by the Qur'an" nor "the Sunnah and the language set the bounds". sources/unit-05.md says the rules come from the bound source and does not list these two under "Claims without a bound source". The examples do not show the principles either: 103:1-3 is three verses of one short surah, not one verse explained by another elsewhere; 38:29 does not say that verses explain one another; and nothing illustrates the Sunnah. "The rule Shihab applies most" is also unsupported. Repair: bind a source for principles 1 and 3, use real cross-references and a Sunnah example confirmed by a qualified reader, update fig-U5-2, and correct the register. Evidence: specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1/logs/source-passage-checks.txt.
5. PEDAGOGY. A unit on tafsir never shows or names one. Step 4 of the method is "Consult tafsir. See how the trusted commentaries read it" (topic-02.mdx:41), but no commentary is named anywhere in the unit, in English or Urdu, and the Further reading lists none. The worked example's row for this step (topic-02.mdx:51) says what "the commentaries" teach with no citation. Learners cannot do step 4, yet ERQ 5 marks it. The Translate step is also not shown: the row quotes two English phrases and gives no word meanings. Repair: name at least one accessible commentary (the choice needs the owner or a qualified reader), cite it in the worked example, and show two or three words translated. Evidence: specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1/logs/source-passage-checks.txt.
6. ACCESSIBILITY. fig-U5-4 is a table that only sighted learners can read. Its alt text (topic-02.mdx, figures/unit-05.md) names the six surahs but none of the messages or lessons, and the SVG is loaded as an image, so its inner text is not exposed. The topic prose covers 93, 109, 110 and 112, but does not give the message and lesson for al-Kawthar (108) or al-Falaq (113); the summary on the assessment page has only a phrase for each. Learners need them for the activity and the summative task. Repair: make it a Markdown table, or put all six messages and lessons in the prose.
7. ASSESSMENT (production data, not MDX). The live quiz still serves the bank from before the cycle 1 repair. MCQ 9 still says "verses 2-5 each begin with wa-min sharri", the wrong statement cycle 1 reported, so learners still see it. The guidance at the foot of the page also gives the wrong letter for 6 of the 10 displayed items (1, 3, 5, 6, 8, 10): item 1 shows the right option as b and the page says C. Repair: owner or ops re-runs scripts/quiz/import-assessment-mcq.mjs --apply --course GUHQ-301 --unit 5 (it needs the service-role key, so this run did not). The wrong statement about scripture is reason to do this now. Evidence: specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1/renders/crop-live-mcq5-9.png, crop-live-mcq1-4.png and crop-live-mcq10.png.

## Uncertain

1. The Topic 5.1 activity (topic-01.mdx:72) gives pairs 5:33, a verse of severe punishments, and asks whether its wording is general and how to apply it. The unit does not explain the verse, its occasion or who may apply such rulings, and gives no expected answers for any of the three passages. A qualified reader should decide whether it stays. Replacing it with 2:114, already used in the topic, would avoid the question.
2. Drafting note 7 of the approved spec requires a qualified scholar for Unit 5 at G3, and this agent is not one. Points for that reader: the order of the sources of tafsir (fig-U5-1); the messages and lessons of the six surahs (fig-U5-4); "found him lost and guided him" for 93:7 (topic-02.mdx:60), which commentators usually explain and the unit does not; and "A teacher does not have to be a mufti to explain a clear verse" (topic-01.mdx:40), which has no source and is not listed as unsourced.

## Advisory

1. The sources of tafsir, promised in the topic opening and named in an outcome, are taught only by fig-U5-1, which sits in the classroom story with no text about it. The Companions are not explained. Add a short paragraph under "Introduction to tafsir" and move the figure there.
2. topic-01.mdx:24 says 22:4 "speaks of those who turn away from the truth". The verse speaks of whoever turns to the devil. Reword.
3. topic-01.mdx:64 says 2:114 was revealed about "a particular place of worship" without naming it, giving a source or saying that commentators differ. The example loses its point.
4. The Topic 5.1 summative task gives 2 marks for the occasion and allows 109:1-6, and ERQ 4 allows 109 as an example of the rule of generality. The occasion of 109 is never given or referenced.
5. sources/unit-05.md says it lists every verse cited but omits 5:33. texts/quran-translation.md does not list this unit's main verses (22:4, 92, 93, 109, 110, 113). al-Zarkashi, whose definition is quoted, is not named in the topic.
6. concepts/unit-05.md gives no concept to MCQs 6 and 9 and RRQs 2, 8 and 10.
7. figures/unit-05.md still says fig-U5-6 and fig-U5-7 are planned at prompt-only; both are placed.
8. Assessment wording: MCQs 8 and 9 have distractors no reader would choose; MCQ 9 is marked Apply but tests understanding; the instruction "keep to the length stated" does not fit RRQs 3, 5, 7, 8 and 10, which state none; in the Topic 5.2 mini-rubric the Partial level for suitability earns 0.
9. The live quiz shows raw asterisks, for example "*al-kaafirun*" (platform defect, all units).

## Limits

- The bundle was prepared in this job from a clean tree; no separate parent froze it.
- The A4 view was measured in print media; no PDF was made, as the brief directs.
- In the 360px screenshots images that load only on scrolling show as blank boxes. All are served and match the committed files.
- The Urdu mirror is outside G3 and was not reviewed. Most blocking faults will also be in it.
