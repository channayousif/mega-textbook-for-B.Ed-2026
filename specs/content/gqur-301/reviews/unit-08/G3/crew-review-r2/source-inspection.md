# GQUR-301 Unit 8 source inspection (G3 cycle 2)

Reviewer session 18b72765-b1e2-4941-b38b-e7aa76ac93e8, 2026-12-27/28 UTC. Reviewed checkout
HEAD 7577668fd38ec76cb626f91ee53e38fb3c1d02ba (equal to the deployed SHA).

## Bound evidence

- `specs/content/gqur-301/sources/texts/openstax-precalc.md` (bound excerpt, Section 11.5).
  Supports: n! orders of n distinct objects; P(n, r) = n!/(n - r)!; 0! = 1 so P(n, n) = n!;
  "When we are selecting objects and the order does not matter, we are dealing with
  combinations"; C(n, r) = P(n, r)/r!; choosing r is not choosing n - r; dividing by the
  factorials of identical groups. These match Topic 8.1 (Factorial notation, P(n, r), When some
  items are alike) and Topic 8.2 (From permutations to combinations; Choosing r is the same as
  leaving out n - r). All worked examples were recalculated and are correct.
- The excerpt does NOT contain the Addition Principle (disjoint cases add), which Topic 8.3
  "Combining methods: stages, restrictions and cases" cites to Abramson (2021).
- `specs/content/gqur-301/sources/texts/lane2023.md` is still the Chapters 1-2 excerpt only. No
  bound file contains Lane's "Permutations and Combinations" section, although coverage rows
  U8-01 and U8-02 cite `lane2023` and Topics 8.1 and 8.2 attribute statements to "Lane (2023,
  Chapter 5)".

## External retrieval (corroboration only, not bound)

- 2026-12-27, Firecrawl scrape of https://onlinestatbook.com/2/probability/permutations.html
  (HTTP 200, scrapeId 01a2b91a-d26e-73df-8749-8ade89c72951). Passages: "It is important to note
  that order counts in permutations"; "Unlike permutations, order does not count" (combinations);
  "Number of orders = n!". These support Topic 8.1 "in permutations, order counts" and Topic 8.2
  "in combinations, order does not count". The page sits in Lane's Chapter 5, "Probability"
  (exercise page `ch5_exercises.html`); "Permutations and Combinations" is a section of that
  chapter, not the chapter title the Further reading entries give.
- 2026-12-27, Firecrawl scrape of
  https://openstax.org/books/precalculus-2e/pages/11-5-counting-principles. Passage: "if one event
  can occur in m ways and a second event with no common outcomes can occur in n ways, then the
  first or second event can occur in m+n ways". This supports Topic 8.3's "add across separate
  cases that cannot both happen (Abramson, 2021)". Also re-read: 0! = 1 in P(n, n), the
  combinations sentence, and the duplicates passage for identical items.

Neither page is in the bound bundle, so under the review-unit skill these observations cannot by
themselves carry an accepted decision. The fix is to bind the two passages (a Lane Chapter 5
excerpt and the OpenStax Addition Principle passage) under `sources/texts/` and record them in
`sources/unit-08.md`.

## Print sources

Chaudhry and Kamal (2008) appears in each topic's Further reading only, and `sources/unit-08.md`
declares it bibliographic-only with no content claims (Constitution Art. III.5). The Topic 8.1
attribution flagged in cycle 1 (F2) is gone: the text now reads "(many textbooks write it as
nPr)". No remaining prose relies on it.
