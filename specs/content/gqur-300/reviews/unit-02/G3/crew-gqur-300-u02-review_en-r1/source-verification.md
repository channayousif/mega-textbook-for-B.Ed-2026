# Source verification - GQUR-300 Unit 2 G3 cycle 2

Reviewer: `agent:claude-crew`, run `crew-gqur-300-u02-review_en-r1`.
Date: 2026-12-13. Scope: the English unit only.

The unit cites three source keys in `specs/content/gqur-300/coverage/unit-02.md` and
`specs/content/gqur-300/sources/unit-02.md`: `ncm`, `openstax-prealgebra` and `gula2025`.
Only `sources/texts/gula2025.md` is bound into the prepared input manifest, because
`scripts/lib/review-evidence.mjs` `citedKeysFor` binds a `sources/texts/<key>.md` excerpt only
when the key contains a four-digit year. `ncm` and `openstax-prealgebra` are committed in the
same `sources/texts/` directory and were read directly; the binding gap is recorded as advisory
A-2, not as a content defect.

## Bound excerpt: gula2025

`sources/texts/gula2025.md` summarises ERIC EJ1489427 (record level, not publisher full text).
The unit's only gula2025 claim is at `docs/semester-1/gqur-300/unit-02/topic-03.mdx:69-72`:

> Gula and Lovric (2025), as summarised in the ERIC record, distinguish numeracy tasks from
> word problems and modelling tasks and emphasise transfer between concrete and abstract
> thinking.

The bound excerpt supports exactly this and nothing stronger. The publisher full text is not
verified and `sources/unit-02.md:13-19` discloses that limit.

Live check (2026-12-13): the ERIC record page was fetched and read at passage level.

- URL: `https://eric.ed.gov/?id=EJ1489427`, HTTP 200, 2026-12-13.
- Bytes: 4b9c2618252bee96d829a0096e07a842806292f81432ff0c113dea06a8b8a281 (SHA-256 of the saved HTML).
- Record: Gula, T., and Lovric, M. (2025). Promoting mathematical thinking of university
  students: The case of a numeracy course. *Canadian Journal of Science, Mathematics and
  Technology Education, 25*(1), 171-184. ERIC EJ1489427.
- Abstract passages: "we make the case for numeracy tasks as a distinct form of mathematics
  tasks. We also show how numeracy tasks are a distinct form of what are loosely called 'word
  problems' and a distinct form of mathematical modelling task"; "quality numeracy tasks (i.e.
  those that inspire transfer between concrete and abstract thinking spaces)"; case course
  "Numbers for Life".

The unit's attribution matches the record. The earlier desk finding E03 (an exact
operation-choice definition attributed to Gula and Lovric) is not present in the current prose:
the sentence is narrowed to the task-category and transfer claims, and the access limit is
disclosed. **E03 resolved.**

## Committed excerpt: openstax-prealgebra

`sources/texts/openstax-prealgebra.md` records the book's table of contents and the fetched
section pages. The unit's OpenStax claims are reading pointers and structure-level support:

- `topic-01.mdx:152-154` and `topic-01.mdx:73-75`: Prealgebra 2e Ch. 1 Whole Numbers, Ch. 3
  Integers, Ch. 4 Fractions, Ch. 5 Decimals, with worked examples for operations.
- `topic-02.mdx:148-150`: Ch. 6 Percents and Ch. 5, Section 5.6 Ratios and Rate.
- `topic-03.mdx:156-158`: Ch. 5, Section 5.7 Simplify and Use Square Roots, and Ch. 9 Math
  Models and Geometry.

Live check (2026-12-13): the preface page was fetched and read.

- URL: `https://openstax.org/books/prealgebra-2e/pages/preface`, HTTP 200, 2026-12-13.
- Bytes: f1a9b14b19b50ccf7e63b484070d12912d4a286747743da720c481f97c6f1d1f.
- Preface confirms "Chapter 1: Whole Numbers", "Chapter 3: Integers", "Chapter 4: Fractions",
  "Chapter 5: Decimals", "Chapter 6: Percents" and "Chapter 9: Math Models and Geometry".
- `https://openstax.org/books/prealgebra-2e/pages/5-6-ratios-and-rate` returned HTTP 200,
  confirming the Section 5.6 citation.

## Committed excerpt: ncm

`sources/texts/ncm.md` records the NCC listing page (owner-directed check G-2026-28(b),
2026-09-23): the national mathematics curriculum for Grades 1-12, with the Progression Grid
(Grades 1-12) and Suggested Guidelines (Grades 1-8) served as open PDFs. The unit's only NCC
claim is at `topic-01.mdx:57-59`: "The National Curriculum Council publishes the national
mathematics curriculum for Grades 1-12 (NCC, n.d.)". The excerpt supports the claim at record
level (titles and grade coverage; no internal content was read).

Live check (2026-12-13): `https://ncc.gov.pk/Detail/ZjgzYzg2MmMtZDc0Zi00NjEzLTk5ZmYtZGJiNjc5ODljOGUx`
returned HTTP 200 and the saved page contains "Progression Grid" and "Mathematics"
(SHA-256 df8bfa21130b405867bed210b5f60b9841a1b41a991a6389cbffe8c2855b928a). The page is a
JavaScript application, so the listing text is not server-rendered; the bound excerpt remains
the authoritative record.

## Other checks

- All four cited URLs (NCC, OpenStax details page, ERIC record, Gula and Lovric DOI) returned
  HTTP 200 on 2026-12-13. The DOI resolves to the Springer Nature landing page; the full text
  is subscription-only and was not read, as `sources/unit-02.md` discloses.
- The `## Unverifiable sources` declaration in `sources/unit-02.md:13-19` is honest about
  gula2025 (publisher full text not verified) and does not overstate what the record supports.
- No invented references were found. Every further-reading entry maps to a real chapter,
  section or record.

## Result

The three cited sources support the unit's claims at the level the unit states them. The only
prior source finding (E03) is resolved. The manifest binding gap for `ncm` and
`openstax-prealgebra` is a tooling limitation recorded as advisory A-2.
