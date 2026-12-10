# Process automation assessment (Feature 040)

Date: 2026-12-10. Method: "Automating Repeatable Processes with AI, with Humans in the Loop"
(Panaversity Agent Factory case study for Forward Deployed Engineers, 2026-12-10): its twelve
principles, the six-level Process Automation Ladder, its controls, and its KSoR / SSoR / DSoR map.
Evidence comes from read-only audits of the live crew (`~/crew-system`, `~/.crew/mega-book`) and
`origin/main` on 2026-12-10.

## Where each process stands on the ladder

Levels: 0 manual expert, 1 documented, 2 AI-assisted steps, 3 one prompt per role with human gates,
4 connected (connectors in and out, behind approvals), 5 autonomous with audits.

| Process | Level | Why | Next step up |
|---|---|---|---|
| Course intake (G0/G1) | 4 | Evaluator agent decides what the guide settles; escalations go to the owner | Calibrate the evaluator against past owner rulings |
| Unit drafting and G2 gates | 4-5 | Crew authors; content gates decide; no human step | Measure rework (fix loops, red PRs) |
| G3/G5 review | 3 | Agent review is advisory; a human signs every unit; no trust ramp is active | Measure agent-human agreement (Phase 3), then the owner decides on ADR-0019 activation |
| Content packs | 3-4 | Console approvals, Gemini and NotebookLM connectors, sha-bound gates | Gate relaxation for low-severity gates (cut points) once evidence exists |
| Study Studio and teasers | 4 | NotebookLM, Flow and YouTube connectors; owner watches each item | Idempotent uploads and publish through one governed door (Phase 2) |
| Social posts | 4 | Connectors; owner approves each post | Same as above |
| Deploy | 5 | CI-gated cron deploy from main | None needed |
| Crew operations | 3 | One command per action; but no preflight, stall alerts or metrics | Phase 1 controls |

## The twelve principles

| # | Principle | Status | Evidence | Action |
|---|---|---|---|---|
| 1 | The repo is the source of truth | met | Specs, ADRs, decision log, PHRs; but `OWNER-NOTES.md` holds rulings outside git | Promote rulings from OWNER-NOTES to the log |
| 2 | Separate procedure, judgement data, record | partial | Skills / decision log / ledgers exist, but rulings are copied into skills and drift (studio-teaser still says "30 seconds" after D-2026-0107) | Ruling-citation check (Phase 3) |
| 3 | Privacy line by reader | met | Answer keys backend-only; `.env.local` never committed; owner email kept private | None |
| 4 | One prompt per role | partial | Commands existed, but `HELP` and the README were incomplete and the console was undocumented | `ops/OWNER-PROMPTS.md` (this PR) |
| 5 | Test the setup before the work | gap | Checks are scattered (`nlm-health.mjs`, gflow port probe, memory and disk floors); failures surface mid-job (Gemini profile 2 not on Pro, missing `node_modules`, stale worktrees) | `crew doctor` (Phase 1) |
| 6 | The AI checks itself first | met | Review jobs, QG1-QG3, pack QA, content gates | None |
| 7 | A gate at every judgement and irreversible step | met | Script, cuts, Shorts, publish, G3, merge all gated | `gate-policy.md` writes them in one place |
| 8 | Calibrate before you trust | gap | No measured agreement for any agent reviewer, though 344 desk certifications sit beside agent reports; no G3 comparator case; `tests/review/behavior-fixture/en.md` unused | `review-calibration.mjs` (Phase 3) |
| 9 | Ramp trust, then sample | gap | ADR-0019's ramp is written but never activated; no other gate has a relax rule; 58 units await G3 with one human signer | `gate-policy.md` (proposed) |
| 10 | Coordinate through the record | met | `board.json` under `tick.lock`; Supabase `owner_decisions` is an atomic store | None |
| 11 | Least privilege; a refusal becomes a human step | partial | Push guard and reviewer-only approval are enforced; but every worker runs with permissions skipped, every stage has the YouTube, Flow and NotebookLM tools, and allowed paths are prose only | Path envelope and per-stage tools (Phase 2) |
| 12 | Treat inputs as data | partial | Written in 3 files only; PR bodies and owner notes reach models verbatim; no planted-injection test | AGENTS.md rule (this PR); fenced briefs and a test (Phase 2) |

## Built-in controls

| Control | Status | Gap |
|---|---|---|
| Idempotency, durable action IDs | partial | Flow records intent first and recovers; YouTube upload, NotebookLM `studio_create` and social posts can repeat after a crash |
| Audit trail | met | Job history, PHRs, decision log, `via` on approvals |
| Kill switch | partial | `crew pause` stops launches only; no stop for uploads, publish, Flow, NotebookLM, social or auto-merge |
| Drift and stall alerts | gap | No alert when jobs are queued and nothing runs (8.5 hours on 2026-12-10), when a worker cools for days, or when a job waits for weeks (two since 11-28 and 12-02) |
| Metrics | gap | No duration, queue wait, owner approval latency, fix loops or red rate |

## The book's architecture, mapped

| Layer | Here |
|---|---|
| KSoR (knows) | `AGENTS.md`, constitution, style guide, `terminology.csv`, skills, `specs/decisions/log.md`, ADRs |
| SSoR (tracks) | `~/.crew/mega-book/board.json`, media ledgers, course trackers, Supabase `owner_decisions` and `content_packs` |
| DSoR (acts) | YouTube, Flow, NotebookLM, Gemini, social, GitHub merge, deploy; the door today is `scripts/media/pacing.mjs` plus owner gates, but agents call the YouTube tool directly |
| Channels | Discord and WhatsApp through openclaw, the admin console |
| Runtime | crew workers (`claude`, `claude_crew`, `codex`, `qwen`), Claude Code sessions |

## Exceptions

| Exception | Noticed by | Handled by | What happens today | Target |
|---|---|---|---|---|
| A job waits forever (no eligible worker after `avoid`) | nobody | nobody | stays queued | Flagged on the board and in the digest (Phase 1) |
| Nothing runs while jobs are queued | nobody | the lead, when asked | silent | Alert after 2 hours (Phase 1) |
| A worker is wrongly cooled | nobody | the lead, when asked | parked up to a week | Digest line after 24 hours; fixed at the root in PR #1088 |
| An upload's outcome is unknown | the skill's `list_videos` instruction | the worker | may upload twice | Action ledger checks the provider first (Phase 2) |
| A producer is logged out or off plan | the job, mid-run | the owner | job fails or holds | `crew doctor` before media hours (Phase 1) |
| The rules do not settle a question | the worker | the owner | C-### question | unchanged |
| A ruling changes | the owner | the lead | skills updated by hand | Ruling-citation check (Phase 3) |

## Results to measure

Time per unit from plan to merge; queue wait per stage; owner approval latency per gate; fix loops
and red PRs per job; agent-human agreement on G3; media items per media-hour day; exceptions per
week. Phase 1's metrics digest reports these.
