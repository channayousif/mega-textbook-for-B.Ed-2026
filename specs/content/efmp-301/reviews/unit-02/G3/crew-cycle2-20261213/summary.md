# EFMP-301 Unit 2 independent G3 review - cycle 2

Disposition: **pass** (advisory; not certification). Reviewed commit
`f0b5147c88ea4bd4340735fbcab402ae4830e4c0`; rendered input identity is the deployed
SHA `e67f75df8fcf227d8ba9eb164d724a2d711bc28c`, whose unit English directory and
figure assets are identical to HEAD. Reviewer `agent:claude`, model `LongCat-2.5`,
run `crew-cycle2-20261213`. Fresh session; the reviewer did not author or translate
this unit.

## Prior findings

All eleven findings from the last real review
(`22ba096a-360e-434d-bbff-e55d664db642.json`, `agent:agy`, escalate) were re-checked
against the current bytes. The blocking items are resolved: the assessment blueprint
now delivers MCQ 3/3/2/2 and RRQ 2/3/2/3 with a dedicated U2-5 item; the sources
table binds `seifert-hk` beside `seifert2009` and `vosniadou2001`; the guide
practical-work attribution is correct; the fig-U2-6 text clipping is gone; the Urdu
`Glossary` import is fixed; the MCQ keys are rebalanced; the height-spread wording
matches the source; the social-development passages are bound. The visual render
inspection, previously impossible, ran this cycle. One advisory is carried: bare-URL
Further Reading link text (course convention).

## Criteria

- **authority - pass**: guide Chapter 2 Weeks 3-4 maps to all ten sub-topics;
  SLO:EFMP-301-2-1 traces to guide CLO 1 and SLO:EFMP-301-2-2 to CLOs 1 and 3;
  teacher notes quote the guide's teaching strategies.
- **sources - pass**: `seifert2009`, `seifert-hk` and `vosniadou2001` are bound with
  quoted excerpts; claims verified against them (115 cm age-6 average, 109-125 cm
  spread, weight divergence, puberty flexibility, Piaget stage features,
  conservation, reversibility, decentration, social development, Erikson trust,
  Maslow belonging). No unverifiable-source declaration is needed.
- **coverage - pass**: all ten sub-topics taught under mapped headings with the ten
  planned Pakistan-grounded worked examples; reading budget 107 minutes; depth gate
  exits 0.
- **assessment - pass**: 10/10/5 bank, spreads 3/3/2/2 and 2/3/2/3 and 1/1/1/2;
  all ten MCQs solved independently and matching the key; analytic ERQ rubrics; key
  bounded to the final section.
- **accessibility - pass**: render-inspect on the production site shows no heading
  jumps, no missing alt text, no document overflow at 360px; overflowing tables are
  their own `tabindex="0"` scroll regions; A4 print has zero clipped elements; all
  SVGs carry `role="img"`, `<title>` and `<desc>`. One lazy-load measurement flag on
  fig-U2-6 was verified to be a tooling artifact (asset served byte-identical and
  loads on scroll).
- **readability - pass**: HSC-register prose, terms defined at first use, Glossary
  components resolve, misconception boxes in all four topics, zero em dashes.
- **pedagogy - pass**: complete nine-part cycle per topic, feasible Sindh-grounded
  activities, retrieval and reflection, teacher notes sequencing the two weeks.

## Commands

`validate:content`, `check:depth-gate`, `check:figures`, `check:no-em-dash`,
`check:no-answer-keys`, `check:docs-sync`, `render-review`, `check:content`,
`measure-figure-text` (local and `--ci-fonts`), `check:concept-graph`,
`check:bloom-bands`, `check:source-floor`, `figures:variants:check`: all exit 0.
Logs and the 14 rendered PNGs are in this folder.

## Handoff

- G3 can be marked satisfied on the evidence; the report remains advisory until a
  trusted signer and the tracker transition exist.
- Carried advisory: bare-URL Further Reading link text in the four topic files.
- The render driver's desktop pass does not scroll, so below-fold lazy figures can
  report `natural=0x0`; the scroll-confirmation pass in this folder resolves it.
