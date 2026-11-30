# GUHQ-301 Unit 4 - Source verification (G3)

Reviewer: agent:qwen, run crew-job:guhq-301-u04-review_en. Independent re-retrieval on 2026-11-30
(the sources file records the author's consultation on 2026-11-22). Rendered input identity for
figure/asset checks: deployed SHA a5f8204fa010252f3405d146454625832cd7503d (matches HEAD for the
unit's English dir and figure dir; see limitations.md).

## Qur'anic verse texts and translations (Quran.com API v4, translation 20 = Saheeh International)

Retrieved live on 2026-11-30. Uthmani text + Saheeh International both fetched.

- **103 (al-Asr)** - the API returns THREE verses:
  - 103:1 = `وَٱلْعَصْرِ` -> "By time,"
  - 103:2 = `إِنَّ ٱلْإِنسَـٰنَ لَفِى خُسْرٍ` -> "Indeed, mankind is in loss,"
  - 103:3 = `إِلَّا ٱلَّذِينَ ءَامَنُوا۟ وَعَمِلُوا۟ ٱلصَّـٰلِحَـٰتِ وَتَوَاصَوْا۟ بِٱلْحَقِّ وَتَوَاصَوْا۟ بِٱلصَّبْرِ` -> "Except for those who have believed and done righteous deeds and advised each other to truth and advised each other to patience."
  - **This contradicts the unit's worked example**, which labels all five words
    `وَٱلْعَصْرِ إِنَّ ٱلْإِنسَـٰنَ لَفِى خُسْرٍ` as "103:1" (fig-U4-2, the Split step, fig-U4-1,
    fig-U4-3, MCQ 2, RRQ 1, ERQ 1/2). That span is 103:1-2. Blocking finding 1.
- **113 (al-Falaq)** 1-5 matches the unit's refuge/list rendering ("Say, I seek refuge in the Lord
  of daybreak" / "From the evil of that which He created" / ... ). Verified.
- **108 (al-Kawthar)** 1-3 matches ("Indeed, We have granted you, [O Muhammad], al-Kawthar." / "So
  pray to your Lord and offer sacrifice [to Him alone]." / "Indeed, your enemy is the one cut
  off."). Verified.
- **102 (at-Takathur)** 1-8 matches the unit's movement example (Competition in increase ... visit
  the graveyards ... No! You are going to know ... see the Hellfire ... eye of certainty ... asked
  that Day about pleasure). Verified.
- **2:153** Uthmani `...بِٱلصَّبْرِ وَٱلصَّلَوٰةِ...` confirms the word for prayer is written
  ٱلصَّلَوٰةِ with the wāw + dagger-alif shape, supporting the unit's "extra wāw shape" reading rule.
  Verified.
- **16:71-76** confirmed as the tenth ruku' of al-Nahl by the Rafei abstract itself (below).

## Quranic Arabic Corpus (corpus.quran.com) - morphology

- `(103:1:1)` = **wal-ʿaṣri "By the time"**, P - prefixed preposition (oath lām), noun masculine
  genitive, root ʿayn-ṣād-rā. Confirms 103:1 is ONLY وَالْعَصْرِ.
- `(103:2:1)` = "The first word of verse **(103:2)** is an accusative particle which belongs to a
  special group of words known as **inna** and her sisters (ان واخواتها)". Confirms (a) إِنَّ is in
  **103:2**, not 103:1 (blocking finding 1), and (b) the transliteration is **inna**, not "innā"
  (blocking finding 3). The unit's own figures (fig-U4-1/2/3) correctly use "inna".

## Ruku' numbers (558-ruku division)

Verified against a complete 558-ruku index (shareforsadqah.com/en/ruku/NNN, opened):
- 103 al-Asr = **547** (3 verses) - matches the unit.
- 108 al-Kawthar = **552** (3 verses) - matches.
- 112 al-Ikhlas = **556** (4 verses) - matches.
- 113 al-Falaq = **557** (5 verses) - matches.
- 114 an-Nas = 558 (final ruku), consistent with the unit's 549-558 range for 105-114.
The sources file attributes these to "the same API"; the public Quran.com API does not expose a
ruku field, but the numbers themselves are correct against the standard 558-ruku index.

## The ruku' marker symbol (blocking finding 2)

Web verification (Unicode 14095 Quranic-marks proposal; graphemica.com/06DD; koran.center/en/help;
kitaab.academy divisions; British Library juz-markers note, all opened):
- **۝ U+06DD is "ARABIC END OF AYAH"** - the rosette that frames the verse (ayah) number. It marks
  the end of EVERY verse, not a ruku'.
- The end of a **ruku'** is marked by the letter **ʿayn (ع)** - a small high ʿayn (U+08D6) in the
  text, or a full ع in the margin (Indo-Pak tradition, with three counts).
- The unit's claim "The symbol ۝ with a number marks its [a ruku'] end in many mushafs" is
  therefore factually wrong, and it is baked into topic-03 (situation, explanation, misconception,
  retrieval Q1, summary), MCQ 1 option B (the keyed answer), RRQ 8's model answer, and the
  unit-assessment summary. Repair: the ruku' is marked by ع, not ۝.

## Scholarly sources - DOIs and abstracts

- **abdelfattah-2025-tajweed** (arXiv:2509.00094, DOI 10.48550/arXiv.2509.00094): DataCite confirms
  the DOI (2025). arxiv.org/abs/2509.00094 abstract confirms "the rigorous recitation rules
  (Tajweed) established through the efforts of Muslim scholars, making highly effective assessment
  possible" - supports the unit's tajwid description. Crossref does not index arXiv DOIs (expected);
  DataCite is the correct registry. Verified.
- **al-hilali-2026-literal-interpretive** (DOI 10.31185/lark.5636): Crossref confirms "Comparative
  Assessment of Literal vs. Interpretive Approaches ...", Lark 18(3), 2026. OpenAlex **W7166681371**
  (the ID the sources file cites) abstract confirms the literal/interpretive spectrum, Nida's formal
  vs dynamic equivalence, and "improbable to find a fully literal or fully interpretive translation
  ... a spectrum". Supports U4-02/U4-04. Verified.
- **rafei-2024-ruqu** (DOI 10.37264/jiqs.v3i2.7): Crossref confirms "Rukūʿ as a Semantic Unit ...
  Case Study of the Tenth Rukūʿ of Surah al-Naḥl", J. Interdisciplinary Qur'anic Studies 3(2), 2024.
  The correct OpenAlex record is **W7165405460**; its abstract confirms the ruku' as a semantic unit,
  the case study of Q. 16:71-76, the topic sentence / supporting statements / transitional sentence /
  concluding sentences, and that neglecting ruku' divisions leads to "semantic discontinuity,
  disruption of textual coherence, deviation from the surah's main objective, and reader confusion".
  Supports U4-07/U4-08. **However, sources/unit-04.md cites OpenAlex W4206656713, which resolves to a
  DIFFERENT paper** ("Structural and Thematic Coherence in Qur'ānic Sūrahs (Taswīr) ... Sūrat
  Al-Nisā' as a model", DOI 10.29117/jcsis.2022.0321). The DOI, citation and claims are correct and
  genuinely supported by the real paper; only the recorded OpenAlex locator is wrong. Advisory
  finding 5 (repair the OpenAlex ID to W7165405460).

## Unverifiable / declared sources

None. Every cited source was retrievable. `fehm-ul-quran-urdu` is named in the spec as a category of
Urdu translations, not a single work, and is cited for no claim (the unit tells learners to compare
"an Urdu translation you trust"). No D-2026-0001 declaration is needed or relied upon.

## Classroom routines

The word-by-word relay, two-translations comparison and one-surah-one-theme group task are original
teaching designs (declared under "Claims without a bound source"), not empirical claims. Judged
feasible for the stated Pakistani/Sindhi Class 8-9 context (see pedagogy evidence).
