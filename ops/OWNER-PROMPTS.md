# Owner prompts: everything the owner says or clicks

One sheet for the owner's role (Feature 040, "one prompt per role"). The detail of each step lives in
the crew code and the skills, so a change reaches everyone without changing what the owner types.
Commands work in Discord or WhatsApp from the owner's own ID, or in a Claude Code session as plain
words ("crew status"). A leading `/` is accepted. Every gate below is also a button on a console page.

## Every day

| I want to | Say | Or click |
|---|---|---|
| See what the crew is doing | `crew status` | `/app/admin/overview` |
| See everything waiting on me | `crew status` (section "Needs the owner") | `/app/admin/decisions` |
| See every scheduled job: last run, next run, what failed | | `/app/admin/processes` |
| See how the crew performs (wait, run time, retries, CI red, my answer time) | `crew metrics` or `crew metrics 30` (a summary line is in the daily digest) | none |
| Check the setup before media hours (disk, tunnels, logins, tokens) | `crew doctor` (also sent at 14:45 PKT when something fails) | none |
| Answer a crew question | `C-007 <option> [note]` | `/app/admin/decisions` |
| Approve a PR the crew or a session opened | approve it from the reviewer account, then say `approved <PR>, merge on green` | GitHub |
| Leave a direction for the crew | `crew note <direction>` | |

## Content packs (Feature 038)

| Gate | Approve | Reject with a note | Console |
|---|---|---|---|
| Script | `crew approve-pack <course> <unit> <topic> script` | `crew reject-pack <course> <unit> <topic> script <note>` | `/app/admin/content-packs` (top list "Waiting for your decision") |
| Cut points | `... cuts` | `... cuts <note>` | same |
| Shorts | `... shorts [ids]` | `... shorts <note>` | same |

Switch: `crew packs on|off|status`.

**Sampled gates (D-2026-0109).** Cut points, Shorts selection, pack scripts and teaser scripts relax
after a clean run of your approvals (10, 10, 20 and 20 in a row): then the crew accepts most items and
sends you 1 in 5, 1 in 4, 1 in 3 and 1 in 3 as audits. Making a video public and social posts always
come to you.

| I want to | Say |
|---|---|
| See each gate's clean run and whether it is sampled | `crew gates` |
| Report a mistake found after an item passed (resets that gate) | `crew gate-miss pack.cuts\|pack.shorts\|pack.script\|teaser.script <key> <what was wrong>` |

## Study Studio and teasers (Features 029, 030)

| I want to | Say |
|---|---|
| Approve a teaser script (binds to the file as it is now) | `crew approve-script <key>` |
| Send a script or private Short back | `crew reject <key> <note>` |
| Make a watched private Short public | `crew publish <key>` |
| Make a unit's watched Study Studio items public | `crew approve-studio <course> <unit> [except <key>...]` |
| Send a unit's items back | `crew reject-studio <course> <unit>` |
| Switch lanes on or off | `crew media on|off|status`, `crew studio on|off|status` |

Publishing is paced one video at a time (D-2026-0108), so a unit goes public over several hours.

## Social posts (Feature 031)

`crew social on|off|status`, `crew post <post id>`, `crew reject-post <post id> <note>`.

## Reviews and sign-off (ADR-0019, ADR-0032)

| I want to | Where |
|---|---|
| Sign G3 for a unit | `/app/admin/g3-signoff` (the desk), then merge the sync PR the crew opens |
| See review queues and decisions | `/app/admin/review-queue`, `/app/admin/review-decisions`, `/app/admin/reviewers` |

## Steering the crew

| I want to | Say |
|---|---|
| Pause new jobs (running jobs finish; auto-merge and new social runs also wait) | `crew pause`, then `crew resume` |
| Stop one outward channel at once (kill switch) | `crew stop uploads`, `publish`, `flow`, `nlm`, `social`, `merge` or `all`; `crew start <same>` lifts it; `crew stop` lists what is stopped |
| Put a course first | `crew prioritise <COURSE>` |
| Stop or retry one job | `crew stop <job>`, `crew retry <job>` |
| Weekly maintenance | `crew maintenance now|skip|status` |
| Failure intelligence | `crew intel now|status` |
| Figure refresh, flashcards, slides lanes | `crew refresh on|off|status`, `crew flashcards on|off|status`, `crew slides on|off|status` |
| The full list | `crew help` |

## Rules that never change by prompt

- Only the owner approves a script, cut points, Shorts, publishing, a G3 sign-off or a merge.
- A PR merges only after the reviewer account approves and the owner says "merge on green".
- Media hours (15:00-09:00 PKT) and pacing exist to keep the accounts from being flagged as a bot
  (D-2026-0101, D-2026-0108). Ask for a change in the limits file; never ask an agent to bypass them.
