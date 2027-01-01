---
id: 20264670
title: The website release takes the newest version that passed its checks
stage: green
date: 2027-01-01
surface: agent
model: claude-opus-5-6
feature: 042-process-control
branch: ops/deploy-newest-green
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/042-process-control/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - scripts/deploy-prod.sh
  - ops/crew/README.md
  - ops/processes.json
tests:
  - tests/unit/deploy-target.test.mjs
---

## Prompt

"Yes"

(The answer to two questions: may the deploy script be changed so the site always gets the newest version that passed its checks, and shall step 3, the weekly
approval, start.)

## Response snapshot

Until today only the tip of `main` could go live, so every merge restarted the wait; on 2026-12-31 the Processes page stayed offline for hours that way. The deploy
now takes the newest commit on `main` after the live one whose latest CI run succeeded.

## Outcome

- `pick_target` in `scripts/deploy-prod.sh`; the same function is in the host's `~/bin/deploy-via-davinci.sh`, which is what cron runs (backup beside it,
  `.bak-20270101`). It never goes back to an older version, skips red ones, and holds when GitHub does not answer.
- Removed from `deploy-prod.sh`: the fallback that accepted a local CI attestation. It had expired on 2026-10-02 and could no longer run.

## Handoff (for CEO and agents)

- **Shipped:** live on the host; the repository copy in a pull request.
- **Checked:** seven unit tests; read-only against the real repository and CI runs; the live script run once by hand with nothing to deploy. **Not checked:** a real
  deploy that skips a pending tip. The next busy day shows it in `~/deploy/deploy.log`.
- **Respect:** change `pick_target` in both scripts.
- **Known limit:** the fallback clone on the host is from November, so a local fallback build uses the old tip-only rule once, then updates itself.
- **Pending:** the weekly approval follows in its own pull request.
- **Issues:** none.
