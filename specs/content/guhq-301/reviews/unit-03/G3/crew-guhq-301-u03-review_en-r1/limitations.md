# Limitations - GUHQ-301 Unit 3 G3 run r1

1. **Manifest prepared locally.** No dispatcher-supplied frozen handoff was provided, so the
   bundle was prepared with `node scripts/review-evidence.mjs prepare GUHQ-301 3 G3 <dir>` over a
   clean tree (94 bound inputs, skill_digest eccc4074...). The report recomputes the same manifest
   from the current commit. Author identity is crew:crew-guhq-301-u03-author (English baseline
   a653d2b03 per translations/unit-03/handoff.md); reviewer identity is this crew run. Exact
   deployment versions are not exposed by the host.

2. **Rendered input identity.** Deployed SHA a5f8204fa010252f3405d146454625832cd7503d equals
   reviewed HEAD, and the two-dot diff over the unit's English dir and figure dir exits 0, so the
   production build is the reviewed input. render-inspect ran only against
   https://textbook.com.pk with --no-pdf; no local build or server was started.

3. **render-review exit code is 0.** Unlike the Unit 1 run, this unit's figures all sit within
   Chromium's lazy-load threshold at desktop width, so the tool's known no-scroll naturalWidth
   limitation did not trigger: defects=0, notServed=0. A separate 360px scroll diagnostic
   (logs-20261130T045200Z/scroll-diagnostic.txt) confirms the two mini-rubric tables are their own
   keyboard-focusable scroll containers and that all four figures load after an incremental
   scroll. The first diagnostic pass used an instant jump to the page bottom and did not fetch the
   two mid-page figures at 360px; the incremental re-run fetched them. This is a capture-timing
   artifact of the diagnostic, not a content defect, and is recorded for transparency.

4. **A4 print measured with --no-pdf.** Print media was emulated at 794px and measured; no PDF
   file was emitted, as the brief directs.

5. **Urdu mirror out of G3 scope.** i18n/ur/.../unit-03/ and the .ur.svg variants are G4/G5 inputs
   and were not evaluated; they are not in the G3 manifest. The translation handoff's five flagged
   English defects were independently re-verified here (four confirmed as blocking F1-F4; the
   "miss" address is advisory F12).

6. **External re-retrieval.** The bound excerpts were read as committed, then the underlying
   sources were re-retrieved for every cited verse and the load-bearing grammar claims
   (api.quran.com, corpus.quran.com word-by-word and documentation, the LREC PDF). No other
   external body was consulted. The corpus grammar.jsp (إعراب) page for 2:148/2:91 did not expose
   the traditional terms in text, so the clause analysis rests on the word-by-word morphology,
   the Saheeh International translation and standard grammar, which agree.

7. **Deterministic gates are tree-wide.** The six cited gates scan the whole repository; their
   exit 0 is necessary but not sufficient. The semantic criteria were assessed by reading the unit
   and its bound sources.

8. **Not a qualified scholar.** This agent is not a qualified Islamic scholar. Drafting note 7
   scopes the scholar requirement to interpretation (Units 5-6); Unit 3's religious content
   (Qur'anic quotations and standard grammar) was verified against the primary text and corpus.
   The banner complies with the owner ruling of 2026-11-09 (no sacred person, no readable
   scripture). The scholar requirement for Units 5-6 is untouched.

9. **Advisory only.** This report does not certify the unit, sign anything, append a tracker row,
   change translation_status, alter the reviewer registry, or publish. Acceptance needs a trusted
   detached signature and a qualified registry entry, neither of which exists here. The advisory
   tracker row is supplied as a file (advisory-tracker-row.md) for the parent; the tracker itself
   was not edited.
