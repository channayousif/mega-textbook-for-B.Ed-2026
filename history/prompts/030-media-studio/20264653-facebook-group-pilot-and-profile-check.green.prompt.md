---
id: 20264653
title: Facebook group pilot for C06-1, and a check of the active profile
stage: green
date: 2026-12-31
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: media/facebook-group-profile-check
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/social/fb-groups.mjs
  - .claude/skills/studio-lecture/SKILL.md
tests:
  - tests/unit/media-lecture-publish.test.mjs
---

## Prompt

1. "yes, 2 unique posts per day per group is good, ok"
2. "Yes"
3. "I have vnc viewer installed ony android phone, guide me how t connect with dava"
4. "I can already connect with dava via ssh with termius. Can I use it?"
5. "Done"
6. "I have posted"

## Response snapshot

1. Ten groups were chosen. Read as two group posts a day in total, each group once a video; the owner was told this reading and did not change it.
   PR #1411 was merged after its checks and approval.
2. The yes to the five group texts was recorded with `crew publish lecture-c06-1-ur`.
3. and 4. Steps for the phone: a local port forward in the SSH app to the desktop's VNC port on davinci.
5. and 6. The first two groups were recorded as shared, on the owner's word.

## Outcome

- Filling in a real post box works: the Urdu text, the link and the preview were right in both pictures.
- The second box was filled in under the textbook Page, because Facebook had been switched to it. The owner was told before posting.
  The script now reads the name in the post box and stops before it types when it is not the profile set with `as <name>`.
- Not checked: the posts themselves (the script reads no group posts), and which profile the owner posted from.
- Not tried on the real page: the new profile check. An unknown layout makes it stop, not post.

## Handoff (for CEO and agents)

- **Shipped:** the profile check in `fb-groups.mjs`, with a test.
- **Respect:** the owner sends every group post. The two-a-day limit is a setting on the host, below the limit of five in the code.
- **Pending, owner:** the other eight groups, two a day.
- **Pending, session:** run the profile check on the real page with the next group.
- **Issues:** none.
