# Limitations and owner handoffs - EFMP-301 Unit 11 G3 cycle 2

1. **Advisory only.** This report is advisory under ADR-0019. It is not signed,
   not registered, and does not certify, publish or tick G3. The reviewer cannot
   self-sign or self-register; the protected signing host and owner-labelled
   qualification do not exist in this session.

2. **Second and last cycle.** ADR-0019 allows at most two repair/review cycles
   per stage per submission. This is the second. Any residual item is an owner
   adjudication, not a request for a third cycle.

3. **Author provenance.** No author session ID exists for crew-authored content.
   The authoring and repair commits are documented: `c0b4e5b2b` (author),
   `9b2e6c5dd` (content repairs for the earlier desk findings), `4df389414`
   (figure redraw to the layered standard). `author_run_id` is the commit
   identity, not a session identity. The authoring model revision is unavailable.

4. **Qualified subject review.** `sources/texts/who2000.md:80-86` states that the
   same-day, written-and-dated handover is the course's classroom practice built
   on WHO guidance, not a quotation, and that a qualified subject reviewer should
   confirm the interpretation, urgency and local referral procedure before
   certification. The prose discloses the practice framing
   (`topic-02.mdx:91-92`: "the same-day handover is this unit's minimum, not a
   replacement for that procedure"). The residual item is a subject/owner
   confirmation, not an identified content defect.

5. **Render scope.** `render-inspect` ran against the production build at
   deployed SHA `f0b5147c88ea4bd4340735fbcab402ae48304c0` (diff against HEAD on
   the unit English files and figures is empty), desktop 1280x900, narrow
   360x780 and A4 794px print emulation, with `--no-pdf`. It produced 10 PNGs and
   0 defects. It is a DOM/geometry inspection, not a human visual read of the
   raster illustrations; the two raster scenes were inspected at prompt/alt
   level and by the figure gates, not by a subject artist.

6. **Urdu out of scope.** G3 binds the English directory. The Urdu mirror
   (`i18n/ur/.../unit-11/`) and the `.ur.svg` variants are G5 scope; their text
   was not reviewed here.
