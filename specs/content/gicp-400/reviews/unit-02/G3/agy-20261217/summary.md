# GICP-400 Unit 2 Cycle-2 G3 Advisory Review

Disposition: **escalate** (cycle 2 of 2 under ADR-0019). G3 remains open, unsigned, and uncertified.

This fresh session (`df4f7418-ef62-4a50-ae79-63742a41fc2e`) did not author or translate GICP-400 Unit 2. The prepared input manifest (`specs/content/gicp-400/reviews/unit-02/G3/agy-20261217/manifest.json`) binds 93 indexed files at `HEAD` (`e0a8028e3e6f5a9af01af77de48354369a9fc1c4`), and `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- docs/semester-3/gicp-400/unit-02/ static/img/figures/gicp-400/unit-02/` exited 0 against deployed SHA `7c6cbfa7f035f5c8652669c0b775356f9eb4f27c`.

## Prior cycle-1 findings (`codex-20261106.json`) verified

1. **Original-source support (`sources`) - resolved:** All 13 sources in `specs/content/gicp-400/sources/unit-02.md` were independently verified in this run (see `evidence/sources.md`).
2. **Actual page and A4 presentation inspection (`accessibility`) - partially resolved, remains `unverified`:** `render-inspect.mjs` ran against `https://textbook.com.pk` (`deployed-sha: 7c6cbfa7f035f5c8652669c0b775356f9eb4f27c`). Desktop layout, heading order, alt text, link text, narrow 360px table scrolling, A4 print layout (0 clipped elements), and SVG text geometry (`measure-figure-text.mjs` and `--ci-fonts` exit 0 on all 16 SVGs) are clean. However, `render-inspect.mjs` exited 1 because `fig-U2-2.svg` and `fig-U2-4.svg` have `loading="lazy"` below the fold and reported `natural=0x0` (blank in `desktop-topic-01.png` and `desktop-topic-02.png`) before scrolling. Both SVG URLs return `HTTP/2 200` on `textbook.com.pk`.
3. **Run provenance (`author_run_id`, `reviewer_run_id`, `model`) - resolved:** Recorded `author_run_id: commit:598cfc3afbda07db00a558607db76d687535e618`, `reviewer_run_id: df4f7418-ef62-4a50-ae79-63742a41fc2e`, and `model: Gemini 4 Hydrogen (Medium)`.
4. **MCQs 4 and 8 Bloom labels (`advisory`) - unresolved, carried forward:** Both items carry `*(Apply)*` while primarily testing recognition of taught distinctions.

## Criterion summary

- `authority`: **pass** (`3rd 2026.txt:593-600`, `content-spec.md:122-167`, `D-2026-0078`).
- `sources`: **pass** (all 13 bound sources verified against taught claims).
- `coverage`: **pass** (`U2-01`..`U2-06` taught and assessed across Topics 2.1-2.2 and `unit-assessment.mdx`).
- `assessment`: **pass** (all 25 bank items and both topic tasks independently solved and checked against keys/rubrics).
- `accessibility`: **unverified** (`render-inspect.mjs` exited 1 on below-the-fold `loading="lazy"` images `fig-U2-2.svg` and `fig-U2-4.svg`; all other desktop, 360px, A4 print, and SVG geometry checks passed).
- `readability`: **pass** (clear definitions, worked examples, and HSC-accessible prose).
- `pedagogy`: **pass** (classroom situations, misconceptions, feasible activities, practicum safeguards).
