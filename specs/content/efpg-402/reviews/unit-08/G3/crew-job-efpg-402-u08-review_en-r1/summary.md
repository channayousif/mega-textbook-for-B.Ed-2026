# EFPG-402 Unit 8 Independent G3 English Review Summary (cycle 2, final)

**Reviewed commit:** `f761c87b6ce5d410cdff54e9e3a245afcb19e60d` (HEAD). Rendered input identity:
deployed SHA `3aba6488bbe34a3103f09e790648ea007e390633`; `git diff --quiet 3aba6488 HEAD -- docs/semester-4/efpg-402/unit-08/ static/img/figures/efpg-402/unit-08/` exits 0, so the production site is the reviewed input.
**Stage:** G3 English review
**Reviewer:** `agent:claude_crew` (Claude Code, model identity LongCat-2.5), run `crew-job:efpg-402-u08-review_en-r1`
**Author run:** `crew-job:efpg-402-u08-author`. This session did not draft, translate or illustrate the unit.
**Disposition:** revise (advisory only)

This is the second and last repair-and-review cycle for this unit (ADR-0019). It supersedes
`specs/content/efpg-402/reviews/unit-08/G3/crew-job-efpg-402-u08-review_en.json`.

## Cycle-1 findings re-checked against the current bytes

| Cycle-1 finding | Status in cycle 2 |
|---|---|
| Blocking: `topic-03.mdx:42` action-research definition cited to Hepburn & Andersen + Yadav | **Resolved.** The definition is now "the unit's working definition, synthesizing the practitioner-inquiry tradition; it is not quoted from a single source" (`topic-03.mdx:42`). The Hepburn & Andersen citation is restricted to the scientific-method analogy in the next sentence, which `sep-scientific-method.md` excerpt 4 (fixed four/five-step procedure) and excerpt 1 (observation, hypothesis, testing) support. |
| Advisory: `topic-01.mdx:44` Yadav scientific-temper attribution; declaration overstated | **Resolved.** The attribution is removed (`topic-01.mdx:44`); `sources/unit-08.md:14-18` now discloses the title-level mapping, the removal and `D-2026-0001`. |
| Advisory: `topic-02.mdx:47` "Coined by Lee Shulman" (also MCQ 3) | **Resolved.** The attribution is removed from `topic-02.mdx:47` and MCQ 3 is reworded to "Which classroom action most clearly demonstrates high Pedagogical Content Knowledge (PCK)". |
| Advisory: `fig-U8-9.svg:41` names 5E but lists 3 of 5 | **Resolved.** EN and UR, light and dark all read "Engage, Explore, Explain, Elaborate, Evaluate"; the manifest prompt matches. |
| Advisory: MCQ key A 0, B 7, C 3, D 0 (predictable position) | **Resolved.** Key is now A 2, B 3, C 2, D 3; all four letters are used. |
| Advisory: ERQ 3 supplies a scenario vs the spec's placement-observed wording | **Resolved.** ERQ 3 now asks for "a science-classroom problem you observed during your school placement" and keeps the distance-time graph only as an example; the rubric is generalised. |
| Advisory: Brundtland 20-word quote vs the "under 15 words" declaration | **Resolved.** The declaration now discloses the 20-word exception and its bound support. |
| Advisory: `topic-03.mdx:81` heat-capacity wording | **Resolved.** Now "observe that total thermal energy depends on mass as well as temperature". |
| Advisory: `topic-05.mdx:42` four-era periodization unbound (fig-U8-10 "from a bound source") | **Resolved.** `topic-05.mdx:64` presents the periodization and fig-U8-10 as "this unit's own synthesis ... no single bound source gives this exact periodization"; the deviation from the content-spec figure plan is recorded in `sources/unit-08.md` repair notes. |
| Advisory: Further reading bare-URL link text | **Resolved.** All five topic files use descriptive link text; the render log reports `bareUrlLinks=0` on every page. |
| Uncertain: render tool exits 1 on the WebP figures | **Unchanged, carried.** See below. |

## What holds

The unit covers all five approved guide leaves (8.1-8.5, `4TH SEMESTER.txt:797-803`) in five topic files,
each with a Sindh classroom situation, an explanation, a worked example, a collaborative low-cost
activity, three retrieval questions, a summary, a self-assessment checklist, a practicum transfer task
and a summative task with an Analyze-or-higher mini-rubric. The 5E model (Topic 8.5) is consistent between
prose, figure and assessment. The bound excerpts read accurately: the SEP scientific-method analogy
(`topic-03.mdx:44`), the UNESCO Brundtland definition and three ESD domains (`topic-04.mdx:44-48`), and the
NCP Science-in-Context, inquiry and STEAM strands (`topic-01/02/04/05`). The `yadav-2002` print monograph
is declared under `## Unverifiable sources` with its retrieval attempt, date and `D-2026-0001`.

The assessment meets the 10/10/5 blueprint with the required Create-level action-research item (ERQ 3).
I solved all ten MCQs before opening the answers section (A, C, D, B, D, A, D, C, B, B) and agree with the
supplied key on all ten. RRQ model answers and ERQ rubrics align with independent solutions; no conflicting
key or ambiguous stem was found.

Deterministic checks: all six mandatory checks, `check:content` (14 gates), `check:concept-graph`,
`check:bloom-bands`, `build:content-status`, `measure-figure-text` (default and `--ci-fonts`, all 40 unit
SVGs) and `asset-http-check` pass at exit 0. `npm run check:content` reports no finding that `origin/main`
does not also report.

Rendered evidence: production inspection at the deployed SHA on `https://textbook.com.pk`, all seven pages
at desktop 1280x900, narrow 360x780 and A4 print 794px. No broken, unserved or alt-less images, no
heading-level jumps, no document horizontal overflow; every wide content table scrolls with `tabindex="0"`
and an aria-label; no clipped figures or elements in print. All 20 schematic SVG variants are clean on text
geometry, and a targeted scroll-and-wait check confirms `fig-U8-10.svg` loads (natural 266x150, complete).

## Remaining finding

Every cycle-1 content finding is closed. One finding remains, and it is not a content defect:

- **Uncertain (carried, not a content defect):** the `render-review` command exits 1 solely on the ten
  `<id>.svg` URLs for the five WebP classroom illustrations (`fig-U8-12`..`fig-U8-16`), which 404 by
  construction because those figures are `.webp`. The images themselves serve HTTP 200 and render, and the
  pages are clean at all three viewports. The same run also reports `topic-05: visible image did not load:
  fig-U8-10.svg` (desktop `natural=0x0`), a lazy-load capture artifact: a targeted scroll-and-wait check
  loads it (`natural 266x150`, `complete=true`), it serves HTTP 200 and its SVG geometry is clean. This is
  the second cycle reporting the same tool limitation, and it is why the disposition is `revise` rather
  than `pass`: the review contract requires `render-review` at exit 0 for a pass, so a mandatory command
  that cannot exit 0 on this unit's figure mix blocks a clean pass. Fixing it means correcting
  `scripts/render-inspect.mjs` section D to build its geometry URL from the figure's actual extension (or
  skip raster illustrations), which is a repository tooling change outside this unit's content scope and
  outside a reviewer's write authority.

No blocking content finding remains. The unit is content-complete at G3 standard apart from the
render-tool exit code.

## Process notes

The production site was eligible for inspection because
`git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- docs/semester-4/efpg-402/unit-08/ static/img/figures/efpg-402/unit-08/`
exited 0. No local build, dev server or Playwright e2e run was performed. The report is advisory: it does
not certify G3, sign evidence, mark a tracker row done, or authorise publication. Per the acceptance
boundary, certification needs a trusted detached signature and a registered qualified reviewer.
