# GQUR-301 Unit 8 independent solutions (answer-blind)

Written by the cycle-2 reviewer after reading `unit-assessment.mdx` lines 1-190 only (up to,
not including, `## Answers and marking guidance` at line 191), and before reading that section.
The file was saved to disk before the answers section was opened.

## MCQs
1. B (5! = 120)
2. B (arrangement, order matters)
3. C (P(9, 2) = 9 x 8 = 72; two distinct posts)
4. C (5 distinct letters, 5! = 120)
5. B
6. B (C(6, 2) = 15; same job, order irrelevant)
7. A (C(12, 10) = C(12, 2) = 66)
8. B (selection of books, order irrelevant)
9. D (10^3 = 1,000 with repetition)
10. A (C(4, 2) x C(3, 1) = 6 x 3 = 18)

## RRQs
1. 4! is 4 x 3 x 2 x 1 = 24, not 4 x 4. Factors: choices for the 1st, 2nd, 3rd and 4th place, each one fewer because an item already placed cannot be reused.
2. P(7, 3) = 7! / 4! = 7 x 6 x 5 = 210.
3. 4! = 24 > 20, so 4 arrangements are missing. Systematic list: fix each pupil first in turn (4 blocks), list the 3! = 6 orders of the other three within each block (e.g. lexicographic order), 4 x 6 = 24.
4. P(8, 3) = 336 ordered lists; each unordered group of 3 teachers appears 3! = 6 times; 336 / 6 = 56 = C(8, 3).
5. C(7, 4) = C(7, 3) = (7 x 6 x 5) / (3 x 2 x 1) = 35; choosing 4 to attempt = choosing 3 to leave out.
6. Claim is wrong: choosing one after another does not make order matter; the same 3 teachers form the same committee. C(10, 3) = 120. It would be a permutation if the 3 had distinct posts (e.g. convener, secretary, member-in-charge), giving P(10, 3) = 720.
7. C(12, 2) = 66 matches; a match A v B is the same as B v A.
8. Treat brothers as one block: 4 units, 4! = 24; brothers swap inside the block, 2! = 2; total 48.
9. Trainee counted only how to choose the girls and ignored filling the remaining places with boys. Correct: C(4,1)C(6,2) + C(4,2)C(6,1) + C(4,3)C(6,0) = 60 + 36 + 4 = 100, or C(10,3) - C(6,3) = 120 - 20 = 100.
10. (a) P(6, 2) = 30; (b) C(6, 2) = 15; each pair of different digits makes exactly 2! = 2 ordered numbers, so (a) = 2 x (b).

## ERQs
1. P(8, 3) = 336 duty assignments; a single team with no separate duties: C(8, 3) = 56; 336 = 56 x 3! because each team can share out the 3 different duties in 3! = 6 ways.
2. C(10, 7) = 10!/(7!3!) = 120; left out: C(10, 3) = 120. With captain and vice-captain from the 7: 120 x P(7, 2) = 120 x 42 = 5,040 (check: P(10, 2) x C(8, 5) = 90 x 56 = 5,040).
3. 495 = C(12, 4) (combination; correct as written, prefects have no ranked posts). 11,880 = P(12, 4) = 12 x 11 x 10 x 9 (permutation). Rewrite: "4 different posts: head prefect, deputy head prefect, sports prefect, library prefect", then 11,880 is correct.
4. No repeats: 26 x 25 x 24 = 15,600; repeats allowed: 26^3 = 17,576. Both exceed 30 and 1,500 by a wide margin, so either works; recommendation is a judgement (repeats allowed gives more spare codes and simpler rules; no repeats may reduce look-alike codes). Either recommendation earns credit if justified with these counts.
5. Open item; expected: a context using at least two methods (e.g. stages x cases, block, complement), with a small-case or order-of-magnitude check and interpretation.
