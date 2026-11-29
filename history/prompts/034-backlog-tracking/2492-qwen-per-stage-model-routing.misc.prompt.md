---
id: 2492
title: Route the qwen crew worker's model per stage
stage: misc
date: 2026-11-30
surface: cli
model: qwen4-max
feature: 034-backlog-tracking
branch: crew/qwen-model-routing
user: qwen-code session (owner)
command: gh pr merge 975 --merge
labels: [crew, qwen, ops, board-direct]
links:
  spec: null
  ticket: null
  adr: history/adr/0039-crew-model-routing-and-second-antigravity-account.md
  pr: null
files:
  - scripts/crew/workers.mjs
  - tests/crew/qwen-routing.test.mjs
  - ops/crew/README.md
  - history/adr/0039-crew-model-routing-and-second-antigravity-account.md
  - history/adr/README.md
  - history/adr/0030-crew-replaces-paperclip-control-plane.md
tests:
  - node --test tests/crew/*.test.mjs (243 pass, 0 fail) on origin/main fe3a060b1
  - qwen -p "Run only this shell command git status --short ..." --yolo --model qwen3.8-flash (exit 0, printed SHELL_OK, edited nothing)
  - session log of that run records "model":"qwen3.8-flash" (~/.qwen/projects/-home-a2ahs-wt-qwen-routing/chats)
  - node -e import workers.mjs (27 qwen stages, 14 on qwen4-max, 13 on qwen3.8-flash, partition exact)
  - npm run check:no-em-dash (pass) plus a manual U+2014/2015/2E3A/2E3B scan of every changed file
---

## Prompt

> merge #975

(then, in plan mode:)

> set qwen model for light tasks to qwen3.8-flash in the crew, for heavy/complex tasks qwen4-max is ok

(four questions were answered:)

- Which stages get qwen4-max: "Mirror + Urdu/SVG/code"
- Env precedence: "Stage env > global env > table"
- Where it lands: "Merge #975, then a new PR"
- How it is recorded: "Amend ADR-0039 + README"

(and, when the merge turned out to be blocked by the ruleset:)

- How #975 clears the required approving review: "Reviewer-account approval, then merge"

## Response snapshot

**Merging #975 first.** `gh pr merge 975 --merge` was refused: the `main` ruleset requires one
approving review and `--admin` no longer bypasses it. `--admin` is what `scripts/crew/reviewer.mjs:46`
falls back to only when no reviewer token exists, and `~/.crew/mega-book/reviewer.env` does exist, so
the crew's own path is approve-then-merge pinned to the head. #975 had no board job (it was opened by
this session, not by a crew job) and `prsToReview` skips `crew/` heads, so neither the crew's merge loop
nor an independent `pr_review` job would ever have picked it up. #974 had been approved manually by
`textbookcompk-rewiewer` with an empty body, which is not `crewApprovalBody`'s text. With the owner's
explicit choice, the approval was posted through the repository's own helpers (`readReviewerToken`,
`reviewerEnv`, `approveArgs`, `mergeArgs`) so the token never entered this session's environment or any
log, and its body states plainly that the owner directed the merge, CI is green on head 9b65170, and no
independent human or model read the diff. Merged as 38c5bc148.

**The routing change reuses the existing pattern, not a new one.** `CLAUDE_ROUTING` and
`claudeRouting(stage, env)` (`scripts/crew/workers.mjs:19-39`) already do per-stage model and effort for
the claude worker, ADR-0039 documents them, and `tests/crew/claude-routing.test.mjs` is the test shape.
The dispatcher already passes the stage (`crew.mjs:757`, the only production `.cmd(` call site), so no
dispatcher change was needed: `WORKERS.qwen.cmd` simply takes `(prompt, stage)` now.

`QWEN_ROUTING` holds model names rather than `{model, effort}` pairs because this CLI exposes `--model`
and has no `--effort` flag (checked against `qwen --help`). `qwenRouting` resolves
`CREW_QWEN_MODEL_<STAGE>`, then `CREW_QWEN_MODEL`, then the table, then `qwen3.8-flash`. The global knob
keeps working as the README and ADR-0030 already promise.

The owner chose Claude's Opus tiers plus the Urdu, SVG and code stages: 14 on `qwen4-max` (author,
salvage, review_en, review_ur, translate, figures, refresh_figures, plan_illustrations, teaser_script,
intel_distill, maint_survey, maint_refactor, maint_adr, maint_review) and 13 on `qwen3.8-flash`
(repair_en, fix, flashcards, slides, teaser_clips, media_assemble, media_publish, studio_media,
studio_publish, audio_overview, social_roundup, maint_docs, maint_skill). G3 and G5 reviews therefore
stay on the stronger model, and `illustrate` and `pr_review` still do not carry qwen at all.

**The model name was verified before it was trusted.** `qwen3.8-flash` is a real entry on the owner's
token plan in `~/.qwen/settings.json` with image and video modalities and a 1M context, so a flash-tier
job can still read rendered-page evidence. A headless run in the worktree exited 0, used its shell tool
and recorded `"model":"qwen3.8-flash"` in its session log. That smoke is a gate rather than a courtesy:
`PROVIDER_RE` (`workers.mjs:185`) matches only `model is not supported`, `failed to authenticate` and
`UNAUTHENTICATED (code 401)`, so a provider's wording for an unknown model would not cool the worker and
could spend job attempts.

**A new stage cannot silently inherit flash.** The new test pins that the two named tiers partition
exactly the stages whose chain carries qwen, so adding qwen to a chain fails the suite until the stage
is classified. That answers the negative consequence ADR-0039 already records for Claude routing ("an
unlisted stage silently gets the Sonnet default") rather than repeating it.

The work was done in a fresh worktree (`/home/a2ahs/wt/qwen-routing`, branch `crew/qwen-model-routing`)
off `origin/main` fe3a060b1, which already carries #975's media chains and the batch merge #977. PHR id
2492 was taken from that base: 2490 is the qwen worker record and 2491 is claimed by the still-open
#976, so neither was reused.

## Outcome

- ✅ Impact: the crew's fallback worker stops spending the strongest model on mechanical chores. qwen
  is last in every chain, so most of what it is asked to do is brief-following work (fix, media steps,
  social roundup, decks, docs); 13 of its 27 stages now run on flash while authoring, both review
  gates, translation, SVG work and refactoring keep qwen4-max. No chain order changed, so no stage's
  authorship moved.
- 🧪 Tests: crew suite 243 of 243 (235 before, 8 new). The new cases pin both tiers, the exact
  partition against `STAGES`, per-stage and global env precedence, the flash fallback for an absent or
  unknown stage, the `--model` argument the worker actually passes with `--yolo` retained, and that
  every routed stage exists and carries qwen. The flash model was exercised headless, not just named.
- 📁 Files: one behavior file (`scripts/crew/workers.mjs`), one new test file, `ops/crew/README.md`,
  ADR-0039 (amendment plus references), the ADR index row, one clarifying clause in ADR-0030's
  amendment, this PHR.
- 🔁 Next prompts: watch the first flash-tier crew job for gate failures and move a stage back to
  qwen4-max by override if they rise; observe a real qwen limit message and extend `QUOTA_RE`; the
  `agent_jobs` provider migration (0058) is still its own PR; decide qwen's HOME isolation; decide
  whether qwen joins `pr_review`, which is the lane that blocked #975's merge.
- 🧠 Reflection: the cheapest way to add a policy is to find the table that already encodes it. Claude
  routing gave the shape, the test, the doc section and the ADR, so this was one map, one function and
  one argument. The second lesson is about merges: a PR opened by an interactive session on a `crew/`
  branch falls between the two review paths, since the crew's merge loop only sees board jobs and
  `prsToReview` skips `crew/` heads. It merged only because the owner was asked and chose explicitly.

## Handoff (for CEO and agents)

- Shipped / changed: `QWEN_ROUTING` and `qwenRouting(stage)` in `scripts/crew/workers.mjs`;
  `WORKERS.qwen.cmd(prompt, stage)` passes `--model` per stage (qwen4-max on 14 stages, qwen3.8-flash on
  13). Precedence `CREW_QWEN_MODEL_<STAGE>` > `CREW_QWEN_MODEL` > table > flash. ADR-0039 amended, its
  index row updated, ADR-0030's amendment now points at it, `ops/crew/README.md` carries a "Qwen model
  per stage" section beside the Claude one. PR #975 merged as 38c5bc148 before this work branched.
- Decisions the team must respect: the tiers are Claude's Opus set plus translate, figures,
  refresh_figures, salvage and maint_refactor; G3/G5 reviews stay on qwen4-max; a stage added to a qwen
  chain must be classified in `tests/crew/qwen-routing.test.mjs`; this CLI has no `--effort` flag, so
  do not add effort routing without a mechanism; `--yolo` stays mandatory; qwen stays last in every
  chain and is still absent from `illustrate` and `pr_review`.
- Pending / next owner: this PR touches `scripts/` and `history/adr/`, both protected, so it needs the
  owner's approval and the same reviewer-account path #975 used. After merge the control checkout
  `/home/a2ahs/crew-system` picks it up on the next tick. Still open: the `agent_jobs` provider
  migration, `QUOTA_RE`'s missing qwen wording, qwen HOME isolation, and whether qwen should join
  `pr_review` (all three current reviewers are cooling until 2026-12-03, which is why #975 had no
  independent review available).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the merge refusal was the real one. `gh pr merge --merge` and then
  `--merge --admin` both failed against the ruleset's required approving review, and the honest options
  were put to the owner rather than worked around. Two latent ones are recorded: `PROVIDER_RE` would
  not recognise an unknown-model refusal from this provider, and `qwen3.8-flash` defaults to reasoning
  effort `xhigh` with no flag to lower it, so "light" is not necessarily cheap thinking.
- Graders run and results (PASS/FAIL): `node --test tests/crew/*.test.mjs` PASS (243/243); the
  `qwen3.8-flash` headless smoke PASS (exit 0, shell tool used, session model confirmed);
  `npm run check:no-em-dash` PASS; manual em-dash scan of changed files PASS. `npm run check:content`
  was not run because no content file changed; CI runs the full gate suite.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): after the first flash-tier crew job, compare its gate
  findings and attempt count with the qwen4-max jobs on the same stage; if a stage degrades, set
  `CREW_QWEN_MODEL_<STAGE>=qwen4-max` on the host and record the observation before changing the table.
