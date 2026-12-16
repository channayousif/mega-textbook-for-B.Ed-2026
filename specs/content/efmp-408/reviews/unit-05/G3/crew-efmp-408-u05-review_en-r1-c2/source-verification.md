# EFMP-408 Unit 5 - source verification (G3 cycle 2)

Reviewer: agent:claude-g3-reviewer (claude-opus-5-5), 2026-12-16. Claims were checked against the
source text itself, not only against the bound notes. Retrieved copies were read in the reviewer's
scratch area and are not committed (third-party documents).

## hec-2013-testdev (guide-required)

Read from the bound repository copy
`Scheme-and-Course-guides/extracted-text/course-guides-2025/TestDevEval_Sept13.txt`.

| Unit claim | Source passage | Verdict |
|---|---|---|
| topic-01.mdx:106 criterion-referenced grades focus on achievement, not rank; grades are more inclusive, everyone can succeed | :171-176 | Supported. |
| topic-01.mdx:106 Boards use item-based criteria, O-level uses examinee-based criteria with borderline promotion | :2642-2643, :2695-2698 | Supported. "Grade boundaries fixed in advance as percentages" is the author's gloss of "item-based (criterion-referenced)"; acceptable. |
| topic-01.mdx:163 report cards for students (progress since last report, remediation) and parents (strengths and weaknesses, how to help) | :3156-3161 | Supported, closely paraphrased. |
| topic-02.mdx:47 mode low in a very hard test, full marks in a very easy one | :2462-2464 | Supported. |
| topic-03.mdx:43 difficulty as proportion correct or estimated beforehand as easy/moderate/difficult; mismatched estimated and actual difficulty | :1352-1358, :1509-1510 | Supported. |
| topic-03.mdx:56-64 discrimination idea, five steps, remainder to top and bottom, divide by bottom-group size, proportion between +1 and -1 | :1366-1381 | Supported. The label "E13" (:64) copies the extracted text "E 13" / "E13" (:1381-1383); in the PDF this is probably a subscripted E1-3 (top-third versus bottom-third) flattened by extraction. Advisory F-13. |
| topic-03.mdx:86 zero or negative index should not be used; rewriting rarely works; write a new item from the same cell; reconsider the cell | :1382-1386 | Supported as a citation. The unit's own recommendations then diverge from it (item 3 "revised or replaced", item 4 "may still earn its place", fig-U5-6 "Revise or replace it") without saying so. Advisory F-09. |
| topic-03.mdx:86 plausibility as the third element of item analysis | :2181-2184 | Supported. |

Bound-note gap: `specs/content/efmp-408/sources/texts/hec-2013-testdev.md` has no Unit 5 evidence note
(its notes cover Units 1 and 3), although `sources/unit-05.md` says its Unit 5 use is recorded there.
The claims are supported by the bundled guide text above; the note is incomplete. Advisory F-11.

## hec-2017-cgpa-equivalence

Retrieved 2026-12-16 from the cited IIU URL (one-page scan, no text layer); read from the rendered page
image.

- Ref. 1-22 (NQAC)/QAD/2017/HEC/03-360, 24 March 2017; NQAC 22nd meeting, 9 January 2017: matches the
  citation.
- Paragraph 1 table: B = 3 / 3.375 / 3.75 / 6 / 7.5 on scales 4 / 4.5 / 5 / 8 / 10. topic-01.mdx:147
  (B worth 3.0, 3.75 and 7.5 on the 4, 5 and 10-point scales; scales of 4.5, 5, 8, 10 exist): supported.
- Paragraph 2: "should preferably use four (04) grade point system", A 4.0, B 3.0, C 2.0, D 1.0.
  topic-01.mdx:129 quotation and "each lower grade one point less": supported.

## hec-uss-guidelines

Retrieved 2026-12-16 from the cited BNU URL (20 pages), text extracted with pdftotext.

- Section 13.1 Fractionalized Grading System (p. 19): A 85 and above, B 71-74, F 0.00 below 50.
  topic-01.mdx:129 ("A failing grade earns no points") and :149 (A 85+, B 71-74, F below 50):
  supported.
- Note to 13.1: minimum of the corresponding percentage; "CGPA of 3.00, the percentage associated will
  be 71%". topic-01.mdx:149: supported.

## openstax-statistics-2e

Checked against the bound note `sources/texts/openstax-statistics-2e.md` (notes 1-3), which records
Sections 2.5-2.7 of the web edition.

- topic-02.mdx:43 (x bar and mu), :45 (location (n + 1) / 2, location differs from value), :57 (median
  better with outliers, not affected by the precise values of outliers), :66 (SD measures how far data
  values are from their mean), :89 (supermarkets, mean wait five minutes, SD two and four minutes,
  more variation at the second): supported by notes 1 and 3. The supermarket example is well known from
  Section 2.7 of the book.
- Sample SD procedure (:68-77) is standard and consistent with Section 2.7.

## seifert-sutton-2009

Retrieved 2026-12-16 from the Saylor Foundation distribution of *Educational Psychology* (Seifert &
Sutton, 2009; 376 pages) and the open.umn.edu landing page.

- Chapter numbering: the table of contents lists "10. Planning instruction" (p. 210) and
  "11. Teacher-made assessment strategies" (p. 240); the landing-page description agrees ("Chapter 11
  focuses on teachers' own efforts to assess students"). topic-01.mdx:256 cites "Chapter 10:
  Teacher-made assessment strategies": wrong chapter number. Advisory F-10.
- topic-01.mdx:167 "describe classroom assessment as an ongoing communication channel rather than an
  isolated terminal grading event". Chapter 11 says that using assessment "to advance students' learning
  not just check on learning requires viewing assessment as a process that is integral to the all phases
  of teaching including planning, classroom interactions and instruction, communication with parents,
  and self-reflection (Stiggins, 2002)" (p. 241), and its section "Communication with parents and
  guardians" (p. 270) asks for feedback on what was done well and what needs work. The idea is
  supported; the "communication channel" wording is the author's, not the source's, and the sentence
  presents it as the authors' description. Advisory F-10 (rephrase as a paraphrase of the p. 241
  passage).

## No-external-source items

None declared for Unit 5 at this HEAD; the GPA scale that cycle 1 accepted as no-external-source is now
cited to HEC (2017) and HEC (n.d.) after repair a4f178a4a (#862), and both are verified above.
