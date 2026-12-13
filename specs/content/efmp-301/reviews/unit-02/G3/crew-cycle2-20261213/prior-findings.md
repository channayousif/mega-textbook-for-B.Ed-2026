# Prior findings carried into this cycle - EFMP-301 Unit 2 G3

The last real independent G3 report for this unit is
`specs/content/efmp-301/reviews/unit-02/G3/22ba096a-360e-434d-bbff-e55d664db642.json`
(reviewer `agent:agy`, model `Gemini 3.8 Flash (High)`, disposition `escalate`, completed
2026-10-27). The four `*-g3-desk-*.json` files are generated desk artifacts with no
`log_path`/`evidence_manifest`, so they are not treated as review evidence here.

Repairs were applied after that report at `26c4dcee6` (sources binding claim),
`67adf38ba` (seifert-hk bound in the sources table and coverage) and the figure
repairs `961b73281`, `dcad7a0e1`, `2bdf006f2`. This cycle re-verified every finding
against the current bytes at HEAD `f0b5147c88ea4bd434035fbcab402ae4830e4c0`.

| # | Prior finding | Severity | Verification at HEAD |
|---|---|---|---|
| 1 | Assessment blueprint violation: MCQ spread 5/2/2/1 and RRQ 4/1/3/2, no dedicated U2-5 item | blocking | Resolved. MCQ 3/3/2/2 (2.1: 01,04,05; 2.2: 02,06,07; 2.3: 08,09; 2.4: 03,10). RRQ 2/3/2/3 (2.1: 01,02; 2.2: 03,04,05; 2.3: 06,07; 2.4: 08,09,10). ERQ 1/1/1/2. CON:EFMP-301-2-7 carries MCQ-02 and RRQ-04. |
| 2 | Sources declaration overstated the binding: `sources/unit-02.md` claimed both guide books were bound but bound only seifert2009 and vosniadou2001 | blocking | Resolved. `sources/unit-02.md:18` now binds `seifert-hk` (guide book 1) with its own row, and `coverage/unit-02.md:9,14,17` grounds U2-1, U2-4 and U2-6 in it. Lines 6-10 state plainly that the prose cites the 2009 edition and no seifert-hk claim appears. |
| 3 | Guide practical work misattributed to a chapter-specific requirement | blocking | Resolved. `unit-teacher-notes.mdx:85-88` and `sources/unit-02.md:25` frame the observation task as the unit's instantiation of the guide's course-generic Practical Work list. |
| 4 | `fig-U2-6.svg` text "multi-step instructions followed" overflowed the 780px viewBox | blocking | Resolved. Text shortened; `measure-figure-text.mjs` exits 0 on all 32 SVGs with and without `--ci-fonts`; render-inspect Section D reports every light and dark variant clean. |
| 5 | Production build broken: `i18n/ur/.../topic-02.mdx` imported `@site/components/Glossary` | blocking | Resolved. All four Urdu topic files now import `@site/src/components/Glossary`; the other unit files already did. |
| 6 | MCQ key clustering (6 of 10 correct options were b) | advisory | Resolved. Key is 1-b, 2-a, 3-d, 4-c, 5-b, 6-b, 7-b, 8-c, 9-c, 10-b: 1 a, 5 b, 3 c, 1 d. |
| 7 | Bare-URL link text in Further Reading | advisory | Carried, unchanged. `topic-01.mdx:227,229`, `topic-02.mdx:195`, `topic-03.mdx:220,222`, `topic-04.mdx:213` use the URL as the link text. Advisory only; the repository's own render driver flags it as advisory and it does not affect the exit code. |
| 8 | Paraphrase number drift ("roughly ten centimetres either side") | advisory | Resolved. `topic-02.mdx:53-54` now reads "about 115 centimetres tall, but individual healthy six-year-olds range from about 109 to 125 centimetres", matching `seifert-hk.md:31-34` and `seifert2009.md:21-24`. |
| 9 | Social-development claims adjacent to Seifert citations but unquoted in the excerpts | advisory | Resolved. `seifert2009.md:398-426` binds the social-development definition, Erikson trust crisis and Maslow belonging passages; `topic-03.mdx:107-134` is grounded in them. |
| 10 | Visual render inspection unperformed (crew host prohibited build/server/Playwright) | blocking | Resolved in this cycle. The deployed SHA equals HEAD for the unit's English directory and figures, so `render-inspect` ran against `https://textbook.com.pk` (log and PNGs below). One lazy-load false positive was resolved with a scroll-confirmation pass. |
| 11 | Exhausted repair limits, escalate to the owner | blocking | Superseded. The owner authorised this fresh cycle in the crew brief; this report is that run. |

No prior finding remains unresolved. The only carried item is advisory 7 (bare-URL
link text), which is a course-wide convention and not a content defect.
