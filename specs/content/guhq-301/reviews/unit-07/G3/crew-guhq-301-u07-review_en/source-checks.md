# GUHQ-301 Unit 7 - G3 independent source checks

Reviewer: agent:claude-crew (crew job guhq-301-u07-review_en). Independent of the author run
(crew-job:guhq-301-u07-author). All retrieval done 2026-12-13 from the live services named
below. Raw responses are saved under `logs-20261213T155501Z/`.

## 1. Qur'anic text and Saheeh International (api.quran.com, translation 20)

Retrieved with `https://api.quran.com/api/v4/verses/by_key/<surah:ayah>?translations=20&fields=text_uthmani`
for every verse the unit quotes or cites: 103:1-3, 2:255, 38:29, 83:1-3, 3:159, 17:23-24, 4:36,
30:21, 5:2, 42:38, 49:11-12, 108:1-3, 110:1-3, 107:1-7, 112:1-4, 113:1-5 and 1:1-7.
Raw JSON: `logs-20261213T155501Z/quran-api-verses.txt`.

Results:

- 103:1-3 Uthmani text matches the unit's block quote exactly (the unit adds the waqf sign
  and a leading-space variant on 103:1; no word differs). Verse divisions 1/2/3 correct.
- 107:1-7 Uthmani text matches the unit's block quote exactly (the unit adds the small waqf
  sign after فَوَيْلٌ and سِنَةٌ/نَوْمٌ; no word differs).
- 2:255 extract matches the API wording except that the unit writes لَآ where the API has
  لَآ (the same madd letters in two Uthmani conventions) and adds the small waqf sign. No
  word differs.
- English quotations follow Saheeh International: 38:29 (partial), 3:159, 5:2, 42:38 match
  the API text verbatim; 83:1-3, 17:23-24, 4:36, 30:21, 49:11-12 are faithful paraphrases or
  short quotations of the same API text.
- Discrepancy (advisory F3): the unit's 2:255 "communicative, meaning-based translation
  (Saheeh International)" reads "the Sustainer of [all] existence". Quran.com translation 20
  reads "the Self-Sustaining" for 2:255. The unit's wording matches the quranx "Sahih Intl"
  text exactly ("the Sustainer of [all] existence"), so it is a real Saheeh International
  rendering, but it is not the edition named in `sources/unit-07.md` (Quran.com translation
  20). Either re-quote the cited edition or cite the edition used.

## 2. Quranic Arabic Corpus (corpus.quran.com)

Word-by-word and word-morphology pages for 103:1-3 and 2:255, retrieved 2026-12-13. Raw HTML:
`logs-20261213T155501Z/corpus-103-wordbyword.html` and
`logs-20261213T155501Z/corpus-2-255-wordbyword.html`.

The unit's parsing is corpus-accurate:

| Unit claim | Corpus | Verdict |
|---|---|---|
| وَٱلْعَصْرِ: wa of oath + genitive noun, root ع ص ر | P (wa, oath) + N genitive, root ʿayn ṣād rā | confirmed |
| إِنَّ: accusative particle | ACC accusative particle | confirmed |
| ٱلْإِنسَـٰنَ: ism inna, accusative | N accusative, root أ ن س | confirmed |
| لَفِى: emphatic lam + preposition | EMPH lām + P preposition (لام التوكيد) | confirmed |
| خُسْرٍ: genitive indefinite noun, root خ س ر | N genitive indefinite, root khā sīn rā | confirmed |
| إِلَّا: exceptive particle | EXP exceptive particle | confirmed |
| ٱلَّذِينَ: relative pronoun | REL masculine plural relative pronoun | confirmed |
| ءَامَنُوا۟: 3mp perfect, root أ م ن | V 3mp form IV perfect, root hamza mīm nūn | confirmed |
| وَعَمِلُوا۟: 3mp perfect, root ع م ل | V 3mp perfect | confirmed |
| ٱلصَّـٰلِحَـٰتِ: accusative feminine plural, root ص ل ح | N accusative feminine plural active participle, root ṣād lām ḥā | confirmed |
| وَتَوَاصَوْا۟: form VI 3mp perfect, root و ص ي | V 3mp form VI perfect, root wāw ṣād yā | confirmed |
| بِٱلْحَقِّ / بِٱلصَّبْرِ: bi + genitive noun | P + N genitive | confirmed |
| 2:255 الله: nominative proper noun | PN nominative proper noun | confirmed |
| 2:255 لا: negative particle | NEG negative particle | confirmed |
| 2:255 إِلَّا هُوَ: exceptive particle + independent pronoun | EXP + PRON | confirmed |
| 2:255 ٱلْحَىُّ / ٱلْقَيُّومُ: nominative | N nominative / ADJ nominative | confirmed |
| 2:255 لَا تَأْخُذُهُۥ: negative + imperfect + object pronoun | NEG + V 3fs imperfect + PRON object | confirmed |
| 2:255 سِنَةٌ / نَوْمٌ: nominative nouns | N nominative feminine / masculine | confirmed |

Technical nit (advisory F6): the unit calls القيوم "intensive form fay'ul". The corpus message
on 2:255:7 gives the measure فَعُّول (fa''ūl / fa'ūl), the intensive form; "fay'ul" is not the
measure of قَيُّوم.

## 3. Lark article (Al-Hilali, 2026), DOI 10.31185/lark.5636

PDF fetched from the publisher (10 pages) and read. Verified: title "Comparative Assessment of
Literal vs. Interpretive Approaches in English Translations of the Glorious Quran"; author
"Lect. Asim Mahdi Al-Hilali", University of Wasit; Lark Journal of Philosophy, Linguistics,
and Social Sciences 18(3), July 2026, pp. 771-780; received 2026-04-29, accepted 2026-05-27,
online 2026-07-01. The abstract and section 3 ("The Spectrum of Approaches") support the
unit's claim: translation sits on a spectrum between literal and interpretive approaches,
using Nida's formal versus dynamic equivalence, and it is improbable to find a fully literal
or fully interpretive translation.

Citation errors (advisory F2): the unit's Further reading gives the title as "The spectrum of
translation approaches: Formal versus dynamic equivalence in Quranic rendering" and the
author as "Al-Hilali, A. J."; the actual title and author are above (Asim Mahdi Al-Hilali).

## 4. Kadir et al. (2022), DOI 10.6007/ijarbss/v12-i6/13322

Publisher PDF fetched (12 pages) and read. Verified: "The Rules of Interpretation: Review on
Asbab Al-Nuzul in Tafsir Al-Mishbah", Najib Abdul Kadir, Mohd Akil Muhamed Ali, Mohd Farhan
Md Ariffin, Abur Hamdi Usman, IJARBSS 12(6), 2022, pp. 1464-1475. The abstract and discussion
state the rule "the ruling should be derived based on the generality of the text and not on
the particularity of the reason" and name it al-'ibrah bi 'umum al-lafz la bi khusus
al-sabab. This supports the unit's U7-04 claim and the ERQ 4 / MCQ 8 items.

## 5. Abdelfattah, Khalil and Abbas (2025), arXiv:2509.00094

arXiv abstract page fetched. Verified title "Automatic Pronunciation Error Detection and
Correction of the Holy Quran's Learners Using Deep Learning" and authors Abdullah
Abdelfattah, Mahmoud I. Khalil, Hazem Abbas. The abstract supports the unit's framing of
tajwid as rigorous recitation rules established by Muslim scholars. The specific list
(ghunnah, tafkhim, madd) is standard tajwid content, not stated in the abstract (advisory F9).

## 6. Dukes, Atwell and Sharaf (2010), LREC 2010

PDF fetched from the LREC proceedings (6 pages) and read. Verified title "Syntactic Annotation
Guidelines for the Quranic Arabic Dependency Treebank"; the printed proceedings pages are
1822-1827. The paper supports the unit's framing of the Corpus as a traditional-grammar
dependency treebank. Citation error (advisory F2): the unit gives the pages as 278-283; the
proceedings pages are 1822-1827 (278 is the PDF file number).

## 7. Source-text availability

Every bound source was retrievable and read (Quran.com API text and translation; corpus
word-by-word and morphology; the Lark, Kadir and Dukes PDFs; the arXiv abstract). No source
needed an "Unverifiable sources" declaration. The mapped reading `muallim-ul-quran` is not
cited for any claim in Unit 7, so its absence does not affect `sources`.
