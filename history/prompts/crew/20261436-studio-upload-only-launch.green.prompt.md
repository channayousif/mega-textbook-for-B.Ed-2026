---
id: 20261436
title: An upload-only Study Studio round waits for upload room; playlist creation moves into the door
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/studio-upload-only-launch
user: owner
command: none
labels: [board-direct]
links:
  spec: ops/crew/README.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/resources.mjs
  - scripts/media/youtube.mjs
  - scripts/media/playlists.mjs
  - tests/crew/resources.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (343 pass, 1 new; main was 1 failing)
  - npx vitest run tests/unit/media-playlists.test.mjs (5 pass)
---

## Prompt

Crew status

1. Fix,

## Response snapshot

`crew status` showed `efmp-302-u01-studio_media-r8` stuck.
- Its only work left was uploading six audio briefs, and `youtube.upload` was capped until 00:00 PKT.
- The lane check let a Study Studio job launch when either NotebookLM or uploads had room. So it
  launched twice (17:19 and 17:48 PKT), could only stop, and failed as PHR-only work.
- It was then set to avoid `claude_crew`, the only free worker.

**The fix:** `studioStep(progress)` reports 'upload' when no unblocked item is still being made
(before qa2-pass). `pickLane` passes it, and `laneChannels` then needs `youtube.upload` room for that
round. A round with something to make still launches on NotebookLM room.

Running every crew test also found `main` red: "the crew never publishes" failed on
`scripts/media/playlists.mjs` from #1177. It created playlists with `privacyStatus: 'public'`, and
the guard allows that only in the governed door `youtube.mjs`. Playlist creation is now
`youtube.mjs createPlaylist`, so the guard is unchanged and passes.

## Outcome

- ✅ Impact: Study Studio rounds stop launching into the upload cap, and main's crew tests are green
  again.
- 🧪 Tests: 343 crew tests pass (1 new), and 5 playlist tests pass.
- 📁 Files: resources.mjs, youtube.mjs, playlists.mjs, resources test.
- 🔁 Next prompts: the owner approves. After the merge, `crew retry efmp-302-u01-studio_media-r8`
  clears its avoid list. It then launches after 00:00 PKT with upload room.
- 🧠 Reflection: `test:crew` is not in CI. Run the whole crew suite before every crew or media PR,
  not only the new tests.

## Handoff (for CEO and agents)

- Shipped: the upload-only launch check, and playlist creation in the governed door.
- Decisions to respect:
  - Only `youtube.mjs` sets anything public.
  - Run `node --test tests/crew/*.test.mjs` before every crew or media PR.
- Pending: the owner approves this PR; then the r8 retry.
- Issues: none.
