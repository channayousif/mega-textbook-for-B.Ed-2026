---
id: 20261354
title: crew agy eligibility failures cool the worker
stage: general
date: 2026-12-04
surface: agent
model: claude-opus-5-5
feature: none
branch: fix/crew-agy-eligibility-cooling
user: owner
command: none
labels: ["board-direct", "crew", "ops"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - scripts/crew/workers.mjs
 - tests/crew/workers.test.mjs
 - history/prompts/general/20261354-crew-agy-eligibility-cooling.general.prompt.md
tests:
 - node --test tests/crew/workers.test.mjs (7 pass)
---

## Prompt

check the crew is failing

## Response snapshot

Two faults stopped the crew on 2026-12-04:

1. Disk: 6.8 GB free against the 8 GB launch floor, so launches were held from 04:00Z.
   I pruned the uv cache (9.1 GiB) and the npm cache, plus go-build. That left 9.3 GB free.
2. Antigravity: both Google accounts now fail with "Eligibility check failed: Your current account
   is not eligible for Antigravity. Verify your account to continue." The headless sign-in prompt
   then times out. PROVIDER_RE did not match either message, so each failure counted as bad work.
   14 jobs spent all three attempts and went gate_red, while health.json still showed the agy
   workers as ok.

Ops actions (host state, not in git):
- The workers agy, agy2, agy_claude and agy2_claude are held down in health.json until the owner
  re-verifies the accounts.
- 10 jobs were requeued with their attempts refunded: three maint reviews, two social publishes and
  five repair_en jobs.
- Four pr_review jobs stay red, because they review PRs #960, #963, #966 and #968, which are
  already merged.

Code change: PROVIDER_RE now also matches "eligibility check failed", "not eligible for antigravity"
and "authentication (failed or) timed out". reapOne then cools the worker and refunds the attempt,
as it already does for quota failures. Tests for both messages were added.

## Outcome

- Impact: an account that loses eligibility or sign-in now cools its worker and no longer turns jobs red.
- Tests: tests/crew/workers.test.mjs passes (7 tests).
- Files: scripts/crew/workers.mjs, tests/crew/workers.test.mjs.
- Next prompts: the owner re-verifies both Antigravity accounts in a browser, then runs `crew health <w> ok` for each agy worker.
- Reflection: auth-shaped refusals keep appearing in new wordings. Classifying them by exit pattern, not by text, would be more robust.

## Handoff (for CEO and agents)

- Shipped: PROVIDER_RE covers Antigravity eligibility and sign-in timeouts.
- Decisions to respect:
  - The claude worker stays held by the owner.
  - The agy workers stay held until the owner re-verifies both Google accounts.
- Pending:
  - The owner verifies the Antigravity accounts.
  - The owner decides whether the queued and red reviews of merged PRs #960-#968 are retired.
- Available workers until then: claude_crew and opencode. Codex is out until Dec 18 and qwen until Dec 30.
- Issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: an auth failure was counted as a work failure; health showed ok while every run failed.
- Graders run and results (PASS/FAIL): node --test tests/crew/workers.test.mjs PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): mark a worker down after N consecutive provider refusals.
