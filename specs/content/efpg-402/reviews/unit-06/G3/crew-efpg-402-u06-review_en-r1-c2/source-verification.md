# Source verification: EFPG-402 Unit 6, G3 cycle 2

Both sources with bound excerpts were downloaded again on 2026-12-16 and read through
`pdftotext -layout`; hashes, page locations and searches are in
`source-checks/source-text-search.txt`. Page numbers below are PDF page numbers.

## cpsc-niosh-2006 (bound excerpt `sources/texts/cpsc-niosh-2006.md`)

Every quotation in the bound excerpt was found verbatim in the PDF (sha256
`ad61492760fd9f4894bcc6b5690f2010c741b0836066da1033b1ac679d2d9435`, 86 pages). Support by claim:

| Unit passage | Claim | Source support |
|---|---|---|
| topic-03.mdx:42, fig-U6-5 | Store by compatibility, not alphabetically; acids in a dedicated cabinet; nitric acid alone; flammables in a flammables cabinet; water-sensitive chemicals dry and segregated | Supported, PDF p27, p29 |
| topic-04.mdx:42-50, fig-U6-8 | Every container labelled; name, dates, hazard information | Supported, PDF p26; signal words and GHS statements are GHS practice the guide points to (p38 footnote), acceptable |
| topic-05.mdx:46-52 | Goggles, no mouth pipetting, test tubes not pointed at others, food and drink banned | Supported, PDF p14-15 |
| topic-05.mdx:62 | Eye splash: hold eye open, flush, seek medical help; 15 minutes | Supported, PDF p60 (flush, hold open) and MSDS examples p65, p70 (15 minutes) |
| topic-05.mdx:63 | Skin splash: 15 minutes cold water | CPSC p60 says "at least 5 minutes"; 15 minutes is a stricter, common figure and consistent with the MSDS examples. Not a defect |
| topic-05.mdx:58 | "first sixty seconds determines whether an injury heals smoothly ... (CPSC & NIOSH, 2006)" | Not in the guide. Advisory (citation over-reach) |
| topic-06.mdx:42-58 | Teacher duties: lead by example, inventories, know emergency equipment and cut-offs | Supported, PDF p11-12 |
| topic-02.mdx:42 | Laboratory work involves movement and teamwork (CPSC & NIOSH, 2006) | General, acceptable |
| topic-02.mdx:46-61, fig-U6-3, fig-U6-4, unit-assessment.mdx:29, :47-51, :141, :101, :166 | Gangways "minimum 1.5 metres"; "at least two independent exit doors ... at opposite ends", "must open outward"; demonstration bench on a "15 cm" platform; benches of "6 to 8 pupils"; rooms of "24 to 32 pupils" | **Not supported.** No aisle width, exit count, door swing, platform height or bench capacity anywhere in the guide (searches for metre/meter/aisle/gangway/outward/second exit/platform return nothing relevant). The guide only says to keep aisle ways clear and never block exits (p15) and to know the cut-offs (p11). MCQ 3's key cites the guide for the 1.5 m minimum |
| topic-03.mdx:58-65, fig-U6-6, RRQ 6 (:184-188), ERQ 3 (:242-245) | Drain disposal of neutral salts with 20x water; neutralise acids/bases to pH 6-8 then drain; precipitate heavy metals on site, filter, store the sludge | **Partly contradicted.** The guide's disposal procedure (p37): "Do not pour chemicals down the drain (unless authorized by local sewer authority)", "Do not treat hazardous waste on-site", "Contact professional, licensed hazardous waste haulers". It lists "Consider detoxification or waste neutralization steps" only as a waste-reduction idea (p34). U6-04 has no other source (coverage/unit-06.md:12) |
| topic-04.mdx:58-66, fig-U6-7, MCQ 7, RRQ 7, ERQ 4 | Three official registers (permanent, consumable, breakage), accession numbers, annual board of survey condemnation | **Not in the guide.** Its record-keeping is a per-container chemical tracking system (p23) and an annual chemical inventory (p12), not apparatus stock registers. Searches for stock register, permanent, consumable, breakage, condemn, accession return nothing relevant |

## minhas-2025-lab (bound excerpt `sources/texts/minhas-2025-lab.md`)

All five excerpt quotations were found in the PDF (sha256
`c91aa320ce6052850c73ab519ab861687918adabd63113b276a575fe67edb8a8`, 4 pages, journal pp. 11-14).

| Unit passage | Claim | Source support |
|---|---|---|
| topic-01.mdx:55 | "In many secondary schools across Sindh and rural Pakistan, dedicated science laboratory rooms ... do not exist or remain non-functional due to lack of maintenance (Minhas, 2025)" | Supported for Pakistani public schools (p1 "many secondary schools in Pakistan"; p3 "Only 50% had dedicated labs", lacking running water and gas). The study is of Dera Ismail Khan (Khyber Pakhtunkhwa); it does not mention Sindh. Advisory |
| topic-01.mdx:57-60, fig-U6-2 | Mobile kits, demonstration stations, group stations, outdoor inquiry as alternatives | Not in Minhas (its recommendations are funding, inspection, NGO support and teacher training, p4). fig-U6-2's alt text and `<desc>` still say the table is "drawn from national curriculum guidelines", the attribution cycle 1 found false; the content-spec (`content-spec.md:416`) requires fig-U6-2 to come "from a bound source" |

**Binding gap (tooling, not content).** `minhas-2025-lab.md` is not in this review's input
manifest: `citedKeysFor` in `scripts/lib/review-evidence.mjs:343-353` extracts the key as
`minhas-2025` from `minhas-2025-lab`, so the excerpt file is never matched. Its current sha256 is
recorded in the report's evidence so the bytes read here are identifiable. `cpsc-niosh-2006.md`
is bound normally.

## kochhar-science (declared unretrievable)

Declared under `## Unverifiable sources` with retrieval attempts (2026-11-27, 2026-12-07), the
Open Library check and the owner authorisation (`D-2026-0001`, 2026-09-19). Not read. The
declaration states that "No sub-topic rests on it alone" because U6-02 and U6-06 are "also
grounded in `cpsc-niosh-2006`". For the specific taught content listed above (the Topic 6.2
layout standards and the Topic 6.4 three-register system) the CPSC guide gives no support, so
that content rests on Kochhar alone or on no source, and the declaration understates what it
leaves unchecked. Prose attributes claims to "(Kochhar)" at topic-01.mdx:42, topic-02.mdx:42,
topic-03.mdx:52, topic-04.mdx:58 and topic-06.mdx:42 without disclosing that the text was not read.
