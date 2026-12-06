---
id: 2490
title: Add qwen as the crew's eighth worker
stage: general
date: 2026-11-30
surface: cli
model: qwen4-max
feature: null
branch: crew/qwen-worker
user: qwen-code session (owner)
command: node scripts/crew/crew.mjs status
labels: [crew, qwen, ops]
links:
  spec: null
  ticket: null
  adr: history/adr/0030-crew-replaces-paperclip-control-plane.md
  pr: 975
files:
  - scripts/crew/workers.mjs
  - tests/crew/worker-chains.test.mjs
  - tests/crew/social-stage.test.mjs
  - tests/crew/media-stages.test.mjs
  - ops/crew/README.md
  - history/adr/0030-crew-replaces-paperclip-control-plane.md
  - history/adr/README.md
  - .claude/skills/social-updates/SKILL.md
  - .claude/skills/media-studio/SKILL.md
  - .claude/skills/studio-media/SKILL.md
tests:
  - node --test tests/crew/*.test.mjs (235 pass, 0 fail) on origin/main e432c8876, re-run green after the media chains
  - node -e import workers.mjs (8 workers, 5 families, 29 stages, 27 carry claude, 27 carry qwen, qwen last in all 27)
  - qwen -p "Run the shell command 'git status --short' ..." --yolo --model qwen4-max (exit 0, printed branch and SHELL_OK in 30s)
  - command -v qwen under the tick.sh PATH (/home/a2ahs/.nvm/versions/node/v22.22.1/bin/qwen)
  - qwen mcp list from /home/a2ahs/wt/qwen-worker (gflow, youtube-uploader, gemini-notebook-studio: all Connected)
  - qwen -p "List the MCP tool names available to you..." at the job cwd (upload_video, update_video, list_videos, gflow_generate_video, gflow_get_credits, studio_create present)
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

(then, after the first commit was pushed and PR #974 opened:)

> start the commit 2 MCP setup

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

**The owner then said "start the commit 2 MCP setup", and the media chains were deferred on evidence,
not on guesswork.** The setup was checked before it was trusted. Qwen Code's MCP config lives in
`~/.qwen/settings.json` under `mcpServers`, and unlike Claude Code an HTTP server goes in `httpUrl`,
not `url`, with `discoveryTimeoutMs` (not `timeout`) governing the handshake; `timeout` alone is the
per-tool-call budget. `gflow` is HTTP on `127.0.0.1:18800`, whose keep-alive dashboard had to be
`systemctl --user restart gflow-keep-alive.service` before it connected. `gemini-notebook-studio` and
`youtube-uploader` are stdio, and the uploader failed discovery until `discoveryTimeoutMs: 60000`. Two
notes for the next person: this CLI's live timeout message for a stdio server with no
`discoveryTimeoutMs` is `timed out after 10000ms`, not the 30s the docs describe, and the server itself
is not slow - a raw stdio probe of the same binary answered `initialize` in 0.01s and `tools/list` in
0.00s, so the cost sits in the CLI's discovery path, not the handshake. All three were added by copying
the values out of `~/.claude.json` rather than retyping any command or path, with the file backed up to
`~/.qwen/settings.json.bak-20261130-media`.
Two findings made this safe to ship: folder trust is disabled on this host, so user-scope servers load
in any directory including a crew worktree, and `qwen mcp list` run from `/home/a2ahs/wt/qwen-worker`
(the shape of a job cwd) reports all three Connected, with `upload_video`, `update_video`,
`list_videos`, `gflow_generate_video`, `gflow_get_credits` and `studio_create` visible to the model in
a headless run.
`gemini-notebook-api` was deliberately not copied: it needs a token pasted from a live Notebook
session, it had already failed discovery in this session's own Claude config, and it only reads and
writes notebooks and sources, which no crew stage needs. The YouTube sign-in is shared by path, so
there is nothing to re-authenticate; `~/.config/youtube-uploader` is mode 0700 and is deliberately not
mirrored to a second directory, which would leave the owner's browser OAuth redirect pointed at a
working_dir no server reads.

The six media chains then became `claude, claude_crew, qwen`, so 27 of the 29 stages carry qwen and
only `illustrate` and `pr_review` do not, for the family reasons above. `tests/crew/media-stages.test.mjs`
now asserts the three-worker chain and that qwen is picked when claude and claude_crew are both cooling,
and the `worker-chains` expected map carries qwen in the media rows too.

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
  takes exactly those jobs, ranked last everywhere, so no stage's authorship order changed. Media is the
  case that matters most: `media_publish` had only two eligible workers and the youtube lane runs one
  job at a time, so two `cooling` rows stalled the whole publish queue.
- 🧪 Tests: crew suite green on the new base, 235 of 235, re-run after the media chains moved. New cases
  pin that qwen is never index 0 of a chain and always the last entry, that its family is `qwen` and
  therefore reviews and is reviewed by the four original families, that it holds one slot, that it is
  chosen only when every ranked worker is cooling, and that a media stage reaches qwen when claude and
  claude_crew are both cooling. The live CLI smoke returned exit 0 with the shell tool working under
  `--yolo`, and the three media MCP servers connect from the job-shaped worktree.
- 📁 Files: one behavior file (`scripts/crew/workers.mjs`), three test files, three docs files, two
  skill files, this PHR. Host-local and uncommitted: `~/.qwen/settings.json`.
- 🔁 Next prompts: observe the first qwen quota message and extend `QUOTA_RE` if it does not match;
  decide whether qwen's image models make it a fourth image producer under ADR-0036; open the
  `agent_jobs` provider migration as its own PR; consider HOME isolation for qwen the way agy2 has it.
- 🧠 Reflection: the cheapest reliability win in this system is another worker, not another gate.
  `pickWorker` was already written to use it, so the change was a map entry plus the chains, and the
  only real design question was rank, which the owner answered "never first". The other lesson is
  procedural: a long-lived session checkout drifts behind main, and a fleet table edited from a stale
  copy is a silent revert of someone else's feature. Diff the touched files against origin/main before
  branching, not after. The third lesson is config-porting: two agent CLIs that both speak MCP do not
  read the same keys (Claude Code `url` vs Qwen Code `httpUrl`, and a stdio server that works in one can
  time out in the other's fixed discovery window), so a chain must not be widened on the assumption that
  a neighbouring worker "already has the servers". Prove it from the job's own cwd first.

## Handoff (for CEO and agents)

- Shipped / changed: worker `qwen` (family `qwen`, one slot, `qwen -p <prompt> --yolo --model
  qwen4-max`, overridable with `CREW_QWEN_MODEL`) appended last in 27 of the 29 stage chains: every text
  stage, plus `teaser_script`, `social_roundup` and the six MCP-bound media stages. Crew suite green.
  `ops/crew/README.md` updated (and the stale `opencode` row replaced with the real `claude_crew`
  worker), ADR-0030 amended, `media-studio` and `social-updates` skills corrected.
- Decisions the team must respect: qwen ranks last in every chain and must never be promoted without an
  owner ruling; `illustrate` and `pr_review` stay without it (image-producer and non-anthropic reviewer
  rules, not an MCP gap); `--yolo` is mandatory for any Qwen Code crew worker because headless auto
  drops the editing and shell tools; the model stays pinned so the recorded family is honest; qwen's
  media MCP servers are host-local in `~/.qwen/settings.json` and are copied from `~/.claude.json`, so a
  server URL or working_dir change has to be made in both configs.
- Pending / next owner: PR #974 merged as 5a37e558f with the worker and the 21 text chains; commit 2 is
  PR #975, which carries the six media chains, the tests and this amendment. Both touch `scripts/`,
  `history/adr/` and `.claude/`, all protected paths, so the crew will not auto-merge them and the owner
  approves. After merge the control checkout must pull
  (`/home/a2ahs/crew-system`), then `crew.mjs health qwen cooling <ISO>` plus one tick proves the gate
  end to end. Owner also owns the separate `agent_jobs` PR: `scripts/agent-job.mjs:21` is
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
