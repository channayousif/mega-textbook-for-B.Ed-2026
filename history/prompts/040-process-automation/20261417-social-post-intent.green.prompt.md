---
id: 20261417
title: Social posts record intent per platform
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-social-intent
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1097"
  adr: null
  pr: null
files:
  - scripts/social/publish.mjs
  - scripts/social/updates.mjs
  - scripts/crew/social.mjs
  - tests/crew/social-intent.test.mjs
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (310 pass, 4 new)
  - scripts/heavy.sh npx vitest run tests/unit/social-updates.test.mjs (16 pass)
---

## Prompt

yes, fix the test and start phase 2

## Response snapshot

T011 brings social posts onto the outward action ledger from #1120 (`scripts/media/actions.mjs`).
Each platform post now has a durable ID, `social.post:<post id>:<platform>`. `publishPost` writes
the intent before it calls Facebook, Instagram or LinkedIn, and handles each outcome as follows:
- **Posted:** the outcome is recorded as done. A rerun reuses it and never posts again, even if the
  post ledger lost the platform's state.
- **Certainly refused:** this covers a pace hold, a 4xx answer, or a setup error raised before any
  request. The intent is abandoned, and the next run may post.
- **Anything else** (a network drop, a 5xx or a timeout): the post may be live, so the outcome
  stays `unknown`. Later runs hold that platform and say how to settle it.

`node scripts/social/updates.mjs resolve <id> <platform> <post-id|none>` settles an unknown
platform after someone has looked at it. `crew doctor` already lists unresolved actions. The crew's
publish brief now tells the worker to print a SOCIAL-HOLD line for an unknown platform and never
post it again.

The caption and alt text are now built before the intent is written. A bad draft therefore fails
cleanly instead of leaving an unknown action behind. The first test run caught this.

The task list also ticks T013, which merged in #1122; its tick had been left out of that PR to
avoid a tasks.md conflict.

## Outcome

- ✅ Impact: a crash or network drop in the middle of a social post can no longer lead to a second public post.
- 🧪 Tests: 310 crew tests pass (4 new); the social-updates unit test passes (16).
- 📁 Files: publish.mjs, updates.mjs (resolve command), social.mjs (brief), new test, tasks.md.
- 🔁 Next prompts: Phase 3 (#1101-#1105) once the owner decides the gate-policy rows, a deputy reviewer and the CMY/YM initials.
- 🧠 Reflection: the hard part is deciding which errors prove nothing was sent. Only answers that certainly mean "refused" free the platform; everything else is held for a person to check.

## Handoff (for CEO and agents)

- Shipped: per-platform intents for social posts and a `resolve` command.
- Decisions to respect: a platform in `unknown` is never posted again until someone checks it and runs `resolve`. Any new outward social call goes through `actions.begin` first.
- Pending: the owner approves this PR. Phase 2 of Feature 040 is complete when it merges.
- Issues: closes #1097. #1099 is already closed.
