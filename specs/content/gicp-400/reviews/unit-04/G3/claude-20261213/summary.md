# GICP-400 Unit 4 - G3 English review (cycle 2)

- Report: `specs/content/gicp-400/reviews/unit-04/G3/claude-20261213.json`
- Reviewer: `agent:claude-crew`; reviewer run `crew-gicp-400-u04-review_en-r1`;
  model identity `LongCat-2.5`.
- Author run: `crew-job:gicp-400-u04-author` (Codex, 2026-11-06).
- Reviewed inputs: prepared manifest of 100 inputs, prepared over a clean tree
  and re-verified (0 missing, 0 extra, 0 changed).
- Rendered input: production build `https://textbook.com.pk` at deployed SHA
  `7e160cd0dd2c63b32bb8f2b8e430e7be6ebd0f46`; `git diff --quiet` against HEAD
  for the unit's English directory and figure assets exits 0.
- Disposition: **pass** (advisory; not certified, no signature, no tracker done
  mark).

## What was checked

- **Authority**: the guide's eight Week 7-9 leaves (`3rd 2026.txt:609-619`)
  match the approved content spec's Unit 4 checklist and the unit's three topics.
- **Coverage**: U4-01 through U4-08 each have a named Explanation subsection and
  assessment items; the 10/10/5 bank and the 60/40 blueprint match the spec.
- **Sources**: the 2024 Constitution edition, Abbas (2023), the National
  Assembly parliamentary history and the ECP 1988 report were retrieved and
  read directly. Every checked claim is supported. Two National Assembly
  wording gaps (1962 abrogation, 21 April 1972) are recorded as advisory; the
  claims are corroborated by the constitutional record and the course's Unit 3.
- **Assessment**: all 25 items solved independently; the derived MCQ key matches
  10/10, the RRQ schemes and ERQ rubrics are consistent, and the blueprint and
  Bloom bands hold.
- **Accessibility**: render-review exit 0. Desktop 1280x900, narrow 360x780 and
  A4 print were inspected on the production build. Heading order is clean, every
  image has alt text, no document overflow, all 360px scrollers are focusable
  regions, no figure is clipped in print, and the answers section renders. The
  three render-inspect "visible image did not load" flags are lazy-load timing
  artifacts: the probe scrolled fig-U4-2, fig-U4-4 and fig-U4-6 into view and
  all three then reported `complete=true` with natural widths 203, 176 and 195.
  The production figure assets are byte-identical to the committed files.
- **Readability** and **pedagogy**: terms are defined at first use, each topic
  moves from a Sindh classroom situation to explanation, worked example,
  collaborative activity, retrieval, reflection and a summative task, and the
  activities are feasible with paper and card materials.

## Carried from the previous report

The cycle-1 report (`codex-20261106.json`) escalated on process limits: no
render inspection, no author run identity, no independent source verification
and no independent assessment solve. This run resolves all four: render-review
exit 0, author run `crew-job:gicp-400-u04-author`, primary sources retrieved and
read, and the bank solved. Its one advisory (MCQ 6's `Apply` tag) is carried as
an advisory label note; the item is a legitimate simple application and the
blueprint band is Remember to Apply.

## Advisory findings (none blocking)

1. Bare URLs are used as link text in the `## Further reading` blocks; the
   surrounding citation makes the purpose recoverable and render-review flags it
   as advisory only.
2. MCQ 6's `Apply` tag is a stretch; the thinking required is close to
   recognition of a described function.
3. Two National Assembly wording gaps (1962 abrogation; 21 April 1972 martial
   law end) are not carried by the cited NA passage itself; both claims are
   corroborated elsewhere and change no conclusion.
4. The figure captions repeat the attribution that `Figure.tsx` already renders
   as the credit span, so the caption line reads `Diagram: textbook.com.pk.`
   followed by the credit. Cosmetic.
5. The prepared manifest does not bind four of the unit's source notes because
   `citedKeysFor` truncates hyphenated keys at the year; the notes were read and
   the primary texts retrieved directly.

## Acceptance boundary

This is an advisory report. It is not signed, not registered, does not certify
the unit, does not change `translation_status`, and does not tick G3. The
tracker row added with this report is an advisory row.
