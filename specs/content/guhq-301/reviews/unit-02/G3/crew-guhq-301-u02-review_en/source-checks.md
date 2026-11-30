# Source verification - GUHQ-301 Unit 2 G3

Independent re-retrieval on 2026-11-30 (this review), not reliance on the author's
2026-11-22 consultation notes. Raw logs: `logs-20261130T042153Z/verse-api-check.txt`
(40 verses, all HTTP 200) and the corpus/Crossref fetches recorded below.

## quran-translation (Quran.com, Saheeh International = translation 20)

Fetched via `api.quran.com/api/v4/verses/by_key/<key>?translations=20&fields=text_uthmani`
for every verse the unit quotes or cites: 1:1-2, 1:5, 2:2-3, 2:10, 2:20, 2:25, 2:30,
2:153, 2:156, 2:255, 2:282, 2:285-286, 3:52, 3:195, 7:143, 23:1, 55:46, 79:42, 93:3,
93:5, 94:5-6, 96:1-5, 109:1-6, 112:1-4. All 40 returned HTTP 200.

Spot comparisons (Arabic Uthmani + English):
- 1:2 `ٱلْحَمْدُ لِلَّهِ رَبِّ ٱلْعَالَمِينَ` "[All] praise is [due] to Allah, Lord of the
  worlds" - matches Topic 2.1 worked example (four nouns, one particle *li*).
- 1:5 `إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ` "It is You we worship and You we ask for
  help" - matches Topic 2.2 pronoun example.
- 3:195 `فَٱسْتَجَابَ لَهُمْ رَبُّهُمْ ... مِّن ذَكَرٍ أَوْ أُنثَىٰ` "And their Lord
  responded to them ... whether male or female" - matches Topic 2.2 classroom situation.
- 2:285 `... وَقَالُوا سَمِعْنَا وَأَطَعْنَا غُفْرَانَكَ رَبَّنَا وَإِلَيْكَ الْمَصِيرُ`
  "And they say, 'We hear and we obey. [We seek] Your forgiveness, our Lord, and to You is
  the [final] destination'" - matches Topic 2.4 worked translation table.
- 2:286 `لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا` "Allah does not charge a soul
  except [with that within] its capacity" - matches Topic 2.4 summative task.
- 112:3 `لَمْ يَلِدْ وَلَمْ يُولَدْ` "He neither begets nor is born" - matches the *lam*
  worked example; 109:2 `لَا أَعْبُدُ مَا تَعْبُدُونَ` "I do not worship what you worship"
  matches the *lā* example; 7:143 `لَن تَرَىٰنِي` "You will not see Me" matches *lan*;
  93:3 `مَا وَدَّعَكَ رَبُّكَ` "Your Lord has not taken leave of you" matches *mā*.
- 55:46 `جَنَّتَانِ` "two gardens" (dual); 3:52 `مُسْلِمُونَ` (sound masc. plural);
  2:285 `مَلَائِكَتِهِ وَكُتُبِهِ وَرُسُلِهِ` (three broken plurals + "His") - all match.
- 96:1-5: *iqraʾ* (96:1, 96:3 imperative), *khalaqa* (96:2 past), *ʿallama* (96:4-5 past).
  The Topic 2.3 worked table lists 96:1, 96:3, 96:4, 96:5 but omits 96:2 *khalaqa* (advisory).
- 2:20 `إِنَّ اللَّهَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ` and 23:1 `قَدْ أَفْلَحَ الْمُؤْمِنُونَ`
  match the emphasis examples; 94:5-6, 2:30, 2:156, 79:42, 93:5 match the preposition table.

English quotations in the unit are under 15 words and cited by surah/ayah, as the sources
file declares. Verse support: VERIFIED.

## quranic-arabic-corpus (corpus.quran.com)

- Root ك ت ب dictionary page (`qurandictionary.jsp?q=ktb`): "260 times as the noun *kitāb*"
  - matches the unit's exact "260".
- Word morphology at 2:2:2 (`wordmorphology.jsp?location=(2:2:2)`): "The second word of
  verse (2:2) is a **masculine** noun and is in the nominative case". The second word is
  *al-kitābu*. This CONTRADICTS Topic 2.2's claim "*Kitāb* is feminine in Urdu, and also in
  Arabic (by convention, not by marker)". *kitāb* is masculine in Arabic (2:2 also uses the
  masculine demonstrative *dhālika*). BLOCKING factual error.
- Root أ ل ه (`q=Alh`): "2699 times as the proper noun *allah*" - matches "over 2,600".
- Root ق و ل (`q=qwl`): "1618 times as the form I verb *qāla*" - matches "over 1,600".
- The remaining counts (*rabb* over 950, *yawm* over 400, *arḍ* over 450, *kāna* over 1,350,
  *āmana* over 800, *ʿalima* over 850, *jāʾa* over 270, *huwa* over 400, *hum* over 1,200,
  *alladhīna* over 1,200, *wa* over 20,000, *min* over 3,200) are declared rounded and
  approximate in `sources/unit-02.md`; the three spot-checks above and the exact *kitāb*
  count are consistent with that declaration.
- Grammar documentation (`documentation/grammar.jsp`) describes parts of speech "according
  to traditional grammar" (nouns, verbs, particles), supporting the three-kind framework.

## dukes-2010-treebank (Dukes, Atwell & Sharaf 2010, LREC)

- DOI `10.63317/5ca39mfekwbt` resolves on Crossref: "Syntactic Annotation Guidelines for the
  Quranic Arabic Dependency Treebank", Dukes/Atwell/Sharaf, LREC proceedings, 2010. VERIFIED.
- PDF fetched from `lrec-conf.org/proceedings/lrec2010/pdf/278_Paper.pdf` (619,987 bytes) and
  read with pdftotext. Section 2.1: "Each of these morphological segments is assigned a
  part-of-speech in traditional Arabic grammar" - matches the bound excerpt anchor
  (`sources/texts/dukes-2010-treebank.md`). The paper adopts traditional *i'rāb*, supporting
  the unit's framing (U2-02, U2-09).
- The bound excerpt honestly records that the paper does NOT itself print the three-part
  *ism/fi'l/harf* taxonomy or the conjugation/pronoun/negation tables; those are standard
  grammar confirmed against the Corpus. The unit's inline citation "(Dukes, Atwell & Sharaf,
  2010)" for the three-kind division is therefore supported via the Corpus's traditional
  framework rather than a verbatim taxonomy in the paper (advisory nuance, not a failure).

## Unverified attribution (uncertain)

Topic 2.1: "Studies of this data show that the top 300 root words and particles account for
roughly 70-80% of the entire text." This statistic was NOT found in any bound source checked
(corpus.quran.com home, documentation.jsp, qurandictionary.jsp, documentation/grammar.jsp,
or the LREC 2010 PDF). It is attributed to "studies of this data" without a bound citation
and is not declared under `sources/unit-02.md` "Claims without a bound source". The figure
is plausible and widely repeated, but the attribution is uncorroborated. UNCERTAIN finding:
bind a source for the coverage figure or declare it as an uncorroborated teaching estimate.

## muallim-ul-quran (guide-listed, unretrievable)

Named in the course overview as a guide recommendation; not cited for any claim in Unit 2.
`sources/unit-02.md` "Mapped-reading limits" records that no complete edition was found and
the text could not be consulted, under `D-2026-0001`. Because no prose claim relies on it,
this does not fail `sources` (G3 reference, unavailable source text). The declaration is
honest and complete.

## Pakistan-grounded example (uncertain)

Topic 2.4: "*ilā* appears in *ilā mashāʾ Allāh*". This is not a standard Urdu expression
(the common phrases are *mā shāʾ Allāh*, *fī amān Allāh*, *bismillāh*); *ilā mashāʾ Allāh*
could not be verified as actual usage. UNCERTAIN finding: replace with a real Urdu phrase
that contains the particle, or remove the example. The *bismillāh* and *fī amān Allāh*
examples in the same sentence are genuine.
