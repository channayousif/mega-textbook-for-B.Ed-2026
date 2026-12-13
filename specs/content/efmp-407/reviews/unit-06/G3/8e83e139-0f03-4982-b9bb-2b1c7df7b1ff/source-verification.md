# EFMP-407 Unit 6 - source verification

Checked the candidate prose against the excerpts under
`specs/content/efmp-407/sources/texts/` (committed at the reviewed state) and
the course's `sources/unit-06.md`. The excerpts are read from disk; only
`delmas-burbano-2011.md` and `pakistan-halal-act-2016.md` are bound into the
prepared input manifest (see finding F1).

## Claims checked

- UNEP green-economy definition and the two conditions: `unep-green-economy.md`
  ("improved human well-being and social equity, while significantly reducing
  environmental risks and ecological scarcities"; inclusive economy provides
  "jobs and income ... health, our environment"). Matches topic-01.mdx:30-37.
- Circular vs linear economy: `emf-circular-economy.md` ("take materials from
  the Earth ... throw them away"; "resources are circulated, and nature is
  regenerated"). Matches topic-01.mdx:41.
- ILO jobs: `ilo-2018-greening.md` (24 million created, 6 million lost, 18
  million net; petroleum refinery and crude extraction lose most; net losses in
  Africa and the Middle East; 2 C scenario). Matches topic-01.mdx:47-52.
- Solar boom: `arabnews-2025-solar.md` (17 GW imported 2024, double the year
  before; rooftop; planning and rules). Matches topic-01.mdx:58-66.
- Sustainable consumption definition: `al-nuaimi-2022-consumption.md` ("meet
  basic needs and increase the quality of life, while minimizing natural
  resource use and adverse environmental effects over the life of the service or
  product"). The unit's closing clause "so that future generations can meet
  their needs too" is in the source paper (verified against the publisher page
  2026-12-13: "without compromising future generations' abilities to meet their
  consumption needs"). Matches topic-01.mdx:70.
- Immediate vs contextual consumption, knowledge-behaviour gap, 43 percent
  Malaysia paper case, income-consumption link, US/China/Spain study shares:
  `al-nuaimi-2022-consumption.md`. Matches topic-01.mdx:76-83.
- Polythene bags: `baloch-2019-plastic.md` (fines in Islamabad, Sindh and
  Punjab bans, a decade of non-enforcement, a shopper with no alternative).
  Matches topic-01.mdx:81.
- Fan saving: `mahmood-2019-labeling.md` ("average saving potential of 40-60
  Watts per ceiling fan"). Matches topic-01.mdx:95.
- Goal 12: `un-sdg12.md`. Matches topic-01.mdx:70.
- CSR definition, self-regulation, 530 bank employees, philanthropic,
  cross-sectional single-industry limits: `zulfiqar-2019-csr.md`. Matches
  topic-02.mdx:30,41. The unit's "the link was stronger for people with a more
  group-centred outlook" matches the paper's H3 moderation of internal CSR to
  organizational identification at high collectivism (verified against the
  publisher page 2026-12-13).
- SECP 2009 order and its charity wording: `secp-2009-csr.md`. Matches
  topic-02.mdx:45,55.
- CSR law 2017/2026, one percent encouragement, voluntary framework:
  `fafen-2026-csr.md`. Matches topic-02.mdx:55-57. The unit's "fines for failing
  to disclose" is in the FAFEN article (verified against the publisher page
  2026-12-13: "a fine of PKR 500,000" plus a daily fine); the bound excerpt
  lists the other passages but not this one.
- Senate passage: `app-2026-senate.md`. Matches topic-02.mdx:57, with the unit
  stating that assent could not be confirmed.
- Greenwashing definition and forms: `delmas-burbano-2011.md`. Matches
  topic-02.mdx:63 and topic-03.mdx:76-78 (the LG refrigerator label case).
- Ali Enterprises: `ecchr-2020-rina.md` and `rina-statement.md`. Matches
  topic-02.mdx:69-71; both sides are reported and the dispute is left open.
- Ethical consumerism forms and conscious consumers: `szmigin-2009-conscious.md`.
  Matches topic-03.mdx:30-51.
- Behavioural spillover and moral-pressure criticism:
  `al-nuaimi-2022-consumption.md`. Matches topic-03.mdx:47-51.
- NEECA energy label, PSQCA list, Halal Act definitions, Fairtrade minimum
  price: `neeca-fan-label.md`, `psqca-compulsory-list.md`,
  `pakistan-halal-act-2016.md`, `fairtrade-minimum-price.md`. Match
  topic-03.mdx:72-76.

## Notes

- Classroom scenes, Company R, Company K, the two fans and the Rs 40 / Rs 5,000
  numbers are disclosed as illustrative or assumed (`sources/unit-06.md:3`,
  `authoring/unit-06.md:33`).
- `rina-statement` and `pakistan-halal-act-2016` are search-excerpt sources;
  `sources/unit-06.md:32` declares this and asks a reviewer to compare them with
  the originals. The unit wording stays inside the excerpts.
- F1 (excerpt binding) is a tooling gap in `citedKeysFor`, not a content defect;
  it does not change the checks above, which read the committed excerpts.
