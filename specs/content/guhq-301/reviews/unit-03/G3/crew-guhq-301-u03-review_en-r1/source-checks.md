# Source checks - GUHQ-301 Unit 3 G3 (r1)

Retrieved 2026-11-30. Primary text and Saheeh International (translation 20) from
api.quran.com (saved: source-checks/quran-api-verses.txt). Word-by-word morphology from
corpus.quran.com/wordbyword.jsp (saved: source-checks/corpus-wordbyword.txt). Grammar
documentation from corpus.quran.com/documentation/condition.jsp and /verb.jsp (saved:
source-checks/corpus-documentation.txt). Dukes, Atwell & Sharaf (2010) LREC PDF from
lrec-conf.org (saved: source-checks/dukes-2010-excerpts.txt). The bound excerpt notes
(specs/content/guhq-301/sources/texts/) were read as committed and are consistent with
these retrievals.

## Verse-by-verse comparison

| Verse | Unit claim | Verified text / label | Verdict |
|---|---|---|---|
| 1:5 | iyyāka fronted before naʿbudu restricts worship to Allah alone | إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ; corpus 1:5:1 iyyāka PRON, 1:5:2 naʿbudu V 1st pl imperfect; SI "It is You we worship and You we ask for help." | supported |
| 2:2 | dhālika mubtada', al-kitābu khabar; nominal | ذَٰلِكَ ٱلْكِتَـٰبُ; corpus 2:2:1 DEM demonstrative, 2:2:2 N nominative | supported |
| 2:3 | fig-U3-4 active "razaqnā (we provided)" | 2:3:7 razaqnāhum = V 1st pl perfect + subject PRON + 3rd masc pl object PRON ("We have provided them") | form in verse is razaqnāhum, not bare razaqnā (advisory F5) |
| 2:20 | law conditional; shā'a llāhu condition; la-dhahaba result; both active | corpus 2:20:14 COND conditional particle; 2:20:15/17 perfect verbs; SI matches | supported |
| 2:25 | bashshiri imperative, hidden doer; object alladhīna āmanū; ruziqū passive | corpus 2:25:1 V form II imperative; 2:25:14 ruziqū V 3rd masc pl passive perfect | supported |
| 2:91 | qīla passive; anzala active (doer Allah); unzila passive; worked example calls āminū the result clause | corpus 2:91:2 qīla passive perfect, 2:91:4 āminū imperative, 2:91:6 anzala perfect, 2:91:8 qālū perfect, 2:91:11 unzila passive perfect; SI "And when it is said to them, 'Believe...', they say, 'We believe...'" | voice labels supported; the jawāb of idhā is qālū nu'minu, NOT āminū (blocking F4) |
| 2:148 | quotes وَلِكُلِّ وِجْهَةٍ هُوَ مُوَلِّيهَا; li-kulli wijhatin = fronted khabar, huwa = mubtada'; rendering "And for every direction is one that He turns it" | Uthmani وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا; corpus 2:148:1 walikullin N genitive indefinite, 2:148:2 wij'hatun N nominative feminine indefinite; SI "For each [religious following] is a [prayer] direction toward which it faces." | misquotation (wrong case endings) + analysis built on it + non-SI rendering presented as the unit's translation (blocking F3) |
| 2:152 | udhkurū imperative, wāw fā'il, nī object; adhkur-kum second verbal sentence | corpus 2:152:1 V imperative + subject PRON + 1st sing object PRON; 2:152:2 V 1st sing imperfect jussive + object PRON | supported (transliteration "waāw" advisory F6) |
| 2:157 | ulā'ika mubtada', rest khabar | corpus 2:157:1 DEM plural demonstrative; 2:157:3 ṣalawātun N nominative | supported |
| 2:183 | kutiba passive, doer (Allah) unnamed | corpus 2:183:4 kutiba V 3rd masc sing passive perfect; 2:183:6 l-ṣiyāmu N nominative (nā'ib fā'il) | supported |
| 2:282 | idhā condition word; tadāyantum... condition; fa-ktubūhu result with linking fa | corpus 2:282:4 idhā T time adverb; 2:282:10 fa-uk'tubūhu RSLT result particle + imperative | supported |
| 2:284 | in conditional; tubdū... aw tukhfūhu condition; yuḥāsib-kum bihi llāh result; quotes مَا فَىٓ أَنفُسِكُمْ | Uthmani مَا فِىٓ أَنفُسِكُمْ (kasra); corpus 2:284:8 COND, 2:284:15 yuḥāsib'kum V form III imperfect jussive | clause analysis supported; Arabic spelling فَىٓ wrong, should be فِىٓ (blocking F2) |
| 99:1 | zulzilat passive perfect; al-arḍu nā'ib fā'il | corpus 99:1:2 zul'zilati V 3rd fem sing passive perfect; 99:1:3 l-arḍu N nominative | supported |
| 99:2 | akhrajati active; al-arḍu fā'il | corpus 99:2:1 wa-akhrajati V 3rd fem sing form IV perfect (active); 99:2:2 l-arḍu N nominative | supported |

## Grammar-framework claims

- "The corpus marks a passive verb 'passive' and a conditional word 'time adverb'" (index.mdx):
  confirmed by the word-by-word labels above and condition.jsp ("idhā is tagged as a time adverb
  ẓarf zamān since it is a conditional particle used in a temporal sense").
- nā'ib fā'il as the passive subject representative: confirmed by verb.jsp ("every verb in the
  passive voice must be linked... nā'ib fā'il... the subject of a passive verb") and by the LREC
  paper section 3.1 ("Passive verbs do not have subjects... a role named nā'ib fā'il... 'passive
  subject representative'") and its relation table (pass = Passive subject).
- Conditional = sharṭ + jawāb sharṭ introduced by a condition word: confirmed by condition.jsp.
- The three sentence-type definitions and the mubtada'/khabar, fi'l/fā'il/maf'ūl bihi parts are
  standard teaching content; the sources file defers their confirmation to G3 (drafting note 7).
  They are correct as grammar, but the Arabic term for "sentence" is misspelt جبملة for جملة in
  three definitions (blocking F1).

## Frequency claim ("the passive is common")

sources/unit-03.md declares this as a reading observation needing G3 confirmation, supported by
counted examples. Confirmed: the retrieved verses alone carry qīla, unzila, ruziqū, kutiba,
zulzilat, duʿū, yuḍārra and utū as passives, and the passive is a recognised frequent feature of
Qur'anic style. The claim is honest and proportionate; it is not stated as a corpus count.

## Unretrievable mapped reading

muallim-ul-quran is named in the course overview but cited for no claim; sources/unit-03.md
records that its text could not be consulted under D-2026-0001. No prose relies on it, so this
does not fail sources. The declaration is honest and complete.

## Source-list accuracy

sources/unit-03.md:3 lists 2:90 among verses "the unit quotes or cites", but the English unit
does not cite 2:90 (advisory F10). All other listed verses are cited and were checked.

## Religious-content check (drafting note 7)

Note 7 scopes the qualified-scholar requirement to interpretation (Units 5-6). Unit 3 is grammar;
its religious content is the Qur'anic quotations and the standard grammatical framework, both
verified here against the primary text and the corpus. The banner (fig-U3-5) was inspected in the
rendered index: it shows teachers and pupils, no sacred person and no readable scripture or
calligraphy, matching the owner ruling of 2026-11-09 recorded in figures/unit-03.banner.md. This
agent is not a qualified scholar; the grammar confirmations above are the reviewer's own, and the
scholar requirement for Units 5-6 is untouched.
