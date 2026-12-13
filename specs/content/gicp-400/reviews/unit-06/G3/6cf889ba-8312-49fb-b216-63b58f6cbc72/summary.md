# GICP-400 Unit 6 - G3 English review (cycle 2)

- Report: `specs/content/gicp-400/reviews/unit-06/G3/6cf889ba-8312-49fb-b216-63b58f6cbc72.json`
- Reviewer: `agent:claude-crew`; reviewer run `crew-gicp-400-u06-review_en-r1`;
  model identity `LongCat-2.5`.
- Author run: `crew-job:gicp-400-u06-author` (commit `c1ab4c6ab`).
- Reviewed inputs: prepared manifest of 97 inputs, prepared over a clean tree
  and re-verified (0 missing, 0 extra, 0 changed).
- Rendered input: production build `https://textbook.com.pk` at deployed SHA
  `74233ba533ac6e68d5d5240a7cb154158864d294`; `git diff --quiet` against HEAD
  for the unit's English directory and figure assets exits 0.
- Disposition: **pass** (advisory; not certified, no signature, no tracker done
  mark).

## What was checked

- **Authority**: the guide's Week 13 and Week 14 leaves
  (`3rd 2026.txt:632-639`) match the approved content spec's Unit 6 checklist
  and the unit's two topics.
- **Coverage**: U6-01 through U6-06 each have a named Explanation subsection and
  assessment items; the 10/10/5 bank and the 60/40 blueprint match the spec.
- **Sources**: the Constitution chapters, the Eighteenth and Nineteenth
  Amendment Acts, the Twenty-fifth Amendment Bill, Hussain and Kokab (2012),
  the LUMS case note and the FAFEN factsheet were retrieved and read directly.
  Every checked claim is supported. Hamid Khan is declared under
  `## Unverifiable sources` and no taught claim rests on it. The official
  Twenty-fifth Amendment Act PDF is unretrieved; its substantive content is
  verified from the Senate bill and the unit discloses the limit.
- **Assessment**: all 25 items solved independently; the derived MCQ key
  matches 10/10, the RRQ schemes and ERQ rubrics are consistent, and the
  blueprint and Bloom bands hold.
- **Accessibility**: render-review exit 0. Desktop 1280x900, narrow 360x780 and
  A4 print were inspected on the production build. Heading order is clean,
  every image has alt text, no document overflow, all 360px scrollers are
  focusable regions, no figure is clipped in print, and the answers section
  renders. The single render-inspect "visible image did not load" flag is a
  lazy-load timing artifact: the probe scrolled fig-U6-2 into view and it then
  reported `complete=true` with natural width 268. The production figure
  assets are byte-identical to the committed files.
- **Readability** and **pedagogy**: terms are defined at first use, each topic
  moves from a Sindh classroom situation to explanation, worked example,
  collaborative activity, retrieval, reflection and a summative task, and the
  activities are feasible with paper and card materials.

## Carried from the previous report

The cycle-1 report escalated on process limits: no render inspection, no
author run identity, and sources unverified from the bundle. This run resolves
all three: render-review exit 0, author run `crew-job:gicp-400-u06-author`,
and the primary sources retrieved and read. No content defect was found.

## Advisory findings (none blocking)

1. The official Constitution (Twenty-fifth Amendment) Act, 2018 (Act 37 of
   2018) PDF remains unretrieved. The unit's substantive claims are carried by
   the Senate bill, which was read; the Act number and 31 May 2018 date come
   from the transcription's notes, as `sources/unit-06.md:17` discloses.
2. The `## Unverifiable sources` declaration for `hamid-khan-const` is honest
   and no taught claim rests on it, but it does not inline the retrieval date
   and failed routes the way the EFMP-302 declarations do. A later authoring
   pass could add them.
3. Three unit-06 source notes (`hussain-kokab-2012-18th`, `sahsol-nadeem-ahmed`,
   `fafen-2018-kp-fata`) are outside the prepared manifest because
   `citedKeysFor` truncates hyphenated keys at the year. The notes were read
   and the underlying texts retrieved directly.
4. The `## Further reading` blocks use bare URLs as link text; the surrounding
   citation makes the purpose recoverable and render-review flags it as
   advisory only.

## Acceptance boundary

This is an advisory report. It is not signed, not registered, does not certify
the unit, does not change `translation_status`, and does not tick G3. The
tracker row proposed with this report is an advisory row.
