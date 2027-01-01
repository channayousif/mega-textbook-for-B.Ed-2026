---
id: 20264642
title: Cross-posts under the lecture's one yes, and a Facebook group step
stage: green
date: 2026-12-30
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: media/lecture-crosspost-and-groups
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: null
  adr: null
  pr: 1411
files:
  - scripts/social/fb-groups.mjs
  - scripts/social/crossposts.mjs
  - scripts/media/lecture/after-publish.mjs
  - scripts/media/lecture/studio.mjs
  - scripts/media/lecture/youtube-package.mjs
  - scripts/media/pacing.mjs
  - scripts/crew/stops.mjs
  - scripts/crew/media.mjs
  - specs/studio/lectures/c06-1/youtube.json
  - specs/041-lecture-studio/spec.md
  - specs/041-lecture-studio/tasks.md
  - specs/decisions/log.md
  - .claude/skills/studio-lecture/SKILL.md
  - .claude/skills/media-studio/SKILL.md
  - ops/crew/README.md
tests:
  - tests/unit/media-lecture-publish.test.mjs
---

## Prompt

1. "The approved comment on C06-1 is already pinned, so skip the pin step. Go on with the playlist, then the poll, end screen and thumbnail test as planned."
2. "Add cross posting in the post publish steps and after it, add sharing the video step in relavent groups on Facebook. I have joined many teachers groups on Facebook."

Answers to the plan's questions: "I press Post", "Read my joined groups", "One yes covers both", "5 a day". The owner then approved the plan.

3. "how can i connect with dava"
4. "done" (signed in to Facebook)
5. "i have changed profile, check now"

## Response snapshot

1. Those steps were already done that morning; they were checked read only and nothing was sent again.
2. The publish-hour run now posts the lecture to the Facebook Page and LinkedIn under the same yes. A new script prepares one Facebook group post at a
   time and stops; the owner presses Post.

## Outcome

- The yes is now tied to the cross-post text and five group wordings too, so C06-1 needs a new yes before its group posts.
- Queue writes are locked and touch one platform only, because the crew tick and a publish run can work at the same time.
- Tried for real: the sheet, the status, the refusal without a yes, and `read`, which stopped at Facebook's sign-in page. Nothing was posted anywhere.
- The owner signed in, first with the textbook profile, then with the personal one. The joined groups were read. The first read also took a few
  notifications for groups; it now reads the main list only and compares its count with Facebook's (68 shown of 75 counted).
- Not tried: filling in a post box. Facebook's layout may differ from what the script expects; it then stops and hands over.

## Handoff (for CEO and agents)

- **Shipped:** FR-20, FR-21, D-2026-0123, T014.
- **Respect:** nobody but the owner sends a group post. Group names never enter git, pull requests or work records.
- **Pending, owner:** choose the groups and the profile to post from; after the merge, a new `crew publish lecture-c06-1-ur`.
- **Pending, session:** the C06-1 pilot, one group at a time. The group list belongs to one Facebook profile; read it again if the profile changes.
- **Issues:** none closed.
