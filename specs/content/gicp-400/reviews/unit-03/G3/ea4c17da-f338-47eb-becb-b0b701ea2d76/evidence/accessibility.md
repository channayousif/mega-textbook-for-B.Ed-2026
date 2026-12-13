# GICP-400 Unit 3 - rendered accessibility evidence (G3, cycle 2)

Reviewer: agent:claude-crew. Run ID: ea4c17da-f338-47eb-becb-b0b701ea2d76. Date: 2026-12-13.
Rendered input: production build at https://textbook.com.pk, deployed SHA
7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46. `git diff --quiet <deployed> HEAD` on
docs/semester-3/gicp-400/unit-03/ and static/img/figures/gicp-400/unit-03/ exits 0, so
the live site is the reviewed input (render-input-identity.txt).

Command: `scripts/heavy.sh node scripts/render-inspect.mjs GICP-400 3 --base
https://textbook.com.pk --no-pdf --out .../renders`. Exit code 0, 0 defects.
Browser: chromium 149.0.7827.0. Pages: index, topic-01, topic-02, unit-assessment.
Log: renders/render-inspect.log. JSON: renders/render-inspect.json. PNGs: renders/.

## Desktop 1280x900

- 0 broken or unserved images; 0 images without alt text; no heading-level jumps; no
  horizontal document overflow on any of the four pages.
- Every `<Figure>` carries a descriptive alt (fig-U3-1 timeline, fig-U3-2 table,
  fig-U3-3 table, fig-U3-4 diagram, fig-U3-5 banner).
- Advisory only: the Further-reading blocks use bare URLs as link text (four on
  topic-01, four on topic-02). This is a course-wide convention and does not affect the
  exit code.

## Narrow 360x780

- Document horizontal overflow 0px on all four pages.
- The wide mini-rubric tables (topic-01 and topic-02) do not fit the viewport; the
  `<table>` itself is the scroll container (`overflow-x: auto`), with `tabindex="0"`,
  `role="region"` and `aria-label="Scrollable table, scroll sideways to see all columns"`.
  The last header ("Exemplary (3 marks)") is reachable by scrolling the table, so no
  content is unreachable. This matches the G3 reference's instruction to measure the
  scrolling element itself.

## A4 print 794px

- 0 clipped elements on all four pages.
- Every visible figure fits within 794px: fig-U3-5 778px, fig-U3-1 754px, fig-U3-2
  778px, fig-U3-3 754px, fig-U3-4 778px.
- The answers section renders in print on unit-assessment ("Answers and marking
  guidance", "MCQ answer key", "RRQ model answers and mark schemes", "ERQ rubrics").

## SVG text geometry

- `scripts/heavy.sh node scripts/measure-figure-text.mjs` on all eight EN SVGs exits 0.
- The same command with `--ci-fonts` (the CI fallback face) exits 0.
- render-inspect Section D reports all four schematics clean in light and dark: no text
  past the viewBox and no wordmark overprint (fig-U3-1 10 texts, fig-U3-2 20, fig-U3-3
  23, fig-U3-4 14).

## Judgment

The accessibility criterion is **pass**. The previous cycle's uncertain finding (no
360px or A4 inspection and no glyph geometry) is resolved by this render.
