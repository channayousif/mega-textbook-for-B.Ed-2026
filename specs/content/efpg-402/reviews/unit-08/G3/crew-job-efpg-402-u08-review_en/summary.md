# G3 English review - EFPG-402 Unit 8 (Professional Growth and Contemporary Issues)

Reviewer: `agent:qwen` (crew job `efpg-402-u08-review_en`, Qwen Code, model pin `qwen4-max`).
Independent of the author (`crew-job:efpg-402-u08-author`, agy). Advisory only: no G3 tick,
no initials, no signature, no certification.

**Disposition: revise.** One blocking source-support defect plus advisory findings. The unit is
pedagogically strong and its assessment is correct; the repair is bounded.

## Rendered input identity

Production build inspected at deployed SHA `e432c8876328d946996e47a380e617a078439512`, which
equals reviewed HEAD `5a37e558f6f1e00f7ed450db6829995c3f7f8fca` for this unit's English directory
and figure assets (`git diff --quiet` exit 0). Host https://textbook.com.pk, chromium
149.0.7827.0, `--no-pdf` (A4 print-media measurements kept). 14 PNGs (7 desktop 1280x900,
7 narrow 360x780) under `renders/`.

## Criteria

| Criterion | Status | Note |
|---|---|---|
| authority | pass | Guide leaves 8.1-8.5 (4TH SEMESTER.txt:797-803) match content-spec U8-01..05 and the five topics; SLO:EFPG-402-8-1/-2 trace to guide objectives; blueprint satisfied |
| sources | **fail** | Blocking: action-research definition misattributed to the SEP scientific-method entry (finding 1). Advisory support/declaration gaps (findings 2, 3, 7, 9) |
| coverage | pass | Each leaf taught under its mapped `###` section; MCQ/RRQ/ERQ trace to all five leaves |
| assessment | pass | Independent key B,C,B,B,C,B,B,C,B,B matches the supplied key exactly; RRQ/ERQ rubrics align; advisories on key balance (5) and ERQ 3 wording (6) |
| accessibility | pass | All 7 pages clean at desktop, 360px (tables scroll with tabindex=0 + aria-label) and A4 print (no clipping); advisories on fig-U8-9 5E truncation (4) and bare-URL links (10) |
| readability | pass | HSC-level definitions inline (PCK, scientific temper, sustainable development, ESD, action research); worked examples and misconception sections throughout |
| pedagogy | pass | Every topic: situation -> explanation -> feasible low-cost activity -> retrieval -> summary -> checklist -> practicum -> summative task with Analyze+ rubric |

## Findings

1. **Blocking (sources).** `topic-03.mdx:42` defines action research ("disciplined, self-reflective
   inquiry ... rationality, effectiveness, and justice ...") and cites `(Hepburn & Andersen,
   2015/2026; Yadav, 2002)`. The bound `sep-scientific-method.md` excerpts (1-6) concern the
   scientific method (observation, hypothesis testing, Popper, Dewey's inquiry steps, fallibility)
   and do **not** define action research; that formulation is Carr & Kemmis-style. The co-cited
   Yadav is unread (title-level). The next sentence (scientific-method analogy) IS supported by
   SEP. Repair: attribute the definition to a bound action-research source (or present it as the
   unit's own synthesis of practitioner inquiry) and restrict the Hepburn & Andersen citation to
   the scientific-method analogy it actually supports.
2. **Advisory (sources).** `topic-01.mdx:44` "what Yadav (2002) identifies as a scientific temper"
   rests on the unread title for that specific attribution; `sources/unit-08.md:14` "No claim in
   the unit rests on it alone" is overstated at claim level (NCP excerpt does not name scientific
   temper). Repair: soften/disclose the attribution as title-level (D-2026-0001) or bind support,
   and qualify the declaration.
3. **Advisory (sources).** `topic-02.mdx:47` "Coined by Lee Shulman" (PCK) and MCQ 3 have no bound
   source supporting the Shulman attribution. The claim is correct but unbound. Repair: bind a
   Shulman excerpt or present PCK without the source-dependent "coined by" attribution.
4. **Advisory (accessibility/figure meaning).** `fig-U8-9.svg:41` row 2 reads "5E: Engage, explore,
   explain;" (three Es) while `topic-05.mdx` prose lists all five (Engage, Explore, Explain,
   Elaborate, Evaluate) and the manifest prompt lists four. Repair: align the figure (EN/UR,
   light/dark) and manifest prompt to the five Es.
5. **Advisory (assessment).** MCQ key distribution A 0, B 7, C 3, D 0; B modal at 7/10 and A/D
   never correct (predictable position). Repair: rebalance option positions as Units 2/4/5 did.
6. **Advisory (assessment/authority).** ERQ 3 supplies a pre-written distance-time-graph scenario;
   `content-spec.md:494` worded the Create item as a problem "they observed in school placement".
   The Create demand is met; repair: invite the learner's own placement problem (scenario as
   example) or record the deviation.
7. **Advisory (sources).** `topic-04.mdx:44` reproduces the 20-word Brundtland definition verbatim
   (italicised); `sources/unit-08.md:3` claims "quotations are under 15 words". The definition IS
   bound-source-supported (unesco-2017-esd.md excerpt 1). Repair: trim or correct the declaration.
8. **Advisory (pedagogy).** `topic-03.mdx:81` "observe heat capacity directly" - the bucket-vs-cup
   ice-melting demonstration shows total thermal energy (mass x specific heat x temperature), not
   heat capacity per se. Repair: reword to total thermal energy. Minor precision; the core
   heat/temperature distinction is correct.
9. **Advisory (sources).** `topic-05.mdx:42` and the four-era historical-evolution timeline
   (fig-U8-10) cite Hepburn & Andersen + NCC, but neither bound excerpt gives the
   recitation->verification->constructivist->STEM periodization; `content-spec.md` requires
   fig-U8-10 "from a bound source". Repair: bind a source for the periodization or present it as
   the unit's synthesis.
10. **Advisory (accessibility).** Further reading sections (topics 1-5) use bare URLs as link text
    (render-log advisory). Repair: descriptive link text while keeping the citation.
11. **Uncertain (render tooling, not content).** `render-review` exit 1 with 11 defects: 10 are the
    Section-D WebP-as-SVG limitation (fig-U8-12..16 are `.webp`, probed as `<id>.svg`/`.dark.svg`,
    HTTP 404 by construction) and 1 is fig-U8-10.svg showing `natural=0x0` on desktop (lazy-load
    capture artifact). Direct HTTP checks confirm fig-U8-10.svg and all six WebPs serve HTTP 200;
    fig-U8-10 loads in A4 print (w=762) and all 20 schematic SVG variants are geometry-clean. All
    pages are clean at three viewports and print. Same tool limitation recorded for Unit 5.

## Deterministic checks (all exit 0 unless noted)

validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys,
check:docs-sync, check:concept-graph, check:bloom-bands, check:content, build:content-status,
measure-figure-text (20 EN SVGs), measure-figure-text --ci-fonts. `render-review` exit 1 (tool
limitation, finding 11). Logs under `logs/`.

## Boundary

Advisory report only. G3 stays open and unticked; no reviewer initials, no signature, no
registry/acceptance action. A separate author repairs content; the parent prepares a fresh
manifest and a fresh reviewer rechecks. At most two repair/review cycles per stage.
