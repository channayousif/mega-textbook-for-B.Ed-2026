# GUHQ-301 Unit 7 - G3 limitations and boundaries

## Rendered input identity

The production site is CI-built from main. `git diff --quiet 74233ba533ac6e68d5d5240a7cb154158864d294
HEAD -- docs/semester-3/guhq-301/unit-07/ static/img/figures/guhq-301/unit-07/` exits 0, so the
live site IS this review's rendered input even though HEAD
(c52fe010040dca0684985b5bbd668b2c68c39f72) differs from the deployed SHA.

- Deployed SHA (rendered input): 74233ba533ac6e68d5d5240a7cb154158864d294
- HEAD at review: c52fe010040dca0684985b5bbd668b2c68c39f72
- Host inspected: https://textbook.com.pk ; browser chromium 149.0.7827.0
- Viewports: 1280x900 desktop, 360x780 narrow, A4 794x1123 print emulation (--no-pdf).
- Command: `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 7 --base
  https://textbook.com.pk --no-pdf --out <review>/renders` ; exit 0, defects 0.
- No local build, dev server or browser run against a local server was used (crew rule).

## Independence and qualification boundary

This session did not author or translate Unit 7. Author run: crew-job:guhq-301-u07-author
(last English/figure commit c52fe0100). Reviewer run: crew-job:guhq-301-u07-review_en. The
report is ADVISORY: the reviewer is not in the protected registry, holds no signing key, and
cannot certify, self-register, tick G3, or append a done row. content-spec.md drafting note 7
requires a qualified Islamic Studies scholar for the religious content at G3; this agent
review is independent evidence toward that check, not a substitute for the owner-labelled
human qualification. Acceptance (signed or provisional) is a separate trusted-host action.

## Source-text availability

All bound sources were retrievable and read on 2026-12-13: the Quran.com API (Uthmani and
Saheeh International), the Quranic Arabic Corpus word-by-word and morphology pages, the Lark
article PDF (DOI 10.31185/lark.5636), the Kadir paper PDF (DOI 10.6007/ijarbss/v12-i6/13322),
the Dukes LREC PDF, and the arXiv:2509.00094 abstract page. No source needed an
"Unverifiable sources" declaration. The mapped reading `muallim-ul-quran` is not cited for
any Unit 7 claim, so its absence does not affect the `sources` criterion.

## Known tool behaviour (not a defect)

`render-inspect` reports the dark SVG twins as `natural=0x0 shown=false` on the light desktop
pass and as `w=0` in print. That is expected: only one theme variant is displayed at a time.
The inspector's Section D measures both light and dark variants directly and reports both
clean. The narrow pass reports `spill=4` on unit-assessment, but `docHorizontalOverflow=0`,
so the inspector records no defect; the spilling elements are the hidden dark-mode twins.
