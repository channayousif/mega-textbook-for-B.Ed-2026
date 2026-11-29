---
id: 2490
title: Add qwen as the crew's eighth worker
stage: general
date: 2026-11-30
surface: cli
model: auto
feature: null
branch: crew/qwen-worker
user: qwen-code session (owner)
command: node scripts/crew/crew.mjs status
labels: [crew, qwen, ops]
links:
  spec: null
  ticket: null
  adr: history/adr/0030-crew-replaces-paperclip-control-plane.md
  pr: null
files:
  - scripts/crew/workers.mjs
  - tests/crew/worker-chains.test.mjs
  - tests/crew/social-stage.test.mjs
  - ops/crew/README.md
  - history/adr/0030-crew-replaces-paperclip-control-plane.md
  - history/adr/README.md
tests:
  - node --test tests/crew/*.test.mjs (235 pass, 0 fail) on origin/main e432c8876
  - node -e import workers.mjs (8 workers, 5 families, 29 stages, 27 carry claude, 21 carry qwen, qwen last in all 21)
  - qwen -p "Run the shell command 'git status --short' ..." --yolo --model qwen4-max (exit 0, printed branch and SHELL_OK in 30s)
  - command -v qwen under the tick.sh PATH (/home/a2ahs/.nvm/versions/node/v22.22.1/bin/qwen)
  - node scripts/crew/crew.mjs status (Workers table row: | qwen | qwen | ok |)
---

## Prompt

> hi

(crew status)

> crew status

(asked for the board state; reported 0 running, 26 queued, 1 red, every worker cooling, agy not
recoverable before 2026-12-03, 69 units awaiting the owner's G3 sign-off)

> Add qwen as additional worker in the crew

(then, in plan mode, four questions were answered:)

- Which chains should qwen join: "Text chains plus media stages"
- Which model to pin: "qwen4-max"
- How many slots: "maxConcurrent 1"
- What else is in scope: "ops/crew/README.md, Amend ADR-0030, agent-job.mjs provider list, same scope as claude"

## Response snapshot

Investigated the worker contract first: `WORKERS` and `STAGES` in `scripts/crew/workers.mjs`, the
`pickWorker` eligibility rules, and every place a worker name or chain is pinned
(`tests/crew/worker-chains.test.mjs`, `tests/crew/social-stage.test.mjs`,
`tests/crew/media-stages.test.mjs`). Confirmed that the dispatcher needs nothing else: the brief, PHR
label, PR body and the quota-cooling requeue path all take the worker name generically, `pickWorker`
treats a missing health row as healthy, and `crew status` iterates `Object.keys(WORKERS)`, so
`~/.crew/mega-book/health.json` needs no seeding. `scripts/crew/tick.sh:11` already exports the nvm bin
directory on PATH, where the `qwen` launcher lives, so no `ops/crew/bin` wrapper is needed (unlike
agy2, which needed one for HOME isolation).

Verified the headless flags against the shipped Qwen Code docs rather than assuming them
(`docs/features/headless.md`, `docs/features/approval-mode.md`). The load-bearing finding: a headless
text run under auto or ask-permissions removes the shell, monitor, edit and write_file tools, so a crew
worker must run `--yolo` or it cannot commit. The model is pinned with `--model` because the token
plan's `auto` route can return deepseek or glm, which would make the family recorded on the job differ
from the model that wrote the diff.

**The change had to be re-applied on a fresh base.** The session's checkout sat on
`fix/e2e-landing-specs` at 6065b3fc0, which predates Feature 034: `origin/main` (e432c8876) had grown
`agy2`, `agy2_claude` and `CLAUDE_ROUTING` since. Committing the files as first written would have
silently reverted the second Antigravity account from 21 chains and dropped the per-stage Claude model
routing. The work therefore moved to a new worktree (`/home/a2ahs/wt/qwen-worker`, branch
`crew/qwen-worker`) off `origin/main`, and the chains were re-derived there: 29 stages, 27 of which
carry `claude`, 21 now carry `qwen`. The earlier PHR id 2487 was taken on main, so this record is 2490.

`qwen` was appended last in the 21 chains that need no MCP server, leaving `illustrate` at `agy, codex`
(ADR-0036 makes an image producer of a worker only if it can produce images), `pr_review` at
`agy, agy2, codex` (it never carries claude, and the reviewer account only takes non-anthropic
families), and the six MCP-bound media stages (`teaser_clips`, `media_assemble`, `media_publish`,
`studio_media`, `studio_publish`, `audio_overview`) at `claude, claude_crew` until gflow,
youtube-uploader and gemini-notebook-studio are configured for qwen in `~/.qwen/settings.json`.

Two tests were rewritten rather than relaxed. `agy_claude is anthropic, so it never reviews
claude-authored work` asserted that review_en has no eligible worker once agy, agy2, codex and
claude_crew are down; that premise is now false and the new behavior is the point of the change, so it
asserts the review falls to qwen, and only waits (null) when qwen is down too.

Also corrected two stale statements found on the way: `ops/crew/README.md` still named `opencode` as the
longcat worker and claimed five workers, while `scripts/crew/workers.mjs` runs `claude-crew` (Claude
Code with `CLAUDE_CONFIG_DIR=~/.claude-crew` pointed at api.longcat.chat on LongCat-2.5, two slots) in
seven worker entries; ADR-0030 section 2 still described the 2026-10-17 four-worker fleet.

## Outcome

- ✅ Impact: the crew's single worst live failure mode is closed. On 2026-11-30 all seven workers were
  cooling at once (agy until 2026-12-03), 26 queued jobs ran none, and a review whose only eligible
  families were cooling could not run at all. There is now an eighth worker and a fifth family that
  takes exactly those jobs, ranked last everywhere, so no stage's authorship order changed.
- 🧪 Tests: crew suite green on the new base, 235 of 235. New cases pin that qwen is never index 0 of a
  chain and always the last entry, that its family is `qwen` and therefore reviews and is reviewed by
  the four original families, that it holds one slot, and that it is chosen only when every ranked
  worker is cooling. The live CLI smoke returned exit 0 with the shell tool working under `--yolo`.
- 📁 Files: one behavior file (`scripts/crew/workers.mjs`), two test files, two docs files, this PHR.
- 🔁 Next prompts: configure the three media MCP servers for qwen and land the six media chains;
  observe the first qwen quota message and extend `QUOTA_RE` if it does not match; decide whether
  qwen's image models make it a fourth image producer under ADR-0036; open the `agent_jobs` provider
  migration as its own PR; consider HOME isolation for qwen the way agy2 has it.
- 🧠 Reflection: the cheapest reliability win in this system is another worker, not another gate.
  `pickWorker` was already written to use it, so the change was a map entry plus the chains, and the
  only real design question was rank, which the owner answered "never first". The other lesson is
  procedural: a long-lived session checkout drifts behind main, and a fleet table edited from a stale
  copy is a silent revert of someone else's feature. Diff the touched files against origin/main before
  branching, not after.

## Handoff (for CEO and agents)

- Shipped / changed: worker `qwen` (family `qwen`, one slot, `qwen -p <prompt> --yolo --model
  qwen4-max`, overridable with `CREW_QWEN_MODEL`) appended last in 21 of the 29 stage chains, covering
  every text stage plus `teaser_script` and `social_roundup`. Crew suite green. `ops/crew/README.md`
  updated (and the stale `opencode` row replaced with the real `claude_crew` worker), ADR-0030 amended.
- Decisions the team must respect: qwen ranks last in every chain and must never be promoted without an
  owner ruling; `illustrate`, `pr_review` and the six media chains are unchanged; `--yolo` is mandatory
  for any Qwen Code crew worker because headless auto drops the editing and shell tools; the model
  stays pinned so the recorded family is honest.
- Pending / next owner: this PR touches `scripts/` and `history/adr/`, both protected paths, so the crew
  will not auto-merge it and the owner approves. Owner also owns the second commit (the three media MCP
  servers in `~/.qwen/settings.json`, then the six media chains plus `tests/crew/media-stages.test.mjs`
  and the `worker-chains` expected map) and the separate `agent_jobs` PR: `scripts/agent-job.mjs:21` is
  only the client half, because migration 0046 repeats the provider list as inline checks on
  `agent_configuration`, `agent_host_configurations` and `agent_jobs` plus guards in
  `set_agent_configuration` and `sync_agent_host_configurations`, so it needs a 0058 migration applied
  to the live self-hosted instance.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the stale base (described above) was the one real near-miss; nothing failed
  during the change itself. Two latent ones are recorded for the next session: `QUOTA_RE` has never seen
  a qwen limit message, so a first refusal may spend a job attempt instead of cooling the worker; and
  every qwen job log opens with the CLI's yolo-without-sandbox warning, which is informational but
  shows the worker runs at this user's privilege level with no sandbox.
- Graders run and results (PASS/FAIL): `node --test tests/crew/*.test.mjs` PASS (235/235); the qwen CLI
  smoke PASS (exit 0); `command -v qwen` under the tick PATH PASS. `npm run check:content` was not run
  because no content file changed; CI runs the full gate suite.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): after the first real qwen job, read its log tail and check
  whether the limit wording matches `QUOTA_RE`, then extend it with the observed string and a case in
  `tests/crew/workers.test.mjs`.
