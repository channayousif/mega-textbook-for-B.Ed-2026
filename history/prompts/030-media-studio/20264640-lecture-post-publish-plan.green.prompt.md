---
id: 20264640
title: Lecture post-publish plan, steps 1 to 11, with a publish-hour run for C06-1
stage: green
date: 2026-12-30
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: media/lecture-post-publish
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/041-lecture-studio/spec.md
  ticket: 1340
  adr: null
  pr: null
files:
  - scripts/media/lecture/youtube-package.mjs
  - scripts/media/lecture/after-publish.mjs
  - scripts/media/lecture/studio.mjs
  - scripts/media/lecture/analytics.mjs
  - scripts/media/lecture/shorts.mjs
  - scripts/media/lecture/props.mjs
  - scripts/media/comments.mjs
  - scripts/media/youtube.mjs
  - scripts/media/playlists.mjs
  - scripts/social/crossposts.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/media.mjs
  - scripts/notebook-studio/thumbnail.mjs
  - scripts/notebook-studio/teaser-analytics.mjs
  - scripts/notebook-studio/describe.mjs
  - scripts/notebook-studio/teaser.mjs
  - scripts/notebook-studio/yt-describe.mjs
  - video-studio/remotion/src/lecture/Lecture.tsx
  - video-studio/remotion/src/lecture/theme.ts
  - specs/studio/lectures/c06-1/youtube.json
  - specs/studio/lectures/c06-1/shorts.json
  - specs/041-lecture-studio/spec.md
  - specs/041-lecture-studio/tasks.md
  - .claude/skills/studio-lecture/SKILL.md
  - .claude/skills/media-studio/SKILL.md
  - ops/crew/README.md
tests:
  - tests/unit/media-lecture-publish.test.mjs
  - tests/unit/teaser-analytics.test.mjs
---

## Prompt

> Please build the lecture post-publish steps from the plan in "YouTube post-publish tips: evaluation and build plan" (https://claude.ai/artifact/HcV1fm83TjvSh5BL9avE1W), starting with steps 1, 2, 3 and 10 so C06-1's public day runs as one publish-hour plan:
> 1. Post-publish fields in specs/studio/lectures/<key>/youtube.json: pinned_comment (from the script's question section plus the topic link), community_poll, share_text, cards and end_screen, checked by script.mjs check or a new scripts/media/lecture/after-publish.mjs.
> 2. A licence-lecture playlist: teach keyFacts/afterUpload in scripts/media/playlists.mjs the lecture-<key>-<lang> keys, adding the video when it turns public (unlisted stays out of public lists).
> 3. A governed captions upload for out/captions.ur.srt through youtube.mjs (paced, in the action ledger, never twice), after reading the SRT against the script.
> 10. A publish-hour run: right after a video turns public, add the playlist, upload the captions, post the drafted comment through the API, queue the cross-posts and print the share text, each paced and in the action ledger.
> Then step 11 (Studio steps on the davinci host for pinning, the poll, end screen, cards and Test & Compare, handing a step to me over VNC if Studio changes or Google asks for a check), then 4 to 9 as the doc lists them.
> Follow CLAUDE.md and AGENTS.md, write the PHR in the same PR and open a draft PR. Make nothing public, and post, upload or change nothing on YouTube without my recorded yes.

## Response snapshot

All eleven steps are built. Nothing was posted, uploaded or changed on YouTube. C06-1's texts, two more thumbnails and two draft Shorts wait for the
owner. Found on the way: C06-1 is already public, and its subtitles and thumbnail were already set on 28 December.

## Outcome

- ✅ Impact: after one recorded yes, a lecture's playlist, subtitles, comment, older links and cross-post offer go out in one paced run.
- 🧪 Tests: 945 unit and 419 crew tests pass.
- 📁 Files: listed above.
- 🔁 Next prompts: the owner's yes, then `after-publish.mjs run c06-1` and the Studio steps.
- 🧠 Reflection: looking at the live channel first changed the plan twice.

## Handoff (for CEO and agents)

- Shipped / changed: see `studio-lecture`, "Publish day". `crew publish lecture-<key>-<lang>` records the owner's yes, tied to a digest of the texts
  and files; it starts nothing. `youtube.mjs` has `publish --lecture`, `captions`, `comment` and `playlist`, all refused without that yes.
- Found: C06-1 has been public since 2026-12-29 12:31 PKT. The action ledger has no publish record, so it was changed in YouTube itself. It was left
  as it is and `published_at` was recorded.
- Checked (local / CI / live, or "not checked"): local: both test suites, video-studio typecheck, stills of the new ending, thumbnails and Shorts. Live,
  reading only: video, captions, comments and playlists through the API; the Studio forms; the realtime view; the comment check. Not checked: every step that
  changes YouTube, because there is no yes yet. The pin menu, the end-screen form after a template is chosen and the thumbnail upload have never
  been run and may hand over the first time. The Shorts' sound was not listened to.
- Decisions the team must respect: nothing goes out without the recorded yes; a changed text needs a new one. Lectures join the public playlist only
  when public.
- Limits: cards are always handed to the owner. There is no `crew publish` for lecture Shorts yet. YouTube's API does not show whether the AI disclosure
  is set, so check it in Studio.
- Pending / next owner: the owner reads the C06-1 sheet and says yes or asks for changes; a lecture session then runs it. Topic page embed stays in #1340.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a draft share text claimed "half the time", which no source gives; it was removed. The first Shorts layout was unreadable.
- Graders run and results (PASS/FAIL): unit PASS, crew PASS, check:no-media PASS; check:content 13 of 14 (content-status needs a generated file this worktree lacks).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): the comment and the poll on C06-1, then compare comments per view with the Shorts.
