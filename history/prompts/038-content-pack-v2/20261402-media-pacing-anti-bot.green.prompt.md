---
id: 20261402
title: Media pacing guards against bot flags (D-2026-0108)
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/media-pacing-anti-bot
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040
  pr: null
files:
  - scripts/media/pacing.mjs
  - scripts/crew/resources.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/media.mjs
  - scripts/notebook-studio/yt-describe.mjs
  - tests/crew/media-pacing.test.mjs
  - tests/crew/resources.test.mjs
  - .claude/skills/media-studio/SKILL.md
  - .claude/skills/studio-media/SKILL.md
  - .claude/skills/studio-teaser/SKILL.md
  - specs/decisions/log.md
tests:
  - node --test tests/crew/*.test.mjs (274 pass)
  - vitest tests/unit/notebook-studio-describe.test.mjs
---

## Prompt

yes, do the fix PR, the media hours were set for a purpose that uploading bulk videos would flag us as bot, also generating flow without sufficient time gap would also do that. so update the media creation and upload rules accordingly.

(The crew fix is PR #1088, PHR 20261401. This PR is the media rules half.)

## Response snapshot

Audit of the existing pacing (D-2026-0100, `scripts/media/pacing.mjs`):
- Every producer call to Flow, Gemini, NotebookLM, Meta and ElevenLabs already goes through
  `pace()`, and uploads go through `pacing.mjs check/record youtube.upload`.
- Gaps: switching videos from private to public was not paced at all. `studio_publish` set a whole
  unit public in one run, which is the bulk pattern the owner named. Later edits to published videos
  (thumbnail backfill, `yt-describe.mjs`) were also unpaced.
- Flow gaps were short: 3 min for Veo, 90 s for images.

Changes (recorded as D-2026-0108, amending D-2026-0100 point 3):
- **Flow:** Veo 6 min gap (+0-3), 5 an hour. Images 4 min (+0-2), 8 an hour, 30 a day. Both
  accounts.
- **Uploads:** `youtube.upload` 60 min gap (+0-15), 4 a day.
- **New `youtube.publish`:** 40 min gap (+0-10), 1 an hour, 6 a day.
  - Publish briefs (`PACE_PUBLISH`) and skills now publish one video at a time and hand off on a hold.
  - The crew launches a publish job only when the next switch is allowed (`laneChannels` plus a
    gap-aware `room`).
- **New `youtube.update`:** 3 min (+0-2), 30 a day, for later edits. `yt-describe.mjs` paces itself.
- The owner's reason is now written into pacing.mjs, the media-studio skill and the decision log, so
  no agent loosens the limits to clear a queue.

## Outcome

- ✅ Impact: no bulk publish or upload bursts; Flow requests spaced at a person's pace on both accounts.
- 🧪 Tests: 274 crew node:test cases pass, including new default and publish-pacing tests.
- 📁 Files: pacing defaults, crew publish lane and briefs, yt-describe, three skills, decision log.
- 🔁 Next prompts: watch the first paced `studio_publish` round in media hours.
- 🧠 Reflection: pacing covered every call that creates media, but not the call that makes media visible.

## Handoff (for CEO and agents)

- Shipped: D-2026-0108 pacing (Flow gaps, youtube.upload, youtube.publish, youtube.update).
- Decisions to respect:
  - Media hours and gaps exist to avoid bot flags (owner, 2026-12-10). Never loosen or bypass them to clear a queue.
  - Publish one video at a time.
- Pending:
  - Owner: approve this PR.
  - Crew: publish jobs now take several media-hour runs per unit; that is expected.
- Issues: none.
