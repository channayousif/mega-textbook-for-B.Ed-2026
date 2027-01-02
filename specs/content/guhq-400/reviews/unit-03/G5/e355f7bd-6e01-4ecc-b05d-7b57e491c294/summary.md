# GUHQ-400 Unit 3: G5 Urdu review summary

**Disposition: revise.** 28 blocking, 2 uncertain and 6 advisory findings. This report is advisory: it signs nothing and changes no tracker row.

- Report: `specs/content/guhq-400/reviews/unit-03/G5/e355f7bd-6e01-4ecc-b05d-7b57e491c294.json`, cycle 1
- Reviewer: `agent:claude`, run `e355f7bd-6e01-4ecc-b05d-7b57e491c294`, model claude-opus-5-6; took no part in translating the unit
- Translator provenance: `commit:ff22df20a9e1be5060c096dbf1538172d82e1768`
- English dependency: G3 pass signed by the owner (`20270102T065520Z-g3-desk-d399d612.json`); its 106 input digests equal the current ones
- Rendered input: https://textbook.com.pk at `d98bb4e65d72a09d7378c7fef7841cbec5bb7ab9`

## Why it does not pass

1. **Wrong or broken meaning.** ḍamma is written «ضرب», "weak" is missing from 4:28, "wealth" in 2:180 became "goodness", and 20:44 reads as if Aaron were the brother of the Prophet Muhammad ﷺ.
2. **Marking guidance.** "Link" is written «ابطال» (refutation) in every mini-rubric and three mark schemes.
3. **Vocabulary not taught.** Topic 3.3 explains words by themselves, such as «عدل (عدل)».
4. **Language.** Corrupted words, wrong gender and no English terms in brackets. The unit predates the everyday-Urdu ruling (D-2026-0119), so a rewrite is safer than line edits.
5. **Figures.** Text leaves its cell in fig-U3-1, a note prints over a box in fig-U3-7, mixed labels read in the wrong order in five figures, and one cell of fig-U3-8 is still English.

## Order of work

1. Owner: decide on U1. The English says قِيلَ has a ḍamma on its first letter, which its own table contradicts. Repairing it reopens G3, so settle it before the Urdu rewrite.
2. Owner: rule on the grammar terms in T1.
3. A separate translator rewrites the Urdu and redraws the figures; a fresh reviewer then runs cycle 2.
4. Separately, fix the number badge in `src/css/custom.css` (R4). It affects every Urdu assessment page.

Details: `paired-comparison.md`, `assessment-solutions.md`, `render-inspection-notes.md`.
