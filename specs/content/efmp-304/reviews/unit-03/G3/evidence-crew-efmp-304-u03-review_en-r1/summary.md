# G3 English review summary - EFMP-304 Unit 3

- Run: `crew-efmp-304-u03-review_en-r1` (cycle 2 of 2, ADR-0019). Report: `specs/content/efmp-304/reviews/unit-03/G3/crew-efmp-304-u03-review_en-r1.json`
- Disposition: **escalate**. Advisory only; not signed, no tracker row written, G3 stays open.
- Open findings: 13 blocking, 1 uncertain, 5 advisory.
- All 14 content gates pass. None of them can detect these defects.

## Why escalate

The findings carried from the last report are resolved: the Bassham attribution is gone and the live pages have
now been inspected. This review found new blocking defects in the logic the unit teaches. The two-cycle limit is
used up, so the owner must authorise a repair and one more review, or decide otherwise.

## Fix first

1. Topic 3.1 teaches the two wrong-test cases the wrong way round, in the text and in the summary.
2. Topic 3.2 says only one of three opening arguments is valid. All three are.
3. Topic 3.2 makes validity depend on true premises, which is soundness.
4. The RRQ 5 model answer rewards the converse of the conditional.
5. Alt text for fig-U3-3, fig-U3-6 and fig-U3-8 describes content that is not drawn; fig-U3-4 misstates what changed.

## Other blocking findings

ERQ 2 classification; Qin citation and claim; no bound open source for the core definitions; four missing items
from the approved plan; no usable name for the categorical fallacy; the Topic 3.3 worked example; "content-spec"
printed on a learner page.

## Criteria

- authority: pass
- sources: fail
- coverage: fail
- assessment: fail
- accessibility: fail
- readability: fail
- pedagogy: fail

## Limits

- Bassham et al. (2010) was not available and is declared as such.
- The Urdu mirror was not reviewed. It translates this English text, so check it for the same errors after repair.
- The reviewer opened a sample of the page images by eye; logs/render-review.log lists which.
- The commit provenance given in the brief does not identify the authoring model or session. This session did not
  draft or repair the unit.
