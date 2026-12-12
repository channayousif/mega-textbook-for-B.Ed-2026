---
id: 20261434
title: One YouTube playlist per course and language, with backfill
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: none
branch: feat/course-playlists
user: owner
command: none
labels: [board-direct]
links:
  spec: .claude/skills/studio-media/SKILL.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/media/playlists.mjs
  - scripts/media/youtube.mjs
  - scripts/crew/tick.sh
  - tests/unit/media-playlists.test.mjs
  - .claude/skills/studio-media/SKILL.md
  - .claude/skills/studio-pack/SKILL.md
tests:
  - npx vitest run tests/unit/media-playlists.test.mjs (5 pass)
  - playlists.mjs backfill --dry-run on the live channel (57 videos to add)
---

## Prompt

course pack videos, shorts and audios should be uploaded to their own playlists with Course full Name and code on youtube. check if everything is being uploaded to other platforms also.

(Answers: per course + language; backfill all; cross-post Shorts to Reels/TikTok, lessons to FB/LinkedIn, finish the teaser backlog, "schedule them to publish when possible with at least 5 hours gap between them.")

## Response snapshot

**Audit (read-only):**
- The channel has 5 playlists: two audio-brief lists, the EFMP-301 EN/UR pair and the Urdu teasers.
- Only EFMP-301 has course playlists.
- 19 videos are in no playlist.
- No code created or chose a course playlist. The skill said "owner creates one per course and
  language", which never happened.

**Part 1 (this PR):**
- `scripts/media/playlists.mjs` keeps a registry of course playlists (host state, seeded with
  EFMP-301), titled "<CODE> <full name> (English|Urdu)" from `catalog/courses.json`.
- It creates a playlist the first time a course needs one, and checks the channel first so a
  crashed run never makes a duplicate.
- It adds videos idempotently (checking membership first).
- `youtube.mjs upload-done` adds every governed upload to its course playlist. A pacing hold or
  error leaves the video to the backfill and never fails the upload.
- `backfill`, hourly from tick.sh, adds 3 per run of the public and private videos with a course
  code. Unlisted embeds and drafts are left out.
- Every write is a paced `youtube.update` (media hours, 10 per hour, 30 per day). Backfill checks
  pacing before it lists anything, to save API quota.

The live dry run plans 57 additions.

**Part 2** (cross-posting with owner approval and 5 h spacing) follows in its own PR.

## Outcome

- ✅ Impact: every course gets its own EN and UR playlists, and every upload lands in one.
- 🧪 Tests: 5 unit tests pass, and the live dry run planned 57 additions.
- 📁 Files: playlists.mjs, youtube.mjs, tick.sh, test, two skills.
- 🔁 Next prompts: the owner approves. Part 2 is the cross-posting queue.
- 🧠 Reflection: a step written as "owner creates X" in a skill, with no code behind it, quietly
  never happens. Make the tool do it.

## Handoff (for CEO and agents)

- Shipped: course playlists and their backfill.
- Decisions to respect:
  - Playlist names are "<CODE> <full name> (English|Urdu)".
  - Unlisted videos stay out of playlists.
  - Writes are paced as `youtube.update`.
- Pending: the owner approves. Part 2 comes as a separate PR.
- Issues: none.
