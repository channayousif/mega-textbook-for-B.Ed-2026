# GSOS-301 Unit 3 - G3 English review, cycle 2 of 2 (advisory)

- Report: `specs/content/gsos-301/reviews/unit-03/G3/20261224T141900Z-g3-claude-470edffb.json`
- Reviewer: `agent:claude-g3-reviewer`, run `470edffb-1013-4994-9dd1-d8efaf8331cf`, model `claude-opus-5-5`
- Author identity supplied by the brief: `commit:017982e20853ac1935f4821a71184496919a2dee` (the unit's last English commit)
- Inputs: 101 bound paths, prepared at HEAD `cee740a29` (`manifest.json` in this folder)
- Rendered input: production https://textbook.com.pk at deployed SHA `f4e987f8cc0f3d1ed8a5bd6a710285879621f6ea`. `git diff --quiet f4e987f8 HEAD -- docs/semester-2/gsos-301/unit-03 static/img/figures/gsos-301/unit-03/` exited 0, so the live pages are these bytes
- Supersedes as latest cycle: `20261202T210304Z-g3-desk-122d1b3e.json` (kept unchanged)

## Disposition: escalate

The 20261202 repairs fixed most of what that report raised. Three blocking defects are still open.
This was the second and last review cycle that ADR-0019 allows, so a third cycle needs the owner's
authorisation recorded in `specs/decisions/log.md`. Each defect below is small and has a clear
location.

## Blocking (author repair after owner authorisation)

- **B1 RRQ6 mark scheme rewards an unasked point.** The stem asks only what makes competition
  rivalry for a reward and conflict direct opposition. The scheme gives its third mark for
  "explaining why rules alone do not distinguish them". Add that to the stem, or re-weight the scheme.
- **B2 Topic 3.2 has no inspected source support for U3-04 and U3-05.** `coverage/unit-03.md` names
  conerly2021 as the Source for cooperation, competition and conflict (U3-04) and for exchange,
  coercion and conformity (U3-05). OpenStax 4.3, 6.1, 6.2 and 6.3 and Hammond 1.7 do not present
  these as interaction processes or patterns. Only conformity is supported, and that is in OpenStax
  6.2, not the "6.1 (group dynamics)" that topic-02 Further reading cites. `sources/unit-03.md`
  lists two retrieved sources under `## Unverifiable sources`, but that section is for text that
  could not be obtained. To repair: bind a real source that presents these processes, correct the
  coverage Source cells and the Further reading locators, and move the retrieved sources out of the
  unverifiable section.
- **B3 Signposting promises teaching the topics do not give.** `index.mdx` Prerequisite knowledge
  says the three Unit 1 perspectives "are applied to social structures in Topic 3.2", and Topic 3.2
  never mentions them. Some text still says the unit explains how interaction differs between rural
  and urban Pakistan: the topic-02 self-assessment item 2, the topic-02 `blooms_summary` and the
  unit-assessment Unit summary. The repaired explanation says the reverse ("Location alone does not
  determine interaction"). This is left over from the 20261202 generalisation finding.

## Resolved since 20261202 (verified in current bytes)

- Role conflict and role strain are now distinguished everywhere, MCQ3 is keyed A, and ERQ1 and the
  teacher notes agree with them.
- All four schematic figures exist, are placed and are served. Desktop and 360px render them, and
  under A4 print emulation they fit the page.
- The RRQ blueprint is 5/5, RRQ2 is Analyze and MCQ8 is Understand.
- RRQ8 and ERQ5 now align stem with scoring, and RRQ7 credits both examples.
- Every score in the mini-rubrics has a descriptor, and the ERQ 0-3 scale is defined.
- The topic-01 OpenStax locators are corrected, Hammond is removed from Topic 3.2, and dated
  excerpts are recorded.
- The rural/urban and schooling generalisations in the explanation are now bounded illustrations,
  and the transfer example is an ideal type.
- Conflict is now defined by direct opposition, which may be regulated.
- The reinforcement and concept mappings now point to the items that elicit each concept.
- The rendered pages have been inspected. ERQ tables parse, nothing overflows at 360px, the teacher
  notes table scrolls with `tabindex=0` and an aria-label, and A4 emulation shows no clipping.

## Advisory

- A1: the approved content-spec's Unit 3 worked-example plan still calls the
  teacher/daughter/union-member/neighbour clash "role strain". The unit correctly treats it as role
  conflict. The owner should correct the spec, because editing an approved spec is outside this
  review.
- A2: "Weber argued that bureaucracy brings two important benefits: predictability and fairness" is
  tested in MCQ4. The bound OpenStax 6.3 supports efficiency, equal opportunity and less
  favouritism. Its "predictability" belongs to Ritzer. Bind a passage or reword.
- A3: the MCQ key letters are A 1, B 5, C 4, D 0.
- A4: RRQ7 is tagged Apply, but it asks the learner to name and exemplify, which is
  Remember/Understand.
- A5: on figures:
  - fig-U3-7's alt text says the two cooperating coaches come from neighbouring schools. The vignette
    puts both in School A, then says "The School A coach" in the singular.
  - fig-U3-1 shows role conflict with dashed arrows, but role strain is only a legend line with no
    key or mark on the Teacher node.
  - fig-U3-3 labels competition "Opposed goal", while the text says rivals pursue the same reward.
- A6: the topic-02 sentence on digital communication in Pakistan (WhatsApp, remote-village access)
  has no source.
- A7: in ERQ1, "parent-care appointment" is ambiguous.
- A8: the teacher notes say the Interaction analysis activity uses "a new scenario", but it reuses
  the opening vignette.
- A9: the Figure `height={470}` props do not match the SVG viewBoxes (490, 480, 520). No visible
  defect.
- A10: the tracker G1 row is still unticked although D-2026-0066 is confirmed. The owner should
  reconcile the gate metadata.
- A11: the provenance is a commit identity. The original authoring execution IDs are not
  host-verifiable. Independence rests on this session not having drafted these bytes.

## Limits of this review

- The print view was checked by A4 print-media emulation, which measured clipping and figure width.
  The brief prescribed `--no-pdf`, so no PDF image was inspected.
- In the 360px full-page capture, the lazy-loaded fig-U3-6 and fig-U3-7 frames appear blank. The
  desktop run reports them as served and shown, so this is treated as a capture artifact and left
  unverified, not as a defect.
- This report is advisory. It is unsigned, does not tick G3, and certifies nothing.
