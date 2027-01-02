# Crew: the multi-agent workforce that replaced the Paperclip CEO

The crew finishes the B.Ed corpus with eight worker slots over six separately-billed agent CLIs
working in parallel, one unit-stage job each, in their own git worktrees. The existing content gates
and CI are the only definition of done. Paperclip is paused (its data is kept); nothing here depends
on it.

## Who does what

| Worker | CLI | Family | Rank-1 stages |
|---|---|---|---|
| claude | `claude -p` | anthropic | author, repair_en, review_ur, salvage, plan_illustrations (ADR-0029 backfill, D-2026-0081) |
| codex | `codex exec` | openai | figures (SVG), translate (G4) |
| agy | `agy -p` | google | review_en (G3), illustrate (ADR-0029; the image itself comes from `generate-illustration.mjs`, which tries agy, gflow, then Codex and holds the job only when all three are out, D-2026-0085; gflow images share one Flow project, recorded in `~/.cache/mega-book/gflow-project.json` and rotated every 50 images, or pinned with `GFLOW_PROJECT`) |
| agy_claude | `agy -p --model claude-opus-4-6-thinking` | anthropic | none: next after claude in every chain that has claude (agy's separate Claude/GPT quota) |
| claude_crew | `claude-crew -p` (Claude Code with `CLAUDE_CONFIG_DIR=~/.claude-crew`, `ANTHROPIC_BASE_URL=https://api.longcat.chat/anthropic`, model `LongCat-2.5`) | longcat | fix (mechanical gate repairs); two slots |
| agy2 | `agy2 -p` (agy with `HOME=~/.agy2`, `ops/crew/bin/agy2`) | google | none: right after agy in every chain except illustrate (a second Antigravity account, Feature 034) |
| agy2_claude | `agy2 -p --model claude-opus-4-6-thinking` | anthropic | none: right after agy_claude in every chain |
| qwen | `qwen -p --yolo --model <per stage>` | qwen | none: last in every chain that carries claude, the MCP-bound media stages included (ADR-0030 amendment 2026-11-30); 2026-W49 M1 puts claude_crew after qwen on `intel_distill`, `maint_adr` and `maint_skill` |

**Second Antigravity account (Feature 034).** `agy2` runs agy with `HOME=~/.agy2`, a profile with its
own `.gemini` login that links `.gitconfig`, `.ssh`, `.nvm`, `.local` and `~/.config/{gh,git}` back to the
real home. Install with `ln -s ~/crew-system/ops/crew/bin/agy2 ~/.local/bin/agy2` and sign in once
with `HOME=~/.agy2 agy`. Until then the wrapper exits with `UNAUTHENTICATED (code 401)`, so both
agy2 workers cool down like any refused provider instead of holding a job.

**Qwen Code (the eighth worker, ADR-0030 amendment 2026-11-30).** `qwen` runs Qwen Code headless on the
owner's Alibaba ModelStudio token plan: `qwen -p "<brief>" --yolo --model <model>`, where the model comes
from `QWEN_ROUTING` per stage (below). `--yolo` is required, not a shortcut: a headless text run under
auto or ask-permissions drops the shell, monitor, edit and write_file tools, so the worker could not
commit. `qwen` is its own family, so ADR-0019 lets it review any other worker's work and any other
worker review its work. It ranks last in all 27 chains that carry it, taking a job only when every
worker ahead of it is cooling or down. Six of those are the MCP-bound media stages (`teaser_clips`,
`media_assemble`, `media_publish`, `studio_media`, `studio_publish`, `audio_overview`): they joined on
2026-11-30 once `gflow`, `youtube-uploader` and `gemini-notebook-studio` were added to
`~/.qwen/settings.json` (host-local, never committed) with the same URLs, commands and args the claude
config carries, and `qwen mcp list` reports all three Connected from a crew worktree. The YouTube
sign-in is not duplicated: qwen points at the same `-working_dir ~/.config/youtube-uploader` as claude,
and the youtube lane runs one job at a time, so the two never write it concurrently. `illustrate`
stays `agy, codex` because ADR-0036 admits an image producer only for a worker that produces images.
No wrapper is needed: `tick.sh` already exports
`$HOME/.nvm/versions/node/v22.22.1/bin` on PATH, where the `qwen` launcher lives (the same directory as
`codex`). Two known gaps: `QUOTA_RE`
has never seen a qwen limit message, so a first refusal may spend a job attempt before the worker
cools, and every qwen log opens with the CLI's yolo-without-sandbox warning, which is informational but
true, the worker runs at this user's privilege level.

**Claude model per stage (Feature 034, quota efficiency).** The `claude` worker passes `--model` and
`--effort` from `CLAUDE_ROUTING` in `scripts/crew/workers.mjs`: Opus (high) for author, review_en,
review_ur, maint_survey and maint_review; Opus (medium) for plan_illustrations, teaser_script,
intel_distill and maint_adr; Sonnet (medium) for every other stage. Override one stage on the host
with `CREW_CLAUDE_MODEL_<STAGE>` / `CREW_CLAUDE_EFFORT_<STAGE>`. `node scripts/ops/claude-usage.mjs`
reports the effect by model and by kind (interactive, crew, subagent).

**Qwen model per stage (owner, 2026-11-30, ADR-0039 amendment).** The `qwen` worker passes `--model`
from `QWEN_ROUTING` in `scripts/crew/workers.mjs`: `qwen4-max` on the 17 stages where judgement
dominates or a gate is easy to fail (author, salvage, review_en, review_ur, translate, figures,
refresh_figures, plan_illustrations, teaser_script, teaser_clips, studio_media, audio_overview,
intel_distill, maint_survey, maint_refactor, maint_adr, maint_review), and `qwen3.8-flash` on the other
10 (repair_en, fix, flashcards, slides, media_assemble, media_publish, studio_publish, social_roundup,
maint_docs, maint_skill). The tiers are Claude's Opus set plus the Urdu, SVG, code and media-QA stages,
so both workers agree on what counts as judgement work; a stage added to a qwen chain later
must be classified in `tests/crew/qwen-routing.test.mjs`, which pins the partition. This CLI has no
`--effort` flag, so only the model is routed. Override one stage on the host with
`CREW_QWEN_MODEL_<STAGE>`; `CREW_QWEN_MODEL` overrides every stage and a per-stage value overrides it.
Both models read images and video and carry a 1M context, so a flash-tier job can still read the
rendered-page evidence a review produces.

`teaser_clips` and `studio_media` generate media and then review it visually, including cultural and
religious accuracy, so they stay on max (owner, 2026-11-30, after the first qwen clips job rejected a
drawn viewfinder overlay and a bindi-like forehead mark and passed both retakes). `audio_overview` is
`studio_media`'s legacy alias and follows it, so the same work never routes to two different models.
Assembly and publish (`media_assemble`, `media_publish`, `studio_publish`) follow a written brief and
stay on flash.

openclaw is not a worker. It is the owner channel: Discord `#etextbook-platform` for everything,
WhatsApp as well for urgent items and decisions.

Every stage has a ranked chain over the eight workers (`scripts/crew/workers.mjs`; a few stages,
such as `illustrate`, use only some of them). A worker that
hits a quota, rate or session limit, or is refused by its provider (an unsupported model name or an
authentication failure, `PROVIDER_RE`), is put on cooldown (30 min, 2 h, 6 h) without spending one of
the job's attempts, and its job moves to the next worker in the chain at once, continuing from the work already committed on the branch. A
review job never goes to the model family that produced what it reviews; if no eligible reviewer
is healthy, the review waits while every other kind of job keeps flowing.

## The loop (`scripts/crew/tick.sh`, cron every 15 min)

1. **sync**: the control checkout fast-forwards to `origin/main`, and so does `main` in the owner's
   working checkout (`scripts/crew/sync-owner-checkout.sh`, `CREW_OWNER_CHECKOUT`, default
   `~/mega_book_for_B.Ed`). That step is fast-forward only: when local commits, a tracked edit or an
   untracked file is in the way, a blocked owner fast-forward is logged when its reason changes or
   after 24 hours and notifies the owner once, with its state in `owner-sync.state`, as
   `scripts/crew/sync-owner-checkout.sh` does, and changes nothing.
2. **plan**: `crew.mjs plan` derives each unit's next stage from main (`report-content-status.mjs`,
   the course tracker, the review reports) and queues missing jobs. Nothing is hand-typed.
   **Images before sign-off** (D-2026-0081): a unit whose G3 is not done and that has no
   `unit-NN.banner.md` gets `plan_illustrations` (at most two in flight), then `illustrate`; until
   its images are placed it is neither reviewed nor listed as awaiting G3. A report (`pass`,
   `revise` or `escalate`) whose own unit files changed after it was written is reviewed again
   before it reaches the desk: a changed `revise` gets a fresh `review_en` instead of `repair_en`,
   because its findings describe bytes the unit no longer has (2026-W50 M1).
   **Reviews wait for the deploy** (2026-W48 M1): `review_en` and `review_ur` are held while the
   production deploy (`~/deploy/deployed-sha`) differs from `HEAD` on the unit's English dir, Urdu
   mirror or figure folder, the same `git diff` `renderStep` gives reviewers. Repair, translate and
   figure work still run. A missing or unknown SHA fails open, so reviews are never held on an
   unreadable deploy state.
   **One course at a time** (owner ruling 2026-10-28, `focusCourse` in `scripts/crew/planner.mjs`):
   a course is started once it has an authored unit or crew work in flight on the board. The focus
   is the started course with crew work left and the fewest jobs remaining (ties in catalog order);
   when no started course has crew work left, the first approved but unstarted course in catalog
   order becomes the focus. The planner withholds `author` jobs for every other unstarted course
   and logs them as `held n author job(s)`, so missing author jobs for a new course are the rule
   working, not a planner bug. The choice is saved as `board.focus` and shown as the **Focus** line
   of `BOARD.md`; launch order puts the focus course right after the owner's `crew prioritise` list.
3. **inbox**: owner replies and `crew ...` commands from Discord/WhatsApp are applied.
4. **reap**: finished workers are checked. The job passes if `npm run check:content` shows no
   finding that main does not already have. Then the dispatcher writes the job's PHR, pushes the
   branch and marks the job `ready` (a job that touches a protected path opens its own PR at once
   instead, so its owner question never holds up a batch). A failed attempt is retried with the gate output as feedback, and the
   third attempt goes to a different worker; after that the job is `gate_red` for the lead.
   Workers never talk to each other; the brief carries what one job leaves for the next
   (`scripts/crew/handoff.mjs`). A worker may end with up to 3 `CREW-HANDOFF: <note>` lines (known
   leftovers, spots to check); the dispatcher keeps them on the job and in its PHR, and later
   non-review jobs on the same unit (and a CI-fix job, from its parent) see the 5 newest. A
   `repair_en` brief also lists the open findings of the latest G3 report, most severe first.
   Review jobs never get handoff notes, so a G3/G5 reviewer is not primed by the producer.
5. **batch** (`scripts/crew/batch.mjs`, owner ruling 2026-10-19): at most once an hour, and only
   when no batch PR is open, the dispatcher merges every `ready` job onto main's head in a fresh
   `crew/batch-<UTC time>` worktree, runs `npm run check:content` on the result and opens ONE PR for
   all of them (its jobs become `batched`). The batch attempts to resolve conflicts confined to
   `glossary.json`, `static/content-status.json`, `specs/studio/flashcards-needed.json` and course
   `specs/content/<course>/tasks.md` files itself (`resolveSharedConflicts` in
   `scripts/crew/crew.mjs`, with the merge helpers in `scripts/crew/batch.mjs`): it merges the
   glossary and the trackers when it can and regenerates content-status and flashcards-needed.json,
   then the same registry and content gates run on the result. In a tracker, a prose line replaced
   on one side only takes that side, if that side also changed table rows; a line changed
   differently on both sides stays a conflict. A job whose conflict stays unresolved (any other
   file, or a shared file the helpers cannot merge), or that
   fails the gate only in combination, is left out and gets a merge fix on its own branch, five
   at most; the rest go on. Why: one PR per
   job pushed to main every few minutes, each push queued a full CI run (rls and e2e share one
   database and run one at a time), and main moved on before any run finished. The deploy takes the
   newest version of main that passed its own run (`pick_target`, 2027-01-01); until then it took
   only main's head, so production stopped deploying on busy days.
   `CREW_BATCH_EVERY_MIN` changes the interval. A batch PR closed by hand holds its jobs
   (`blocked`); a batch still red after two CI fixes stops batching until the lead acts.
6. **PRs**: green CI leads to auto-merge (main auto-deploys). Every PR comes from the owner
   account, which cannot approve its own PR. With the reviewer account configured (see "Reviewer
   account" below) the crew approves the green PR as that account and merges it without the admin
   bypass, pinned to the approved head; without it, the merge still uses `gh pr merge --admin`. The
   owner ruled "auto-merge when CI green" on 2026-10-17, so CI is the review gate. Red CI queues a fix job on the
   same branch. A PR that touches a protected path (style guide, constitution, ADRs, scripts, catalog,
   `.github/`, an approved content-spec or intake) is never auto-merged: the owner is asked.
7. **launch**: up to 3 jobs run at once, one per unit (a unit with `ready` or `batched` work waits for it to merge), and none start while the host has under
   3 GB of free memory or under 8 GB of free disk (`CREW_MIN_FREE_DISK_MB`). The crew never builds
   locally; CI builds every PR on GitHub's runners. Job worktrees are sparse: they leave out the
   `reviews/**/renders-*/` evidence folders (1.7 of a checkout's 2.3 GB, read by no gate), and the
   crew's leftover auto-commit uses `git add --sparse` so new renders are still committed. A
   launch that fails is logged on the job and retried next tick (`gate_red` after 3 failures);
   it never aborts the tick, and the board is saved even when a phase throws. A hold below either
   floor is tracked as `control.launchStall` (`scripts/crew/stall.mjs`): the owner is alerted at
   once for disk and after an hour for memory, again every 6 hours, and told when launches
   resume; the board, `crew status` and the daily message show how long launches have been held.
   To keep disk free, every tick releases job worktrees; branches are always kept. A `ready` or
   `batched` job's folder goes unless a running job uses it. A `closed` job's folder goes only
   when it is clean (no uncommitted or untracked file; ignored files such as `.crew/` do not
   count), and a `queued`, `blocked`, `gate_red` or `merged` job's folder only when it is clean
   and has no commit ahead of `origin/main`. That last rule reaches a merged review child, whose
   own cleanup skips it. These are also kept when another unfinished job shares the folder (a
   queued fix, a running or red job) or it is outside `~/crew-wt` (`CREW_WORKTREE_DIR`).
   `tick --dry-run` only prints what would go.

`BOARD.md` opens with a **Resume here** block (`scripts/crew/resume.mjs`): whether launches are
flowing, what needs the owner (open decisions, held jobs, G3 sign-offs), what needs the lead
(red jobs), what is running, which PRs wait, and which jobs start next. A fresh lead session
reads that block first.

**G3 sign-off sync** (`scripts/crew/signoff-sync.mjs`, ADR-0032). After plan, tick and status,
`tick.sh` runs the sync only when `~/.crew/mega-book/signoff.env` exists; the service key lives in
that file and only the sync's subshell loads it, so workers never inherit it, and a failed sync
does not fail the tick. The sync reads the owner's `queued` rows from the `g3_signoffs` ledger
(decisions made on the sign-off desk, `/app/admin/g3-signoff`) and, in a fresh
`crew/g3-signoff-<UTC time>` worktree of `origin/main`, refuses a row as `stale` when the unit is
already G3-certified or its review inputs changed since the decision; otherwise it writes the
Spec 017 certification JSON under `reviews/unit-NN/G3/` and appends the tracker row (certify done,
revise or escalate pending). It then runs `check:pipeline-gate`, commits with a PHR, opens one PR
and marks the rows `synced` (rows it refused become `stale` or `failed`). The crew never merges
that PR: merging it is the owner's sign-off. `node scripts/crew/signoff-sync.mjs --dry-run` writes
the files and prints the commit without pushing or touching the ledger.

After a salvage PR merges, the tick deletes the Paperclip branches it replaced (its
`supersedes` PRs' head branches and its `base`), unless an open PR still uses one
(owner ruling, 2026-10-17). Each job does this once and logs `retired superseded branches`.

## Reviewer account (owner ruling 2026-11-27)

Only the owner's account works on the repo, so the `main` ruleset's "1 approving review" could only
be met with `gh pr merge --admin`, and that bypass also let PRs with a red `e2e` onto main (#875/#876,
#894/#900). A second GitHub user, driven by the crew (`scripts/crew/reviewer.mjs`), gives approvals:

- **Crew PRs** (batches, maintenance): approved on the crew's own checks once CI is green, then
  merged with `--match-head-commit` and no `--admin`. The approval text says no human read the diff.
- **Other PRs** (owner sessions): each green, non-draft head gets one `pr_review` job on a model
  family other than Claude (`agy`, `agy2`, `codex`), read-only, ending in `CREW-VERDICT`. A pass is
  posted as the reviewer account's approval, a revise as its review comment. The owner still merges.
  A new push gets a new review; three per PR at most.
- **Setup (owner)**: create the account with 2FA, invite it with Write access, and as that account
  make a fine-grained token for this repo only (Pull requests read/write, Contents read). Put
  `REVIEWER_GH_TOKEN=<token>` in `~/.crew/mega-book/reviewer.env` (mode 600). The crew reads that
  file only for its own `gh` calls; workers never inherit it. No file: everything above is off.
- **Then**: the `main` ruleset drops its admin bypass and requires the `changes`, `build`,
  `figure-geometry`, `rls` and `e2e` checks (skipped counts as passing, so content-only PRs still
  merge).

## Weekly maintenance (Sunday 02:00 PKT)

The crew also tends the project itself (owner, 2026-10-19), spec-driven with reusable intelligence.
Schedules come from the tick in Asia/Karachi time (`scripts/crew/maintenance.mjs`), so no crontab
or daylight-saving change is needed; each slot runs once.

1. **Survey** (`maint_survey`, claude first): writes `specs/maintenance/<YYYY-Www>/spec.md`,
   `plan.md`, `tasks.md` (at most six rows) and `intelligence.md`, from what changed since the last
   run, the standing checks and the week's intelligence candidates. It ships in the hourly batch.
2. **Fan-out**: each `tasks.md` row becomes a job (`scripts/crew/maintjobs.mjs`): area `code` runs
   as `maint_refactor` (codex first), `docs` and `artifacts` as `maint_docs`, `adr` as `maint_adr`
   (the decision register `history/adr/README.md`), `skill` as `maint_skill`.
3. **Own PR + independent review**: a maintenance job opens its own PR
   (`crew(maint <week>): <task>`), never the content batch, and a `maint_review` job from another
   model family reviews it (`CREW-VERDICT: pass|revise`). A revise queues one fix with the
   reviewer's words; three review rounds without a pass go to the lead.
4. **Merge**: CI green AND review pass AND no protected file (the list above plus `.claude/`)
   merges automatically; otherwise the owner gets the usual C-### question.

A self-maintenance diff that touches course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`) fails: content is the corpus crew's.
Skill: `.claude/skills/weekly-maintenance/`.

## Intelligence (12-hourly harvest, daily distill, weekly promote)

The crew forgets what it learns unless it is written where every worker reads it. On 2026-10-19
one failure recurred 25 times before a person found it.

- **Harvest, 00:00 and 12:00 PKT, no model** (`scripts/crew/intel.mjs`): everything new since the
  cursor (board failures and handoff notes, worker logs, `cron.log`, PHR reflections, G3/G5
  findings) becomes signals, folded into clusters by normalised signature in
  `~/.crew/<project>/intel/`. A crew failure that turns hot (3 in one harvest or 5 in total) is
  announced at once, at most five per harvest.
- **Distill, 03:00 PKT, one model job** (`intel_distill`, agy first): the clusters that grew in 24 h
  become typed candidates with evidence in `specs/intelligence/daily/<date>.md` (skill, gate,
  brief or planner fix, AGENTS.md/CLAUDE.md rule, memory note, ADR suggestion, style-guide
  proposal). Skill: `.claude/skills/intel-distill/`.
- **Promote, weekly**: the survey turns the strongest candidates into tasks, and accepted items
  get a row in `specs/intelligence/registry.md` naming the signature they target.
- **Measure**: each harvest keeps per-slot counts, so the digest reports for every adopted item
  whether its signal fell ("worked"), stayed ("no change") or rose ("worse").

## Owner commands (Discord or WhatsApp, only from the owner's own ID)

The owner's one-page sheet, with every command and console page: [`ops/OWNER-PROMPTS.md`](../OWNER-PROMPTS.md).

The **Processes page** (`/app/admin/processes`, Feature 042) shows every scheduled job with its last run, next run and state. The
list is `ops/processes.json`; private jobs are in `~/.crew/mega-book/processes-private.json`. **A new step in `tick.sh` or a new
crontab line needs an entry there**: the crew tests fail without the first, and the page shows the second as a failure.
`node scripts/crew/processes.mjs` prints the same rows.

Every decision below can also be made on the **Decisions page** (`/app/admin/decisions`, Feature 035):
it lists what waits on the owner with the script lines, review notes and YouTube links, and its
buttons queue the same command. `scripts/crew/decisions-sync.mjs` (run by `tick.sh` with the
sign-off key) applies queued decisions through `crew.mjs cmd ... --via web --json`, refuses a
decision made on an older version of the item, marks it applied or refused with the reply, and
pushes the fresh list (`owner_queue`). Approvals made there show `via: "web"` in `media.json`.

The same list is saved to `~/.crew/mega-book/owner-queue.json`, and `crew status` and the **daily message** read it, so no
surface can say "nothing" while the page shows work. The daily message (`scripts/crew/daily.mjs`, run by `tick.sh`) goes to
WhatsApp and Discord once a day from 09:00 PKT: what went out, what goes out today, what failed, what waits. A channel that
fails is tried again at the next ticks, three times in all. A `blocked` note that starts with "Owner decision:" or
"Waiting on owner:" puts the video on the list; any other `blocked` note counts as a failure on the Processes page.
`crew drafts-done` clears the TikTok drafts from the list; it posts nothing.

**Nothing without a button** (owner, 2027-01-01): an item that asks for something has its answer on the page; one with nothing to press
stands under "In progress" and is not counted. A finished content pack is watched there: `scripts/media/pack/preview.mjs next` (run by
`tick.sh` in the background) puts small copies in the private `lecture-previews` bucket and deletes them after the decision, which runs
`crew approve-pack <course> <unit> <topic> qa` or `reject-pack`. A pack is shown only when
`scripts/media/pack/shorts-check.mjs` finds no fault in it (Shorts on whole sentences with an idea of their own, voice in step with the
picture, sound not clipping, speech heard as planned); otherwise a `pack_make` job with step `fix` gets the list and the owner's note. The yes is recorded in `qa.json`; it publishes nothing. The crew then
uploads the pack private (`pack/publish.mjs`, in the upload limits) and asks a second time, with titles and descriptions; after
`crew approve-pack ... publish` the lesson goes public, then one Short a day. A
Study Studio item blocked with "Waiting on owner:" offers *try again* or *leave it out* (`crew answer-studio`), so write that text for
the owner: what they must do, in plain words.

**One weekly yes** (`scripts/crew/weekly.mjs`, D-2026-0124): from Saturday 09:00 to the end of Sunday PKT the page shows the plan for
the coming week, frozen in `~/.crew/mega-book/weekly.json`. The owner unticks what should not go and approves once; the page records one
decision per item, tied to the version shown. Videos get a planned day (one a day from Monday, 17:00; cross-posts 18:00) and their row
stays `queued` until then, so the owner can withdraw it and a changed item is refused. No yes: none of it goes out. G3, merges, rulings,
questions, content pack gates and Facebook group posts are never in it. `node scripts/crew/weekly.mjs` prints the plan and its commands.

**Facebook group posts** (`fb-groups.mjs due`, run by `tick.sh`, D-2026-0125): from 15:30 and from 20:00 PKT the newest public lecture is
filled in for its next chosen group on the davinci desktop, and the owner gets a message. **The owner presses Post**, then replies
`crew group done` or `crew group skip <why>`. Nothing more is prepared while one waits, after a Facebook warning (`crew group resume`) or
under `crew stop social`. Group names stay in the private list: never in a message, a log or git.

**Daily look** (`scripts/crew/triage.mjs`, stage `triage`, D-2026-0125): from 10:00 PKT one worker looks at one stopped item, the oldest red job or
blocked Short that no owner ruling holds. It fixes the cause in a PR of its own (reviewed by another model family; `scripts/` still needs the
owner's word to merge), has the job retried once, or puts one question on the Decisions page. It cannot change gates, approvals, publishing
code or its own limits, and in the Shorts ledger it may only lift that item's block. The same item is not looked at again for seven days
unless the owner answers a question about it.

**Reports** (`scripts/ops/reports.mjs`, run by `tick.sh`, Feature 042): the Shorts report and, once Google's key is on the host, the search
report on Mondays from 10:00 PKT; each lecture 5, 10 and 31 days after publishing. A failed one is tried again the next day, three
times in all, and its reason shows on the Processes page. `reports.json` in the state folder holds times and reasons only; the figures
stay under `~/.cache` and never enter git or the daily message, which only names a new report.

Between ticks, `scripts/crew/decisions-fast.sh` (cron every 3 minutes, skips while `tick.lock` is
held) runs the same sync, so a decision is applied within minutes; the next tick plans the job that
follows from it. Content pack gates (script, cut points, Shorts) are decided on
`/app/admin/content-packs`, which lists every waiting gate at the top and shows a decision already
made as "Decided, crew working" until the next pack job syncs the pack.

Install line (crontab):
`1-59/3 * * * * /home/a2ahs/crew-system/scripts/crew/decisions-fast.sh >> /home/a2ahs/.crew/mega-book/cron.log 2>&1`

- `C-007 merge` / `C-007 hold` / `C-007 yes ...`: answer a decision (free text after it is kept).
- `crew status`, `crew pause`, `crew resume`, `crew prioritise EFMP-305`, `crew stop <job>`,
  `crew retry <job>`, `crew note <directions>`, `crew help`. A leading `/` is accepted.
- `crew maintenance now` (an extra survey now; Sunday's still runs), `crew maintenance skip`
  (skip this week), `crew maintenance status`; `crew intel now` (harvest and queue a distill now),
  `crew intel status` (the week's top clusters).
- Media Studio (Feature 030, ADR-0037; crew drafts, owner gates): `crew media on|off|status`
  (off by default), `crew approve-script <key>` (e.g. `gqur-300-ur`; approves the script file as it
  is now, so a later edit voids it), `crew reject <key> <note>` (a script is redrafted with the
  note; a private Short stays private), `crew publish <key>` (after watching the private Short).
  For a lecture, `crew publish lecture-c06-1-ur` is the yes for the video and the texts that go out with it (Feature 041, FR-14), its Facebook Page and LinkedIn posts included; it
  starts nothing by itself. `crew reject` with a note takes it back.
- Figure refresh (Feature 032 phase D, D-2026-0097/0098): `crew refresh on|off|status` (off by
  default). While on, each plan queues one `refresh_figures` job: an uncertified unit, not awaiting
  G3 sign-off, whose placed schematics lack the improved structure (`refreshCandidate` in
  `scripts/crew/planner.mjs`). The job redraws them, rebuilds the Urdu twins, refreshes G2 and
  re-opens a G3 claim made on the old figures. It runs beside the focus course, like `figures`.

### Media stages (`scripts/crew/media.mjs`)

Rules, producers and checks: `.claude/skills/media-studio/SKILL.md` (ADR-0037, D-2026-0094).

`teaser_script` drafts a recipe-v2 script and stops at `scripted`; `teaser_clips` runs only after
`crew approve-script` on the current script hash and spends Flow credits through
`scripts/media/teaser-clips.mjs` (lost-clip recovery, never a second payment); `media_assemble`
assembles and uploads **private**, then stops at `qa3-pass`; `media_publish` is queued only by
`crew publish`, and is one of the two jobs allowed to set a video public. Study Studio (`crew studio
on`): `studio_media` (formerly `audio_overview`) resumes a unit's NotebookLM audio and video from
any state to `qa3-pass` and plans the next certified unit; `studio_publish` runs only after
`crew approve-studio <course> <unit>` and is the other job allowed to set a video public. Jobs that
write one ledger never overlap, at most six scripts wait for the owner, and `teaser_clips` is held
without spending an attempt while gflow is offline or out of quota. Clip, upload and NotebookLM
stages run on claude, or claude_crew when claude is cooling, then qwen when both are (all three have
the gflow, youtube-uploader and gemini-notebook-studio MCP servers). Approvals live in
`~/.crew/mega-book/media.json`.

**Producer lanes** (`scripts/crew/resources.mjs`; owner, 2026-11-25: "different media producers in
parallel, each producer max one slot" in media hours). Every outside-service stage runs on a lane
with at most one running job: `notebook` (NotebookLM: `studio_media`), `flow` (gflow images and Veo:
`teaser_clips`, or `illustrate` pinned with `--producer gflow`), `agy` and `codex` (`illustrate`
pinned to that producer), `youtube` (`media_assemble`, `media_publish`, `studio_publish`), `social`
(`social_roundup`) and `meta` (reserved, specs/033). Lanes run in parallel and outside the text
slots (`CREW_MAX_PARALLEL`); a lane takes a job only in media hours and while its paced channel has
room today, the memory and disk floors still apply, and in media hours media jobs pick a worker
before text jobs (the social roundup first). Jobs that write one ledger never overlap (the teaser
ledger; each unit's Study Studio ledger). BOARD.md "Today's media plan" shows each lane, its next
job and why it waits.

Two paths deliver them, and each command is applied once:

1. **Instant**: openclaw's `crew` skill (`~/.openclaw/workspace/skills/crew/SKILL.md`) runs
   `crew.mjs cmd '<message>' --via whatsapp|discord` and replies with what it prints. A
   state-changing command waits for a running tick (same `tick.lock`). The command is recorded
   in `handled.json` so the tick does not apply it again.
2. **Fallback** (openclaw's model unavailable): the tick reads the same messages from Discord and
   openclaw's session logs and replies in the place each one came from (DM, WhatsApp or channel).

`crew note` appends to `~/.crew/mega-book/OWNER-NOTES.md`; the lead reads it before planning.
Any other message is ignored by the crew. Textbook was removed from openclaw's Paperclip relay
and digest (`~/bin/paperclip-board.sh`, `~/bin/paperclip-digest.sh`, backups `*.bak-20261017`);
Da Vinci still uses them.

## Lead commands

```bash
node scripts/crew/crew.mjs status                      # BOARD.md in ~/.crew/mega-book
node scripts/crew/crew.mjs cmd 'crew status'           # what the owner sees
node scripts/crew/crew.mjs plan --dry-run
node scripts/crew/crew.mjs tick --dry-run
node scripts/crew/crew.mjs add EFMP-305 0 salvage --branch agent/TEX-39 --pr 119 --task "..."
node scripts/crew/crew.mjs adopt 145 EFMP-301            # track an existing PR
node scripts/crew/crew.mjs health codex cooling 2026-10-18T06:00:00Z
node scripts/crew/crew.mjs ask "Approve X?" --options "yes|no"
node scripts/crew/crew.mjs digest                      # send the daily message now
node scripts/crew/daily.mjs                            # print it, send nothing
node scripts/crew/crew.mjs cmd 'crew intel status'     # hot clusters this week
npm run test:crew                                       # the crew's own tests (node --test tests/crew/*.test.mjs)
CREW_STATE_DIR=/tmp/state-copy node scripts/crew/crew.mjs tick --dry-run   # safe trial on a copy
```

## State (host-local, never committed)

`~/.crew/mega-book/`: `board.json`, `health.json`, `decisions.json`, `control.json`, `inbox.json`,
`owner.json` (the owner's WhatsApp number, Discord user ID and channel ID), `BOARD.md`, `logs/`,
`intel/` (`clusters.json`, the append-only `ledger.jsonl` of raw signals), and the optional
`signoff.env` (the service key for the G3 sign-off sync).
`owner-queue.json` (what waits on the owner, written by `decisions-sync.mjs`) and `daily.json` (the last daily message).
Job worktrees are under `~/crew-wt/<job>`. Any stand-in lead (cron, Codex, agy) reads the same files,
so a lead running out of quota does not stop the crew.

## Rules the crew does not change

G3/G5 reviews stay advisory under ADR-0019: no worker ticks G3/G5, signs, or uses human initials.
Owner-only governance stays with the owner and is asked over the channel. Heavy commands inside a
job go through `scripts/heavy.sh`.
