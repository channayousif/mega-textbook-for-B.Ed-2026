---
id: 20261413
title: Outward action ledger and the YouTube governed door
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-action-ledger
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1096"
  adr: null
  pr: null
files:
  - scripts/media/actions.mjs
  - scripts/media/youtube.mjs
  - scripts/crew/media.mjs
  - scripts/crew/doctor.mjs
  - .claude/skills/media-studio/SKILL.md
  - .claude/skills/studio-media/SKILL.md
  - .claude/skills/studio-teaser/SKILL.md
  - tests/crew/actions-ledger.test.mjs
  - tests/crew/media-stages.test.mjs
  - tests/crew/studio-stages.test.mjs
  - tests/crew/doctor.test.mjs
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (297 pass, 6 new)
  - youtube.mjs publish refused live for an unapproved teaser and an unapproved Studio item; nothing written
---

## Prompt

yes, fix the test and start phase 2

## Response snapshot

T010 covers the case study's idempotent outward actions with durable action IDs.

**`scripts/media/actions.mjs`** is a locked ledger at `~/.cache/mega-book/actions.json`:
- It writes intent before the call and the outcome after. The ID comes from what the action acts
  on, for example `youtube.upload:efmp-301-4:t3-en-video`.
- A finished action answers `done`, with the earlier outcome, and is never repeated.
- An intent left behind by a crash answers `unknown`. The caller must check the provider and
  `resolve` before calling again.

**`scripts/media/youtube.mjs`** is the governed door:
- `upload-intent` brackets the MCP `upload_video`. It applies the owner's stop switch and pacing
  through `pace()`. After an unreported attempt it searches the channel's uploads playlist for the
  exact title before allowing another upload. `upload-done` records the youtube_id.
- `publish` switches a video to public through the Data API. It goes ahead only with the owner's
  recorded approval in media.json: `crew publish <teaser>`, or the item listed in
  `crew approve-studio`. It applies stops and pacing, and the ledger. It sends every writable
  status field back, because videos.update resets omitted ones (checked in the current docs).
- `pending` lists actions whose outcome is unknown. `crew doctor` warns about them.

The crew briefs (PACE_UPLOAD, PACE_PUBLISH) and the media-studio, studio-media and studio-teaser
skills now use the door instead of `pacing.mjs check/record` plus `update_video privacy_status`.

**A safety test changed, on purpose.** "No crew or media module sets a video public in code" now
exempts only `scripts/media/youtube.mjs`. It also asserts that its `publish()` refuses without the
owner's approval before the PUT. Publishing is still allowed only after the owner's approval, and
the check is now enforced in code instead of only in the brief.

## Outcome

- ✅ Impact: a crash or a retried job can no longer upload or publish the same video twice. Making a video public without the owner's recorded approval is refused in code.
- 🧪 Tests: 297 crew tests pass (6 new).
- 📁 Files: actions.mjs, youtube.mjs, crew briefs, three skills, tests, doctor row, tasks.md.
- 🔁 Next prompts: social intent per platform (#1097), path envelope (#1098), per-stage MCP (#1099), fenced briefs (#1100).
- 🧠 Reflection: the upload itself still runs in the MCP. With the door in place, #1099 can take the YouTube MCP away from every stage that only publishes or edits.

## Handoff (for CEO and agents)

- Shipped: action ledger, YouTube door, doctor warning for unresolved actions.
- Decisions to respect:
  - Never set a video public with `update_video`; use `youtube.mjs publish`.
  - Never upload when `upload-intent` says `done`.
  - The guard test's single exemption is the door, and only while its approval check precedes the API call.
- Pending: the owner reviews the guard-test change and approves this PR; content packs' Shorts publishing has no recorded owner gate yet and still follows its own skill.
- Issues: closes #1096 on merge.
