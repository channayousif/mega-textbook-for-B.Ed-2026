# EFMP-304 Unit 2 - Independent G5 Urdu Review Summary

- **Report**: `specs/content/efmp-304/reviews/unit-02/G5/agent-g5-efmp-304-u2-runc456b60d.json`
- **Disposition**: `revise`
- **Reviewer**: `agent:agy` (`agy:c456b60d-f09a-4631-b566-a70519920c1c`, model `Gemini Hydrogen (Medium)`)
- **Translator provenance**: `commit:7370a61df5c0b586c399531dcee2ae6e9d78f90c`
- **G3 dependency**: `specs/content/efmp-304/reviews/unit-02/G3/20261227T142212Z-g3-desk-c4e28119.json` (`CMY`, `pass`, unsigned; 129/129 shared input digests match `HEAD`)
- **Rendered input identity**: production build at deployed SHA `a87c4d9c65aade4c88c0fba7783f82e2fb6cda05` (diff against `HEAD` empty)

## Criterion Results

| Criterion | Status | Notes |
|---|---|---|
| `authority` | pass | Matches `content-spec.md` Unit 2 (`SLO:EFMP-304-2-1`, `SLO:EFMP-304-2-2`, 30/70 weighting). |
| `sources` | pass | Matches `sources/unit-02.md` and G3; Bassham/Malone/Qin qualifications preserved in Urdu. |
| `coverage` | pass | `U2-01`..`U2-08` all taught and assessed in Urdu. |
| `assessment` | pass | 10 MCQs independently solved (`ب، ج، ب، ب، ب، الف، ب، ج، ب، ج`), 10 RRQs and 5 ERQs equivalent to EN. |
| `completeness` | pass | All 6 Urdu MDX pages and 8 `.ur.svg`/`.ur.dark.svg` pairs + `fig-U2-9.webp` complete. |
| `semantics` | pass | Faithful meaning, negations, modals, quantities, examples, and hedges preserved. |
| `terminology` | pass | 9 banked `key_terms` match `terminology.csv`; `تشخیص` vs `جانچ` followed. |
| `rtl` | pass | Desktop 1280x900, narrow 360x780, and A4 print inspected (`hOverflow=false`, `docHorizontalOverflow=0px`, `spill=0`, `clippedElems=0`). |
| `register` | fail | Pre-v4.7 academic-plain register: missing bracketed English on first use of technical terms per topic; masculine `سکتا ہوں` in all 17 checklist items; literary phrasing such as `قرأت`. |
| `accessibility` | fail | 6 SVG wordmark-overlap defects in `fig-U2-4.ur`, `fig-U2-6.ur`, and `fig-U2-8.ur` (light + dark variants). |

## Blocking Findings (Repair Requests)

1. **SVG wordmark overlap (`fig-U2-4.ur`, `fig-U2-6.ur`, `fig-U2-8.ur` light + dark)**: `render-inspect.mjs` exited 1 because the bottom note text in these 3 Urdu table SVGs overlaps the `textbook.com.pk` wordmark at `x=12` (`fig-U2-4` bottom=451.5, `fig-U2-6` bottom=443.5, `fig-U2-8` bottom=443.5 in `900x470` viewBox). Adjust the layout/viewBox, regenerate `.ur.dark.svg`, and run `measure-figure-text.mjs` (default and `--ci-fonts`) until both exit 0.
2. **Everyday Urdu register (style guide v4.7, D-2026-0119)**:
   - Add English in brackets on first use of each technical term per topic in `topic-01.mdx`..`topic-04.mdx`.
   - Replace masculine `سکتا ہوں` with `سکتا/سکتی ہوں` (or neutral phrasing) in all 17 self-assessment checklist items (`topic-01.mdx:146-149`, `topic-02.mdx:120-123`, `topic-03.mdx:132-135`, `topic-04.mdx:157-161`).
   - Simplify literary/academic-plain phrasing (e.g., `پہلی قرأت` / `دوسری قرأت` in `topic-04.mdx:120-124`) to everyday Urdu without losing facts, numbers, or hedges.

## Advisories

- 7 bare-URL links in `## مزید مطالعہ` across `topic-01.mdx`..`topic-04.mdx` (mirrors EN G3 advisory).
- Unbanked Unit 2 terms in `specs/content/efmp-304/translations/unit-02/handoff.md` await owner approval in `specs/content/terminology.csv`.
- G3 report `20261227T142212Z-g3-desk-c4e28119.json` is unsigned (`CONTENT_REVIEW_PUBLIC_KEY` not provisioned).
