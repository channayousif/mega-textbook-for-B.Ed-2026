---
id: 20264672
title: Blocked licence Shorts get a layout that fits, and two red video jobs get their cause fixed
stage: green
date: 2027-01-01
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: fix/042-blocked-shorts
user: owner
command: /plan
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/notebook-studio/assemble-teaser.mjs
  - scripts/notebook-studio/kinetic-captions.mjs
  - scripts/notebook-studio/thumbnail.mjs
  - scripts/notebook-studio/text-layout.mjs
  - scripts/notebook-studio/teaser.mjs
  - specs/studio/teasers/licence-c.json
  - specs/studio/teasers/licence-e.json
  - scripts/crew/workers.mjs
  - specs/studio/prompts/video-debranded-cast.md
  - specs/studio/teasers/media-teasers.json
  - specs/decisions/log.md
tests:
  - tests/unit/kinetic-captions.test.mjs
  - tests/unit/notebook-studio-thumbnail.test.mjs
  - tests/unit/notebook-studio-teaser.test.mjs
  - tests/crew/worker-chains.test.mjs
---

## Prompt

"/plan show me current plan progress"

(Then, in answer to questions: "Finish Feature 042"; "Everything now"; "Two a day"; "Open a fix PR (Recommended)"; and the approval of the plan. This is the first
of its four pull requests. Later, on the crew's three questions about failed shots: "Yes , approved already".)

## Response snapshot

LICENCE-A and LICENCE-B were assembled but blocked: the end card cut the page path, the headline and the question; the hook ran out of its band; the thumbnail badge
ran into the ribbon. The text now gets wider lines or smaller type until it fits, and nothing on the cards is cut.

## Outcome

- End card, hook and thumbnail fit the longest licence titles and paths. The licence badge no longer starts with the word "Licence", which the title already says.
- `PROVIDER_RE` knows qwen's "Access to model denied", so such a refusal no longer uses up a job's attempt (GNAS-301 U1).
- `video-debranded-cast.md` comes in here, because the GENG-300 U1 job may not add it itself. The job's allowed files are unchanged.
- The owner's answers of 2027-01-01: LICENCE-C shot 6 shows two boys and may have one more take (C-052); LICENCE-E shot 4 uses an 82% crop of take 3
  (C-053); LICENCE-E shots 6 and 8 have new pictures and one last take each (C-054). The spoken lines are unchanged.
- `extra_takes` on a ledger item holds a take the owner allowed past the limit, per shot. Nobody else can raise the limit.
- D-2026-0125 records the owner's three rulings.

## Handoff (for CEO and agents)

- **Shipped:** in a pull request.
- **Checked:** the full crew tests and the related unit tests; both Shorts built again and passed the technical check, and their hook, captions, end card and thumbnail were looked at. **Not checked:** the private uploads, which the crew makes after the merge.
- **Respect:** a long text is made smaller, never cut with an ellipsis, on the end card. Fix the text if it becomes too small to read.
- **Pending, crew:** after the merge, retry `gnas-301-u01-studio_media-r4` and, once its branch has `main`, `geng-300-u01-studio_media-r3`.
- **Pending, crew:** LICENCE-C shot 6 take 4, and LICENCE-E shots 6 and 8 take 3. If one fails again, stop and ask; there is no further take.
- **Pending, owner:** the Gemini notice about creating videos on the
  davinci desktop, which GENG-300 waits for.
- **Next:** reports on schedule, group posts, and the daily look, each in its own pull request.
- **Issues:** none.
