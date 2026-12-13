# EFPG-402 Unit 3 - G3 Independent English Review Summary (cycle 2, final)

- **Course**: EFPG-402 Teaching of Science
- **Unit**: Unit 3 - Methods and Approaches of Teaching Science
- **Stage**: G3 (English review)
- **Reviewer**: `agent:claude-crew`
- **Reviewer run ID**: `crew-job-efpg-402-u03-review_en-r1`
- **Author run ID**: `commit:aaac37db8c92735b913e00981d5026eca767f781`
- **Model**: Claude Code (model identity LongCat-2.5; exact deployment version unavailable)
- **Disposition**: `revise` (no content defect; a pass is blocked only by a
  `render-inspect.mjs` capture artifact, see the findings)
- **Reviewed commit**: `74233ba533ac6e68d5d5240a7cb154158864d294`
- **Rendered input**: production `https://textbook.com.pk` at deployed SHA
  `7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46` (identical to HEAD for the unit's
  English directory and figure assets)

## Cycle status

This is the second and final ADR-0019 cycle. Cycle 1
(`3043d3cb-2c9a-4666-bb72-3769cdb90044`, `agent:g3-reviewer`) escalated because
`render-review` was unavailable: the deployed SHA then differed from HEAD on
`index.mdx` and `fig-U3-15.webp`. The deployment has since caught up, so the live
site is now the reviewed input and the render inspection was performed. The unit's
English bytes are unchanged since cycle 1 (`git diff 956c4ba91..HEAD` on the unit
directory is empty), so cycle 1's content verifications were re-checked against the
current files rather than re-derived from scratch.

## Criteria

1. **Authority (pass)**: guide Unit 3 sections 3.1-3.7
   (`Scheme-and-Course-guides/extracted-text/4TH SEMESTER.txt:754-762`) map one to
   one onto Topics 3.1-3.7; the G1 spec (`content-spec.md:193-260`) lists U3-01 to
   U3-13 and the coverage matrix teaches each under a named `###` section.
2. **Sources (pass)**: every cited claim checked against the bound excerpts in
   `specs/content/efpg-402/sources/texts/`. BSCS 5E (Bybee et al. 2006), NCP
   Science 2022-23, SEP scientific method, Prince and Felder (2006), Kilpatrick
   (1918), Behrendt and Franklin (2014), Banchi and Bell (2008) and Morris (2020)
   all support the passages that cite them. `das-1985` and `kochhar-science`
   remain honestly declared under `## Unverifiable sources` with the retrieval
   attempts, date and `D-2026-0001`; no claim rests on them alone.
3. **Coverage (pass)**: all thirteen sub-topics taught, seven complete learning
   cycles, concept graph CON:EFPG-402-3-1..14 consistent, `check:depth-gate` and
   `check:concept-graph` exit 0.
4. **Assessment (pass)**: MCQs 1-10 solved independently, 10/10 agreement with the
   supplied key (B, C, C, A, C, B, C, B, C, C); RRQ 1-10 and ERQ 1-5 solved and
   matched to the model answers and analytic rubrics; blueprint 10/10/5 met.
5. **Accessibility (pass)**: production render inspected at 1280x900, 360x780 and
   A4 print. No missing alt text, no heading-level jumps, no document horizontal
   overflow, every wide table scrolls with `tabindex=0` and an aria-label, no
   clipped elements, all figures fit print. One desktop lazy-load capture artifact
   on `fig-U3-4.svg` is disconfirmed by a targeted scroll-and-wait check.
6. **Readability (pass)**: plain intermediate English, terms defined on first use,
   Sindh classroom contexts, zero em dashes.
7. **Pedagogy (pass)**: each topic runs classroom situation, explanation, worked
   example, misconception, activity, retrieval, summary, self-assessment,
   practicum and summative task; activities use low-cost local materials.

## Deterministic checks

`validate:content`, `check:depth-gate`, `check:figures`, `check:no-em-dash`,
`check:no-answer-keys`, `check:docs-sync`, `check:concept-graph`, `check:bloom-bands`,
`check:content`, `build:content-status`, `measure-figure-text` (default and
`--ci-fonts`) and a direct asset HTTP check all exit 0. `render-review` exits 1 on
the single capture artifact described above.

## Boundary

Advisory only. G3 is not ticked, no reviewer initials are recorded, no signature is
made, and no tracker row is written by this run. Acceptance requires protected
qualification and a trusted signature under ADR-0019 and the Feature 014 contract.
