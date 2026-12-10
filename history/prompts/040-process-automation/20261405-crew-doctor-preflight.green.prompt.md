---
id: 20261405
title: crew doctor preflight before media hours
stage: green
date: 2026-12-10
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-crew-doctor
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1093"
  adr: null
  pr: null
files:
  - scripts/crew/doctor.mjs
  - scripts/crew/crew.mjs
  - scripts/crew/tick.sh
  - tests/crew/doctor.test.mjs
  - ops/OWNER-PROMPTS.md
  - specs/040-process-automation/tasks.md
tests:
  - node --test tests/crew/*.test.mjs (283 pass, 4 new)
  - node scripts/crew/doctor.mjs on the live host (all pass, 1 warning)
  - crew.mjs cmd "crew doctor" --dry-run
---

## Prompt

merged

(The owner merged #1088, #1090, #1106 and #1107. Phase 1 of the approved Feature 040 plan continues with task T007.)

## Response snapshot

Checked the merge reached the live crew: the 17:00 PKT tick merged main into `~/crew-system`, so
the false-quota fix, publish pacing and idle alerts run from then on.

T007, the case study's "setup test": new `scripts/crew/doctor.mjs`, one pass/warn/fail table, each
row with one fix. It checks:
- disk against the 8 GB launch floor, and memory against 3 GB;
- `gh` sign-in, and that the worker CLIs (claude-crew, codex, qwen) are on PATH;
- the gflow tunnel (18800/18801), and the Gemini CDP ports 18802/18803;
- the last nlm-health result per profile (stale after 26 h);
- a YouTube token refresh, and that openclaw is installed;
- workers cooling more than 24 h.

The rules are pure (`evaluate`), and the probes are read-only. tick.sh runs it once a PKT day from
14:45 (`--if-due`, state in `doctor.json`) and sends only the failures to the owner. `crew doctor`
answers the table on demand without waiting for the tick lock. HELP and `ops/OWNER-PROMPTS.md` list
it. T005 and T006 (shipped in #1107) are ticked too.

Live run: everything passes; one warning names codex (parked until 12-18) and qwen (until 12-30).

## Outcome

- ✅ Impact: a broken tunnel, login, token or disk shows up 15 minutes before media hours instead of as an idle lane.
- 🧪 Tests: 283 crew tests pass (4 new).
- 📁 Files: doctor.mjs, crew.mjs (command and HELP), tick.sh, doctor test, owner prompt sheet, tasks.md.
- 🔁 Next prompts: per-channel stops (#1094), metrics (#1095).
- 🧠 Reflection: crew tests run under `node --test`, not vitest; `npm run test:crew` is the entry point.

## Handoff (for CEO and agents)

- Shipped: `crew doctor`, run daily at 14:45 PKT and on demand.
- Decisions to respect: the doctor only reads (the YouTube check refreshes the access token, the
  same thing `yt-describe` does); it never fixes or restarts anything itself.
- Pending: the owner approves this PR; T008 and T009 follow in their own PRs.
- Issues: closes #1093 on merge.
