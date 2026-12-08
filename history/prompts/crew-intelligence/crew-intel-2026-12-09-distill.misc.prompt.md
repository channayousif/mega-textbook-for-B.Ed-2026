---
id: crew-intel-2026-12-09-distill
title: crew intel_distill INTEL unit 0
stage: misc
date: 2026-12-08
surface: agent
model: claude_crew
feature: crew-intelligence
branch: crew/intel-2026-12-09-distill
user: crew
command: crew intel_distill
labels: ["crew", "claude_crew", "intel_distill"]
links:
  spec: specs/intelligence/registry.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/intelligence/daily/2026-12-09.md
tests:
 - npm run check:content
---

## Prompt

# Crew job intel-2026-12-09-distill

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/intel-2026-12-09-distill`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Distil today's reusable intelligence (intel-distill skill) into `specs/intelligence/daily/2026-12-09.md`. These clusters grew in the last 24 hours (kind, recent count, total, signature, an example, evidence):

- [handoff] x2 recent, 2 total, since 2026-12-08: the owner must approve the script (<code> or <code>) before any notebooklm work; the sha is not yet recorded, so any edit to <code> re-opens the gate.
  example: the owner must approve the script (`pack.mjs approve-script geng-300 1 1 --by "curriculum owner"` or `/app/admin/content-packs`) before any NotebookLM work; the sha is not yet recorded, so any edit to
  evidence: job:geng-300-u01-pack_prep-t01, job:geng-300-u01-pack_prep-t02
- [failure] x1 recent, 8 total, since 2026-11-23: the worker committed only a phr (<path>/); a job must produce its stage's work, and the crew writes the phr itself
  example: the worker committed only a PHR (history/prompts/); a job must produce its stage's work, and the crew writes the PHR itself
  evidence: job:social-2026-11-26-roundup-conflict1, job:gent-401-u07-repair_en-r1-conflict1, job:gnas-301-u03-studio_media-r4
- [phr] x1 recent, 2 total, since 2026-11-26: next experiment (smallest change to try): have <code> emit the mcp's real field names (<code>, <code>, comma-joined <code>) so the upload call needs no translat
  example: next experiment (smallest change to try): have `youtube-meta.mjs` emit the MCP's real field names (`status`, `video_language`, comma-joined `tags`) so the upload call needs no translation and the tag 
  evidence: phr:history/prompts/030-media-studio/20261281-efmp301-u4-studio-media-ur-audio-uploaded.green.prompt.md, phr:history/prompts/030-media-studio/20261356-geng-300-unit-1-studio-media-r2.green.prompt.md
- [handoff] x1 recent, 1 total, since 2026-12-08: owner spot-check the six private links <url> <url> <url> <url> <url> <url> then reply <code>.
  example: owner spot-check the six private links https://youtu.be/Fre7sTw5_6c, https://youtu.be/ENYN7SBfvio, https://youtu.be/DPYt3jQonhw, https://youtu.be/7ifK57fXOBM, https://youtu.be/U2IwWi49Y7g, https://you
  evidence: job:geng-300-u01-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-08: no <course> video playlist exists on the channel, so the three videos went up without one; <code> needs the lowercase course (<code>, uppercase returns an empty
  example: no GENG-300 video playlist exists on the channel, so the three videos went up without one; `media-ledger.mjs` needs the lowercase course (`sheet geng-300 1`, uppercase returns an empty sheet).
  evidence: job:geng-300-u01-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-08: the tn items frenstwn_nc and enynnsbfvio already list public although the ledger is at qan-pass, and the study guide repeats the topic's backwards collocation l
  example: the t1 items Fre7sTw5_6c and ENYN7SBfvio already list PUBLIC although the ledger is at qa3-pass, and the study guide repeats the topic's backwards collocation line at `topic-01.mdx:52` ("commit a mist
  evidence: job:geng-300-u01-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-08: audio still at qan-pass: tn-ur, tn-en, tn-ur; youtube.upload is <path> today, held until n-n-ntn:n:nz (n:n pkt).
  example: Audio still at qa2-pass: t3-ur, t4-en, t4-ur; youtube.upload is 4/4 today, held until 2026-12-08T19:00:00Z (00:00 PKT).
  evidence: job:gnas-301-u03-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-08: mind maps still planned: tn-en, tn-en; nlm.studio is <path> today with one slot left, next allowed n-n-ntn:n:nz, so create tn-en first and leave tn-en for the n
  example: Mind maps still planned: t3-en, t4-en; nlm.studio is 5/6 today with one slot left, next allowed 2026-12-08T10:26:52Z, so create t3-en first and leave t4-en for the next media day.
  evidence: job:gnas-301-u03-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-08: nlm's default profile was expired at the start; <code> refreshed it, so run that before asking the owner to log in. tn-en-audio-pn is private at qan-pass (<url>
  example: nlm's default profile was expired at the start; `node scripts/media/nlm-health.mjs` refreshed it, so run that before asking the owner to log in. t3-en-audio-p1 is private at qa3-pass (https://youtu.be
  evidence: job:gnas-301-u03-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-08: audio <code>, <code>, <code> stay at <code>; <code> is <path> today, held until n-n-ntn:n:nz, encoded files and thumbnails ready under <code> and <code>.
  example: Audio `t3-ur`, `t4-en`, `t4-ur` stay at `qa2-pass`; `youtube.upload` is 4/4 today, held until 2026-12-08T19:00:00Z, encoded files and thumbnails ready under `~/studio-media/gnas-301/unit-03/topic-03` 
  evidence: job:gnas-301-u03-studio_media-r3
- [handoff] x1 recent, 1 total, since 2026-12-08: <code> stays <code>; <code> is <path> today, held until n-n-ntn:n:nz; create it with <code>, then download, qgn, labels, place.
  example: `t4-en-mindmap` stays `planned`; `nlm.studio` is 6/6 today, held until 2026-12-08T19:00:00Z; create it with `nlm mindmap create a32ca676-5cc0-4c60-a9b9-73410aa8ec0d --title "Risk assessment and manage
  evidence: job:gnas-301-u03-studio_media-r3
- [handoff] x1 recent, 1 total, since 2026-12-08: mind maps are source-scoped: pass <code>; without it notebooklm maps the whole unit (the brief's command omits it).
  example: Mind maps are source-scoped: pass `--source-ids <the topic's English source id>`; without it NotebookLM maps the whole unit (the brief's command omits it).
  evidence: job:gnas-301-u03-studio_media-r3
- [handoff] x1 recent, 1 total, since 2026-12-08: the topic page carries a known backwards collocation at <code>... precisely <code> ("we commit a mistake (not make a mistake)"), flagged by the earlier media jo
  example: the topic page carries a known backwards collocation at `docs/semester-300`... precisely `docs/semester-1/geng-300/unit-01/topic-01.mdx:52` ("we commit a mistake (not make a mistake)"), flagged by the
  evidence: job:geng-300-u01-pack_prep-t01
- [handoff] x1 recent, 1 total, since 2026-12-08: <code> needs <code> with <code> and <code>; the worktree symlink is untracked and should be removed if the deploy env arrives another way.
  example: `pack.mjs sync` needs `.env.local` with `DOCUSAURUS_SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`; the worktree symlink is untracked and should be removed if the deploy env arrives another way.
  evidence: job:geng-300-u01-pack_prep-t01
- [handoff] x1 recent, 1 total, since 2026-12-08: <code> is <path> for the pacific day, held until n-n-ntn:n:nz, and allows one upload per hour, so <code>, <code> and <code> (all <code>, encoded mpn and thumbna
  example: `youtube.upload` is 4/4 for the Pacific day, held until 2026-12-08T19:00:00Z, and allows one upload per hour, so `t3-ur-audio-p1`, `t4-en-audio-p1` and `t4-ur-audio-p1` (all `qa2-pass`, encoded mp4 an
  evidence: job:gnas-301-u03-studio_media-r4
- [handoff] x1 recent, 1 total, since 2026-12-08: the second account’s <course> un notebook is <code> (all eight sources; topic-n.n en source <code>); the original <code> stays on the first account and the ledg
  example: the second account’s GNAS-301 U3 notebook is `fe6bceb5-97f1-472f-9e4b-f4a5786e3287` (all eight sources; topic-3.4 EN source `60d94088-a345-480b-b75b-266384066d66`); the original `a32ca676-…` stays on 
  evidence: job:gnas-301-u03-studio_media-r4
- [handoff] x1 recent, 1 total, since 2026-12-08: <code> cookies were expired at n:nz and were refreshed from davinci; re-run <code> before the next notebooklm batch.
  example: `nlm` cookies were expired at 18:07Z and were refreshed from davinci; re-run `node scripts/media/nlm-health.mjs` before the next NotebookLM batch.
  evidence: job:gnas-301-u03-studio_media-r4
- [handoff] x1 recent, 1 total, since 2026-12-08: the four <code> hooks sit on the word-parts, four-processes, four-structures and misconception blocks; the four-structures and misconception blocks are the stro
  example: the four `[SHORT-CANDIDATE]` hooks sit on the word-parts, four-processes, four-structures and misconception blocks; the four-structures and misconception blocks are the strongest Shorts.
  evidence: job:geng-300-u01-pack_prep-t02
- [handoff] x1 recent, 1 total, since 2026-12-08: <code> needs <code>; this worktree's symlink is untracked and should be removed if the deploy env arrives another way.
  example: `pack.mjs sync` needs `.env.local`; this worktree's symlink is untracked and should be removed if the deploy env arrives another way.
  evidence: job:geng-300-u01-pack_prep-t02
- [phr] x1 recent, 1 total, since 2026-12-08: failure modes observed: a first draft of the script claimed "abbreviation" as the common mistake for clippings, which the topic page never mentions; it was repl
  example: failure modes observed: a first draft of the script claimed "abbreviation" as the common mistake for clippings, which the topic page never mentions; it was replaced with a distinction the page does su
  evidence: phr:history/prompts/038-content-pack-v2/20261361-geng-300-u01-t2-pack_prep.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-08: next experiment (smallest change to try): have <code> read the env from a documented shared path (or print the exact two keys it needs) instead of failing with 
  example: next experiment (smallest change to try): have `pack.mjs sync` read the env from a documented shared path (or print the exact two keys it needs) instead of failing with a bare ENOENT, so a fresh workt
  evidence: phr:history/prompts/038-content-pack-v2/20261360-geng-300-u01-t1-pack_prep.green.prompt.md

Follow `.claude/skills/intel-distill/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/intelligence/daily/2026-12-09.md` only.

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
- (intel-2026-12-08-distill, intel_distill, claude_crew) The strongest claim in C3 rests on `g3UnitChanges` being pass-only; if the survey promotes it, the same helper already exists and only its guard and `stagesFor`'s use of it change.
- (intel-2026-12-08-distill, intel_distill, claude_crew) C2's gateway-vs-delivery contradiction (`openclaw channels status` says WhatsApp linked and healthy while `send` gets "No active WhatsApp Web listener") is a host fact I could not resolve from the repo; the owner must relink or disable the channel before any code fix is measurable.
- (intel-2026-12-08-distill, intel_distill, claude_crew) I did not touch the 61 tracked flashcards decks or the frozen-spec divergences; both are already deferred by earlier surveys and did not grow enough in this window to re-propose.
- (intel-2026-12-02-distill, intel_distill, claude_crew) The nlm-health W49 M3 reuse fix (d1ee5fe45) was synced to the live crew-system checkout at 07:15 on 2026-12-07, after the last failing probe (07:03 PKT), so the next probe decides whether C2 retires.
- (intel-2026-12-02-distill, intel_distill, claude_crew) C5's proposed sources-register gate would fail 5 GUHQ-301 units on main until repaired; it needs a repair pass or an opt-in window before adoption.


## Response snapshot

Distilled 21 growing clusters into 7 reusable-intelligence candidates in `specs/intelligence/daily/2026-12-09.md`, committed on the branch.

## Outcome

- Impact: intel_distill for INTEL Unit 0 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 1 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Distilled 21 growing clusters into 7 reusable-intelligence candidates in `specs/intelligence/daily/2026-12-09.md`, committed on the branch.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - the strongest candidate (C1) is the PHR-only detector still rejecting a legitimate pacing hold-stop (`gnas-301-u03-studio_media-r4`) and a no-op merge fix (`gent-401-u07-repair_en-r1-conflict1`); fixing it weakens I-0002/I-0041, so it needs a survey task and the owner.
  - C2 and C7 both turn on the two-account NotebookLM design; the studio-media brief still tells workers to ask the owner for a login that `nlm-health.mjs` refreshes, and a mid-unit lane change orphans the ledger's notebook.
  - the owner gates and pacing holds in this window are normal Media Studio state, not defects; the planner already withholds a pack whose first open stage is `waiting-owner`.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
