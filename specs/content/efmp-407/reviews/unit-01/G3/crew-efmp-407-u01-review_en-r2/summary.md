# Independent G3 review summary - EFMP-407 Unit 1 (cycle 2)

- **Unit**: EFMP-407 Unit 1, Concept and Evolution of Sustainable Development (English)
- **Reviewer**: `agent:claude-crew`, run `crew-efmp-407-u01-review_en-r2`
- **Author input**: crew job `efmp-407-u01-author`; prose last changed in commit `1ae3a5103`
- **Reviewed commit**: `d737f04f8288ccb1dfdd913172b89ac582ca8f90`
- **Rendered input**: production build at deployed SHA `245ed1349b4010c06f2fabf575be43a924e50537`;
  `git diff --quiet 245ed1349b4010c06f2fabf575be43a924e50537 HEAD -- docs/semester-3/efmp-407/unit-01/
  static/img/figures/efmp-407/unit-01/` exits 0, so the deployed build is the reviewed input
- **Disposition**: `pass` (advisory; not certification)

## What was checked

All six English unit files, the content spec, coverage matrix, sources register, concept graph,
figure manifest and banner sidecar, course overview, course guide (`3rd 2026.txt:312-387`),
style guide and terminology were read. Every cited source excerpt was read at passage level, and
the three sources the prepared manifest does not bind (Purvis, Ilyas, World Bank) were retrieved
from their publishers directly (source-verification.md). All 10 MCQs were solved from the prompts
and the RRQs derived before the supplied key and schemes were compared (assessment-solutions.md).
The 14 content gates, `check:content`, figure text geometry (local and CI fonts) and a production
render inspection (desktop, 360px, A4 print, SVG geometry) were run and logged.

## Prior report findings (20261127T192818Z-g3-desk-4cebdc22, revise)

All eight are resolved against the current files (prior-findings.md):

1. **Blocking, Orr disclosure** - resolved: `topic-01.mdx:61` discloses the secondary attribution
   and that the original book was not consulted.
2. **Blocking, RRQ-09 causal uncertainty** - resolved: `unit-assessment.mdx:148` restores the IUCN
   Pakistan (2003) attribution, expert framing and the uncertainty, and credits qualified answers.
3. **Uncertain, no render inspection** - resolved: `render-review` exit 0, 0 defects.
4. **Uncertain, provenance** - resolved: real author and reviewer identities recorded; the manifest
   was prepared locally over a clean tree and re-verified (106 inputs, 0 missing/extra/changed).
5. **Uncertain, unbound excerpts** - resolved: the three excerpt files were read and the publishers
   returned HTTP 200 on 2026-12-13; the manifest omission is a disclosed key-derivation limitation
   in a protected script, not a content defect.
6. **Uncertain, blind solve** - resolved: the bank was solved from the prompts; the derived key
   matches 10/10 and the RRQ derivations match.
7. **Advisory, RRQ-03 Bloom label** - resolved: now `*(Understand)*`.
8. **Advisory, activity budget** - resolved: `topic-03.mdx:79` states the emergency-budget
   constraint and the option to state the group's own assumptions.

## Criteria

| Criterion | Status |
|---|---|
| authority | pass |
| sources | pass |
| coverage | pass |
| assessment | pass |
| accessibility | pass |
| readability | pass |
| pedagogy | pass |

## Accessibility evidence

`render-inspect` against `https://textbook.com.pk` exited 0 with 0 defects: 6 pages at 1280x900
(no broken or unserved images, no missing alt text, no heading-level jumps, no horizontal
overflow), 360x780 (0px document overflow; every wide table scrolls in its own container with
`tabindex=0` and an aria-label), A4 print 794px (0 clipped elements, every figure fits), and all
six schematics clean in SVG text geometry. PNGs are in `renders/`. `measure-figure-text` exits 0
on all 24 unit SVGs locally and with `--ci-fonts`.

## Advisory

- **A-1**: the Further-reading blocks use bare URLs as link text (render-review advisory only;
  course-wide convention, no exit code).
- **A-2**: the figure manifest header still says the Chromium text measurement "was not run"
  (`figures/unit-01.md:3`); it now exits 0 locally and with `--ci-fonts`. A stale authoring note,
  not a content defect.

## Boundary

This report is advisory. It does not certify the unit, sign anything, tick G3, edit the tracker or
change `translation_status`. G3 stays open for the trusted host and the owner.
