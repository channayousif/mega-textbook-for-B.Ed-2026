# EFMP-304 Unit 2 - G3 English review (cycle 2)

Reviewer: `agent:claude-crew` (LongCat-2.5), independent of the authoring runs.
Report: `../agent-g3-efmp304-u02-crew-run001.json`.
Reviewed inputs: HEAD `245ed1349b4010c06f2fabf575be43a924e50537`; the live site at
deployed SHA `029228026eff3f92d4f12032ec6a2fa2aa0dc6b` is byte-identical for this unit's
English directory and figures, so the rendered input is the reviewed input.

## Disposition: pass

All seven G3 criteria pass. All nine blocking findings of
`20261122T175629Z-g3-desk-7249f67a.json` are resolved in the current bytes, and the one
uncertain finding (render/provenance) is closed for the content criteria. No new blocking
or uncertain content defect was found.

- **authority** - the guide's five Unit 2 leaves (2.1-2.5) map to U2-01..U2-08 and to the
  taught headings; the content spec is `status: approved`.
- **sources** - Van Cleave's bound locators carry the analytical distinctions; Qin is
  qualified to the sixteen-student study; Bassham is disclosed as bibliographic-only at
  each point of use with a dated retrieval attempt; Malone and Yu/Zenker are no longer
  relied on for specific claims.
- **coverage** - every sub-topic is taught and reinforced in the assessment; the depth and
  concept gates pass.
- **assessment** - all 25 items solved blind and agreeing with the key/models; the two
  repaired items (RRQ 7, RRQ 9) now read consistently; the ERQ 3 rubric accepts mixed
  patterns and any defended ranking.
- **accessibility** - no heading jumps, no missing alt text, no clipped A4 elements, no
  360px document overflow, every scrolling figure is a focusable region; the two
  render-inspect "did not load" flags are lazy-load timing artifacts resolved by probe.
- **readability** - HSC-register explanations, definitions before use, worked examples and
  misconceptions in every topic.
- **pedagogy** - classroom situation to explanation, activity, retrieval, reflection and
  assessment; activities are feasible in the stated Sindhi school contexts.

## Findings carried

- advisory: `course-overview.mdx` still states 60/40 while the guide and this unit use the
  course-specific 30/70 (outside Unit 2's edit scope; course owner).
- advisory: `## Further reading` uses bare DOI/URL link text on all four topic pages.
- advisory: `sources/unit-02.md` groups the verified `malone2003` and `qin2016` under
  `## Unverifiable sources`; the per-entry notes are honest but the heading overstates.
- advisory: `render-inspect` exited 1 on two lazy-load flags; the probe shows both figures
  load after scroll, so this is a tool timing artifact, not a content defect.

## Limitations

The exact authoring-session run identity was not supplied by the host; the report binds the
reviewed state as `commit:245ed1349...`. The reviewer run identity is this session's own.
No signature, registry entry, tracker transition or publication authority is claimed.
