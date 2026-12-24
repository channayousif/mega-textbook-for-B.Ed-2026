# Source passages read for GQUR-301 Unit 11

Read live on 2026-12-24 (HTTP 200 for all four pages). SHA-256 is of the HTML bytes received.
These notes are reviewer evidence. They are not part of the prepared input bundle.

| Page | SHA-256 |
|---|---|
| https://onlinestatbook.com/2/probability/binomial.html | bc2b98904878823fab48d2566673739589d6996e2cd61934564376d081d0343a |
| https://onlinestatbook.com/2/normal_distribution/intro.html | a9fa39c3e2ab511747764d0a355fe1f135a36e260a56c7ed4b38840fa24da55a |
| https://openstax.org/books/introductory-statistics-2e/pages/4-3-binomial-distribution | abc2f55aaafd2ed3a95ae966fd59d7c550362368f58124a64aa25e716ddcfe4c |
| https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution | bef2256e505b86c4e4319b5f06ff77714ef16ba059788377889c85025a9015a9 |

| Claim in the unit | Passage found | Verdict |
|---|---|---|
| Four binomial conditions (Topic 11.1; Lane Ch. 5, OpenStax 4.3) | OpenStax 4.3: "There are a fixed number of trials"; "only two possible outcomes"; "The n trials are independent"; p and q "remain the same". Lane: N trials "for independent events that each have a probability" | supported (OpenStax lists three characteristics and puts constant p inside independence; the unit's four-way split keeps the meaning) |
| E(X) = np, Var(X) = np(1 - p) | OpenStax 4.3: mean np, variance npq. Lane: mean and variance formulas in the same form | supported |
| A tail probability is a sum of exact probabilities (Topic 11.2) | Lane, Cumulative Probabilities: the 0 to 3 heads example is summed term by term | supported |
| Normal curve: symmetric; mean, median and mode coincide; area one; set by mean and SD (Lane Ch. 7) | Lane's list of seven features states each one | supported |
| 68 / 95 / 99.7 (OpenStax 6.1) | OpenStax 6.1, The Empirical Rule | supported |
| Guessing as a binomial process | OpenStax 4.3 uses random guessing on true-false questions as its example | supported |
| OpenAlex W7205634858 is *Introductory Statistics 2e*, Illowsky and Dean, dated 2026 (`sources/unit-11.md`) | OpenAlex API returns that title, those authors and 2026 | supported |

School figures, thresholds and policy scenes are declared as invented in `index.mdx` and the assessment preamble,
so they need no source. Babones (2013) is declared bibliographic only and carries no claim.

## What is still not bound

`sources/texts/lane2023.md` is in the bundle but holds only Lane Chapters 1 and 2. `sources/texts/openstax-stats.md`
holds only OpenStax Sections 1.1 to 1.4, and the manifest does not include it for this unit. Lane Chapters 5 and 7
and OpenStax 4.3 and 6.1, which this unit cites, have no excerpt in any bound file.
