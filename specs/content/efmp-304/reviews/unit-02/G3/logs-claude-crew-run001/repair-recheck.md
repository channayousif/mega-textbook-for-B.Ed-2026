# Repair recheck - EFMP-304 Unit 2 G3 cycle 2

Report addressed: `specs/content/efmp-304/reviews/unit-02/G3/20261122T175629Z-g3-desk-7249f67a.json`
(disposition `revise`; 9 blocking, 1 uncertain, 2 advisory). Each finding was
re-checked against the current committed bytes at HEAD
`245ed1349b4010c06f2fabf575be43a924e50537`. This is review verification, not a
repair pass and not acceptance.

## Blocking findings

1. **Policy argument exclusivity (`topic-03.mdx`).** Resolved. Topic 2.3 now says a
   practical conclusion "can also be supported by evidence, analogy or authority. Those
   labels describe support patterns; policy describes the practical decision being argued
   for. The labels can overlap" (topic-03.mdx:108). The four-ways activity
   (topic-03.mdx:144-156) no longer implies only policy can conclude "we should".

2. **Rhetorical triangle / issue questions / RRQ 4 (`topic-02.mdx`).** Resolved.
   Topic 2.2 states the request-plus-offer "can also argue for accepting that arrangement,
   since reciprocal help is a reason to agree", that "Parents could receive an argument too",
   and that "Power to grant leave does not decide whether a passage argues"
   (topic-02.mdx:63). The RRQ 4 model credits "contextual alternatives, not fixed roles in
   which only heads receive arguments" (unit-assessment.mdx:209).

3. **Yu/Zenker attribution (`topic-03.mdx`, `sources/texts/yuzenker2022.md`).** Resolved.
   "Classify first, judge second" (topic-03.mdx:118-131) teaches the ordering directly with
   no citation to Yu and Zenker. `sources/unit-02.md:43-46` records the withdrawal, and the
   shared note is no longer cited anywhere in Unit 2.

4. **Bassham point-of-use disclosure, Qin qualification, Malone scope.** Resolved. Every
   topic's `## Further reading` carries "listed here for bibliographic reference only. The
   full text was not available; this topic's specific distinctions and taxonomy have not been
   verified against it" (topic-01.mdx:261, topic-02.mdx:223, topic-03.mdx:229,
   topic-04.mdx:261). Topic 2.3 expressly disclaims the four-part taxonomy as a teaching tool
   (topic-03.mdx:54). `sources/unit-02.md:30-50` records the dated 2026-11-03 Bassham
   retrieval attempt, qualifies Qin to the sixteen-student finding, and reduces Malone to a
   scope summary. The stale `(Malone, 2003)` attribution is gone from index.mdx.

5. **RRQ 7 (`unit-assessment.mdx`).** Resolved. The prompt now states the causal conclusion
   ("Therefore the added class caused the improvement") and asks why the absent non-adopter
   comparison limits it (unit-assessment.mdx:129); the model evaluates the missing comparison
   without inventing results (unit-assessment.mdx:215).

6. **RRQ 9 and Topic 2.4 formative item 6.** Resolved. The prompt asks for one empirical and
   one normative assumption and for a disagreement that does not assume refusal rejects an
   attendance duty (unit-assessment.mdx:133); the model separates the two and allows multiple
   charitable reconstructions (unit-assessment.mdx:219). Topic 2.4 teaches the same
   separation (topic-04.mdx:117-119, 195).

7. **ERQ 3 and rubric.** Resolved. The prompt allows "repeated or mixed patterns"
   (unit-assessment.mdx:160); the rubric classifies notebook and pass-rate reasons as
   evidence-shaped, the doctor comparison as analogy and room/period availability as
   feasibility within policy reasoning, credits overlapping labels, does not require
   authority, and accepts any defended ranking (unit-assessment.mdx:229).

8. **Figure geometry (`fig-U2-2`, `fig-U2-4`).** Resolved. `measure-figure-text.mjs` exits
   0 on all eight EN schematics and their dark twins in both the default and `--ci-fonts`
   faces (`logs-claude-crew-run001/measure-figure-text.log`,
   `measure-figure-text-ci-fonts.log`): fig-U2-2 widest text ends at 768.4 inside a 780px
   viewBox, fig-U2-4 at 888 inside 900. `render-inspect` section D reports every variant
   clean, and the element screenshots `probe-topic-02-fig-U2-4.png` and
   `probe-topic-04-fig-U2-8.png` show contained, separated labels.

9. **Bloom tags RRQ 8 / RRQ 10 / ERQ 5.** Resolved. RRQ 8 is `*(Understand)*
   ` (unit-assessment.mdx:131), RRQ 10 `*(Apply)*` (unit-assessment.mdx:135), ERQ 5
   `*(Evaluate)*` with an analytic rubric (unit-assessment.mdx:175, 233). The tags now match
   the work each item demands.

## Uncertain finding

10. **Provenance and render.** Partly resolved. `render-review` was executed against the
    production build at deployed SHA `029228026eff3f92d4f12032ec6a2fa2aa0dc6b`; the diff
    against HEAD for the unit's English directory and figures is empty, so the live site is
    the reviewed input. The exact authoring-session identity was never supplied by the host;
    the report binds the reviewed state as `commit:245ed1349...` and the reviewer run as its
    own identity. This is a host provenance limitation, not an open content question, and is
    recorded as resolved for the content criteria with the limitation carried in the summary.

## Advisory findings

11. **Course overview 60/40 vs 30/70.** Still present and still outside Unit 2's scope.
    `docs/semester-2/efmp-304/course-overview.mdx:7-9,21` states the GECE default 60/40; the
    guide's PROPOSED ASSESSMENT CRITERIA table (`Scheme-and-Course-guides/extracted-text/2nd
    2026.txt:743-756`) gives attendance 10 + two assignments 10 + reflection file 10 + mid-term
    30 + final 40, i.e. 30 formative / 70 summative, which the unit files and content-spec use.
    Refer to the course owner.

12. **MCQ 3 and the dispute test.** Resolved. MCQ 3 supplies the audience context "Everyone
    present agrees the fan has stopped" (unit-assessment.mdx:67), and Topic 2.1 presents
    dispute as "a useful clue, not a complete definition" (topic-01.mdx:41).

## New observations (this cycle)

- **render-inspect lazy-load flags.** `scripts/render-inspect.mjs` exited 1 with two
  "visible image did not load" flags (fig-U2-4 on topic-02, fig-U2-8 on topic-04). Both
  figures carry `loading="lazy"` and sit below the fold (top 3912px and 5259px against a
  900px viewport); the targeted probe scrolled each into view and both then reported
  `complete: true`, `naturalWidth` 287, `shown: true`
  (`logs-claude-crew-run001/render-probe.log`). The assets are served (section D and the
  HEAD fetch both succeed), so this is a measurement-timing artifact, not a content defect.
  Recorded as an advisory tool note.
- **Bare-URL link text.** The `## Further reading` entries use the DOI/URL as the link text
  on all four topic pages (`render-review.log`). Purpose is recoverable from the surrounding
  citation. Advisory.
- **`sources/unit-02.md` heading.** `malone2003` and `qin2016` appear under
  `## Unverifiable sources` although the same file lists both as verified open-access
  bindings whose full text was retrieved. The per-entry notes are honest about their limits;
  the heading overstates. Advisory wording point for the course owner.

## Conclusion

All nine blocking findings and both advisories that were in scope are resolved in the
current bytes; the two advisories that remain (course-overview weighting, and the source
declaration heading) are outside the unit's edit scope or non-blocking. No new blocking or
uncertain content defect was found.
