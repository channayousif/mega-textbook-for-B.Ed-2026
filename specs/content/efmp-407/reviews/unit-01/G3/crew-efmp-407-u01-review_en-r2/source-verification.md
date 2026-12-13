# Source verification - EFMP-407 Unit 1 G3 (cycle 2)

Reviewer: `agent:claude-crew`, run `crew-efmp-407-u01-review_en-r2`, 2026-12-13.
This file records the source passages read and the retrieval evidence behind the `sources`
criterion. It is review evidence, not a certification.

## Bound excerpts read

All eight bound excerpt files under `specs/content/efmp-407/sources/texts/` were read in full.
SHA-256 of the exact committed bytes:

| Excerpt | SHA-256 |
|---|---|
| `sources/texts/purvis-2019-pillars.md` | `bd64974addca5b02b4e89a09a274557360b5807ce5b6c62745abf1a3533b38c1` |
| `sources/texts/wced-1987.md` | `27e71224ef1a8d5ddc88d5b828b0243beb17a216fac052d1e938161e9a1352e3` |
| `sources/texts/un-stockholm-1972.md` | `f25a5f131cc77e4f58e50ab31a33440db7e736832a694dbf7b1550fbf0228f75` |
| `sources/texts/un-rio20-2012.md` | `abb6b7bcd408826f9aa8b1dd94841ff32b1b1fcbe2939ecc20b0231495237cc9` |
| `sources/texts/iucn-pakistan-2003.md` | `f8c7a5243502df6a950b61d149f97648bf8346f265be4121b76e374f5621690c` |
| `sources/texts/world-bank-2022-floods.md` | `c7b74a74e8c62955fa27b43eb6617f044f7bf0d8cb37d852ceb2b9a4fdf0411b` |
| `sources/texts/ilyas-2025-diamer-basha.md` | `fed21b39941818dbafd3ab6d9abdd3fae0834019d402055dd35b04446c755a3f` |
| `sources/texts/sindh-epa-2014.md` | `907c371920dada2f2a6e5f629754cd3ed7dcc1041f1426d4e0e3fe49967496d1` |

## External retrieval (this review, 2026-12-13)

The three excerpt keys that the prepared manifest does not bind (see the binding note below)
were retrieved from their publishers directly, because the prior cycle could not:

| Source | URL | HTTP | Bytes | SHA-256 (HTML) |
|---|---|---|---|---|
| Purvis, Mao and Robinson (2019) | https://doi.org/10.1007/s11625-018-0627-5 | 200 | 611497 | `73ad18addda6faf44ede8e6052c5d9602018a760766faa7f1ce03bd1ae6640a2` |
| Ilyas, Chen, Li and Abid (2025) | https://doi.org/10.3390/su17062387 | 200 | 695417 | `0a96b845af3a72d69263e74c164abb8f065f379b9bcb5a60716c5f7c81a9d277` |
| World Bank (2022-10-28) | https://www.worldbank.org/en/news/press-release/2022/10/28/pakistan-flood-damages-and-economic-losses-over-usd-30-billion-and-reconstruction-needs-over-usd-16-billion-new-assessme | 200 | 32577 | `b7538f50bd9e565cec596ffa19a1bbffff90c5c9d39b3b681b2b9b5ffc8a2ffb` |

The retrieved pages are scratch files under `.crew/scratch/sources/` (git-ignored, not
committed); the hashes above are of the exact retrieved bytes. Passage checks:

- **Purvis et al. (2019).** The article states the "first prominent occurrence of the phrase
  'sustainable development' in published literature appeared in 1980" in the IUCN/UNEP/WWF
  *World Conservation Strategy*; that the Brundtland commission is "widely credited with
  popularising the concept ... by introducing it into international policy discourse"; that the
  idea arose from a "twin critique" of economic development "from both a 'quality of life' or
  social perspective, and an ecological perspective"; that there is "no single point of origin of
  this three-pillar conception"; that Stockholm was the "first major attempt to reconcile economic
  development with environmental integrity"; that the 1992 Earth Summit leaders "pledged their
  support to the principle of sustainable development"; and that Barbier articulated "three
  systems: the biological (and other resource) system, the economic system, and the social system".
  Every one of these supports the corresponding Unit 1 sentence.
- **Ilyas et al. (2025).** The article states the project generates "4500 MW of electricity", the
  reservoir's "water storage capacity ... will be 6.4 million acre-feet", the reservoir "floods
  31 villages, which affects 28,650 people, causing the displacement of more than 4135
  households", the questionnaire went to "425 affected people (household head)", and "a delay in
  DIDR projects leads to an increase in the psychological and development impacts on affected
  people". The article studies displacement and delay, not environmental impact, exactly as the
  unit's Step 4 says.
- **World Bank (2022).** The release states "total damages to exceed USD 14.9 billion, and total
  economic losses to reach about USD 15.2 billion", "Sindh is the worst affected province with
  close to 70 percent of total damages and losses", "The floods affected 33 million people", and
  the title gives reconstruction needs "Over USD 16 billion".

The bound UN, IUCN Pakistan and Sindh Act excerpts were read as committed and support the
remaining claims: the 1972 dates, 113 states, 26 principles, 109 recommendations and UNEP;
Principles 1 and 19; the 1983 commission, its independence, five-continent hearings and 1987
report; Rio+20 paragraphs 1, 3, 84, 233, 234, 248 and 75; the Indus Delta sea intrusion, the
expert view on reduced flows below Kotri Barrage, three of eight mangrove species, and declining
fish catches and livelihoods; and Sindh EPA 2014 section 17's filing-approval and public
participation rules.

## Manifest binding note

`node scripts/review-evidence.mjs prepare EFMP-407 1 G3` binds 106 inputs. It does not bind
`sources/texts/purvis-2019-pillars.md`, `sources/texts/ilyas-2025-diamer-basha.md` or
`sources/texts/world-bank-2022-floods.md`, although the unit cites all three. The cause is in
`citedKeysFor` (`scripts/lib/review-evidence.mjs`): its key regex
`/\b([a-z][a-z-]*\d{4}[a-z]?)\b/g` truncates `purvis-2019-pillars` to `purvis-2019`, so the
citation test never matches the file stem. `scripts/lib/review-evidence.mjs` is a protected gate
script and was not edited. The three files are committed repository evidence and were read at
passage level for this review, and the external retrieval above independently confirms their
content. This is disclosed rather than silent; it does not change any claim's support.

## Unverifiable sources

`specs/content/efmp-407/sources/unit-01.md` declares `unesco-2014-desd-final` and
`orr-1992-ecoliteracy` under `## Unverifiable sources`, with the retrieval attempt, the date
(2026-11-07) and the owner authorisation `D-2026-0001`. The unit uses the UNESCO report only for
the existence and dates of the Decade, which Rio+20 paragraph 233 also states, and its one Orr
sentence discloses that the original book was not directly consulted. Both declarations are
honest and complete, so neither fails `sources` under the G3 reference and `D-2026-0001`.
