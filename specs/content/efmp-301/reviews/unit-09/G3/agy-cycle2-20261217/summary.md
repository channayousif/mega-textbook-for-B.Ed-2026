# EFMP-301 Unit 9 G3 English Review Summary (Cycle 2)

- **Reviewer:** `agent:agy-g3-reviewer` (run `36c9841a-2c35-44a5-b1fe-db1138abcbe2`, Gemini 4 Hydrogen (Medium))
- **Reviewed commit / deployed SHA:** `4dffdd2afb64ff0ab359aa8d474e7ff0098b70ff` (HEAD matches `~/deploy/deployed-sha`)
- **Disposition:** `pass` (advisory under ADR-0019; second and final review cycle)

## Prior Cycle-2 Findings Verification

All blocking and uncertain findings from `codex-efmp301-u09-cycle2-01a17f38-14aa-7e12-b5ba-14390f06b2ef.json` and `20261122T175629Z-g3-desk-8ea488a1.json` were verified against the current files:

1. **MCQ spread (was 3/3/4, required 4/3/3):** Resolved. `concepts/unit-09.md` maps `MCQ-01, MCQ-02, MCQ-03, MCQ-08` to 9.1 (4), `MCQ-05, MCQ-06, MCQ-07` to 9.2 (3), and `MCQ-04, MCQ-09, MCQ-10` to 9.3 (3). `MCQ-08` tests certification (9.1). RRQ spread is 3/4/3.
2. **MCQ key distribution (was 9/10 `b`):** Resolved. Keys are `1:b, 2:a, 3:b, 4:c, 5:d, 6:a, 7:c, 8:d, 9:c, 10:b` (2a, 3b, 3c, 2d).
3. **Cognitive demand (Apply/Analyze):** Resolved. `MCQ-03` and `MCQ-09` apply concepts to novel scenarios; `RRQ-08` demands `Analyze` (distinguishing summative and formative uses of the same unit test); `RRQ-10` demands `Apply` (choosing a decoding diagnostic and explaining why last term's total mark is insufficient).
4. **Scenario count alignment (3 vs 4 assessments):** Resolved. `topic-01.mdx`, `unit-teacher-notes.mdx`, and `ERQ-1` all refer consistently to four assessments (April check, Tuesday quiz, December unit test, March board examination).
5. **Fig-U9-1 certification label:** Resolved. `fig-U9-1.svg` and `figures/unit-09.md` both state `"the board examination"`.
6. **Teacher notes Practical work authority:** Resolved. `unit-teacher-notes.mdx:86-90`, `coverage/unit-09.md:27-28`, and `sources/unit-09.md:20` explicitly distinguish the guide's general practical categories from the unit's authored double-marking implementation.
7. **Topic 9.3 dual-use and motivation/timescale claims:** Resolved. `topic-03.mdx`, `unit-assessment.mdx`, `fig-U9-6.svg`, and `sources/unit-09.md` label the two-corridors case and elicit-interpret-act cycle as authored, allow dual use when justified, and qualify motivation/confidence effects without an inevitable threat or one-month timescale.
8. **Topic 9.2 activity timing:** Resolved. `topic-02.mdx:108` specifies a two-phase schedule: "20 minutes now and 10 minutes the next day".
9. **Single-score reliability uncertainty and ERQ rubrics:** Resolved. `topic-02.mdx`, `unit-teacher-notes.mdx`, and `ERQ-2` explicitly state that one score does not establish reliability; ERQs specify 250-300 words, give length feedback separately without deducting content marks, and provide partial-credit rules and model outlines.
10. **Rendered-page and SVG geometry inspection:** Resolved. `HEAD` equals `~/deploy/deployed-sha` (`4dffdd2afb64ff0ab359aa8d474e7ff0098b70ff`). `render-inspect.mjs` against `https://textbook.com.pk` exited 0 with 0 defects across desktop (1280x900), narrow (360x780), A4 print (794px), and SVG geometry. `measure-figure-text.mjs` exited 0 in both default and `--ci-fonts` modes.

## Remaining Advisory Notes

- Further Reading in `topic-01.mdx`, `topic-02.mdx`, and `topic-03.mdx` uses bare URLs (`https://open.umn.edu/opentextbooks/textbooks/educational-psychology`), matching repo convention.
- Report remains advisory under ADR-0019; certification requires protected signing and held-out qualification.
