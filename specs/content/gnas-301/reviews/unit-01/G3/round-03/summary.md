# GNAS-301 Unit 1 independent G3 advisory review (cycle 2, fresh run)

Disposition: **pass** (advisory, unsigned). Reviewer `agent:g3-reviewer`, model `LongCat-2.5`,
reviewer run `1b3dc918-b59d-43b0-8266-083cb8949364`. Supersedes the latest report
`../20261108T203238Z-g3-desk-c79546af.json`. Report:
`../1b3dc918-b59d-43b0-8266-083cb8949364.json`.

## What this run did

This is the second and last G3 cycle for Unit 1 after the Feature 032 figure redraw. It verified
the latest report's findings against the current files, re-ran every deterministic gate, measured
all 32 SVG variants, and performed the rendered-page and print inspection that earlier cycles
could not run under crew restrictions.

Rendered input identity: production build at `https://textbook.com.pk`, deployed SHA
`e67f75df8fcf227d8ba9eb164d724a2d711bc28c`. `git diff --quiet e67f75df HEAD --` over the unit's
English directory and `static/img/figures/gnas-301/unit-01/` exits 0, so the deployed pages are
the reviewed bytes.

## Latest report findings re-verified

- **Visual render unperformed (uncertain)** - RESOLVED. `render-inspect` ran against production
  at 1280x900, 360x780 and A4 print: 0 defects, 0 clipped figures, no horizontal overflow, no
  missing alt text, no bare-URL links, heading order clean. Log and 14 PNGs are in the evidence
  manifest.
- **Ten SVG text-geometry defects (uncertain)** - RESOLVED. `measure-figure-text.mjs` exits 0 on
  all 32 SVGs, and exits 0 again with `--ci-fonts`.
- **who-water-2023 excerpt heading (advisory)** - UNRESOLVED, carried forward. The heading still
  reads `## What this supports in GNAS-301 Unit 2` while the note documents Unit 1 Topic 1.3.
  Shared with Unit 2's G2 evidence; course-owner item.
- **Earlier resolved findings** - re-verified still holding: abbas2012 fifth-largest mangrove
  ranking, teacher-notes sequencing, UN Decade "revive" paraphrase, descriptive Further reading
  links, course-overview credit split `3 (2-1)`, and the topic-01 figure deixis.

## Criteria

- **authority pass**: guide Weeks 1-2 outline (`1st 2026.txt:193-231`) maps one-to-one to
  U1-01..U1-07; content-spec `status: approved` (D-2026-0020, G-2026-22/23, D-2026-0021).
- **sources pass**: every cited claim checked against its bound excerpt (who-air-2024 99%,
  who-climate-2023 3.6 billion, who-biodiversity-2025 one million species and 35% wetlands,
  who-water-2023 over 2 billion, abbas2012 fifth-largest mangrove, archer2010 Indus sustainability,
  un-restoration-2021 revive/everyone plays a part). haines-frumkin and clark-henderson are
  declared under `## Unverifiable sources` with attempts, date and owner authorisation, and are
  cited by reference only.
- **coverage pass**: all seven sub-topics taught under their exact `###` headings; reading
  minutes inside the 65-85 budget; check:depth-gate exit 0.
- **assessment pass**: 10/10/5 bank, independent blind solve matches the printed key
  (1-b, 2-c, 3-a, 4-d, 5-c, 6-b, 7-b, 8-d, 9-a, 10-a), balanced options, mark schemes sum
  correctly, blueprint met. One advisory on ERQ-3's tag.
- **accessibility pass**: render inspection clean; alt text, heading order, descriptive links and
  SVG role/title/desc verified; zero em dash.
- **readability pass**: HSC register, terms defined and glossary-wrapped, Pakistan/Sindh
  examples throughout.
- **pedagogy pass**: nine-part cycle in all four topics, feasible activities, misconceptions
  probed, teacher notes aligned to the guide's teaching strategies.

## Unresolved findings (advisory only)

1. who-water-2023 excerpt heading retains the legacy Unit 2 label (shared with Unit 2 evidence).
2. Course-overview `## Recommended Books` says the guide carries five unresolvable titles but
   lists three; Clark and Henderson (cited in topic-04) and Phoon and Chen (cited in unit 3) are
   omitted. Course-level, outside Unit 1 prose.
3. ERQ-3 is tagged Evaluate while its analytic rubric's highest demand is tagged Analyze.

None is blocking or uncertain. G3 stays open and unsigned under ADR-0019; this report is
advisory and does not certify the unit.
