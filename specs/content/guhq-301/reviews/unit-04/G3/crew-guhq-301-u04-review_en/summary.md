# GUHQ-301 Unit 4 - G3 English review summary (advisory)

**Disposition: REVISE.** Reviewer agent:qwen, run crew-job:guhq-301-u04-review_en, 2026-11-30.
Independent of the author (authoring commit 506797187). Report is advisory; no G3 tick, no initials,
no signature. Rendered input = production at deployed SHA a5f8204fa.

## What is sound

- **Authority & coverage:** all nine guide leaves (Unit 04, Weeks 9-11) map to their approved topic
  and exact Explanation heading; reading-minutes total 52 within the 35-55 band; concept graph and
  figure manifest consistent; six schematics (one flowchart) + three placed illustrations.
- **Assessment construction:** 10 MCQ / 10 RRQ / 5 ERQ with Bloom tags and analytic rubrics; the
  independently derived MCQ key (B C B C C B B B B B) matches the supplied key 10/10; ERQs demand
  Analyze/Evaluate/Create as the blueprint requires.
- **Accessibility:** production pages render clean at 1280px, 360px and A4 print - no skipped
  headings, no missing alt, no overflow, no clipping; wide tables scroll with tabindex+aria-label
  and their last columns are reachable by swipe; all figures load; all 12 EN SVGs pass text geometry
  in both font modes. Illustrations are culturally appropriate (blank boards, no sacred figures).
- **Sources:** verse texts/translations (103, 113, 108, 102, 2:153), Corpus morphology, ruku' numbers
  (547/552/556/557), and the three scholarly DOIs/abstracts all verified; the tajwid, translation-
  spectrum and ruku'-as-semantic-unit claims are genuinely supported.

## Blocking defects (repair required)

1. **Verse numbering of 103:1/103:2 is wrong throughout the worked example.** The unit labels
   `وَٱلْعَصْرِ إِنَّ ٱلْإِنسَـٰنَ لَفِى خُسْرٍ` (five words) as "103:1", but the standard division
   (Quran.com API, Corpus, and the unit's own cited Saheeh International) is 103:1 = وَالْعَصْرِ
   ("By time"), 103:2 = إِنَّ الْإِنْسَانَ لَفِي خُسْرٍ ("Indeed, mankind is in loss"). Affects
   fig-U4-1/2/3, the Split step, the "Understanding short verses" table (which uses a third,
   inconsistent split), MCQ 2, RRQ 1, ERQ 1/2 and the key.
2. **The ruku' marker symbol is wrong.** The unit says a ruku' is "marked by ۝", but ۝ (U+06DD) is
   the ARABIC END OF AYAH sign; a ruku' is marked by ʿayn (ع). Affects topic-03 (situation,
   explanation, misconception, retrieval Q1, summary), MCQ 1 option B (the keyed answer), RRQ 8's
   model answer, and the unit-assessment summary.
3. **إِنَّ is transliterated "innā" in the prose** (topic-01 word-by-word x2, MCQ 2, key 2, ERQ 2
   rubric). The Corpus and the unit's own figures use "inna"; "innā" (long ā) would be إِنَّا and
   contradicts the unit's own rule 2 (inna vs inā).
4. **False prerequisite cross-reference:** topic-02 says roots ص ل ح and ص ب ر were "met in Unit 1",
   but Unit 1 taught only ء م ن as a root of these three (ص ل ح / ص ب ر appear only as words in
   phrases, not as taught roots, in units 1-3).

## Advisory (non-blocking)

- sources/unit-04.md cites OpenAlex **W4206656713** for the Rafei paper, but that ID is a different
  paper (taswīr / al-Nisā'); the correct ID for DOI 10.37264/jiqs.v3i2.7 is **W7165405460**. The DOI
  and claims are correct; only the locator is wrong.
- MCQ key distribution B7/C3 with no item keyed A or D.
- Coverage trace: MCQ 1 double-counted under Topic 4.1; RRQ 10 attributed to U4-09/4.3 though it
  samples U4-06/4.2 (102:1-8).
- fig-U4-6 key-word transliteration nits: "riblat" (riḥlat), "ṣallī" (ṣalli), "sabḥ" (sabbḥ).
- ERQ 2 repeats the Topic 4.2 summative task (same 103:1-3 comparison).
- Further-reading links use bare URLs as anchor text.
- render-review exits 1 only on the known webp-as-svg probe limitation (all assets serve 200); see
  limitations.md.

## Next step

A separate author repairs the four blocking defects (verse numbering, ruku' symbol, innā, root
cross-reference) and the advisory items; the parent prepares a fresh manifest; a fresh reviewer
rechecks. This report does not certify and must not be used to tick G3.
