# GUHQ-301 Unit 6 - G3 limitations and escalation reason

## Why the disposition is `escalate` and not `pass`

All seven G3 criteria are verified and satisfied on the content (see summary.md and the report
criteria). There is NO blocking or uncertain content finding. The single reason a `pass` cannot
be recorded is the evidence contract's command requirement: a passing report needs every entry in
COMMANDS at exit 0, including `render-review`. The actual `render-review` run
(`scripts/render-inspect.mjs GUHQ-301 6 --base https://textbook.com.pk --no-pdf`) exited 1.

That exit 1 is a documented inspector limitation, NOT a content defect. It produced three
defects, all proven false by independent evidence:

1. `topic-01: visible image did not load: fig-U6-3.svg` (desktop pass). fig-U6-3 sits below
   Chromium's lazy-load threshold; the desktop pass reads naturalWidth without scrolling. The
   incremental-scroll diagnostic (lazy-load-diagnostic.txt) loads it at natural 244x150 on both
   desktop and 360px. asset-http-check.txt: fig-U6-3.svg HTTP 200.
2. `fig-U6-5: variant light not served` and
3. `fig-U6-5: variant .dark not served` (SVG-geometry pass). fig-U6-5 is a placed `.webp`
   illustration; the geometry pass probes `<id>.svg` / `<id>.dark.svg`, which 404 by construction.
   The real asset fig-U6-5.webp serves HTTP 200 and loads at 1600x900 (render-inspect.log desktop
   and narrow passes; lazy-load-diagnostic.txt). fig-U6-4.webp (index banner) likewise loads.

This is the same limitation recorded on GUHQ-301 Units 1-4 and EFPG-402 Units 5/8. Per the
standing guidance, the assets must NOT be "repaired" and a false exit 0 must NOT be recorded. A
clean `pass` needs the inspector to (a) scroll before measuring visible images and (b) probe the
actual `.webp` src for placed illustrations, OR an owner ruling accepting the diagnostic evidence.
Both are outside a reviewer's authority, so the review escalates that tooling/owner decision.

The advisory content findings (F1-F4) are attached for the next author; none is blocking.

## Rendered input identity

The production site is CI-built from main. `git diff --quiet <deployed-sha> HEAD --
docs/semester-3/guhq-301/unit-06/ static/img/figures/guhq-301/unit-06/` exits 0, so the live site
IS this review's rendered input even though HEAD (81ceff75b) differs from the deployed SHA.
- Deployed SHA (rendered input): f761c87b6ce5d410cdff54e9e3a245afcb19e60d
- HEAD at review: 81ceff75b95614a79883d532459e217b5054beef
- Host inspected: https://textbook.com.pk ; browser chromium 149.0.7827.0
- Viewports: 1280x900 desktop, 360x780 narrow, A4 794x1123 print emulation (--no-pdf).
No local build or dev server was run (crew rule). Print was inspected via media emulation.

## Independence and qualification boundary

This session did not author or translate Unit 6 (author run commit:cbb8a50d7; reviewer run
crew-job:guhq-301-u06-review_en). The report is ADVISORY: the reviewer is not in the protected
registry, holds no signing key, and cannot certify, self-register, tick G3, or append a done row.
content-spec.md drafting note 7 requires a qualified Islamic Studies scholar for the religious
content at G3; this agent review is independent evidence toward that, not a substitute for the
owner-labelled human qualification. Acceptance (signed or provisional) is a separate trusted-host
action.

## Source-text availability

Both bound sources were retrievable and were read (Quran.com API text/translation; the Kadir 2022
paper's OpenAlex record and abstract). No source needed an "Unverifiable sources" declaration.
The asbab-seerah-books mapped entry is a descriptive category (title-level, D-2026-0001), not an
unretrieved specific work; the unit's claims are grounded in the two cited works.
