---
id: crew-intel-2026-12-11-distill
title: crew intel_distill INTEL unit 0
stage: misc
date: 2026-12-10
surface: agent
model: claude
feature: crew-intelligence
branch: crew/intel-2026-12-11-distill
user: crew
command: crew intel_distill
labels: ["crew", "claude", "intel_distill"]
links:
  spec: specs/intelligence/registry.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/intelligence/daily/2026-12-11.md
tests:
 - npm run check:content
---

## Prompt

# Crew job intel-2026-12-11-distill

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/intel-2026-12-11-distill`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Distil today's reusable intelligence (intel-distill skill) into `specs/intelligence/daily/2026-12-11.md`. These clusters grew in the last 24 hours (kind, recent count, total, signature, an example, evidence):

- [cron] x11 recent, 11 total, since 2026-12-10: decisions-fast failed
  example: decisions-fast failed
  evidence: cron.log
- [review] x10 recent, 24 total, since 2026-10-28: assessment
  example: assessment
  evidence: review:specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2.json
- [review] x9 recent, 17 total, since 2026-10-28: pedagogy
  example: Pedagogy
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2.json
- [failure] x4 recent, 7 total, since 2026-11-25: worker exited -n:
  example: worker exited -1:
  evidence: job:efmp-301-u04-pack_make-t01, job:guhq-301-u04-review_en-r1, job:efmp-301-u04-pack_make-t01-r1
- [review] x4 recent, 4 total, since 2026-12-10: assessment (production data, not mdx)
  example: ASSESSMENT (production data, not MDX)
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2.json
- [failure] x3 recent, 12 total, since 2026-11-23: the worker committed only a phr (<path>/); a job must produce its stage's work, and the crew writes the phr itself
  example: the worker committed only a PHR (history/prompts/); a job must produce its stage's work, and the crew writes the PHR itself
  evidence: job:gnas-301-u03-studio_media-r4, job:efmp-302-u01-studio_media-r6, job:geng-300-u01-pack_make-t02-r1
- [review] x3 recent, 11 total, since 2026-10-28: accessibility
  example: accessibility
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2.json
- [handoff] x2 recent, 2 total, since 2026-12-10: this was the last adr-n cycle for unit n gn; do not start another repair or review without an owner ruling in <code>.
  example: This was the last ADR-0019 cycle for Unit 2 G3; do not start another repair or review without an owner ruling in `specs/decisions/log.md`.
  evidence: job:guhq-301-u02-review_en-r1, job:guhq-301-u03-review_en-r1
- [review] x2 recent, 2 total, since 2026-12-10: topic-n.mdx
  example: topic-02.mdx
  evidence: review:specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1.json
- [review] x2 recent, 2 total, since 2026-12-10: bloom labels run high
  example: Bloom labels run high
  evidence: review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2.json
- [review] x2 recent, 2 total, since 2026-12-10: topic-n.mdx:n
  example: topic-02.mdx:43
  evidence: review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en-r1.json, review:specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r2.json
- [failure] x1 recent, 2 total, since 2026-11-25: attempt n failed; retrying with feedback
  example: attempt 1 failed; retrying with feedback
  evidence: job:efmp-409-u01-illustrate, job:efmp-301-u04-pack_make-t01
- [phr] x1 recent, 2 total, since 2026-11-28: next experiment (smallest change to try): <code> could diff the live <code> of
  example: next experiment (smallest change to try): `studio_publish` could diff the live `privacy_status` of
  evidence: phr:history/prompts/029-notebook-studio/20261310-efmp-301-u04-studio-publish.green.prompt.md, phr:history/prompts/029-notebook-studio/20261366-gnas-301-u03-studio-publish.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-09: failure modes observed: the studio study-guide placer strips answer-key sections but left the inline phrase "answer key" in a prose example, which the build-out
  example: failure modes observed: the Studio study-guide placer strips answer-key sections but left the inline phrase "answer key" in a prose example, which the build-output answer-key gate caught.
  evidence: phr:history/prompts/efmp-302/crew-batch-20261209-1130-cifix1.misc.prompt.md
- [phr] x1 recent, 1 total, since 2026-12-09: next experiment (smallest change to try): extend <code>'s section cleaner to also catch the inline phrase, or add <code> to the local answer-key scan so this cl
  example: next experiment (smallest change to try): extend `place-media`'s section cleaner to also catch the inline phrase, or add `static/studio` to the local answer-key scan so this class of leak is caught be
  evidence: phr:history/prompts/efmp-302/crew-batch-20261209-1130-cifix1.misc.prompt.md
- [handoff] x1 recent, 1 total, since 2026-12-10: after the repair, the owner or ops must run <code>; other units whose mcq keys were rebalanced after import may have the same mismatch.
  example: After the repair, the owner or ops must run `scripts/quiz/import-assessment-mcq.mjs --apply --course GUHQ-301 --unit 2`; other units whose MCQ keys were rebalanced after import may have the same misma
  evidence: job:guhq-301-u02-review_en-r1
- [handoff] x1 recent, 1 total, since 2026-12-10: fixes for <code>, <code>, <code> and <code> must also reach the <code> and dark variants and the urdu pages.
  example: Fixes for `fig-U2-2`, `fig-U2-6`, `fig-U2-7` and `fig-U2-8` must also reach the `.ur.svg` and dark variants and the Urdu pages.
  evidence: job:guhq-301-u02-review_en-r1
- [failure] x1 recent, 1 total, since 2026-12-09: second failure on claude; handing to another worker
  example: second failure on claude; handing to another worker
  evidence: job:efmp-301-u04-pack_make-t01
- [failure] x1 recent, 1 total, since 2026-12-09: failed n times; needs the lead
  example: failed 3 times; needs the lead
  evidence: job:efmp-301-u04-pack_make-t01
- [handoff] x1 recent, 1 total, since 2026-12-10: cuts.json on disk (shan ndndnbndndnafdfnafndebendnanenenbfncndnbdnenfeddan) no longer matches the owner-approved sha fndnbancnenananenanbbnbnadncnafnenefnebnf b
  example: cuts.json on disk (sha256 6d5d9b39d6d6afdf130af4debe1024d4388a16e511e7bf2c94d21bd5e1fedda1) no longer matches the owner-approved sha f226d3ba8c7e2a0a9e868a4509944997082bb8b0ad6c818af30e6ef4256eb07f be
  evidence: job:efmp-301-u04-pack_make-t01
- [handoff] x1 recent, 1 total, since 2026-12-09: after n:nz (n:n pkt), run <code> and create the mind map and infographic in notebook <sha>-bena-nb-nc-<sha>.
  example: After 22:17Z (03:17 PKT), run `pacing.mjs check nlm.studio` and create the mind map and infographic in notebook 6865aeef-be8a-486b-958c-0148c84683cd.
  evidence: job:geng-300-u01-pack_make-t01
- [handoff] x1 recent, 1 total, since 2026-12-09: then download video <code> and deck <code> into <code> (nothing is downloaded yet), run <code>, and wait for the owner's cut-point gate.
  example: Then download video `ed3893d5` and deck `d0b49747` into `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/` (nothing is downloaded yet), run `debrand.mjs detect`, and wait for the owner's cut
  evidence: job:geng-300-u01-pack_make-t01
- [handoff] x1 recent, 1 total, since 2026-12-09: this worktree has no <code>, which <code> needs. i symlinked <code> temporarily and removed the link afterwards.
  example: This worktree has no `.env.local`, which `pack.mjs sync` needs. I symlinked `~/mega_book_for_B.Ed/.env.local` temporarily and removed the link afterwards.
  evidence: job:geng-300-u01-pack_make-t01
- [handoff] x1 recent, 1 total, since 2026-12-09: the owner's cut-point gate is next: confirm <code> (duration n.n s, title card kept to n s, outro trimmed from n.n s) on <code>, then <code>, gemini task (neon,
  example: the owner's cut-point gate is next: confirm `specs/studio/packs/geng-300/unit-01/topic-01/cuts.json` (duration 470.715 s, title card kept to 26 s, outro trimmed from 467.715 s) on `/app/admin/content-
  evidence: job:geng-300-u01-pack_make-t01-r1
- [handoff] x1 recent, 1 total, since 2026-12-09: all four notebooklm artifacts are generated and downloaded in <code> (overview <code>, deck <code>, mind map <code>, infographic <code>); nlm logins expire afte
  example: all four NotebookLM artifacts are generated and downloaded in `~/studio-media/packs/geng-300/unit-01/topic-01/notebooklm/` (overview `ed3893d5`, deck `d0b49747`, mind map `cca5f041`, infographic `6dc5
  evidence: job:geng-300-u01-pack_make-t01-r1
- [handoff] x1 recent, 1 total, since 2026-12-09: <code> came from a scratch renderer (<code>) because the <code> cli downloads a mind map only as json; the repo still has no helper for it.
  example: `notebooklm/mindmap.png` came from a scratch renderer (`.crew/render-mindmap.py`) because the `nlm` CLI downloads a mind map only as JSON; the repo still has no helper for it.
  evidence: job:geng-300-u01-pack_make-t01-r1
- [handoff] x1 recent, 1 total, since 2026-12-10: the owner must approve the topic n.n script (<code> or <code>); no sha is recorded, so any edit to <code> re-opens the gate and notebooklm must not start first.
  example: the owner must approve the Topic 1.3 script (`pack.mjs approve-script geng-300 1 3 --by "curriculum owner"` or `/app/admin/content-packs`); no sha is recorded, so any edit to `script.md` re-opens the 
  evidence: job:geng-300-u01-pack_prep-t03
- [handoff] x1 recent, 1 total, since 2026-12-10: <code> needs <code> (<code>, <code>), absent from a fresh worktree; this job copied <code>, which is git-ignored and untracked.
  example: `pack.mjs sync` needs `.env.local` (`DOCUSAURUS_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`), absent from a fresh worktree; this job copied `/home/a2ahs/mega_book_for_B.Ed/.env.local`, which is git-ign
  evidence: job:geng-300-u01-pack_prep-t03
- [handoff] x1 recent, 1 total, since 2026-12-10: no <course> video playlist exists on the channel, so the three videos are public with no playlist; add one with <code> when the owner creates it.
  example: no GENG-300 video playlist exists on the channel, so the three videos are public with no playlist; add one with `update_video` when the owner creates it.
  evidence: job:geng-300-u01-studio_publish
- [handoff] x1 recent, 1 total, since 2026-12-10: the study guide and tn video repeat <code>'s backwards collocation line ("commit a mistake, not make a mistake"); the owner should confirm the intended wording.
  example: the study guide and t1 video repeat `topic-01.mdx:52`'s backwards collocation line ("commit a mistake, not make a mistake"); the owner should confirm the intended wording.
  evidence: job:geng-300-u01-studio_publish
- [handoff] x1 recent, 1 total, since 2026-12-10: <code> rewrites every <code> deck (n unrelated files, key reordering); i reverted them, so revert them again if you rerun it.
  example: `build-studio-index.mjs` rewrites every `static/studio/flashcards/**` deck (30 unrelated files, key reordering); I reverted them, so revert them again if you rerun it.
  evidence: job:gnas-301-u03-studio_publish
- [handoff] x1 recent, 1 total, since 2026-12-10: six of the ten videos were already <code> on youtube before this job while the ledger still read <code>; the ledger now records <code> n-n-ntn:n:nz for all ten.
  example: six of the ten videos were already `public` on YouTube before this job while the ledger still read `qa3-pass`; the ledger now records `published_at` 2026-12-10T01:33:18Z for all ten.
  evidence: job:gnas-301-u03-studio_publish
- [handoff] x1 recent, 1 total, since 2026-12-10: the n px <path> embed check stays deferred to the placement build, as on the earlier units.
  example: the 390 px EN/UR embed check stays deferred to the placement build, as on the earlier units.
  evidence: job:gnas-301-u03-studio_publish
- [handoff] x1 recent, 1 total, since 2026-12-10: owner gate next: confirm <code> (duration n.n s, title card n s, outro from n.n s) on <code> or <code>; then render, gemini task (neon), frame, shorts, static, 
  example: owner gate next: confirm `specs/studio/packs/geng-300/unit-01/topic-03/cuts.json` (duration 495.142 s, title card 29 s, outro from 492.142 s) on `/app/admin/content-packs` or `debrand.mjs confirm ... 
  evidence: job:geng-300-u01-pack_make-t03
- [handoff] x1 recent, 1 total, since 2026-12-10: <code> is at its <path> cap until n-n-ntn:nz; the <path> keep the corner "gemini notebook" mark (owner ruling n-n-n).
  example: `nlm.studio` is at its 6/day cap until 2026-12-10T19:00Z; the deck/infographic keep the corner "Gemini Notebook" mark (owner ruling 2026-11-28).
  evidence: job:geng-300-u01-pack_make-t03
- [log-error] x1 recent, 1 total, since 2026-12-09: crew-handoff: <code> is <code> ("failed n times; needs the lead") after three exit <code> kills with no <code> file, and its worktree carries an uncommitted <co
  example: CREW-HANDOFF: `efmp-301-u04-pack_make-t01` is `gate_red` ("failed 3 times; needs the lead") after three exit `-1` kills with no `.exit` file, and its worktree carries an uncommitted `specs/studio/pack
  evidence: log:intel-2026-12-10-distill.1.log
- [review] x1 recent, 1 total, since 2026-12-10: topic-n.mdx states that if n:n had used la it "would mean 'he does not beget' (present), which is also true", and that lam "makes it about the nature of allah"
  example: topic-04.mdx states that if 112:3 had used la it "would mean 'He does not beget' (present), which is also true", and that lam "makes it about the nature of Allah"
  evidence: review:specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1.json
- [review] x1 recent, 1 total, since 2026-12-10: topic-n.mdx says the past tense in samiʿna wa aṭaʿna (n:n) means "finished actions - ..
  example: topic-03.mdx says the past tense in samiʿna wa aṭaʿna (2:285) means "finished actions - ..
  evidence: review:specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1.json
- [review] x1 recent, 1 total, since 2026-12-10: erqs n, n and n repeat work already done in the topics
  example: ERQs 2, 4 and 5 repeat work already done in the topics
  evidence: review:specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1.json
- [review] x1 recent, 1 total, since 2026-12-10: mark schemes
  example: Mark schemes
  evidence: review:specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en-r1.json

Follow `.claude/skills/intel-distill/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/intelligence/daily/2026-12-11.md` only.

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
- (intel-2026-12-10-distill, intel_distill, claude_crew) `efmp-301-u04-pack_make-t01` is `gate_red` ("failed 3 times; needs the lead") after three exit `-1` kills with no `.exit` file, and its worktree carries an uncommitted `specs/studio/packs/efmp-301/unit-04/topic-01/cuts.json`, so confirm the owner cut-point approval before re-queueing.
- (intel-2026-12-10-distill, intel_distill, claude_crew) the `.claude/settings.json` `Write(video-studio/episodes/**/approvals.jsonl)` line is a known startup warning (2026-10-29 C7), not the cause of those kills; removing the redundant `Write` line is a one-line config fix still owed.
- (intel-2026-12-10-distill, intel_distill, claude_crew) EFMP-302 Unit 1's Urdu study guide still has no reflective-cycle steps, so EN and UR differ there; the next studio job should add the Urdu cycle.
- (intel-2026-12-09-distill, intel_distill, claude_crew) the strongest candidate (C1) is the PHR-only detector still rejecting a legitimate pacing hold-stop (`gnas-301-u03-studio_media-r4`) and a no-op merge fix (`gent-401-u07-repair_en-r1-conflict1`); fixing it weakens I-0002/I-0041, so it needs a survey task and the owner.
- (intel-2026-12-09-distill, intel_distill, claude_crew) C2 and C7 both turn on the two-account NotebookLM design; the studio-media brief still tells workers to ask the owner for a login that `nlm-health.mjs` refreshes, and a mid-unit lane change orphans the ledger's notebook.


## Response snapshot

7 candidates; the strongest is the 3 GB crew memory limit killing the lesson framing step along with every job launched by the same tick.

## Outcome

- Impact: intel_distill for INTEL Unit 0 by claude (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 1 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: 7 candidates; the strongest is the 3 GB crew memory limit killing the lesson framing step along with every job launched by the same tick.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Do not re-queue `efmp-301-u04-pack_make-t01-r1` until the framing step fits under the 3 GB crew limit; the `longform.mp4` on disk is truncated, so it must be re-rendered.
  - `geng-300-u01-pack_make-t02-r1` is red only because of a NotebookLM cap that lifted at 2026-12-10T19:00Z, so the lead can re-queue it.
  - The owner should run the quiz import for GUHQ-301 Units 2 to 5 now, and check GCCE-400 Units 4 and 5 and GENG-301 Unit 4, whose question banks have also changed since 2026-11-24.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
