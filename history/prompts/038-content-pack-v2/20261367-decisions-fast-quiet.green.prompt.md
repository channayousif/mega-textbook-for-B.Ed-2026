---
id: 20261367
title: decisions-fast stops reporting false failures
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: fix/decisions-fast-quiet
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040
  pr: null
files:
  - scripts/crew/decisions-fast.sh
tests:
  - bash -n; live run on the crew host prints nothing and exits 0 when no decision is queued
---

## Prompt

keep them public, approved 1083, merge on green

## Response snapshot

#1083 merged on green with the reviewer account's approval. The lead then retried
`efmp-301-u04-pack_make-t01` and installed the decisions-fast cron line. A live run printed
"decisions-fast failed" although the sync succeeded. On a quiet run the output filter matches nothing,
grep exits 1, and pipefail turns that into a failure, so cron.log would get a false alarm every 3
minutes. The script now captures the sync's output, judges success by the sync's own exit status, and
filters the output with `|| true`. The owner keeps the old GENG-300 Unit 1 Study Studio videos public
until the packs replace them.

## Outcome

- ✅ Impact: cron.log shows decisions-fast only when it applies something or really fails.
- 🧪 Tests: syntax check; live quiet run exits 0 with no output.
- 📁 Files: scripts/crew/decisions-fast.sh.
- 🔁 Next prompts: none.
- 🧠 Reflection: with pipefail, a filter that may match nothing needs `|| true`.

## Handoff (for CEO and agents)

- Shipped: quiet decisions-fast.sh.
- Decisions to respect: the owner keeps the old GENG-300 Unit 1 Study Studio videos public (2026-12-10).
- Pending: none.
- Issues: none.
