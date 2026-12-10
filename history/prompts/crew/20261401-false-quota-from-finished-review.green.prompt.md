---
id: 20261401
title: A finished run's own text no longer counts as a limit
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: crew
branch: fix/crew-false-quota
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/crew/workers.mjs
  - scripts/crew/crew.mjs
  - tests/crew/workers.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (274 pass)
---

## Prompt

yes, do the fix PR, the media hours were set for a purpose that uploading bulk videos would flag us as bot, also generating flow without sufficient time gap would also do that. so update the media creation and upload rules accordingly.

(This PR is the first half, the crew fix. The media rules are a separate PR. Earlier prompt in the
same session: "crew status".)

## Response snapshot

Crew status at 11:20 PKT: nothing had run since 02:47, with 19 jobs queued. The `claude` worker
had passed PR #1050 in `maint-2026-w49-m4-review1`. #1050 is about parsing reset times, and the
review quoted lines such as "resets Dec 8, 8am (Etc/GMT-5)". `reapOne` tests the last 1,500
characters of every finished log against `QUOTA_RE`. A review commits nothing (`ahead` is 0), so
the quote counted as a limit. `cool` then parsed the quoted date, capped at a week, and set
claude cooling until 2026-12-16 22:00Z. It also requeued the review, so the verdict was lost.
Every queued review needs a family other than the author's (claude_crew), and codex and qwen are
cooling, so the whole queue stopped.

Actions:
- Ops: restored `claude` in `~/.crew/mega-book/health.json` (state ok, under tick.lock, backup
  kept). The owner had released the worker at 00:49 PKT, and this was a false trip. A dry run
  then launched `guhq-301-u02-review_en-r1` on claude.
- Code: new pure `limitHit(end, code, ahead)` in `workers.mjs`. A run that exited 0 and printed its
  own `CREW-SUMMARY:` or `CREW-VERDICT:` line finished its work, so it is never a quota or provider
  failure. `reapOne` uses it. Tests cover the 2026-12-10 review text, a real limit message, a
  failing exit with a summary, and a provider refusal.

## Outcome

- ✅ Impact: a review or report that discusses quotas no longer parks a worker for a week, and its verdict is kept.
- 🧪 Tests: 274 crew node:test cases pass.
- 📁 Files: workers.mjs (limitHit), crew.mjs (reapOne uses it), workers test.
- 🔁 Next prompts: media pacing PR (publish and Flow gaps); the lost M4 review re-runs on its own.
- 🧠 Reflection: a scanner over free text must first ask whether the run said it finished.

## Handoff (for CEO and agents)

- Shipped: `limitHit` in the crew's reap step.
- Decisions to respect: the owner released `claude` on 2026-12-10 00:49 PKT; the lead restored it at 11:20 PKT after the false trip. Do not park it for a review's wording.
- Pending: `maint-2026-w49-m4-review1` re-runs (queued). Nothing for the owner beyond approving this PR.
- Issues: none.
