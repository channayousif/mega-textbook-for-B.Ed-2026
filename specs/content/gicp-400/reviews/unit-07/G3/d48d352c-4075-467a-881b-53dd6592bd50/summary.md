# GICP-400 Unit 7, G3 English review, cycle 2 (final): escalate

Report: `specs/content/gicp-400/reviews/unit-07/G3/d48d352c-4075-467a-881b-53dd6592bd50.json` (validated; advisory, unsigned).
Reviewer: agent:claude-crew, Claude Code session d48d352c-4075-467a-881b-53dd6592bd50, claude-opus-5-5. Inputs at 47c3088a8 (also the deployed SHA).
Prior report verified: `20261127T192818Z-g3-desk-8c240516.json` (19 findings).

## Prior findings

Resolved: F1-F10 (Dean restated from the full text, Berry bound, Article 251(3)/28 and Article 4/10A corrected,
ERQ stems aligned, scenario coherent, constitutional values defined, fig-U7-1 overprint gone), F12, F13 (production
render at 1280, 360 and A4 print), F15, F17, F18, F19.
Still open: F11 (ideology strand, needs an owner ruling), F14 in part (no parent-prepared bundle; independence not
externally attested), F16 in part (MCQ key 7 B / 3 A / 0 C / 0 D, length cue, weak distractors; advisory).

## New blocking findings

- **N1 (sources).** `topic-01.mdx:40` says transmission teaching "produced what she identified as exclusionary and passive
  citizenship". Dean ties that phrase to the curriculum and textbooks, which do not separate Islamic education from
  citizenship education, and uses "exclusionary" for excluding non-Muslims and women from equal citizenship.
- **N2 (assessment).** ERQ 2 rubric, `unit-assessment.mdx:154`: "Absent" earns 1 mark, which contradicts the shared rule
  at :136 that 0 means absent.

Advisories: A1 Article 28 quotation drops "Subject to Article 251", 37(b) drops "compulsory"; A2 RRQ 1/2 wording;
A3 fig-U7-3 "across both"; A4 bare-URL links; A5 inspection limits (answers body not public, dark theme not toggled).

## Criteria

authority unverified (F11) | sources fail (N1) | coverage pass | assessment fail (N2) | accessibility pass |
readability pass | pedagogy pass. Six content gates exit 0; render-inspect exit 1 was a lazy-load artifact (figures
load on scroll; served bytes equal the repository).

## Why escalate

This is the second and last repair/review cycle under ADR-0019. N1 and N2 are small, precise repairs, but a third
cycle needs owner authorisation in `specs/decisions/log.md`, and N1 overlaps the owner ruling F11 asks for on how the
unit treats ideology and Dean's finding about Islamic and citizenship education. G3 stays open and unsigned.
