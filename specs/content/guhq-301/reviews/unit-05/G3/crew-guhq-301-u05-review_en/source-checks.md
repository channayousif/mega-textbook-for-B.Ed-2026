# GUHQ-301 Unit 5 G3 - Independent source checks

Reviewer: agent:qwen (advisory). Re-retrieved 2026-11-30. Raw logs in
`logs-20261130T092211Z/quran-api-retrieval.txt`, `locator-checks.txt`, and the Kadir PDF
extract `.crew/kadir.txt` (publisher PDF, 12 pp.). The bound paraphrase
`specs/content/guhq-301/sources/texts/kadir-2022-asbab.md` was read first, then independently
re-verified against the publisher PDF and the Quran.com API.

## Qur'anic text (api.quran.com, Uthmani + Saheeh International translation 20 + ruku')

Every verse the unit cites was re-fetched: 2:114, 5:33, 22:4, 38:29, 47:24, 54:17, 92:17-18,
93:1-8, 103:1-3, 108:1-3, 109:1-6, 110:1-3, 112:1-4, 113:1-5.

- **103:1-3** - 103:1 = وَٱلْعَصْرِ only; 103:2 = إِنَّ ٱلْإِنسَـٰنَ لَفِى خُسْرٍ; 103:3 = the
  exception. topic-01 principle 1 ("the oath in verse 1 and the exception in verse 3") and
  fig-U5-2 ("103:1-3 read together explain 'loss'") use the correct division. Unit 5 does NOT
  repeat Unit 4's 103:1/103:2 numbering defect.
- **113:2-5 (MCQ 9 stem)** - 113:2 = مِن شَرِّ مَا خَلَقَ ("From the evil of that which He
  created", **no wāw**); 113:3 = وَمِن شَرِّ غَاسِقٍ; 113:4 = وَمِن شَرِّ ٱلنَّفَّـٰثَـٰتِ;
  113:5 = وَمِن شَرِّ حَاسِدٍ. Only verses 3-5 begin with *wa-min sharri*; verse 2 begins with
  *min sharri*. MCQ 9's stem "verses 2-5 each begin with 'wa-min sharri'" is therefore wrong for
  verse 2. **Blocking** (shared with assessment).
- **22:4** - SI: "It has been decreed for him [i.e., every devil] that whoever **turns to him** -
  he will misguide him and will lead him to the punishment of the Blaze." topic-01 quotes it as
  "whoever **takes him as a protector**", which is not the SI wording (nor the Kadir article's own
  rendering "whoever turns to him"). The meaning of تَوَلَّاهُ is preserved, but the quotation is
  presented as verbatim SI and diverges. **Advisory** (quotation fidelity).
- **38:29, 47:24, 54:17** - reflection / "made easy for remembrance" quotations match SI
  (38:29 quote is a faithful 16-word substring).
- **92:17-18** - وَسَيُجَنَّبُهَا ٱلْأَتْقَى / ٱلَّذِى يُؤْتِى مَالَهُۥ يَتَزَكَّىٰ; SI "But the
  righteous one will avoid it / [He] who gives [from] his wealth to purify himself." The unit's
  joined quote is faithful (brackets dropped). al-atqa = ٱلْأَتْقَى confirmed.
- **93:1-8, 108, 109, 110, 112** - all match the unit's glosses. 109:2-5 carry the paired "I do
  not worship what you worship" forms (topic-02, MCQ 8 correct). 110:3 SI "Then exalt [Him] with
  praise of your Lord and ask forgiveness of Him" (unit drops the bracket, 14 words). 112 =
  One / al-Ṣamad / neither begets nor born / no equivalent.
- **2:114** - SI "And who are more unjust than those who prevent the name of Allāh from being
  mentioned ... in His mosques". The unit's occasion claim ("revealed about a particular place of
  worship") is accurate: al-Wahidi (Ibn ʿAbbās via al-Kalbi) reports Titus the Roman and his
  Christian army sacking Jerusalem; Ibn Kathir / al-Ṭabari discuss Jerusalem vs the Quraysh
  preventing worship at the Kaʿba. Either way a specific place-of-worship occasion with general
  wording. Kadir (2022) lists 2:114 among Shihab's generality-rule examples. Verified, no defect.

## Quotation length vs the sources file's own claim

`sources/unit-05.md` states "English quotations are under 15 words". Four quotations exceed 15:
22:4 (~26 words), 38:29 (16), 2:114 (18), 92:17-18 (17). **Advisory** (the register overclaims;
style-guide Citation format expects short quotations).

## Kadir et al. (2022) - DOI 10.6007/ijarbss/v12-i6/13322

- Crossref: title "The Rules of Interpretation: Review on Asbab Al-Nuzul in Tafsir Al-Mishbah",
  IJARBS 12(6), published 2022-06-07. OpenAlex **W4283369090 resolves to the SAME paper** (DOI
  matches, diamond OA) - no Unit-4-style wrong-ID problem.
- Publisher PDF read: al-Zarkashi definition "a set of knowledge employed to have the best
  understanding of the Qur'an ..." - the unit's quoted phrase is a **verbatim substring**, correctly
  attributed to Kadir et al. quoting the classical definition. Three purposes (recited / understood
  / acted on) confirmed.
- Generality rule "al-ʿibrah bi ʿumum al-lafz la bi khusus al-sabab" / "the rulling should be
  derived based on the generality of the text and not on the particularity of the reason" confirmed.
- 22:4 revealed about al-Nadar ibn al-Harith, general warning (incl. Abu Jahl, Ubay ibn Khalaf,
  later rebels) - matches topic-01, fig-U5-2, RRQ 3, ERQ 1.
- 92:17-18: al-Suyuti argued from the grammar of al-atqa (elative, singular, definite article of
  prior knowledge → specific, Abu Bakr); the study judges his argument stronger - matches topic-01
  and ERQ 2 exactly.
- 5:33 revealed about al-ʿUrayniyyin, general wording - matches the activity passage choice.

## Al-Hilali (2026) - DOI 10.31185/lark.5636

Crossref resolves: "Comparative Assessment of Literal vs. Interpretive Approaches in English
Translations of the Holy Quran", Lark 18(3), 2026-07-01. The topic-01 claim (translations sit on a
literal-interpretive spectrum) is supported, and the bound text
`sources/texts/al-hilali-2026-literal-interpretive.md` exists. **But Al-Hilali is cited in topic-01
prose and Further reading yet is NOT registered in `sources/unit-05.md`** (which lists only
quran-translation and kadir-2022-asbab). The Dukes Quranic Arabic Corpus, cited in topic-02 Further
reading, is likewise unregistered. **Advisory** (register completeness; the claims themselves are
supported).

## Claims without a bound source (sources file disclosure)

The sources file honestly discloses the teaching routines, the ordering of the sources of tafsir,
and the six surahs' messages/lessons as original/standard classroom content needing G3 judgement.
Those are feasible and sound. The third mapped reading `tafseer-talim-ul-quran` is declared
unretrievable under D-2026-0001 and is not cited for any claim - acceptable per the G3 rubric.