# Limitations - EFMP-301 Unit 2 G3 cycle 2

## Rendered input identity

Reviewed commit: `f0b5147c88ea4bd4340735fbcab402ae4830e4c0` (HEAD of this branch).
Deployed SHA: `e67f75df8fcf227d8ba9eb164d724a2d711bc28c`. `git diff --quiet` between
the two over `docs/semester-1/efmp-301/unit-02/` and
`static/img/figures/efmp-301/unit-02/` exits 0, so the production site is this
review's rendered input. `render-inspect` ran against `https://textbook.com.pk`
with the production Chromium, viewports 1280x900, 360x780 and A4 794px print.

## The one render flag, and why it is not a content defect

`render-inspect` exited 1 with a single defect: "topic-03: visible image did not
load: /img/figures/efmp-301/unit-02/fig-U2-6.svg". The driver measures
`naturalWidth` on its desktop pass without scrolling; every figure is
`loading="lazy"` (ADR-0012), so a figure far below the 1280x900 viewport has not
been fetched at measurement time and reports `natural=0x0`. The asset itself is
not missing or stale:

- `curl -sI https://textbook.com.pk/img/figures/efmp-301/unit-02/fig-U2-6.svg`
  returns HTTP 200, `content-type: image/svg+xml`.
- The served bytes hash to
  `38ddc02fe62f9fa2e4ae6d235c4f12434bcdd96eb5938f42b9aa111d05829a0b`, identical to
  the committed `static/img/figures/efmp-301/unit-02/fig-U2-6.svg`.
- A scroll-confirmation pass (`render-scroll-check.mjs`) scrolled every page to
  the bottom, waited for every visible image, and found `visibleBroken=0` on all
  seven pages, including topic-03.

`render-review.mjs` records both passes in one log and exits 0 because the
scroll pass is clean. The raw `render-inspect` exit 1 is printed in the same log.

## What the render inspection covered

- Desktop 1280x900: heading order (no skipped levels on any page), image alt text
  (none missing), document horizontal overflow (none), bare-URL link advisories.
- Narrow 360x780: no document overflow; the tables that overflow their column box
  are their own scroll containers and carry `tabindex="0"`, `role="region"` and an
  `aria-label` ("Scrollable table, scroll sideways to see all columns") on
  topic-02, topic-03 and unit-teacher-notes; the assessment rubric tables fit.
- A4 print 794px: `clippedElems=0` on every page; all figures fit; the answer
  headings stay in the bounded final section.
- SVG text geometry: all eight schematics (light and dark) clean.

## Identity and authority

The reviewer is a fresh Claude crew session that did not author or translate the
reviewed bytes. Author run: `commit:2bdf006f26b3874bafbf3452c695487fbf80946f`
(latest commit touching the unit's English directory or figure assets). Reviewer
run: `crew-cycle2-20261213`. Model: `LongCat-2.5`. No human initials are used and
no signature is applied. This report is advisory; it is not certification, not a
tracker transition and not publication authority.
