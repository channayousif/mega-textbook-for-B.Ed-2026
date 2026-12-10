# Source checks - GUHQ-301 Unit 4, G3 cycle 2

All read on 2026-12-10. Raw results are in `logs-20261210T111007Z/`.

| Claim in the unit | Source read | Result |
|---|---|---|
| 103:1 is one word, 103:2 four | Quran.com API | Supported (cycle 1 repair holds) |
| wa in 103:1 joins the word to what came before | Quranic Arabic Corpus 103:1:1 | Not supported: waw of oath, "by" |
| 113:2-5 each begin with wa-min sharri | Corpus 113:2:1, 113:3:1; API | Not supported: verse 2 begins min sharri |
| 102:1-8 as quoted | API, Saheeh International | Not supported: verses 5 and 6 joined into one condition |
| 107:1-4 is a complete passage for ERQ 2 | API, Saheeh International | Not supported: verse 5 completes verse 4 |
| ruku' marked by ع | Rafei et al. section 3.1, full text | Supported |
| 16:71-76 as one passage with topic, supporting, transitional and concluding sentences | Rafei et al. abstract and full text | Supported |
| many commentaries ignore ruku' divisions | Rafei et al.: "many exegetes have overlooked" | Supported |
| ruku' numbers 547, 552, 556, 557 | API; Rafei et al. section 3.1; Quran.com pages | API only: counts vary (540, 555, 556) and the pages show no number |
| no translation is fully literal or interpretive; Nida's terms | Al-Hilali sections 2.2, 3, 11 | Supported |
| the 103:1-3 table shows the two ends of the spectrum | Al-Hilali section 3 | Not supported: the second column fits "conservative literal" |
| tajwid precise enough for automatic checking | Abdelfattah et al. abstract | Supported |
| the waw in the 2:153 word for prayer is to be read | Unit 1 topic-01.mdx:73 | Not supported: it is not pronounced |
| بِٱلصَّبْرِ was met in earlier units | Search of Units 1-3, vowel marks ignored | Not supported |
