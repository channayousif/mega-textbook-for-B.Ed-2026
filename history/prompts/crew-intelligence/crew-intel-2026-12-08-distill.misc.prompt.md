---
id: crew-intel-2026-12-08-distill
title: crew intel_distill INTEL unit 0
stage: misc
date: 2026-12-07
surface: agent
model: claude_crew
feature: crew-intelligence
branch: crew/intel-2026-12-08-distill
user: crew
command: crew intel_distill
labels: ["crew", "claude_crew", "intel_distill"]
links:
  spec: specs/intelligence/registry.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/intelligence/daily/2026-12-08.md
tests:
 - npm run check:content
---

## Prompt

# Crew job intel-2026-12-08-distill

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/intel-2026-12-08-distill`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Distil today's reusable intelligence (intel-distill skill) into `specs/intelligence/daily/2026-12-08.md`. These clusters grew in the last 24 hours (kind, recent count, total, signature, an example, evidence):

- [cron] x236 recent, 236 total, since 2026-12-06: typeerror: ((intermediate value) || "").slice is not a function
  example: TypeError: ((intermediate value) || "").slice is not a function
  evidence: cron.log
- [cron] x194 recent, 194 total, since 2026-12-06: intel: typeerror: h.slice is not a function
  example: intel: TypeError: h.slice is not a function
  evidence: cron.log
- [cron] x70 recent, 70 total, since 2026-12-06: notify whatsapp failed: gatewayclientrequesterror: outbounddeliveryerror: no active whatsapp web listener (account: default). start the gateway, then link whats
  example: notify whatsapp failed: GatewayClientRequestError: OutboundDeliveryError: No active WhatsApp Web listener (account: default). Start the gateway, then link WhatsApp with: openclaw channels login --chan
  evidence: cron.log
- [cron] x3 recent, 52 total, since 2026-11-28: nlm second: failing (login expired; failed: tunnel failed: bind [n.n.n.n]:n: address already in use
  example: nlm second: FAILING (login expired; failed: tunnel failed: bind [127.0.0.1]:18803: Address already in use
  evidence: cron.log
- [cron] x3 recent, 3 total, since 2026-12-06: typeerror: h.slice is not a function
  example: TypeError: h.slice is not a function
  evidence: cron.log
- [handoff] x2 recent, 2 total, since 2026-12-07: render-review and an print inspection remain unverified until production is rebuilt from a commit that includes the unit n banner (currently <sha>).
  example: Render-review and A4 print inspection remain unverified until production is rebuilt from a commit that includes the Unit 7 banner (currently 366019f8a).
  evidence: job:gent-401-u07-repair_en-r1, job:gent-401-u07-repair_en-r1-conflict1
- [failure] x1 recent, 187 total, since 2026-10-28: left out of the batch: <path> conflicts with main (<path>).; merge fix queued
  example: left out of the batch: crew/gnas-301-u04-review_en conflicts with main (specs/content/gnas-301/tasks.md).; merge fix queued
  evidence: job:efmp-302-u04-flashcards, job:efmp-305-u02-flashcards, job:gent-401-u07-repair_en-r1
- [failure] x1 recent, 17 total, since 2026-10-19: could not join a batch after n merge fixes
  example: could not join a batch after 5 merge fixes
  evidence: job:efpg-401-u03-author, job:efpg-401-u05-author, job:efmp-408-u04-author
- [failure] x1 recent, 7 total, since 2026-11-23: the worker committed only a phr (<path>/); a job must produce its stage's work, and the crew writes the phr itself
  example: the worker committed only a PHR (history/prompts/); a job must produce its stage's work, and the crew writes the PHR itself
  evidence: job:efmp-301-u04-studio_media, job:social-2026-11-26-roundup-conflict1, job:gent-401-u07-repair_en-r1-conflict1
- [handoff] x1 recent, 2 total, since 2026-11-28: render and print inspection stays unverified; it needs this commit deployed (or an owner-run build) and a permitted render job.
  example: Render and print inspection stays unverified; it needs this commit deployed (or an owner-run build) and a permitted render job.
  evidence: job:efmp-409-u03-repair_en, job:efmp-409-u03-repair_en-r1
- [handoff] x1 recent, 2 total, since 2026-11-28: gn should check the changed urdu (topics <path>, mcq options and keys, fig-un-n and fig-un-n labels and alt text); fig-un-n.ur.svg box-title punctuation needs a
  example: G5 should check the changed Urdu (topics 5.1/5.2, MCQ options and keys, fig-U5-1 and fig-U5-3 labels and alt text); fig-U5-3.ur.svg box-title punctuation needs a browser check.
  evidence: job:gent-401-u05-repair_en-conflict1, job:gent-401-u05-repair_en-r1
- [phr] x1 recent, 1 total, since 2026-12-06: reflection: the n-n-n publish job was queued for a post the n-n-n job had not yet reached; the shared host ledger means the later run is a no-op publish. the pr
  example: reflection: the 2026-12-04 publish job was queued for a post the 2026-12-01 job had not yet reached; the shared host ledger means the later run is a no-op publish. The prior attempt's Antigravity OAut
  evidence: phr:history/prompts/031-social-updates/20261355-publish-2026-12-04-no-approved-post.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-06: failure modes observed: two publish jobs can be queued for the same approved post; the shared host ledger makes the second a no-op. the earlier attempts failed 
  example: failure modes observed: two publish jobs can be queued for the same approved post; the shared host ledger makes the second a no-op. The earlier attempts failed on an Antigravity eligibility check, not
  evidence: phr:history/prompts/031-social-updates/20261355-publish-2026-12-04-no-approved-post.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-06: next experiment (smallest change to try): have the publish phase skip queueing when <code> is already covered by an in-flight or ready publish job.
  example: next experiment (smallest change to try): have the publish phase skip queueing when `pending(L).toPublish` is already covered by an in-flight or ready publish job.
  evidence: phr:history/prompts/031-social-updates/20261355-publish-2026-12-04-no-approved-post.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-06: failure modes observed: the prior attempt's <code> authentication timeout does not affect this path.
  example: failure modes observed: the prior attempt's `agy` authentication timeout does not affect this path.
  evidence: phr:history/prompts/031-social-updates/20261354-publish-2026-11-28-feature.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-06: reflection: auth-shaped refusals keep appearing in new wordings. classifying them by exit pattern, not by text, would be more robust.
  example: reflection: auth-shaped refusals keep appearing in new wordings. Classifying them by exit pattern, not by text, would be more robust.
  evidence: phr:history/prompts/general/20261354-crew-agy-eligibility-cooling.general.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-06: failure modes observed: an auth failure was counted as a work failure; health showed ok while every run failed.
  example: failure modes observed: an auth failure was counted as a work failure; health showed ok while every run failed.
  evidence: phr:history/prompts/general/20261354-crew-agy-eligibility-cooling.general.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-06: next experiment (smallest change to try): mark a worker down after n consecutive provider refusals.
  example: next experiment (smallest change to try): mark a worker down after N consecutive provider refusals.
  evidence: phr:history/prompts/general/20261354-crew-agy-eligibility-cooling.general.prompt.md
- [handoff] x1 recent, 1 total, since 2026-12-07: the only blocker to a <code> is <code> section d hardcoding <code> for the five webp illustrations; that is a repo tooling fix outside this unit's content scope
  example: The only blocker to a `pass` is `scripts/render-inspect.mjs` section D hardcoding `.svg` for the five WebP illustrations; that is a repo tooling fix outside this unit's content scope, so do not repair
  evidence: job:efpg-402-u08-review_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-07: <code> asks for fig-un-n "from a bound source"; the unit now discloses the four-era periodization as its own synthesis and records the deviation in <code>. a fu
  example: `content-spec.md:535` asks for fig-U8-10 "from a bound source"; the unit now discloses the four-era periodization as its own synthesis and records the deviation in `sources/unit-08.md`. A future job t
  evidence: job:efpg-402-u08-review_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-07: the urdu mirror is gn scope and stays <code>; the english repairs were mirrored into it, but no gn review has run.
  example: The Urdu mirror is G5 scope and stays `translation_status: draft`; the English repairs were mirrored into it, but no G5 review has run.
  evidence: job:efpg-402-u08-review_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: the sep bound notes under <code> still describe the curriculum and habituation detail as sep-supported while <code> attributes it to the primary works; a fresh 
  example: The SEP bound notes under `specs/content/efmp-409/sources/texts/` still describe the curriculum and habituation detail as SEP-supported while `sources/unit-03.md` attributes it to the primary works; a
  evidence: job:efmp-409-u03-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: mcq-n is traced to un-n; if a fresh reviewer prefers un-n for the comparative item, it is a one-line trace change.
  example: MCQ-06 is traced to U3-18; if a fresh reviewer prefers U3-17 for the comparative item, it is a one-line trace change.
  evidence: job:efmp-409-u03-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: the latest report is stale (input hashes match pre-repair head <sha>), so a fresh independent gn review of the repaired content is still required before gn can 
  example: The latest report is stale (input hashes match pre-repair HEAD 0cbed86b), so a fresh independent G3 review of the repaired content is still required before G3 can close.
  evidence: job:efpc-411-u03-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: <path> inspection (npx, table scrolling, an print, figure clipping) stays open and unverifiable under the crew brief; deployed sha also differs from reviewed he
  example: Render/print inspection (360px, table scrolling, A4 print, figure clipping) stays open and unverifiable under the crew brief; deployed SHA also differs from reviewed HEAD.
  evidence: job:efpc-411-u03-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: do not re-converge the emis codes (boys school <sha>, gges qasimabad <sha>); fig-un-n deliberately stays two-style because the activity now uses the taught thre
  example: Do not re-converge the EMIS codes (boys school 418010207, GGES Qasimabad 418010204); fig-U3-6 deliberately stays two-style because the activity now uses the taught three-style typology.
  evidence: job:efpc-411-u03-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: gn no longer needs the advisory fn stale-mirror check (<code> is repaired); adr-n's two-cycle limit is reached, so a further repair-and-review cycle needs owner
  example: G5 no longer needs the advisory F5 stale-mirror check (`i18n/.../topic-03.mdx:54` is repaired); ADR-0019's two-cycle limit is reached, so a further repair-and-review cycle needs owner authorization in
  evidence: job:efpg-402-u02-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: <code> deliberately names s-n-a-n once to record the collision; do not clean it up. verification evidence is in the git-ignored <code>.
  example: `sources/unit-02.md` deliberately names S-08-A-14 once to record the collision; do not clean it up. Verification evidence is in the git-ignored `.crew/r1/ncp-verification-20261207.md`.
  evidence: job:efpg-402-u02-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: render-review stays unavailable because deployed sha <sha> differs from this branch; re-run render-inspect only after a deploy carries these bytes.
  example: render-review stays unavailable because deployed SHA fb0d3899 differs from this branch; re-run render-inspect only after a deploy carries these bytes.
  evidence: job:efpg-402-u06-repair_en
- [handoff] x1 recent, 1 total, since 2026-12-06: the cpsc-niosh-n bound excerpt treats un-n layout only in passing (exits, aisle ways, ventilation, cut-offs), so un-n still leans on the unread kochhar-science.
  example: the cpsc-niosh-2006 bound excerpt treats U6-02 layout only in passing (exits, aisle ways, ventilation, cut-offs), so U6-02 still leans on the unread kochhar-science.
  evidence: job:efpg-402-u06-repair_en
- [handoff] x1 recent, 1 total, since 2026-12-06: minhas-n-lab turned out to be retrievable (diamond oa, carc n(n) n-n), superseding the earlier "unretrievable" note.
  example: minhas-2025-lab turned out to be retrievable (diamond OA, CARC 4(4) 11-14), superseding the earlier "unretrievable" note.
  evidence: job:efpg-402-u06-repair_en
- [handoff] x1 recent, 1 total, since 2026-12-07: render-review stays unavailable (deployed sha differs from the reviewed head on <code> and <code>), so visual accessibility remains unverified; this is a <path>
  example: render-review stays unavailable (deployed SHA differs from the reviewed HEAD on `index.mdx` and `fig-U7-11.webp`), so visual accessibility remains unverified; this is a deploy-identity/tooling limitat
  evidence: job:efpg-402-u07-repair_en
- [handoff] x1 recent, 1 total, since 2026-12-07: the gn report's <code> still records the old mcq key <path>; the repaired key is <path> (d,a,b,c,d,a,b,c,d,b), so a fresh reviewer must re-solve rather than reu
  example: the G3 report's `assessment-solutions.md` still records the old MCQ key A1/B8/C1/D0; the repaired key is A2/B3/C2/D3 (D,A,B,C,D,A,B,C,D,B), so a fresh reviewer must re-solve rather than reuse that der
  evidence: job:efpg-402-u07-repair_en
- [handoff] x1 recent, 1 total, since 2026-12-07: <code> and <code> now credit <code> only with the <path> context for un-n and un-n; the depth gate's scope-agreement check depends on that exact id set, so keep
  example: `sources/unit-07.md` and `coverage/unit-07.md` now credit `ncp-science-2022` only with the SLO/curriculum context for U7-01 and U7-04; the depth gate's scope-agreement check depends on that exact ID s
  evidence: job:efpg-402-u07-repair_en
- [handoff] x1 recent, 1 total, since 2026-12-06: fn partly open: no bound source documents the lawyers' movement (topic n.n, fig-un-n, rrq n, erq n); the shared note <path> is bound to unit n and still carries
  example: F1 partly open: no bound source documents the Lawyers' Movement (Topic 5.3, fig-U5-6, RRQ 10, ERQ 3); the shared note sources/texts/batool-2019-civil-society.md is bound to Unit 2 and still carries th
  evidence: job:gcce-400-u05-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: fn <path> inspection stays unverified until a deploy matching head; the report's manifest matches current bytes, so a fresh independent gn run against current b
  example: F8 render/A4 inspection stays unverified until a deploy matching HEAD; the report's manifest matches current bytes, so a fresh independent G3 run against current bytes is still required.
  evidence: job:gcce-400-u05-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: the mcq rebalance left the key as the longest option in n of n items (not a report finding); a fresh reviewer may flag the option-length cue.
  example: The MCQ rebalance left the key as the longest option in 7 of 10 items (not a report finding); a fresh reviewer may flag the option-length cue.
  evidence: job:gcce-400-u05-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: the report re-states the <sha> findings against bytes <sha> already repaired, so a fresh gn run will likely re-derive the same stale findings unless it is given
  example: The report re-states the 20261127 findings against bytes c557821ca already repaired, so a fresh G3 run will likely re-derive the same stale findings unless it is given a manifest bound to a post-c5578
  evidence: job:geng-301-u04-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: the frozen content-spec unit n topic <path> plan still omits fig-un-n..n and still maps <path>; the brief forbids editing an approved spec, so that stays an own
  example: The frozen content-spec Unit 4 topic list/figure plan still omits fig-U4-7..10 and still maps UNESCO2022/openstax2021; the brief forbids editing an approved spec, so that stays an owner ruling.
  evidence: job:geng-301-u04-repair_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-06: gn remains unticked and unsigned (adr-n); narrow-viewport and an-print inspection is still unverified because the deployed build lags head.
  example: G3 remains unticked and unsigned (ADR-0019); narrow-viewport and A4-print inspection is still unverified because the deployed build lags HEAD.
  evidence: job:geng-301-u04-repair_en-r1

Follow `.claude/skills/intel-distill/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/intelligence/daily/2026-12-08.md` only.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. The acceptance checks in your task pass; `npm run check:content` reports nothing new against origin/main;
   any `node --test tests/crew/*.test.mjs` or unit tests covering what you changed pass.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Notes from earlier jobs on this unit
- (intel-2026-12-02-distill, intel_distill, claude_crew) The nlm-health W49 M3 reuse fix (d1ee5fe45) was synced to the live crew-system checkout at 07:15 on 2026-12-07, after the last failing probe (07:03 PKT), so the next probe decides whether C2 retires.
- (intel-2026-12-02-distill, intel_distill, claude_crew) C5's proposed sources-register gate would fail 5 GUHQ-301 units on main until repaired; it needs a repair pass or an opt-in window before adoption.
- (intel-2026-12-02-distill, intel_distill, claude_crew) 61 generated decks under `static/studio/flashcards/` are still tracked; `git rm -r --cached static/studio/flashcards/` is still pending (C6).
- (intel-2026-12-01-distill, intel_distill, qwen) The vercel MCP entry in ~/.qwen/settings.json points at a web page, not an MCP endpoint; 44 harvest signals a day are startup noise (2026-12-01 C1) and intel.mjs LOG_NOISE does not filter them.
- (intel-2026-12-01-distill, intel_distill, qwen) nlm-health's one-off 18803 tunnel collides with the persistent davinci media tunnel, so the second NotebookLM lane stays idle until the script reuses the forward and the owner re-logs the account (C2).


## Response snapshot

Wrote `specs/intelligence/daily/2026-12-08.md` with nine evidence-backed candidates, the strongest being the unmigrated raw history slice in `reap`, the standing WhatsApp delivery failure, and the planner's missing report-manifest staleness check.

## Outcome

- Impact: intel_distill for INTEL Unit 0 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 1 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Wrote `specs/intelligence/daily/2026-12-08.md` with nine evidence-backed candidates, the strongest being the unmigrated raw history slice in `reap`, the standing WhatsApp delivery failure, and the planner's missing report-manifest staleness check.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The strongest claim in C3 rests on `g3UnitChanges` being pass-only; if the survey promotes it, the same helper already exists and only its guard and `stagesFor`'s use of it change.
  - C2's gateway-vs-delivery contradiction (`openclaw channels status` says WhatsApp linked and healthy while `send` gets "No active WhatsApp Web listener") is a host fact I could not resolve from the repo; the owner must relink or disable the channel before any code fix is measurable.
  - I did not touch the 61 tracked flashcards decks or the frozen-spec divergences; both are already deferred by earlier surveys and did not grow enough in this window to re-propose.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
