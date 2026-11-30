# G3 English review summary - GUHQ-301 Unit 2 (Quranic Vocabulary and Grammar)

- **Disposition: revise.** Advisory only; G3 stays open. No gate ticked, no signature, no
  reviewer initials, no certification.
- **Reviewer:** agent:qwen (crew qwen worker, model pin qwen4-max). Independent of the author
  (`guhq-301-u02-author`, opencode, commit 89cd2b0e3).
- **Rendered input:** production https://textbook.com.pk, deployed SHA
  b7f4be206e89dd55e184269e9b670e2c4be15876 (matches HEAD for the unit's English dir and figures).

## Criteria

| Criterion | Status | Note |
|---|---|---|
| authority | pass | All 12 guide leaves (Unit 02, Weeks 3-6) map to spec, coverage and taught sections; spec approved as drafted (D-2026-0080, gaps resolved). Advisory: Unit 2 summative blueprint line still reads "Apply-or-higher" (D-2026-0080 author repair outstanding) while the authored assessment exceeds it at Analyze/Evaluate. |
| sources | fail | *kitāb* called feminine in Arabic, contradicted by the bound Corpus (masculine at 2:2:2); the "top 300 ... 70-80%" coverage attribution is unverified and undeclared. |
| coverage | pass | U2-01..U2-12 all taught and assessed; reading-min 58 within the 40-60 band. Advisory: the coverage summary sentence mis-states the RRQ spread. |
| assessment | pass | 10/10/5 bank; independent MCQ key matches 10/10; rubrics adequate. Advisories: key B4/C6 (no A/D), RRQ 2 "three signs" wording, ERQ 3 overlaps Topic 2.2 summative, 96:2 omitted from the Topic 2.3 table. |
| accessibility | pass | Render evidence clean after tool-limitation diagnostics; tables scroll with tabindex/role/aria-label; no print clipping. Advisory: bare-URL further-reading links. |
| readability | pass | HSC register; terms defined at first use; progression sound. |
| pedagogy | fail | Two worked-example falsehoods: *ism* called a "particle" in Topic 2.4; *al-ḥamd* counted among "the twenty" high-frequency words in Topic 2.1 (it is not in the list). |

## Blocking findings (repair requested)

1. **topic-02.mdx, "A Pakistan-grounded example"** - "*Kitāb* is feminine in Urdu, and also
   in Arabic (by convention, not by marker)". *kitāb* is **masculine** in Arabic (Corpus
   word morphology at 2:2:2: "a masculine noun"; 2:2 uses masculine *dhālika*). Correct to
   masculine in Arabic (feminine in Urdu), or replace the example.
2. **topic-04.mdx, "A Pakistan-grounded example"** - "*bismillāh* uses بِ and the particle
   اسم". *ism* (اسم) is a **noun**, not a particle; this contradicts the unit's own
   three-kind teaching (Topic 2.1). Correct to "the noun *ism*".
3. **topic-01.mdx, "Phrase spotting"** - "That phrase contains two of the twenty
   high-frequency words: *al-ḥamd* and *Allāh*". *al-ḥamd* is not among the twenty words in
   fig-U2-1 (or the prose table); only *Allāh* is. Correct the count/example.

## Uncertain findings

4. **topic-01.mdx** - "top 300 root words and particles ... roughly 70-80% of the entire
   text" attributed to "studies of this data" with no bound source and no declaration under
   "Claims without a bound source". Bind a source or declare it as an uncorroborated estimate.
5. **topic-04.mdx** - "*ilā* appears in *ilā mashāʾ Allāh*" is not a verifiable Urdu phrase.
   Replace with a real phrase containing the particle, or remove.

## Tool limitation (advisory, not a content defect)

render-review exits 1 on eight `.webp` "variant not served" false positives (the inspector
probes `.svg` names) and one fig-U2-6 lazy-load false positive. HTTP checks return 200 for
every flagged asset and a scroll diagnostic loads fig-U2-6 (254x150). See limitations.md.

## Next step

A separate author repairs findings 1-5 (and may address the advisories); the parent prepares
a fresh manifest; a fresh reviewer rechecks. At most two repair/review cycles per stage.
