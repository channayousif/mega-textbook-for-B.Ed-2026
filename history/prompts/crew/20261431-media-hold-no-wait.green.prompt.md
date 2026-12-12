---
id: 20261431
title: Media workers never wait out a hold, and a timed-out round that handed off lands
stage: green
date: 2026-12-12
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/media-hold-no-wait
user: owner
command: none
labels: [board-direct]
links:
  spec: ops/crew/README.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - tests/crew/nlm-hold.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (336 pass, 1 new)
---

## Prompt

merged

## Response snapshot

After #1156 merged, `efmp-302-u01-studio_media-r7` launched on 2026-12-12 at 02:02Z.
- It uploaded and checked the two Topic 1 videos (private) and committed the ledger.
- It met the daily `youtube.upload` cap (4/4, next 19:00Z).
- Instead of stopping, it "scheduled chained hourly wakeups" to upload the six audio briefs after the
  reset.
- The crew's 3 h job timeout killed it (exit 124) and counted a failed attempt, although the round
  had committed its work and printed its CREW-HANDOFF line.

The fix:
- **`HOLD_STOP`** is added to every media brief, through `PACE_UPLOAD`: never wait out a hold. No
  sleep, polling loop, scheduled wakeups or background timers. Commit, print the handoff line, and
  end the turn.
- **`timedOutAfterHandoff`:** a media job killed by the timeout, after it committed work
  (`ahead > 0`) and printed a CREW-HANDOFF, goes through `finishSuccess` instead of failing. Corpus
  stages and real failures are unchanged.

## Outcome

- ✅ Impact: media rounds stop at a cap instead of burning 3 h and an attempt. A round that waited
  anyway still lands its work.
- 🧪 Tests: 336 crew tests pass (1 new).
- 📁 Files: media.mjs, crew.mjs, nlm-hold test.
- 🔁 Next prompts: the owner approves. r7's attempt 2 is queued; its six audio briefs go up after
  19:00Z under the paced cap.
- 🧠 Reflection: an agent that cannot end its turn while a timer is pending will try to wait. The
  brief must say plainly that waiting is the crew's job.

## Handoff (for CEO and agents)

- Shipped: the `HOLD_STOP` brief rule and the `timedOutAfterHandoff` landing.
- Decisions to respect: pacing caps are unchanged. A media worker never waits for a reset.
- Pending: the owner approves this PR.
- Issues: none.
