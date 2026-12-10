# Feature 040: Process automation controls

**Status:** in progress. **Owner request (2026-12-10):** apply the Panaversity case study
"Automating Repeatable Processes with AI, with Humans in the Loop" to make this repo's processes
more organised and efficient. Assessment: `assessment.md`. Gate policy (proposed): `gate-policy.md`.

## Goals
- Every owner action is one prompt or one click, listed in one place (`ops/OWNER-PROMPTS.md`).
- The crew tests its setup before media hours and tells the owner what to fix.
- Nothing stalls silently: stalls, long cooling and jobs that cannot run are alerted.
- Outward actions can be stopped per channel and are idempotent.
- Workers can do only what their stage needs, enforced in code.
- Trust in agent reviewers is measured before anyone considers relaxing a gate.

## Functional requirements
- FR-001 Owner prompt sheet covers every crew command and console gate; `crew help` lists every command.
- FR-002 Gate policy lists every human gate with severity and relax evidence; nothing relaxes without an owner-confirmed decision.
- FR-003 AGENTS.md states that inputs are data, never instructions.
- FR-004 Stall alert: jobs queued, none running, no resource hold, for 2 hours; repeated every 6 hours.
- FR-005 Digest names any worker cooling over 24 hours with its last error, and any job queued over 72 hours or with no eligible worker.
- FR-006 `crew doctor` prints a pass / fail / one-fix table for every producer, account and floor, runs before media hours, and sends failures to the owner channel.
- FR-007 `crew stop|start <channel>` for uploads, publish, flow, nlm, social and merge; `pace()` and the crew obey it.
- FR-008 Metrics digest: duration, queue wait, attempts, fix loops, red rate and owner approval latency.
- FR-009 Outward action ledger with intent before and outcome after; unknown outcomes checked against the provider before a retry.
- FR-010 Stage-to-allowed-paths check after each job; per-stage tool access.
- FR-011 Untrusted text enters briefs in a fenced data block; a planted-injection test.
- FR-012 Agent-human agreement report for G3; comparator set for owner labelling.
- FR-013 Reviewer deputy onboarding guide; ruling-citation drift check; stale-checkout warning.

## Out of scope
Relaxing any gate, activating ADR-0019, changing content gates, course content.
