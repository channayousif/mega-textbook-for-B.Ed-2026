---
id: crew-intel-2026-12-01-distill
title: crew intel_distill INTEL unit 0
stage: misc
date: 2026-12-01
surface: agent
model: qwen
feature: crew-intelligence
branch: crew/intel-2026-12-01-distill
user: crew
command: crew intel_distill
labels: ["crew", "qwen", "intel_distill"]
links:
  spec: specs/intelligence/registry.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/intelligence/daily/2026-12-01.md
tests:
 - npm run check:content
 - node --test tests/crew/intel.test.mjs
---

## Prompt

# Crew job intel-2026-12-01-distill

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/intel-2026-12-01-distill`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Distil today's reusable intelligence (intel-distill skill) into `specs/intelligence/daily/2026-12-01.md`. These clusters grew in the last 24 hours (kind, recent count, total, signature, an example, evidence):

- [log-error] x31 recent, 31 total, since 2026-11-30: warning: mcp server(s) failed to start: vercel. continuing with built-in tools and any servers that did connect. re-run with qwen_code_debug=n to see per-server
  example: Warning: MCP server(s) failed to start: vercel. Continuing with built-in tools and any servers that did connect. Re-run with QWEN_CODE_DEBUG=1 to see per-server reasons.
  evidence: log:guhq-301-u04-repair_en.1.log, log:guhq-301-u05-review_en.1.log, log:guhq-301-u06-review_en.1.log
- [cron] x13 recent, 18 total, since 2026-11-28: nlm second: failing (login expired; failed: tunnel failed: bind [n.n.n.n]:n: address already in use
  example: nlm second: FAILING (login expired; failed: tunnel failed: bind [127.0.0.1]:18803: Address already in use
  evidence: cron.log
- [log-error] x10 recent, 10 total, since 2026-11-29: warning: mcp server(s) failed to start: playwright, vercel, tavily-mcp. continuing with built-in tools and any servers that did connect. re-run with qwen_code_d
  example: Warning: MCP server(s) failed to start: playwright, vercel, tavily-mcp. Continuing with built-in tools and any servers that did connect. Re-run with QWEN_CODE_DEBUG=1 to see per-server reasons.
  evidence: log:gcce-400-u00-teaser_script.1.log, log:guhq-301-u03-repair_en.1.log, log:social-2026-11-30-roundup.1.log
- [log-error] x3 recent, 3 total, since 2026-11-29: warning: mcp server(s) failed to start: vercel, tavily-mcp. continuing with built-in tools and any servers that did connect. re-run with qwen_code_debug=n to se
  example: Warning: MCP server(s) failed to start: vercel, tavily-mcp. Continuing with built-in tools and any servers that did connect. Re-run with QWEN_CODE_DEBUG=1 to see per-server reasons.
  evidence: log:guhq-301-u02-review_en.1.log, log:maint-2026-w48-m1-review1.1.log, log:guhq-301-u05-repair_en.1.log
- [handoff] x3 recent, 3 total, since 2026-11-30: owner approval pending via <code>; no flow credit before it (<course>).
  example: Owner approval pending via `crew approve-script efmp-408-ur`; no Flow credit before it (FR-012).
  evidence: job:efmp-408-u00-teaser_script, job:efmp-409-u00-teaser_script, job:efpc-411-u00-teaser_script
- [log-error] x2 recent, 10 total, since 2026-11-24: error: you’ve hit your usage limit. upgrade to plus to continue using codex (<url> or try again at dec nth, n n:n pm.
  example: ERROR: You’ve hit your usage limit. Upgrade to Plus to continue using Codex (https://chatgpt.com/explore/plus), or try again at Dec 18th, 2026 8:11 PM.
  evidence: log:efpg-402-u08-review_en.1.log, log:social-2026-11-29-roundup.1.log, log:guhq-301-u07-illustrate.1.log
- [review] x2 recent, 2 total, since 2026-11-30: render-review exits n on a tool limitation, not content defects
  example: render-review exits 1 on a tool limitation, not content defects
  evidence: review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en.json, review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x2 recent, 2 total, since 2026-11-30: <path> "a pakistan-grounded example"
  example: docs/semester-3/guhq-301/unit-02/topic-02.mdx "A Pakistan-grounded example"
  evidence: review:specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en.json
- [phr] x2 recent, 2 total, since 2026-11-30: next experiment (smallest change to try): have the deck builder warn when an authored headword is absent
  example: next experiment (smallest change to try): have the deck builder warn when an authored headword is absent
  evidence: phr:history/prompts/032-textbook-visuals/20261320-efmp-406-u02-flashcards.green.prompt.md, phr:history/prompts/032-textbook-visuals/20261319-efmp-406-u01-flashcards.green.prompt.md
- [failure] x1 recent, 56 total, since 2026-10-19: worker exited n:
  example: worker exited 1:
  evidence: job:efpg-401-u03-translate, job:gnas-301-u04-illustrate, job:efmp-302-u01-studio_media-r1
- [handoff] x1 recent, 1 total, since 2026-11-30: remaining audio uploads at qan-pass: tn-en, tn-ur, tn-en, tn-ur (youtube.upload next slot n-n-ntn:n:nz, <path> used today); remaining mind maps planned: tn-en, 
  example: Remaining audio uploads at qa2-pass: t3-en, t3-ur, t4-en, t4-ur (youtube.upload next slot 2026-11-30T01:23:59Z, 1/4 used today); remaining mind maps planned: t2-en, t3-en, t4-en (nlm.studio next slot 
  evidence: job:gnas-301-u03-studio_media-r1
- [handoff] x1 recent, 1 total, since 2026-11-30: tn-en-mindmap is placed (en+ur) and tn-ur-audio-pn is private at qan-pass (<url> once all <path> reach qan-pass and all mind <path> guides are placed, run the s
  example: t1-en-mindmap is placed (EN+UR) and t2-ur-audio-p1 is private at qa3-pass (https://youtu.be/lcMoSPPj95E); once all audio/video reach qa3-pass and all mind maps/study guides are placed, run the sheet a
  evidence: job:gnas-301-u03-studio_media-r1
- [handoff] x1 recent, 1 total, since 2026-11-30: mind map <code> keys must match the trimmed node name (ingest.mjs normalisemindmap trims before lookup) - the raw " aqi is the true measuring instrument" node c
  example: mind map `en_fix` keys must match the trimmed node name (ingest.mjs normaliseMindMap trims before lookup)  -  the raw " AQI is the true measuring instrument" node carried a leading space.
  evidence: job:gnas-301-u03-studio_media-r1
- [handoff] x1 recent, 1 total, since 2026-11-30: <code> held until n-n-ntn:n:nz (<path>, <path> today) - the seven <code> audio briefs (tn-ur, tn-en, tn-ur, tn-en, tn-ur, tn-en, tn-ur) are encoded and only nee
  example: `youtube.upload` held until 2026-11-30T02:39:58Z (1/hr, 2/4 today) - the seven `qa2-pass` audio briefs (t1-ur, t2-en, t2-ur, t3-en, t3-ur, t4-en, t4-ur) are encoded and only need upload slots; `nlm.st
  evidence: job:efmp-302-u01-studio_media-r1
- [handoff] x1 recent, 1 total, since 2026-11-30: use rebuilt notebook <sha>-n-na-nan-<sha> on the default account (original <sha> is on the signed-out second account); per-topic <path> source ids are in <code>
  example: Use rebuilt notebook 8c261482-2825-471a-84a2-ea273f7780cb on the default account (original 3b21d14f is on the signed-out second account); per-topic EN/UR source IDs are in `.crew/sources.json`, and th
  evidence: job:efmp-302-u01-studio_media-r1
- [handoff] x1 recent, 1 total, since 2026-11-30: tn-ur-audio carries an <code> for the owner's ear; the second nlm profile is still failing (tunnel port n already bound); no <course> video playlist exists so t
  example: t4-ur-audio carries an `urdu_flag` for the owner's ear; the second nlm profile is still failing (tunnel port 18803 already bound); no EFMP-302 video playlist exists so the unit videos go up without on
  evidence: job:efmp-302-u01-studio_media-r1
- [handoff] x1 recent, 1 total, since 2026-11-30: pr base is <sha>; if the hourly batch merges main into this branch before review the three-dot diff goes empty, so diff from <sha> to see the registry-only chan
  example: PR base is 32c9baabb; if the hourly batch merges main into this branch before review the three-dot diff goes empty, so diff from 32c9baabb to see the registry-only change.
  evidence: job:maint-2026-w48-d1
- [handoff] x1 recent, 1 total, since 2026-11-30: i-n's "shares i-n's signature" measurement note lives in <path>, not the registry evidence cell (wn i-n precedent); rows i-n to i-n now match intelligence.md ex
  example: I-0043's "shares I-0021's signature" measurement note lives in specs/maintenance/2026-W48/intelligence.md, not the registry evidence cell (W46 I-0029 precedent); rows I-0038 to I-0046 now match intell
  evidence: job:maint-2026-w48-d1
- [handoff] x1 recent, 1 total, since 2026-11-30: <path> changed beyond the task's files column because its vm harness supplies resolvesharedconflicts' globals; it is within the brief's <path> scope.
  example: tests/crew/worktrees.test.mjs changed beyond the task's Files column because its VM harness supplies resolveSharedConflicts' globals; it is within the brief's callers/tests scope.
  evidence: job:maint-2026-w48-m4
- [handoff] x1 recent, 1 total, since 2026-11-30: scripts/ is a protected path, so this maintenance pr waits for the owner rather than auto-merging.
  example: scripts/ is a protected path, so this maintenance PR waits for the owner rather than auto-merging.
  evidence: job:maint-2026-w48-m4
- [handoff] x1 recent, 1 total, since 2026-11-30: this pr edits a protected path (<code>), so per the weekly-maintenance skill it goes to the owner, not auto-merge.
  example: This PR edits a protected path (`.claude/skills/`), so per the weekly-maintenance skill it goes to the owner, not auto-merge.
  evidence: job:maint-2026-w48-s1
- [handoff] x1 recent, 1 total, since 2026-11-30: registry rows <path> are added by task dn (not yet on main); sn only cites them, so the citations resolve once dn merges.
  example: Registry rows I-0045/I-0046 are added by task D1 (not yet on main); S1 only cites them, so the citations resolve once D1 merges.
  evidence: job:maint-2026-w48-s1
- [handoff] x1 recent, 1 total, since 2026-11-30: author repair needed before a fresh gn: topic-n kitāb is masculine in arabic (not feminine); topic-n ism is a noun (not a particle); topic-n al-ḥamd is not amon
  example: Author repair needed before a fresh G3: topic-02 kitāb is masculine in Arabic (not feminine); topic-04 ism is a noun (not a particle); topic-01 al-ḥamd is not among the twenty words; bind/declare the 
  evidence: job:guhq-301-u02-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: render-review exit n is the <path> inspector limitation (all assets http n, scroll diagnostic loads fig-un-n) - do not "repair" the webps or record a false exit
  example: render-review exit 1 is the WebP/lazy-load inspector limitation (all assets HTTP 200, scroll diagnostic loads fig-U2-6) - do not "repair" the WebPs or record a false exit 0; a clean unit still needs a
  evidence: job:guhq-301-u02-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: gn stays open, report is advisory (deployed sha <sha> matched head); after repair the parent must prepare a fresh manifest and a fresh reviewer rechecks (max tw
  example: G3 stays open, report is advisory (deployed SHA b7f4be206 matched HEAD); after repair the parent must prepare a fresh manifest and a fresh reviewer rechecks (max two cycles); advisory tracker row is s
  evidence: job:guhq-301-u02-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: fn-fn need a bounded revise-topic repair; the urdu mirror carries <path> byte-for-byte and needs the matching fix at gn.
  example: F1-F4 need a bounded revise-topic repair; the Urdu mirror carries F1/F2 byte-for-byte and needs the matching fix at G4.
  evidence: job:guhq-301-u03-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: render-inspect exited n here (figures within the lazy-load threshold), unlike unit n's exit-n tooling artifact; do not assume that artifact applies to this unit
  example: render-inspect exited 0 here (figures within the lazy-load threshold), unlike Unit 1's exit-1 tooling artifact; do not assume that artifact applies to this unit.
  evidence: job:guhq-301-u03-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: advisory revise report at <path>; gn stays open, nothing certified.
  example: advisory revise report at specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1.json; G3 stays open, nothing certified.
  evidence: job:guhq-301-u03-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: author repair before a fresh gn: n:<path>:n verse numbering, ruku' marker is ع not ۝, use inna not innā, and roots ص ل ح/ص ب ر were not taught in unit n (report
  example: Author repair before a fresh G3: 103:1/103:2 verse numbering, ruku' marker is ع not ۝, use inna not innā, and roots ص ل ح/ص ب ر were not taught in Unit 1 (report has precise locators).
  evidence: job:guhq-301-u04-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: render-review exit n is only the webp .svg-probe limitation (all assets http n, scroll diagnostic clean) - do not repair the webps or record a false exit n; a p
  example: render-review exit 1 is only the WebP .svg-probe limitation (all assets HTTP 200, scroll diagnostic clean) - do not repair the WebPs or record a false exit 0; a pass needs an inspector real-src fix or
  evidence: job:guhq-301-u04-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: <path> cites wrong openalex wn for the rafei doi (correct wn); gn stays <path>, deployed sha <sha> matched head; advisory row is saved as evidence, not appended
  example: sources/unit-04.md cites wrong OpenAlex W4206656713 for the Rafei DOI (correct W7165405460); G3 stays open/advisory, deployed SHA a5f8204fa matched HEAD; advisory row is saved as evidence, not appende
  evidence: job:guhq-301-u04-review_en
- [handoff] x1 recent, 1 total, since 2026-11-29: blocking repair is source attribution only: topic-n.mdx:n needs a real action-research source bound (or the definition presented as the unit's synthesis), keepi
  example: Blocking repair is source attribution only: topic-03.mdx:42 needs a real action-research source bound (or the definition presented as the unit's synthesis), keeping the SEP citation on the scientific-
  evidence: job:efpg-402-u08-review_en
- [handoff] x1 recent, 1 total, since 2026-11-29: fig-un-n.svg:n lists n of the n es (fix <path>, <path> + manifest prompt); mcq key <path> needs position rebalancing (ur option order mirrors en); <path>:n "no 
  example: fig-U8-9.svg:41 lists 3 of the 5 Es (fix EN/UR, light/dark + manifest prompt); MCQ key A0/B7/C3/D0 needs position rebalancing (UR option order mirrors EN); sources/unit-08.md:14 "no claim rests on it 
  evidence: job:efpg-402-u08-review_en
- [handoff] x1 recent, 1 total, since 2026-11-29: render-review exit n is the render-inspect webp-as-svg tool defect plus a fig-un-n lazy-load artifact (assets confirmed http n, pages clean), same as unit n; it
  example: render-review exit 1 is the render-inspect WebP-as-SVG tool defect plus a fig-U8-10 lazy-load artifact (assets confirmed HTTP 200, pages clean), same as Unit 5; it blocks a pass disposition but is not
  evidence: job:efpg-402-u08-review_en
- [handoff] x1 recent, 1 total, since 2026-11-30: guhq-n-ur is at clips-qa with a pass-with-notes clips gate (owner must-watch); media_assemble must use chosentakes sntn sntn sntn sntn sntn, since shots <path> 
  example: guhq-301-ur is at clips-qa with a pass-with-notes clips gate (owner must-watch); media_assemble must use chosenTakes s1t1 s2t2 s3t1 s4t2 s5t1, since shots 2/4 take 1 are the failed overlay/bindi clips
  evidence: job:guhq-301-u00-teaser_clips
- [handoff] x1 recent, 1 total, since 2026-11-30: urdu objectives remain omitted (parseoverview reads "## course learning outcomes", overview says "## course outcomes"); scriptsha hashes the whole file, so addi
  example: Urdu objectives remain omitted (parseOverview reads "## Course learning outcomes", overview says "## Course outcomes"); scriptSha hashes the whole file, so adding objectives now breaks the approved sh
  evidence: job:guhq-301-u00-teaser_clips
- [handoff] x1 recent, 1 total, since 2026-11-30: retake budget left is one each for shots <path> and two for shots <path>; flow balance about n credits after this job's n; shots n-n carry uncovered-hair notes 
  example: Retake budget left is one each for shots 2/4 and two for shots 1/3/5; Flow balance about 454 credits after this job's 70; shots 2-5 carry uncovered-hair notes the owner may reject at spot-check.
  evidence: job:guhq-301-u00-teaser_clips
- [handoff] x1 recent, 1 total, since 2026-11-29: owner still owes <code> (or <code>); its card is rendered and in the public social-cards bucket.
  example: Owner still owes `crew post 2026-11-28-feature` (or `crew reject-post`); its card is rendered and in the public social-cards bucket.
  evidence: job:social-2026-11-29-roundup
- [handoff] x1 recent, 1 total, since 2026-11-29: <path> changed (teaser highlights now link to <code>, not youtube) with a regression test; the rejected <code> ledger entry is the intentional regenerate trail,
  example: scripts/social/updates.mjs changed (teaser highlights now link to `/`, not YouTube) with a regression test; the rejected `2026-11-30-content` ledger entry is the intentional regenerate trail, the live
  evidence: job:social-2026-11-29-roundup
- [handoff] x1 recent, 1 total, since 2026-11-29: pilot is over (ledger config.pilot=false), so content roundups auto-approve and publish; feature posts still wait for the owner.
  example: Pilot is over (ledger config.pilot=false), so content roundups auto-approve and publish; feature posts still wait for the owner.
  evidence: job:social-2026-11-29-roundup

Follow `.claude/skills/intel-distill/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/intelligence/daily/2026-12-01.md` only.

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
- (intel-2026-11-29-distill, intel_distill, qwen) W48 M1 deploy-hold (45c77de8c) and W48 M2 --ci-fonts brief (32ce07b78) are live but have no registry row; the weekly survey should add them so their effect can be measured.
- (intel-2026-11-29-distill, intel_distill, qwen) 61 generated decks under static/studio/flashcards/ are still tracked on main; `git rm -r --cached static/studio/flashcards/` is pending (C7) and every coverage run dirties them until then.
- (intel-2026-11-29-distill, intel_distill, qwen) codex is at 36 strikes with a dated Dec 18 reset that resetMinutes still ignores; until C6 lands a lead may want to mark codex down by hand.
- (intel-2026-11-28-distill, intel_distill, agy2) 61 git-ignored files under `static/studio/flashcards/` remain tracked on `main`, causing `build-studio-index.mjs` to rewrite and dirty other courses' files during builds until `git rm -r --cached static/studio/flashcards/` is run on `main`.
- (intel-2026-11-28-distill, intel_distill, agy2) Worker briefs still omit `--ci-fonts` for `measure-figure-text.mjs`, causing local runs to pass with system fonts while GitHub Actions CI fails on DejaVu Sans font width fallbacks.

## Response snapshot

Wrote specs/intelligence/daily/2026-12-01.md with 8 evidence-backed candidates (strongest: the
MCP startup-warning noise cleanup and the nlm-health second-profile tunnel collision) and committed
it on crew/intel-2026-12-01-distill. All 14 content gates pass with nothing new against origin/main,
and the 13 intel harvester unit tests pass.

## Outcome

- Impact: intel_distill for INTEL Unit 0 by qwen (attempt 1).
- Tests: npm run build:content-status then npm run check:content PASS (14/14); node --test
  tests/crew/intel.test.mjs PASS (13/13).
- Files: 1 file(s), listed above.
- Next prompts: the weekly maintenance survey promotes candidates; a reviewer of another model
  family checks, and the owner approves anything that changes worker behaviour.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: specs/intelligence/daily/2026-12-01.md, 8 candidates plus Effects and Not
  proposed sections, per the intel-distill skill and candidate-format reference.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this job
  certifies nothing and edits no skill, script, rule or registry (promotion is the weekly survey's).
- Pending / next owner: crew lead (auto-merge when CI is green; specs/intelligence is not a
  protected path).
- Notes for the next job on this unit:
  - The vercel MCP entry in ~/.qwen/settings.json points at a web page, not an MCP endpoint; 44
    harvest signals a day are startup noise (C1) and intel.mjs LOG_NOISE does not filter them.
  - nlm-health's one-off 18803 tunnel collides with the persistent davinci media tunnel, so the
    second NotebookLM lane stays idle until the script reuses the forward and the owner re-logs
    the account (C2).
  - codex is at 39 strikes with a dated Dec 18 reset that resetMinutes still ignores; until C3
    lands a lead may want to mark codex down by hand.
  - W48 M1 deploy-hold (45c77de8c) and W48 M2 --ci-fonts brief (32ce07b78) are live but still have
    no registry row (proposed I-0038/I-0039); the weekly survey should add them.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS (14/14); intel.test.mjs PASS (13/13)
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
