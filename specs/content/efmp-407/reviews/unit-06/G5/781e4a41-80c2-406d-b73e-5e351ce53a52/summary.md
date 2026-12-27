# EFMP-407 Unit 6 - G5 Urdu review summary

- Disposition: **revise** (advisory, unsigned; G5 is not ticked and nothing is certified).
- Reviewer: agent:claude, run 781e4a41-80c2-406d-b73e-5e351ce53a52, model claude-opus-5-5.
- Translator provenance given by the job: commit:c23fdbe582aad6ad9c28bc3b97b1d904e7fdc013. The
  Urdu mirror itself was committed in 2dac4b2ff (Codex, GPT-6, PHR 20261158, 2026-11-07); UR
  figure labels last changed in 89751596f (#811, #859). This reviewer drafted and translated none
  of it.
- Inputs: HEAD 3f654d73f6a089e20dcb42c41ce4848834fb91fe, `manifest.json` (120 inputs). The live
  site is built from the same SHA, and the unit's EN, UR and figure folders do not differ.
- G3 dependency: `G3/20261227T142212Z-g3-desk-7b4fda79.json` (human desk pass, CMY,
  2026-12-27). All 29 English-side digests it binds are identical in this manifest. It has no
  detached signature, so this report could not be accepted on the automatic path even if it passed.

## Criteria

| Criterion | Status | Basis |
|---|---|---|
| authority | pass | same content-spec, SLO:EFMP-407-6-1/6-2 in UR index and front matter; G3 binds the same EN bytes |
| coverage | pass | every EN block has a UR counterpart; all five outcomes taught and assessed in Urdu |
| completeness | pass | no omission or addition in six pages, seven figures, 25 bank items, rubrics |
| sources | fail | S1: RINA mediation sentence loses who refused (ECCHR excerpt line 13) |
| semantics | fail | S1, S2 (may -> cannot), S3 («صرف» read as "only", topic-03:41) |
| assessment | fail | bank and key equivalent (blind solve 25/25 consistent); topic-03 check item 2 changed (S2) |
| terminology | fail | bank terms right; «صرف» collision and «ماحول سے جڑا صرف» clash with «ماحول» = environment |
| register | fail | pre-v4.7 academic-plain: no bracketed English terms (only «فیئرٹریڈ (Fairtrade)»), 15+ masculine first-person forms |
| rtl | fail | MCQ number badge hides the first word of every Urdu MCQ stem (site CSS) |
| accessibility | fail | same rendered defect hides question text; print view measurement-only |

## Blocking findings and repairs

1. S1 topic-02.mdx:71 - rewrite as «اٹلی میں ثالثی ختم ہو گئی، اور RINA نے مجوزہ معاہدے پر دستخط نہیں کیے (ECCHR, 2020)۔»
2. S2 topic-03.mdx:105 - keep "may": «... ایک ہفتے اخلاقی خریداری کیوں کرتا ہے اور اگلے ہفتے شاید نہ کرے۔»
3. S3 topic-03.mdx:41 - «خریداری کے فیصلے (consumption) اکثر خاندان کی ذمہ داریوں سے بنتے ہیں»; then settle the unit term (see uncertain finding).
4. R1 - add the English term in brackets at first use in each topic (list in `paired-comparison.md`).
5. R2 - neutral or slash forms: all self-assessment lines («سکتا/سکتی ہوں»), topic-02:79, 103, topic-03:57-58, index «استاد», fig-U6-5.ur.svg (and .ur.dark.svg) start box.
6. R3 - everyday-register rewrite of literal calques, incl. «ماحول سے جڑا صرف» -> e.g. «اردگرد کے حالات والا صرف (contextual consumption)».
7. R-B1 (site, not this unit's files) - `src/css/custom.css:1273` use `padding-inline-start: 3.25rem` so the RTL badge does not cover text. Affects every Urdu inline MCQ list.

Uncertain, for the owner: whether «صرف» stays as the Urdu word for "consumption" in this course
(it is the Urdu economics term, but readers take it as "only") or becomes «استعمال»/«کھپت».
The terminology bank has no entry, so this is a new term decision.

Advisory: «وصول شدہ رقم» -> «بل کی رقم» (index); topic-01:45 «ثابت نہیں ہوتا» -> «یہ نہیں دکھاتی»;
topic-02:55 «ہدایت دی» -> «پابند کیا»; RRQ 7 «معتبر» -> «درست»; one word each for evidence and
proof in topic-02; «الف» key wraps at 360px (custom.css:1279); «(.UNEP, n.d)» bidi display in 61
Urdu files; UR index `key_terms` lists generic psychology terms; print figure fig-U6-2 unverified
(lazy-load, no print image under `--no-pdf`).

## Checks run (all exit 0)

validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys,
check:docs-sync, figures:variants:check, check:svg-style, measure-figure-text (Urdu SVGs, local
and `--ci-fonts`), build:content-status + check:content (14 gates), render-review
(render-inspect on https://textbook.com.pk, exit 0, defects 0 by the tool; R-B1 found by eye).
Passing gates do not establish meaning, register or readable RTL; the findings above come from
the side-by-side reading and the screenshots.

## Next step

A separate author (not this reviewer) revises the Urdu (the v4.7 register rewrite covers R1-R3 and
can carry S1-S4), the CSS fix goes to a site job, the parent prepares a new manifest, and a
fresh reviewer rechecks. This is the first G5 cycle for this submission.
