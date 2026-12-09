---
id: crew-intel-2026-12-10-distill
title: crew intel_distill INTEL unit 0
stage: misc
date: 2026-12-09
surface: agent
model: claude_crew
feature: crew-intelligence
branch: crew/intel-2026-12-10-distill
user: crew
command: crew intel_distill
labels: ["crew", "claude_crew", "intel_distill"]
links:
  spec: specs/intelligence/registry.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/intelligence/daily/2026-12-10.md
tests:
 - npm run check:content
---

## Prompt

# Crew job intel-2026-12-10-distill

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/intel-2026-12-10-distill`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Distil today's reusable intelligence (intel-distill skill) into `specs/intelligence/daily/2026-12-10.md`. These clusters grew in the last 24 hours (kind, recent count, total, signature, an example, evidence):

- [failure] x2 recent, 3 total, since 2026-11-25: worker exited -n:
  example: worker exited -1:
  evidence: job:efmp-408-u05-illustrate, job:efmp-301-u04-pack_make-t01
- [failure] x1 recent, 9 total, since 2026-11-23: the worker committed only a phr (<path>/); a job must produce its stage's work, and the crew writes the phr itself
  example: the worker committed only a PHR (history/prompts/); a job must produce its stage's work, and the crew writes the PHR itself
  evidence: job:gent-401-u07-repair_en-r1-conflict1, job:gnas-301-u03-studio_media-r4, job:efmp-302-u01-studio_media-r6
- [phr] x1 recent, 1 total, since 2026-12-08: failure modes observed: a first draft of the script claimed "abbreviation" as the common mistake for clippings, which the topic page never mentions; it was repl
  example: failure modes observed: a first draft of the script claimed "abbreviation" as the common mistake for clippings, which the topic page never mentions; it was replaced with a distinction the page does su
  evidence: phr:history/prompts/038-content-pack-v2/20261361-geng-300-u01-t2-pack_prep.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-08: next experiment (smallest change to try): have <code> read the env from a documented shared path (or print the exact two keys it needs) instead of failing with 
  example: next experiment (smallest change to try): have `pack.mjs sync` read the env from a documented shared path (or print the exact two keys it needs) instead of failing with a bare ENOENT, so a fresh workt
  evidence: phr:history/prompts/038-content-pack-v2/20261360-geng-300-u01-t1-pack_prep.green.prompt.md
- [handoff] x1 recent, 1 total, since 2026-12-08: <code> and <code> stay at <code>; <code> is held until n-n-ntn:n:nz and allows one upload per hour, so they need two separate hours (encoded mpn and thumbnail r
  example: `t4-en-audio-p1` and `t4-ur-audio-p1` stay at `qa2-pass`; `youtube.upload` is held until 2026-12-08T21:03:54Z and allows one upload per hour, so they need two separate hours (encoded mp4 and thumbnail
  evidence: job:gnas-301-u03-studio_media-r5
- [handoff] x1 recent, 1 total, since 2026-12-08: metadata for both is pre-generated in <code> and <code> (playlists <code> / <code>); <code> needs a built <code>, which is git-ignored, so run <code> first.
  example: metadata for both is pre-generated in `.crew/t4-en-meta.json` and `.crew/t4-ur-meta.json` (playlists `PLLdTwYdZvUFc` / `PLH7WvExVOw8U`); `youtube-meta.mjs` needs a built `static/content-index.json`, w
  evidence: job:gnas-301-u03-studio_media-r5
- [handoff] x1 recent, 1 total, since 2026-12-08: once both reach <code>, run <code>; the owner sheet's must-hear list is n items (tn-en-video, tn-ur-video, tn-en-audio, tn-ur-audio, tn-ur-audio, tn-ur-audio) a
  example: once both reach `qa3-pass`, run `node scripts/notebook-studio/media-ledger.mjs sheet gnas-301 3`; the owner sheet's must-hear list is 6 items (t1-en-video, t1-ur-video, t1-en-audio, t1-ur-audio, t2-ur
  evidence: job:gnas-301-u03-studio_media-r5
- [handoff] x1 recent, 1 total, since 2026-12-08: owner spot-check list (n must-hear): <url> · <url> · <url> · <url> · <url> · <url> · <url> - reply <code>
  example: Owner spot-check list (7 must-hear): https://youtu.be/l3sREFNZwKA · https://youtu.be/fP-E-FjaIOc · https://youtu.be/9nkUjk1sPYQ · https://youtu.be/O3gwH8nqS5w · https://youtu.be/lcMoSPPj95E · https://
  evidence: job:gnas-301-u03-studio_media-r6
- [handoff] x1 recent, 1 total, since 2026-12-08: all n uploads are private; only the owner's approval opens <code>. the n px <path> embed check is still deferred to the placement build, as on the earlier items
  example: All 10 uploads are private; only the owner's approval opens `studio_publish`. The 390 px EN/UR embed check is still deferred to the placement build, as on the earlier items.
  evidence: job:gnas-301-u03-studio_media-r6
- [handoff] x1 recent, 1 total, since 2026-12-08: the youtube-uploader mcp still mangles the <code> array, so each new upload needs the n-quota <code> in-place repair (done for both new items).
  example: The youtube-uploader MCP still mangles the `tags` array, so each new upload needs the 50-quota `yt-describe.mjs` in-place repair (done for both new items).
  evidence: job:gnas-301-u03-studio_media-r6
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> is <path> for the pkt day (next n-n-ntn:n:nz) and <code> is at its <path> cap (next n-n-ntn:n:nz), so no upload or creation slot is open now.
  example: `youtube.upload` is 4/4 for the PKT day (next 2026-12-09T19:00:00Z) and `nlm.studio` is at its 2/hour cap (next 2026-12-09T01:01:01Z), so no upload or creation slot is open now.
  evidence: job:efmp-302-u01-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-09: still <code> and needing an upload slot: tn-en, tn-ur, tn-en, tn-ur, tn-en, tn-ur audio plus <code> (<code>); still <code>: tn-ur-video, <path> mind maps, both 
  example: still `qa2-pass` and needing an upload slot: t2-en, t2-ur, t3-en, t3-ur, t4-en, t4-ur audio plus `t1-en-video` (`t1-en-video.yt.mp4`); still `planned`: t1-ur-video, t3/t4 mind maps, both study guides.
  evidence: job:efmp-302-u01-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-09: nlm auth expires every n-n min on this host; run <code> before the next notebooklm batch (failed calls did not consume a pacing slot).
  example: nlm auth expires every 20-30 min on this host; run `node scripts/media/nlm-health.mjs` before the next NotebookLM batch (failed calls did not consume a pacing slot).
  evidence: job:efmp-302-u01-studio_media-r2
- [handoff] x1 recent, 1 total, since 2026-12-09: ci ene on pr #n must re-run and confirm; the underline (not contrast) is what satisfies axe <code>.
  example: CI e2e on PR #1072 must re-run and confirm; the underline (not contrast) is what satisfies axe `link-in-text-block`.
  evidence: job:batch-20261209-0031-cifix1
- [handoff] x1 recent, 1 total, since 2026-12-09: the un-underlined anchor is on <code> (via <code>), so any other branch based on main stays red at this audit until it takes this fix or main does.
  example: The un-underlined anchor is on `origin/main` (via `3f3144fb8`), so any other branch based on main stays red at this audit until it takes this fix or main does.
  evidence: job:batch-20261209-0031-cifix1
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> is <path> and <code> is <path> for the pkt day, both held until <code>; the next media run after that reset can create and upload.
  example: `nlm.studio` is 6/6 and `youtube.upload` is 4/4 for the PKT day, both held until `2026-12-09T19:00:00Z`; the next media run after that reset can create and upload.
  evidence: job:efmp-302-u01-studio_media-r3
- [handoff] x1 recent, 1 total, since 2026-12-09: still <code> and needing an upload slot: <code> audio, <code> (<code>) and <code> (<code>); still <code> and needing a creation slot: <code>, <code>, <code>.
  example: still `qa2-pass` and needing an upload slot: `t2-en/t2-ur/t3-en/t3-ur/t4-en/t4-ur` audio, `t1-en-video` (`t1-en-video.yt.mp4`) and `t1-ur-video` (`t1-ur-video.yt.mp4`); still `planned` and needing a c
  evidence: job:efmp-302-u01-studio_media-r3
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> (<code>) reads <code> on the channel though the ledger has it at <code>; confirm with the owner before the sheet. nlm auth expires every n-n min, so run 
  example: `1EDcts9vRag` (`t1-en-audio-p1`) reads `public` on the channel though the ledger has it at `qa3-pass`; confirm with the owner before the sheet. nlm auth expires every 20-30 min, so run `node scripts/m
  evidence: job:efmp-302-u01-studio_media-r3
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> next creation allowed n-n-ntn:n:nz (n:n pkt, next media-hours opening); <code> is <path> for the pacific day, held until n-n-ntn:n:nz.
  example: `nlm2.studio` next creation allowed 2026-12-09T10:00:00Z (15:00 PKT, next media-hours opening); `youtube.upload` is 4/4 for the Pacific day, held until 2026-12-09T19:00:00Z.
  evidence: job:efmp-302-u01-studio_media-r4
- [handoff] x1 recent, 1 total, since 2026-12-09: still <code> and needing a creation slot: <code>, <code>; still <code> and needing an upload slot: <code> audio, <code> (<code>), <code> (<code>).
  example: still `planned` and needing a creation slot: `t1-en-studyguide`, `t1-ur-studyguide`; still `qa2-pass` and needing an upload slot: `t2-en/t2-ur/t3-en/t3-ur/t4-en/t4-ur` audio, `t1-en-video` (`t1-en-vid
  evidence: job:efmp-302-u01-studio_media-r4
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> (<code>) reads <code> on the channel though the ledger has it at <code>; confirm with the owner before the sheet. <code> has no <code> flag, so this job 
  example: `1EDcts9vRag` (`t1-en-audio-p1`) reads `public` on the channel though the ledger has it at `qa3-pass`; confirm with the owner before the sheet. `nlm download <type>` has no `--profile` flag, so this j
  evidence: job:efmp-302-u01-studio_media-r4
- [phr] x1 recent, 1 total, since 2026-12-09: failure modes observed: a newly added inline link in admin prose is indistinguishable by colour alone because infima sets <code>; axe <code> fails whenever live
  example: failure modes observed: a newly added inline link in admin prose is indistinguishable by colour alone because Infima sets `--ifm-link-decoration: none`; axe `link-in-text-block` fails whenever live qu
  evidence: phr:history/prompts/general/20261362-batch-20261209-0031-cifix1-e2e-pack-gate-link.general.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-09: next experiment (smallest change to try): a global admin css rule underlining links in <code> would cover future inline links in one place instead of per-anchor
  example: next experiment (smallest change to try): a global admin CSS rule underlining links in `.dashboard-shell__main p` would cover future inline links in one place instead of per-anchor inline styles.
  evidence: phr:history/prompts/general/20261362-batch-20261209-0031-cifix1-e2e-pack-gate-link.general.prompt.md
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> is <path> for the pkt day, held until n-n-ntn:n:nz; the next media run uploads the eight <code> items private (<code>, <code>, <code> audio), qgns them, 
  example: `youtube.upload` is 4/4 for the PKT day, held until 2026-12-09T19:00:00Z; the next media run uploads the eight `qa2-pass` items private (`t1-en-video`, `t1-ur-video`, `t2-en/t2-ur/t3-en/t3-ur/t4-en/t4
  evidence: job:efmp-302-u01-studio_media-r5
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> (<code>) reads <code> on the channel though the ledger has it at <code>; confirm with the owner before the sheet.
  example: `1EDcts9vRag` (`t1-en-audio-p1`) reads `public` on the channel though the ledger has it at `qa3-pass`; confirm with the owner before the sheet.
  evidence: job:efmp-302-u01-studio_media-r5
- [handoff] x1 recent, 1 total, since 2026-12-09: the <code> profile's nlm cookies expire every n-n min; run <code> before the next notebooklm batch.
  example: the `second` profile's nlm cookies expire every 20-30 min; run `node scripts/media/nlm-health.mjs` before the next NotebookLM batch.
  evidence: job:efmp-302-u01-studio_media-r5
- [handoff] x1 recent, 1 total, since 2026-12-09: post <code> is <code> and waits on the owner's <code> (card at <url> its only source is pr #n.
  example: Post `2026-12-09-feature` is `drafted` and waits on the owner's `crew post 2026-12-09-feature` (card at https://api.textbook.com.pk/storage/v1/object/public/social-cards/2026-12-09-feature.jpg); its o
  evidence: job:social-2026-12-09-roundup
- [handoff] x1 recent, 1 total, since 2026-12-09: ci's build job must re-run and confirm on pr #n; the local <code> does not scan <code>, so it passes even on the unfixed file, and only the built copy ci scans 
  example: CI's build job must re-run and confirm on PR #1076; the local `check:no-answer-keys` does not scan `static/studio`, so it passes even on the unfixed file, and only the built copy CI scans catches this
  evidence: job:batch-20261209-1130-cifix1
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> and its <code> contain "a correct answer to an unplanned question"; the gate skips <code>, so it is not a finding today, but a future text-scanning figur
  example: `static/img/figures/efmp-302/unit-04/fig-U4-4.svg` and its `.dark.svg` contain "A correct answer to an unplanned question"; the gate skips `.svg`, so it is not a finding today, but a future text-scann
  evidence: job:batch-20261209-1130-cifix1
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> is <path> for the pkt day, held until n-n-ntn:n:nz; the eight <code> items are ready and go private in this order, running <code> before each and <code> 
  example: `youtube.upload` is 4/4 for the PKT day, held until 2026-12-09T19:00:00Z; the eight `qa2-pass` items are ready and go private in this order, running `pacing.mjs check youtube.upload` before each and `
  evidence: job:efmp-302-u01-studio_media-r6
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> (<code>) is <code> on the channel though the ledger has it at <code>; do not change it, confirm with the owner before the sheet. also <code> silently ret
  example: `1EDcts9vRag` (`t1-en-audio-p1`) is `public` on the channel though the ledger has it at `qa3-pass`; do not change it, confirm with the owner before the sheet. Also `media-ledger.mjs status EFMP-302 1`
  evidence: job:efmp-302-u01-studio_media-r6
- [handoff] x1 recent, 1 total, since 2026-12-09: the ur study guide still has no reflective-cycle steps, so en and ur now differ there; the next job may want to add the urdu cycle for parity.
  example: The UR study guide still has no reflective-cycle steps, so EN and UR now differ there; the next job may want to add the Urdu cycle for parity.
  evidence: job:efmp-302-u01-studio_media-r6
- [phr] x1 recent, 1 total, since 2026-12-09: failure modes observed: the studio study-guide placer strips answer-key sections but left the inline phrase "answer key" in a prose example, which the build-out
  example: failure modes observed: the Studio study-guide placer strips answer-key sections but left the inline phrase "answer key" in a prose example, which the build-output answer-key gate caught.
  evidence: phr:history/prompts/efmp-302/crew-batch-20261209-1130-cifix1.misc.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-09: next experiment (smallest change to try): extend <code>'s section cleaner to also catch the inline phrase, or add <code> to the local answer-key scan so this cl
  example: next experiment (smallest change to try): extend `place-media`'s section cleaner to also catch the inline phrase, or add `static/studio` to the local answer-key scan so this class of leak is caught be
  evidence: phr:history/prompts/efmp-302/crew-batch-20261209-1130-cifix1.misc.prompt.md

Follow `.claude/skills/intel-distill/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/intelligence/daily/2026-12-10.md` only.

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
- (intel-2026-12-09-distill, intel_distill, claude_crew) the strongest candidate (C1) is the PHR-only detector still rejecting a legitimate pacing hold-stop (`gnas-301-u03-studio_media-r4`) and a no-op merge fix (`gent-401-u07-repair_en-r1-conflict1`); fixing it weakens I-0002/I-0041, so it needs a survey task and the owner.
- (intel-2026-12-09-distill, intel_distill, claude_crew) C2 and C7 both turn on the two-account NotebookLM design; the studio-media brief still tells workers to ask the owner for a login that `nlm-health.mjs` refreshes, and a mid-unit lane change orphans the ledger's notebook.
- (intel-2026-12-09-distill, intel_distill, claude_crew) the owner gates and pacing holds in this window are normal Media Studio state, not defects; the planner already withholds a pack whose first open stage is `waiting-owner`.
- (intel-2026-12-08-distill, intel_distill, claude_crew) The strongest claim in C3 rests on `g3UnitChanges` being pass-only; if the survey promotes it, the same helper already exists and only its guard and `stagesFor`'s use of it change.
- (intel-2026-12-08-distill, intel_distill, claude_crew) C2's gateway-vs-delivery contradiction (`openclaw channels status` says WhatsApp linked and healthy while `send` gets "No active WhatsApp Web listener") is a host fact I could not resolve from the repo; the owner must relink or disable the channel before any code fix is measurable.


## Response snapshot

Added `specs/intelligence/daily/2026-12-10.md` with 5 candidates, strongest first the PHR-only detector that still rejects a legitimate pacing hold-stop.

## Outcome

- Impact: intel_distill for INTEL Unit 0 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 1 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Added `specs/intelligence/daily/2026-12-10.md` with 5 candidates, strongest first the PHR-only detector that still rejects a legitimate pacing hold-stop.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - `efmp-301-u04-pack_make-t01` is `gate_red` ("failed 3 times; needs the lead") after three exit `-1` kills with no `.exit` file, and its worktree carries an uncommitted `specs/studio/packs/efmp-301/unit-04/topic-01/cuts.json`, so confirm the owner cut-point approval before re-queueing.
  - the `.claude/settings.json` `Write(video-studio/episodes/**/approvals.jsonl)` line is a known startup warning (2026-10-29 C7), not the cause of those kills; removing the redundant `Write` line is a one-line config fix still owed.
  - EFMP-302 Unit 1's Urdu study guide still has no reflective-cycle steps, so EN and UR differ there; the next studio job should add the Urdu cycle.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
