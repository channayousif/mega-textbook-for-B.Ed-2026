---
id: 20264611
title: Three content corrections: NACTE, linear inequalities, GICT-300 calendar
stage: general
date: 2026-12-25
surface: agent
model: claude-opus-5-6
feature: 034
branch: fix/content-sources
user: board
command: direct prompt
labels: [board-direct]
links:
  spec: specs/034-backlog-tracking/tasks.md
  ticket: "#844, #847, #849"
  adr: null
  pr: null
files:
  - docs/semester-1/efmp-302/unit-02/topic-02.mdx (and its Urdu page)
  - docs/semester-1/gqur-300/unit-03/topic-02.mdx (and its Urdu page)
  - specs/content/efmp-302/ (content-spec, coverage, sources, two excerpts)
  - specs/content/gqur-300/ (content-spec, coverage, sources, one excerpt)
  - specs/content/gict-300/content-spec.md
  - specs/gaps.md
tests:
  - npm run check:content
---

## Prompt

Ok, I'll do the purge

(The content corrections were the announced next step, under the owner's ruling D-2026-0118 E.)

## Response snapshot

- #844: `nacte.org.pk` answers again, so NACTE's own standards were read in full text. The 2009 and 2026 editions both ask teacher-education institutions for a code of ethics. EFMP-302 Topic 2.2 now says what they say and whom they cover, in both languages, in place of "this unit does not tell you what those guidelines say".
- #844: no published source exists for the four-step Empathy, Context, Reflect, Action framework. It stays marked as guide-given.
- #849: OpenStax *Elementary Algebra 2e*, Section 2.7, was read and is now the source for linear inequalities in GQUR-300 Topic 3.2.
- #847: the GICT-300 spec records that the guide is silent on the calendar and that its week plan is a suggestion.

## Outcome

- Impact: closes #844, #847 and #849.
- Tests: all content gates.
- Next: one fresh English review for each unsigned unit; the five stopped reviews can be queued again.

## Handoff (for CEO and agents)

- Shipped: the three corrections with their evidence.
- Decisions to respect: NACTE's standards bind colleges, not school teachers; do not present them as a teachers' code.
- Pending: GQUR-300 pages cite the third author of *Prealgebra 2e* as "Mathis, M. H."; OpenStax gives Andrea Honeycutt Mathis (A. H.). GQUR-300 Unit 3 carries the owner's English sign-off, which stands; the only change to its text is one sentence and one reading.
- Issues affected: #844, #847, #849.
