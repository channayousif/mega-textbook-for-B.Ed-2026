---
id: 20261418
title: Gate ramp for confirmed rows 1-4 and CMY desk initials (D-2026-0109)
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-gate-ramp
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/decisions/log.md
  - specs/040-process-automation/gate-policy.md
  - specs/040-process-automation/tasks.md
  - specs/reviewers/human-reviewers.md
  - ops/OWNER-PROMPTS.md
  - scripts/crew/gate-ramp.mjs
  - scripts/crew/media.mjs
  - scripts/crew/crew.mjs
  - scripts/media/teaser-clips.mjs
  - tests/crew/gate-ramp.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (317 pass, 7 new)
  - node scripts/crew/crew.mjs plan --dry-run (plans cleanly; every gate at 0)
---

## Prompt

confirm 1-4, keep 5-6, desk certification initials should be CMY

Follow-up prompts in the same PR:

what do you mean by deputy, is it an assistant ai, or a human?

we already have a route on live site to apply for a reviewer. Once anyone applies for it we will add.

## Response snapshot

The owner confirmed rows 1-4 of the proposed gate policy and kept rows 5-6. The ruling is recorded
as D-2026-0109 and wired into the crew.

- **The numbers** (`scripts/crew/gate-ramp.mjs`):
  - cut points relax after 10 clean owner approvals, then 1 in 5 is audited;
  - Shorts selection after 10, then 1 in 4;
  - pack script after 20, then 1 in 3;
  - teaser script after 20, then 1 in 3.
- **Where decisions are logged.** `media.json` kept only the latest decision per pack, so there was
  no history to count from. Every owner decision now goes into an append-only `approvals.gateLog`,
  through `decidePack`, `approveScript` and `rejectMedia`; console decisions use the same path. The
  run starts at this ruling; nothing is back-filled.
- **What counts as clean:** the item was approved as first presented, and for Shorts every candidate
  was kept. Items the crew accepted are never evidence.
- **What resets the run:** a rejection, a rejected audit, or `crew gate-miss`. The run also restarts
  when the gate's basis changes, meaning the sha of its prompt, recipe, skill or script.
- **How items are drawn.** Once a gate is relaxed, `planMedia` draws each waiting item once, at
  random, and records the result.
  - An audit stays with the owner.
  - An accepted item is recorded as `auto (D-2026-0109)`, never as the owner's approval. The pack
    and teaser briefs say "the crew ACCEPTED", and the daily digest lists every accepted item.
- **The Veo credit guard.** `teaser-clips.mjs` used to spend credits only when the script was
  approved `by: 'owner'`. It now also takes `crew-auto`, but only when the crew's own `media.json`,
  outside the repository, records that auto-accept for the exact script sha.
- **Owner commands:** `crew gates` (each gate's run) and `crew gate-miss` (report a later mistake).
- **Deputy.** The owner asked whether a deputy is an AI or a person. It is a second qualified person;
  agent certification is ADR-0019's separate route. The owner pointed to the existing route on the live
  site: `/app/reviewer/apply`, where a candidate applies with evidence, and `/app/admin/reviewers`,
  where the owner decides. So no onboarding guide is written. `gate-policy.md` records the route and
  T017 is ticked.
- **CMY.** `human-reviewers.md` now lists the owner as CMY, the initials on 344 tracker rows. The 25
  earlier YM rows are the same person and are left as written: editing the trackers is not needed.

## Outcome

- ✅ Impact: the four confirmed media gates stop needing the owner item by item once the owner's approvals prove them, while public steps stay with the owner.
- 🧪 Tests: 317 crew tests pass (7 new); a dry-run plan against live state is clean, and every gate starts at 0.
- 📁 Files: the decision log, gate policy, reviewer list, owner prompt sheet, gate-ramp module, media and crew wiring, the teaser credit guard, and the test.
- 🔁 Next prompts: calibration T015-T016; drift check T018; stale checkout warning T019.
- 🧠 Reflection: the real work was evidence, not switches. A ramp needs a history of decisions, and the crew kept only the last one.

## Handoff (for CEO and agents)

- Shipped: D-2026-0109, the gate ramp for rows 1-4, `crew gates`, `crew gate-miss`, and the CMY initials.
- Decisions to respect:
  - An auto-accepted item is always recorded as the crew's under D-2026-0109, never as the owner's.
  - Rows 5-6 (making a video public, social posts) stay with the owner.
  - Never back-fill or edit `gateLog`; use `crew gate-miss` to report a mistake.
- Pending: the owner approves this PR. A deputy is added when someone applies at `/app/reviewer/apply` and passes the blind comparison.
- Issues: closes #1103 (T017). T020 is added already ticked.
