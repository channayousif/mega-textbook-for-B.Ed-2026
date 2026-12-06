# GUHQ-301 Unit 6 - G3 independent source checks

Reviewer: agent:qwen (crew job guhq-301-u06-review_en). Re-retrieved live on 2026-11-30
against api.quran.com (Uthmani text + Saheeh International translation id 20) and OpenAlex.
Raw responses were fetched to scratch and the relevant bytes are quoted below. The unit's
own `sources/unit-06.md` declares its quotations "concise and cited by surah and ayah"; the
checks below judge whether each quotation is faithful to the cited text, not whether it is
word-for-word identical.

## Qur'anic text and translation (api.quran.com, translation 20 = Saheeh International)

### Surah al-Duha 93:1-3 (topic-01.mdx asbab example 1)
Uthmani: 93:1 وَٱلضُّحَىٰ · 93:2 وَٱلَّيْلِ إِذَا سَجَىٰ · 93:3 مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ
SI: 93:1 "By the morning brightness" · 93:2 "And [by] the night when it covers with darkness" ·
93:3 "Your Lord has not taken leave of you, [O Muhammad], nor has He detested [you]."
Unit quotation: "By the morning brightness, and by the night when it grows still, your Lord
has not forsaken you, nor is He displeased."
Verdict: FAITHFUL concise paraphrase. "grows still" renders سَجَىٰ (grow still/dark), "has not
forsaken you" = مَا وَدَّعَكَ, "nor is He displeased" = وَمَا قَلَىٰ (qalā, detest/displease).
Meaning and verse division (1-3) correct. Disclosed as concise; not a defect.

### Surah al-Duha 93:9-10 (topic-01.mdx gradual-reform example)
SI: 93:9 "So as for the orphan, do not oppress [him]." · 93:10 "And as for the petitioner, do
not repel [him]."
Unit quotation: "So as for the orphan, do not oppress him; and as for the beggar, do not repel him."
Verdict: FAITHFUL. "beggar" renders ٱلسَّآئِلَ (the asker/petitioner); meaning preserved.

### Surah al-Kawthar 108:1-3 (topic-01.mdx asbab example 2; fig-U6-3)
Uthmani: 108:1 إِنَّآ أَعْطَيْنَـٰكَ ٱلْكَوْثَرَ · 108:2 فَصَلِّ لِرَبِّكَ وَٱنْحَرْ · 108:3 إِنَّ شَانِئَكَ هُوَ ٱلْأَبْتَرُ
SI: "Indeed, We have granted you, [O Muhammad], al-Kawthar. So pray to your Lord and offer
sacrifice [to Him alone]. Indeed, your enemy is the one cut off."
Unit quotation: "Indeed, We have granted you al-Kawthar (abundance). So pray to your Lord and
sacrifice. Indeed, your enemy is the one cut off."
Verdict: FAITHFUL. The "(abundance)" gloss for al-Kawthar is standard (kawthar = abundant good);
bracketed SI insertions omitted as disclosed concision. Whole-surah division 1-3 correct.

### Surah al-Hujurat 49:13 (RRQ 10 model answer)
SI: "O mankind, indeed We have created you from male and female and made you peoples and tribes
that you may know one another. Indeed, the most noble of you in the sight of Allah is the most
righteous of you..."
Unit model: "people were made into nations and tribes only to know one another, establishing
piety (taqwa) as the sole standard of honor before God."
Verdict: FAITHFUL paraphrase of 49:13 (li-taʿārafū = to know one another; atqākum = most
righteous/pious). Correct verse reference.

### Surah al-Ma'un 107:1-7 (activity; ERQ 5)
SI: denies the Recompense (1), drives away the orphan (2), does not encourage feeding the poor
(3), woe to those who pray but are heedless (4-5), make show (6), withhold [simple] assistance
(7, ٱلْمَاعُونَ).
Unit: "denying the Day of Judgement, repelling the orphan, withholding small kindnesses" and
"refusing small household utensils (al-ma'un)".
Verdict: FAITHFUL. al-ma'un = small kindnesses/household utensils is the standard classical gloss.

### 5:3, 22:4 (classification example; RRQ 7 option)
5:3 SI includes "This day I have perfected for you your religion..." - the unit's claim that
5:3 is Madani (Farewell Pilgrimage, 10 AH) is the dominant textbook position; verified the verse
text exists and carries the completion wording. 22:4 is taught in Unit 5 (topic-01.mdx:49,56)
with the generality rule and the al-Nadar ibn al-Harith occasion, so RRQ 7's "al-Duha or 22:4"
option rests on the stated Unit 5 prerequisite. (Unit 5's own 22:4 wording is a Unit 5 matter,
out of scope here.)

## Occasion-of-revelation (asbab) claims
- al-Duha: pause of revelation (fatrat al-wahy) + opponents mocking "his Lord had abandoned him"
  -> standard asbab (al-Wahidi/al-Suyuti). Consistent with the unit's cited tradition.
- al-Kawthar: al-As ibn Wa'il mocking the Prophet as abtar after his infant son's death ->
  standard asbab. The unit names no son (reports differ), which is appropriate.
- "Most of the Qur'an revealed initially (ibtidā'an) without a preceding event" -> standard
  (al-Suyuti, al-Itqan). The misconception correction is accurate.
These are paraphrased consensus knowledge, declared as such in sources/unit-06.md "Claims
without a bound source". No invented reference.

## Makki/Madani classification and timeline (fig-U6-1, fig-U6-2)
- Chronological criterion (pre-/post-Hijrah, 622 CE) as primary standard: correct (al-Suyuti).
  13 Makki years (610-622) + 10 Madani years (622-632) = 23: correct.
- 5:3 / Farewell Pilgrimage (10 AH) classed Madani despite Makkah location: correct illustration
  of the chronological-over-geographical rule.
- fig-U6-1 events checked against standard seerah: 610 first revelation (Hira, 96:1-5); 613
  public call (Safa); 617-619 boycott; 622 Hijrah/Madinah; 624 (2 AH) Badr + fasting prescribed;
  628 (6 AH) Hudaybiyyah + Surah al-Fath (48); 632 (10 AH) Farewell Pilgrimage + 5:3. All correct.
  The "620-621 CE: Year of Sorrow and Miraj" label sits within the +/-1-year variance of seerah
  chronologies (Year of Sorrow commonly 619/620, Miraj 620/621); the sources file declares these
  consensus knowledge. Recorded as checked-with-variance, not a defect.
- fig-U6-2 four dimensions (period, themes, style/length, address) match the prose exactly.

## Bibliographic locator (kadir-2022-asbab)
OpenAlex W4283369090 AND doi:10.6007/ijarbss/v12-i6/13322 both resolve to the SAME work:
"The Rules of Interpretation: Review on Asbab Al-Nuzul in Tafsir Al-Mishbah" (2022),
International Journal of Academic Research in Business and Social Sciences, vol 12 issue 6,
authors Najib Abdul Kadir; Mohd Akil Muhamed Ali; Mohd Farhan Md Ariffin; Abur Hamdi Usman.
Diamond OA, PDF at hrmars.com/papers_submitted/13322/. The locator is CORRECT (contrast Unit 4's
mismatched rafei OpenAlex ID). The unit's citation form (Abdul Kadir, N., Muhamed Ali, M. A.,
Md Ariffin, M. F., & Usman, A. H.) matches these authors. The abstract confirms the paper's two
rules emphasise "the ruling should be derived based on the generality of the text and not on the
particularity of the reason" - exactly the rule the unit attributes to it (al-ʿibrah bi ʿumum
al-lafz). The attributed claims (asbab as a pillar of tafsir; the generality rule; context as a
safeguard) are supported by the paper's stated scope. Pages 1464-1475 are not in the OpenAlex
biblio (first_page/last_page null) but the volume/issue match; the page range is the journal's and
is not contradicted by any retrieved metadata.

## Sources-file accuracy finding (advisory)
sources/unit-06.md lists "2:114, 2:183, 2:275, ... 109:1-6" among verses "quoted or cited" in the
unit. A grep of all three unit-06 English files finds NO occurrence of 2:114, 2:183, 2:275 or
109:1-6 (the unit mentions fasting and riba thematically without citing 2:183/2:275). The list
over-states what the unit cites. See advisory finding F3.

## Open-access floor
Two open-access sources bound (quran-translation, kadir-2022-asbab diamond OA), meeting the
course open_access_floor default 1 (D-2026-0053). The third mapped entry asbab-seerah-books is a
descriptive category, declared title-level only in content-spec.md and sources/unit-06.md
"Mapped-reading limits" under D-2026-0001; the unit's scholarly claims are grounded in the two
cited works, so the category does not leave a claim uncorroborated.
