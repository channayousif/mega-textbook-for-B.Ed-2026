---
id: 20264656
title: LICENCE-D, a cropped take for shot 1 and new pictures for three shots
stage: green
date: 2026-12-31
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: media/licence-d-crop
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: 1438
files:
  - specs/studio/teasers/licence-d.json
  - specs/studio/teasers/media-teasers.json
  - scripts/notebook-studio/teaser.mjs
  - scripts/crew/media.mjs
  - .claude/skills/studio-teaser/SKILL.md
tests:
  - tests/unit/notebook-studio-teaser.test.mjs
  - tests/crew/daily.test.mjs
---

## Prompt

"Yes crop,"

"Approved" (to merging #1438)

(The answer to two questions: may #1436 be merged once green and approved, and crop, one more take or a new prompt for LICENCE-D shot 1.)

## Response snapshot

Shot 1 has a passing take: an 82% crop of take 3. Shots 2, 3 and 4 were about to fail again, so they get new pictures, and the script went back to the owner.

## Outcome

- The crop was looked at in 16 frames, two a second. All drawn marks are gone. It cost no credits.
- **Not asked for by the owner, so it waits for a yes:** new pictures for shots 2, 3 and 4 without paper, sticky notes or a blackboard. Veo had drawn lettering
  on those in both takes of shots 2 and 4. The spoken lines are unchanged. The old approval was withdrawn, so no credit is spent before a new one.
- The loop guard also stopped clip jobs for good after two rounds, so this Short would never have gone on. A round now follows when a take or the script changed.

## Handoff (for CEO and agents)

- **Shipped:** in a pull request, on top of #1436.
- **Respect:** a crop past the take limit needs `allowed_by: "owner"`; it never covers a new generation.
- **Pending, owner:** approve the LICENCE-D script on the Decisions page after the merge.
- **Issues:** none.
