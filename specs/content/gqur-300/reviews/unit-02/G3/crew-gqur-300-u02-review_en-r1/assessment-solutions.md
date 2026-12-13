# Assessment check - GQUR-300 Unit 2 G3 cycle 2

Reviewer: `agent:claude-crew`, run `crew-gqur-300-u02-review_en-r1`. Date: 2026-12-13.

All 10 MCQs were solved independently from the topic text before the supplied key was read. The
derived key matches the supplied key on every item. All 10 RRQs and all 5 ERQs were worked
before the model answers and rubrics were read.

## Independent MCQ solutions

| # | Derived | Reasoning (topic source) |
|---|---|---|
| 1 | a | Whole numbers are 0 and the counting numbers; b has -3, c has 1/2, d has 0.5 (topic-01.mdx:42-48). |
| 2 | b | -3,500 records a debt that counts against the shop's position (topic-01.mdx:44-48). |
| 3 | a | 5.5 / 2.75 = 2 exactly (topic-01.mdx:77-81). |
| 4 | c | 12 x 0.1 = 1.2; multiplying by a number between 0 and 1 shrinks (topic-01.mdx:83-87). |
| 5 | b | 40:20 simplifies by 20 to 2:1 (topic-02.mdx:53-55). |
| 6 | b | Multiplier 30/12 = 2.5; 4 x 2.5 = 10 eggs (topic-02.mdx:48-51). |
| 7 | b | The rise acted on the original: 17,600 / 1.1 = 16,000 (topic-02.mdx:72-74). |
| 8 | b | 8 x 8 = 64; 8^2 is an 8-by-8 floor (topic-03.mdx:41-47). |
| 9 | b | 9 x 9 = 81 (topic-03.mdx:49-51). |
| 10 | b | 7 vans carry 182; 5 pupils remain, so 8 vans (topic-03.mdx:80-83). |

Supplied key (unit-assessment.mdx:152-163): 1-a, 2-b, 3-a, 4-c, 5-b, 6-b, 7-b, 8-b, 9-b, 10-b.
Match: 10/10.

## Key distribution

The key is a2 / b7 / c1 / d0. No item keys d, and an all-b answer sheet scores 7/10. The style
guide sets no distribution rule, so this is recorded as advisory A-1, not a failure.

## RRQ check

- Band: all 10 RRQs are tagged Understand, Apply or Analyze, inside the required
  Understand-to-Analyze band (unit-assessment.mdx:101-120). `check:bloom-bands` exit 0.
- RRQ 1 (-3, -0.5, 1/2, 0.75, 2), RRQ 2 (9,000 + (-4,500) = 4,500), RRQ 3 (0.1 is one tenth, a part
  is less than the whole), RRQ 4 (multiplier 2.5; 15 spoons), RRQ 5 (160 discount, 480 both ways),
  RRQ 6 (one added batch feeds 20, so 50 people are 10 short; multiply by 2.5), RRQ 7 (49 < 50 <
  64, so between 7 and 8), RRQ 8 ((a) multiply, (b) divide), RRQ 9 (49 and 10; the tile picture
  climbs side to area and back), RRQ 10 (the discarded remainder of 5 forces an 8th van) all
  match their model answers and mark schemes (unit-assessment.mdx:167-193).
- Prior blocking finding N02 (ERQ-04 conversion rubric) is not an RRQ, but the same repair set is
  verified under ERQ 4 below.
- No conflicting keys. `check:no-answer-keys` exit 0.

## ERQ check

- Band: ERQ 1-4 are tagged Analyze and ERQ 5 Evaluate, inside the required Analyze-to-Evaluate
  band (unit-assessment.mdx:124-146). `check:bloom-bands` exit 0.
- ERQ 1 (unit-assessment.mdx:197-201): 5.5 / 0.75 = 7 full batches with 0.25 kg left; cost per
  batch 1,200 / 7 = 171 rupees (or the equivalent 1,200 / 7.33 = 164 shown in topic-01.mdx:
  142-146); reasonableness check 7 x 0.75 = 5.25 is close to 5.5. Total 6. Correct.
- ERQ 2 (lines 202-206): Deal A = 100 x 80 x 0.8 = 6,400; Deal B = pay for 80, receive 100 =
  6,400; the deals tie, and the rubric awards full marks for noticing the tie. Total 6. Correct.
- ERQ 3 (lines 207-210): sqrt(225) = 15, fits 20 by 20; 400 - 225 = 175 more tiles; a supported
  proposal earns the third criterion. Total 6. Correct.
- ERQ 4 (lines 211-216): 36/45 = 80, 42/60 = 70, 55/75 = 73.3, 18/25 = 72, 27/30 = 90. Ranking
  best to worst: 27/30, 36/45, 55/75, 18/25, 42/60. The second-largest raw score is 42 (after 55)
  and it has the lowest percentage, 70. Total 7. **Prior blocking finding N02 resolved:** the
  conversion criterion is 0-3 with 0 for none, 1 for one or two, 2 for three or four, 3 for all
  five, so three marks are reachable. **Prior advisory P05 resolved:** the stem (lines 138-141)
  asks which score performed worst despite the second-largest raw score (42/60), matching the
  teacher notes (unit-teacher-notes.mdx:60-63).
- ERQ 5 (lines 217-221): 187 / 26 = 7 remainder 5, so 8 vans; 8 x 3,000 = 24,000, which fits the
  25,000 budget; a 40-seat bus needs 5 vehicles at 4,500 = 22,500, cheaper. Total 10. Correct.
- Mark totals: 6 + 6 + 6 + 7 + 10 = 35. No rubric contradicts its prompt.

## Blueprint

- MCQ 1-4 topic 2.1, 5-7 topic 2.2, 8-10 topic 2.3 (>= 2 per topic).
- RRQ 1-3 topic 2.1, 4-6 topic 2.2, 7-10 topic 2.3 (>= 2 per topic).
- ERQ 1 topic 2.1 summative, ERQ 2 topic 2.2 summative, ERQ 3 topic 2.3 summative, ERQ 4 the
  percentage-comparison Analyze item, ERQ 5 the transport Evaluate item. The content-spec
  requirement of one Analyze-or-higher item comparing two shopping deals in rupees is met by
  ERQ 2.
