# GICP-400 Unit 3 - G3 source audit (cycle 2)

Course: GICP-400, Unit 3. Reviewer: agent:claude-crew. Run ID: ea4c17da-f338-47eb-becb-b0b701ea2d76.
Date: 2026-12-13. This is the second and final review cycle under ADR-0019.

The audit reads the bound source texts, the unit's `sources/unit-03.md` declaration,
the on-disk source notes, and the unit's inline citations. Where a full text could be
retrieved from the publisher during this review, that retrieval is recorded with its
HTTP result and date.

## Bound primary sources

| Key | Bound file | What it supports in the unit | Status |
|---|---|---|---|
| goi-act-1935 | sources/texts/goi-act-1935.md | U3-02: the 1935 Act as the interim framework, the three legislative lists, and Section 8 of the Indian Independence Act 1947 as the transitional authority (topic-01, "The interim constitution"). | Verified within the note's stated limits; the note is an author summary, not the statute. |
| pak-constitution-1973 | sources/texts/pak-constitution-1973.md | U3-01/U3-06: the Objectives Resolution as Preamble and its insertion as Article 2A; the divine-sovereignty, rights and minority clauses (topic-01, "Core principles"; assessment ERQ-01). | Verified within the note's stated limits; the note is a study summary, not the official gazette. |

## Declared unverifiable sources (`## Unverifiable sources`)

| Key | Declaration | Unit reliance | Judgment |
|---|---|---|---|
| hamid-khan-const | Title verified in Open Library 2026-10-31 under D-2026-0001; print text not committed. | Cited by name at topic-01.mdx:105 for the 1956 arrangements and at topic-02.mdx:83 for the 1969 end. | Declared with attempts, date and the owner ruling. The prose discloses that the book is a guide-required reading; no page or passage is attributed. Acceptable under D-2026-0001. |
| newberg-1995 | Indexed chapter passages consulted; the university mirror returned 404. | topic-01.mdx:99 distinguishes the April 1955 Tamizuddin assent/jurisdiction decision from the later May 1955 necessity Reference. | Declared. The declaration says the indexed chapter text supports exactly this distinction, and the prose states only that distinction. Acceptable. |
| senate-rights-history | Institutional indexed text consulted; the direct PDF timed out. | Coverage matrix maps it to U3-04; the prose claim is the First Amendment's restoration of rights and the state title. | Declared. The prose states no exact amendment wording, so the indexed-text support is sufficient for the broad claim. Acceptable. |

## Sources not declared under `## Unverifiable sources`

### abbas-2023-constitutional-crisis - FAIL

The sources table says Abbas is open-access and supports U3-02, U3-03, U3-04, U3-05
and U3-06; the coverage matrix maps it to those five sub-topics; topic-01.mdx cites it
for the 1954 dissolution; topic-02.mdx:63 cites it for the 1962 Constitution's "internal
contradictions" and collapse; topic-02.mdx:83 cites it for the end of the 1962 experiment
in 1969.

The full text was retrieved for this review (DOI 10.52337/pjia.v6i2.842, HTTP 200;
11-page PDF, see abbas-2023-fulltext-excerpt.txt). It treats 1947-1956 only. The string
"1962" does not occur; "Basic Democracies" does not occur; "1969" occurs only in the
reference list. Its only post-1956 historical sentence is that martial law was imposed
in 1958 and the 1956 Constitution was abrogated by Ayub Khan.

So the U3-04, U3-05 and U3-06 mappings and the two topic-02 citations are unsupported
by the cited source. The pre-1956 citation at topic-01.mdx is supported. Unit 4's own
sources file records the same limit ("Not used as authority for post-1958 chronology"),
which unit 3's declaration does not carry. This is a declaration that states more than
the source supports.

### shah-2026-objectives-resolution - acceptable, with a disclosure gap

The publisher page was retrieved for this review (HTTP 200; DOI host HTTP 403, see
shah-2026-publisher-excerpt.txt). Its summary supports the unit's single use of Shah at
topic-01.mdx:85, reading the Objectives Resolution as a continuing constitutional
reference point. The unit's dates, preambles and Article 2A claims are checked against
the bound 1973 text and the parliamentary history, not against Shah. The full article was
not obtainable, and the sources file discloses the DOI failure under "Consultation limits"
rather than under `## Unverifiable sources`. The reliance is within the publisher summary,
so this is a disclosure-heading gap rather than an unsupported claim.

## Conclusion

`sources` is recorded as **fail**. The primary statutory and constitutional claims are
supported by the bound texts, and Khan, Newberg and Senate are honestly declared under
D-2026-0001. But Abbas (2023) is cited for the 1962 Constitution's features, collapse and
1969 abrogation, and the retrieved full text does not discuss any of them. The repair is
to remove or replace the Abbas citations at topic-02.mdx:63 and :83 and the U3-04/U3-05/
U3-06 rows in sources/unit-03.md and coverage/unit-03.md, or to bind a source that
actually covers 1962-1969. This is the second cycle, so the finding is carried forward
for the owner rather than repaired here.
