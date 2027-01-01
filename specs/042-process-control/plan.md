# Plan: process control

| Step | What | Where |
|---|---|---|
| 1 | The list, states and page | `ops/processes.json`, `scripts/crew/processes.mjs`, migration 0066, `src/lib/processes.ts`, `src/pages/app/admin/processes.tsx`; pushed by `scripts/crew/decisions-sync.mjs` |
| 2 | One waiting list, the 09:00 message, sign-in dates | `scripts/crew/owner-queue.mjs`, `crew.mjs` (`digest`), `doctor.mjs` |
| 3 | One weekly approval | `weekly.mjs`, `owner-queue.mjs`, `decisions-sync.mjs`, the Decisions page, `gate-policy.md` (Feature 040), a decision in the log |
| 4 | Reports and group posts on schedule | due checks in `tick.sh` |
| 5 | Failed work picked up | the Shorts assembler; one daily crew job |

One PR per step. `processes.mjs` only reads. A fault in it is reported and never holds up a decision.

To add a process: add a line to `ops/processes.json`. `read` takes the newest of its records: `json` (a date in a file), `log` (good and bad lines), `jobs`
(crew stages), `actions` (the outward action ledger), `newest` (a folder), `doctor` (a row of the daily check), `expiry` (a sign-in), `flags`, `blocked`.
