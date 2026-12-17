# Prior Findings Verification - EFMP-301 Unit 8 G3 (Cycle 2)

Latest prior report: `specs/content/efmp-301/reviews/unit-08/G3/20261122T175629Z-g3-desk-c1bd3c4f.json` (which mirrored `codex-cycle2-20261028.json` at `disposition: "revise"`).

## Verification against current HEAD (`4dffdd2afb64ff0ab359aa8d474e7ff0098b70ff`)

1. **R1 (prior blocking) - RRQ-10 untaught & 3/4/3 spread**: **RESOLVED**
   - `unit-assessment.mdx:125-126` now asks: "Explain why feedback sits at the centre of the positive learning environment, and contrast feedback that names the next step with feedback that ranks. *(Understand)*", grounded in `topic-02.mdx:71-74`.
   - Model answer at `unit-assessment.mdx:199-201` aligns, and `concepts/unit-08.md:18` maps `RRQ-10` to `CON:EFMP-301-8-5` (Topic 8.2), giving a 3/4/3 spread.

2. **R2 (prior advisory) - MCQ key concentration (7/10 b)**: **RESOLVED**
   - `unit-assessment.mdx:161-172` keys are: 1:b, 2:d, 3:b, 4:a, 5:a, 6:c, 7:d, 8:b, 9:c, 10:a (a=3, b=3, c=2, d=2).

3. **R3 (prior advisory) - `sources/unit-08.md` practical work attribution**: **RESOLVED**
   - `sources/unit-08.md:20` now states: "the guide's course-generic Practical Work categories only (lines 1182-1189), of which the teacher notes' ladder task (U8-5) is this unit's own instantiation, not a guide-named task".

4. **R4 (prior advisory) - `sources/unit-08.md` synthesis vs source support**: **RESOLVED**
   - `sources/unit-08.md:14` and `:22-31` (`## Scope of support`) explicitly separate what `sources/texts/seifert2009.md` Chapter 7 verifies (prevention quote, room arrangement, rules few & responsibility-focused, natural/logical consequences, response-repertoire headings) from the unit's own synthesis (five-part environment, five-step ladder, illustrative classrooms).

5. **R5, R6, R7, R9 (prior resolved advisories)**: **REMAIN RESOLVED**
   - `concepts/unit-08.md` links all items cleanly; `unit-teacher-notes.mdx:80` retains only the banked term (`جماعتی انتظام`); `coverage/unit-08.md` locators match taught headings; `content-spec.md:948-949` key-terms list remains an approved-spec advisory (not silently edited).

6. **R8 (prior advisory) - `figures/unit-08.md` Prompt missing not-silence tagline**: **RESOLVED**
   - `figures/unit-08.md:10` Prompt now includes: `At lower left, a small muted tagline reading "not silence: a working class, visible in the books"`, matching `fig-U8-1.svg` `<desc>` and `topic-01.mdx:40` alt text.

7. **ERQ word-count limit missing (prior blocking)**: **RESOLVED**
   - `unit-assessment.mdx:130` specifies `Answer each in 400-500 words.` and all five ERQ rubrics (`:214, :223, :232, :241, :250`) specify `within 400-500 words`.

8. **Fresh narrow-screen and A4 render inspection (prior uncertain)**: **RESOLVED**
   - `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- docs/semester-1/efmp-301/unit-08/ static/img/figures/efmp-301/unit-08/` exited 0 (deployed SHA `624d699e27cbb92c4b6e798e8b6f783e9fcd9eda` matches `HEAD` for Unit 8). Production `render-inspect.mjs` executed against `https://textbook.com.pk`.

9. **Source support / over-claims (prior uncertain)**: **RESOLVED**
   - Over-claims were qualified in prose (`topic-01.mdx:63` "On this unit's reading, much misbehaviour..."; `topic-03.mdx:68-70` "often settles...") and `sources/unit-08.md:22-31` documents the exact scope of `seifert2009.md` Chapter 7 support and unit synthesis.

10. **Review handoff metadata (prior uncertain)**: **RESOLVED for this run**
    - Fresh independent reviewer run `crew-cycle2-20261217` prepared manifest from clean committed `HEAD` (`4dffdd2afb64ff0ab359aa8d474e7ff0098b70ff`) with distinct `author_run_id` and `reviewer_run_id` and real model metadata.
