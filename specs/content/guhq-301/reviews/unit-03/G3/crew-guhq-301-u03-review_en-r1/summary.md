# G3 English review summary - GUHQ-301 Unit 3 (run r1)

Disposition: **revise**. The unit is structurally sound, correctly keyed and well rendered,
but four observed content defects must be repaired before a pass is possible. This report is
advisory: it certifies nothing, signs nothing, and appends no tracker row.

## What is sound

- Authority and coverage: all six guide leaves (U3-01..U3-06) map to exact Explanation headings
  and to assessment items; the spec is approved (D-2026-0080); reading minutes 3+12+12+12 = 39
  sit inside the 25-40 budget; the concept graph and figure density conform.
- Assessment: the independently derived MCQ key matches the supplied key 10/10; RRQ model answers
  and mark schemes are correct; ERQ rubrics are analytic and meet the Analyze-or-higher floor;
  the 2+2+1 ERQ spread and the Bloom bands hold.
- Accessibility: production render-inspect exited 0 (desktop 1280x900, narrow 360x780, A4 794
  print). No skipped headings, no missing alt, no document overflow, no print clipping. Both
  mini-rubric tables are their own scroll containers with tabindex=0, role=region and an
  aria-label; a scroll diagnostic confirms the last column is reachable at 360px and all four
  figures load after an incremental scroll. SVG text geometry is clean in both font modes.
- Readability and pedagogy: HSC register holds; terms are defined at first use; the nine-part
  cycle is in order; activities are feasible in the stated Sindh classroom context; the three
  named misconceptions are each corrected.

## Blocking defects (repair requests)

- F1. Arabic "sentence" misspelt جبملة (extra bā') for جملة in three definitions:
  topic-01.mdx:31, topic-01.mdx:41, topic-02.mdx:31. The Urdu mirror uses the correct جملة.
- F2. 2:284 misquoted مَا فَىٓ أَنفُسِكُمْ (fatha) for the Uthmani مَا فِىٓ أَنفُسِكُمْ (kasra):
  topic-02.mdx:35 and unit-assessment.mdx:72 (MCQ 9 option B). The transliteration on
  topic-02.mdx:35 already reads "mā fī", so the Arabic script also contradicts the unit's own
  transliteration.
- F3. 2:148 misquoted وَلِكُلِّ وِجْهَةٍ for وَلِكُلٍّ وِجْهَةٌ (corpus: walikullin genitive
  indefinite, wij'hatun nominative feminine indefinite); the khabar/mubtada' analysis is built
  on the misquotation; and the rendering "And for every direction is one that He turns it" is
  not the Saheeh International wording the unit says it quotes. topic-01.mdx:55. Requote the
  verse, rederive the fronting analysis from the actual text, and use the SI wording or disclose
  the gloss as the author's own.
- F4. 2:91 worked example labels ءَامِنُوا۟ بِمَآ أَنزَلَ ٱللَّهُ as the result clause (jawāb)
  of إِذَا; it is the content of the saying inside the condition. The jawāb is قَالُوا۟ نُؤْمِنُ
  بِمَآ أُنزِلَ عَلَيْنَا (SI translation; corpus 2:91:8 qālū). topic-02.mdx:64-69, and the
  activity passage "2:91 (the opening)" at topic-02.mdx:79 inherits the error. The unit's own
  step 4 ("they answer with pride") contradicts step 2. Relabel and extend the fragment, or
  choose another passage, and align the activity.

## Advisory findings

F5 fig-U3-4 "provide" row cites razaqnā for 2:3, but the verse has razaqnāhum ("We provided
them"); the other rows quote exact verse forms. F6 "waāw" for wāw (topic-01.mdx:23,43;
unit-assessment.mdx:122; fig-U3-1 alt/desc and manifest). F7 "The Qur'an Arabic Corpus" for
"Quranic Arabic Corpus" (topic-01.mdx:33). F8 ERQ 1 rubric labels "Accurate/Inaccurate parts
identified" do not match their descriptors (unit-assessment.mdx:132). F9 MCQ key B6/C3/A1/D0,
no D (unit-assessment.mdx:106-115). F10 sources/unit-03.md:3 lists 2:90, which the unit does not
cite. F11 bare-URL link text in both Further reading blocks (render-inspect advisory). F12 the
pupil addresses the male trainee Imran as "miss" (topic-01.mdx:21).

## Criteria

pass: authority, coverage, accessibility, readability.
fail: sources (F1-F4), assessment (F2 in MCQ 9B), pedagogy (F4 worked example and activity).

## Rendered input identity

Deployed SHA a5f8204fa010252f3405d146454625832cd7503d equals reviewed HEAD; the two-dot diff over
docs/semester-3/guhq-301/unit-03/ and static/img/figures/guhq-301/unit-03/ exits 0, so the
production build is the reviewed input. render-inspect ran against https://textbook.com.pk with
--no-pdf; A4 print was measured by emulation, no PDF emitted.
