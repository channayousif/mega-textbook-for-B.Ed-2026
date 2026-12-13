# Source verification - EFMP-305 Unit 3 (G3)

Checks are against the bound excerpts under `specs/content/efmp-305/sources/texts/` and the
`## Unverifiable sources` declaration in `specs/content/efmp-305/sources/unit-03.md`. No new
external retrieval was attempted in this session.

## Retrieved and bound (3 of 5)

| Key | Prose site | Bound excerpt | What the excerpt supports |
|---|---|---|---|
| subandiyah2025 | topic-01.mdx:233-246 | `sources/texts/subandiyah2025.md` | DI in Indonesian language lessons at three junior high schools; gains in learning behaviour and post-test achievement; no attendance effect. The prose's scope cautions (different subject and country, no effect size claimed) match the study. |
| serman2026 | topic-02.mdx:88-93 | `sources/texts/serman2026.md` | STAD cooperative structure in an inclusive Grade 6 classroom, 26 pupils including six slow learners, fraction-addition mastery rising across two cycles; peer tutoring the weakest observed behaviour. The prose reflects the peer-tutoring caution. |
| cast2024 | topic-01.mdx:106-120 | `sources/texts/cast2024.md` | Version 3.0 names multiple means of engagement, representation, and action and expression, as the unit lists them. The per-principle glosses are the author's paraphrase, not CAST wording. |

The prose at each site stays inside what the excerpt supports. The unit claims no effect size, and
none of the three excerpts is used to imply one.

## Declared unverifiable (2 of 5)

- `vernon2020` (topic-02.mdx:75-78, summary :309): the prose says taught cooperative strategy
  instruction, not seating alone, produced the social and academic effects. The declaration states
  this is exactly what the work supports (U3-3) and that support is title-and-bibliographic level
  only. The prose does not state more than the declaration.
- `florian2014` (topic-01.mdx:82-86): the prose says inclusive education is answered by evidence
  about what learners do and achieve, not by busyness or intention. The declaration states this is
  what the work supports (U3-1, U3-4). The prose does not state more.

Both are declared under `## Unverifiable sources` with `D-2026-0001` cited, so under the G3 rubric
and the owner ruling they do not by themselves fail `sources`.

## Advisory

1. **Declaration detail.** The `## Unverifiable sources` section records that no full text was
   retrieved and cites the ruling, but it does not record the retrieval attempts or their date per
   key, as the EFMP-302 declarations do (`specs/content/efmp-302/sources/unit-03.md`). The Crossref
   metadata check date (2026-10-15) is in the preamble, not against the failed retrievals. Adding
   the attempts and a date would make the declaration complete against the rubric's wording.
2. **Stale excerpt note.** `sources/texts/serman2026.md` closes: "the unit's reference list prints
   'Serman, & Ningrum.' without initials." The unit now prints "Serman, S., & Ningrum, E. S. C."
   at topic-02.mdx:88 and :415 (repair `9fc813113`). The note describes a state that no longer
   holds; a later reader could be misled about what was checked.
3. **Coverage-sources consistency.** `sources/unit-03.md` says every key is cited in prose and in a
   per-topic `## Further reading` list. Verified true for all five keys.
