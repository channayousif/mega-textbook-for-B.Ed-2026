---
id: 20264641
title: C06-1 publish day, the first real run, and three fixes from it
stage: green
date: 2026-12-30
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: media/lecture-publish-day-fixes
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: 1340
  adr: null
  pr: null
files:
  - scripts/media/lecture/studio.mjs
  - scripts/media/playlists.mjs
  - tests/unit/media-lecture-publish.test.mjs
  - specs/decisions/log.md
tests:
  - tests/unit/media-lecture-publish.test.mjs
---

## Prompt

1. "Yes to the C06-1 texts (pinned comment, poll, share text), the end screen and the two test thumbnails. PR #1399 is merged. Publish and run the publish-hour steps for lecture-c06-1-ur now. The AI disclosure under Altered content is still on."
2. "remove posting hours restriction for two days. send cross post"

## Response snapshot

The owner's yes was recorded with `crew publish lecture-c06-1-ur` (texts 620b572c40af) and `crew crosspost lecture:c06-1-ur`.
Done and seen on the real pages: comment posted and pinned, playlist "Teaching Licence lectures (Urdu)" made with C06-1 in it,
poll posted, end screen saved, thumbnail test running, Facebook and LinkedIn posts sent. The video was already public and
its Urdu subtitles were already there. Media hours are lifted until 2027-01-01 09:06 PKT (D-2026-0122).

## Outcome

- **Playlist:** YouTube answered 404 for a playlist it had just made. The code now waits until the playlist can be read.
- **End screen:** the template already holds "Best for viewer", so the script looked for a button that is not needed, and
  handed over with nothing saved. It now reads the form first.
- **Thumbnail test:** "Set test" only fills the form; the page's own Save starts the test. The first run was recorded as
  done although no test existed. The page was reloaded to confirm that, the ledger entry was marked failed with the
  reason, and the corrected step was run. "Done" now needs a reloaded page.
- **Poll:** the check also reloads the page now; the first picture was taken before the post showed.

## Handoff (for CEO and agents)

- **Shipped:** C06-1's publish day, except cards (it has none). The fixes are in this pull request; the last two Studio
  steps were run from this branch.
- **Respect:** D-2026-0122. The job `at` 46 runs `~/.config/mega-book/restore-media-hours.sh` on 2027-01-01 09:06 PKT.
- **Pending:** read the realtime view one to two hours after the steps, then analytics at 2, 7 and 28 days (`analytics.mjs`).
  The owner sends the share text to teacher groups.
- **Issues:** #1340 (topic page embed) stays open.
- **Known until 2027-01-01:** on this host one crew test ("an approved post waiting to publish is due only in media hours")
  fails because it reads the live override. All 419 pass with `MEGA_BOOK_MEDIA_LIMITS_FILE=/nonexistent`.
