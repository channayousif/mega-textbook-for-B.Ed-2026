---
id: 20264681
title: The publishing step for content packs
stage: green
date: 2027-01-01
surface: agent
model: claude-opus-5-6
feature: 038-content-pack-v2
branch: feat/038-pack-publish
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/pack/publish.mjs
  - scripts/media/pack/pack.mjs
  - scripts/media/pack/preview.mjs
  - scripts/media/youtube.mjs
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/owner-queue.mjs
  - src/lib/ownerDecisions.ts
  - src/pages/app/admin/decisions.tsx
  - .claude/skills/studio-pack/SKILL.md
  - ops/crew/README.md
tests:
  - tests/crew/pack-publish.test.mjs
---

## Prompt

"Yes"

(The answer to two questions: may #1457 be merged once green and approved, and shall the publishing step for packs be built next: "Each pack would upload as private
first, and nothing would go public without your yes.")

## Response snapshot

A pack the owner checked had nowhere to go. The crew now uploads it private, asks the owner once more with the links, titles and descriptions, and after that yes makes
the lesson public, then one Short a day.

## Outcome

- `publish.mjs` gives the exact upload fields, records each upload only after checking it on YouTube, and releases one video a day per pack.
- The yes is tied to every video id, title and description. `youtube.mjs`, still the only door to public, checks it again for each video, and the text on YouTube is
  compared with the approved text just before.
- YouTube's answer leaves out the AI-disclosure field even where it is on, so the upload check cannot prove it; it is set at upload and sent again at release.
- Uploads obey the present limits (four a day for everything), so the 29 videos of the four waiting packs take about eight days to upload.

## Handoff (for CEO and agents)

- **Shipped:** in a pull request on top of #1457.
- **Checked:** crew tests, the publish card in Chromium, the fields of an existing video read from YouTube, one sample thumbnail. Nothing was uploaded or changed on
  YouTube. **Not checked:** a real upload and a real release; the first approved pack is the test.
- **Respect:** never make a pack video public with `update_video`. The weekly yes does not cover packs (D-2026-0124).
- **Pending:** subtitles, the pinned comment and Related Video stay by hand.
- **Issues:** none.
