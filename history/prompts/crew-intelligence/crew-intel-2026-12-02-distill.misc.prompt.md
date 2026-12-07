---
id: crew-intel-2026-12-02-distill
title: crew intel_distill INTEL unit 0
stage: misc
date: 2026-12-01
surface: agent
model: claude_crew
feature: crew-intelligence
branch: crew/intel-2026-12-02-distill
user: crew
command: crew intel_distill
labels: ["crew", "claude_crew", "intel_distill"]
links:
  spec: specs/intelligence/registry.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/crew-intelligence/crew-intel-2026-12-02-distill.misc.prompt.md
 - specs/intelligence/daily/2026-12-02.md
tests:
 - npm run check:content
 - node --test tests/crew/intel.test.mjs
---

## Prompt

# Crew job intel-2026-12-02-distill

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/intel-2026-12-02-distill`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Distil today's reusable intelligence (intel-distill skill) into `specs/intelligence/daily/2026-12-02.md`. These clusters grew in the last 24 hours (kind, recent count, total, signature, an example, evidence):

- [log-error] x22 recent, 53 total, since 2026-11-30: warning: mcp server(s) failed to start: vercel. continuing with built-in tools and any servers that did connect. re-run with qwen_code_debug=n to see per-server
  example: Warning: MCP server(s) failed to start: vercel. Continuing with built-in tools and any servers that did connect. Re-run with QWEN_CODE_DEBUG=1 to see per-server reasons.
  evidence: log:geng-300-u02-refresh_figures.1.log, log:intel-2026-12-01-distill.1.log, log:geng-300-u03-refresh_figures.1.log
- [cron] x14 recent, 27 total, since 2026-11-28: nlm second: failing (login expired; failed: tunnel failed: bind [n.n.n.n]:n: address already in use
  example: nlm second: FAILING (login expired; failed: tunnel failed: bind [127.0.0.1]:18803: Address already in use
  evidence: cron.log
- [log-error] x4 recent, 7 total, since 2026-11-29: warning: mcp server(s) failed to start: vercel, tavily-mcp. continuing with built-in tools and any servers that did connect. re-run with qwen_code_debug=n to se
  example: Warning: MCP server(s) failed to start: vercel, tavily-mcp. Continuing with built-in tools and any servers that did connect. Re-run with QWEN_CODE_DEBUG=1 to see per-server reasons.
  evidence: log:efmp-407-u05-refresh_figures.1.log, log:efmp-408-u02-flashcards.1.log, log:efpg-402-u03-slides.1.log
- [phr] x3 recent, 3 total, since 2026-12-01: next experiment (smallest change to tell this apart from a glossary-derived deck): have the coverage run print
  example: next experiment (smallest change to tell this apart from a glossary-derived deck): have the coverage run print
  evidence: phr:history/prompts/032-textbook-visuals/20261345-efmp-408-u03-flashcards.green.prompt.md, phr:history/prompts/032-textbook-visuals/20261344-efmp-408-u02-flashcards.green.prompt.md, phr:history/prompts/032-textbook-visuals/20261342-efmp-408-u01-flashcards.green.prompt.md
- [log-error] x2 recent, 12 total, since 2026-11-24: error: you’ve hit your usage limit. upgrade to plus to continue using codex (<url> or try again at dec nth, n n:n pm.
  example: ERROR: You’ve hit your usage limit. Upgrade to Plus to continue using Codex (https://chatgpt.com/explore/plus), or try again at Dec 18th, 2026 8:11 PM.
  evidence: log:social-2026-11-29-roundup.1.log, log:efpg-402-u08-review_en-r1.1.log, log:guhq-301-u07-illustrate.1.log
- [log-error] x2 recent, 12 total, since 2026-11-29: warning: mcp server(s) failed to start: playwright, vercel, tavily-mcp. continuing with built-in tools and any servers that did connect. re-run with qwen_code_d
  example: Warning: MCP server(s) failed to start: playwright, vercel, tavily-mcp. Continuing with built-in tools and any servers that did connect. Re-run with QWEN_CODE_DEBUG=1 to see per-server reasons.
  evidence: log:social-2026-11-30-roundup.1.log, log:efmp-407-u02-flashcards.1.log, log:efpg-402-u05-slides.1.log
- [phr] x2 recent, 2 total, since 2026-11-30: next experiment (smallest change to try): have the deck builder warn when an authored headword is absent
  example: next experiment (smallest change to try): have the deck builder warn when an authored headword is absent
  evidence: phr:history/prompts/032-textbook-visuals/20261320-efmp-406-u02-flashcards.green.prompt.md, phr:history/prompts/032-textbook-visuals/20261319-efmp-406-u01-flashcards.green.prompt.md
- [review] x1 recent, 2 total, since 2026-11-30: render-review exits n on a tool limitation, not content defects
  example: render-review exits 1 on a tool limitation, not content defects
  evidence: review:specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en.json, review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [phr] x1 recent, 1 total, since 2026-11-30: reflection: the un note about normalizing markdown and whitespace before the verbatim test was followed
  example: reflection: the u03 note about normalizing markdown and whitespace before the verbatim test was followed
  evidence: phr:history/prompts/032-textbook-visuals/20261328-efmp-406-u05-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: next experiment (smallest change to try): have the deck builder normalize markdown and whitespace before it
  example: next experiment (smallest change to try): have the deck builder normalize markdown and whitespace before it
  evidence: phr:history/prompts/032-textbook-visuals/20261328-efmp-406-u05-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: reflection: the brief assumes every unit has an urdu mirror. it does not hold for draft units awaiting
  example: reflection: the brief assumes every unit has an Urdu mirror. It does not hold for draft units awaiting
  evidence: phr:history/prompts/032-textbook-visuals/20261327-efmp-406-u04-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: failure modes observed: a crew brief's fallback chain ("terminology.csv pair, else the urdu topic's
  example: failure modes observed: a crew brief's fallback chain ("terminology.csv pair, else the Urdu topic's
  evidence: phr:history/prompts/032-textbook-visuals/20261327-efmp-406-u04-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: next experiment (smallest change to try): add a ur-source note per deck (glossary / concept-graph /
  example: next experiment (smallest change to try): add a ur-source note per deck (glossary / concept-graph /
  evidence: phr:history/prompts/032-textbook-visuals/20261327-efmp-406-u04-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: failure modes observed: one cosmetic <path> overlap in fig-un-n.ur.svg on the first measure (reported-not-failed); fixed by raising the summary bar npx in both 
  example: failure modes observed: one cosmetic wordmark/bar overlap in fig-U1-4.ur.svg on the first measure (reported-not-failed); fixed by raising the summary bar 10px in both locales, after which all eight SV
  evidence: phr:history/prompts/032-textbook-visuals/20261326-efmp-305-u01-refresh-figures.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: reflection: the first script run reported a missing headword for linguistic repertoire because the topic
  example: reflection: the first script run reported a missing headword for Linguistic repertoire because the topic
  evidence: phr:history/prompts/032-textbook-visuals/20261325-efmp-406-u03-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: failure modes observed: a verbatim substring test against raw mdx bytes gives a false miss whenever the
  example: failure modes observed: a verbatim substring test against raw MDX bytes gives a false miss whenever the
  evidence: phr:history/prompts/032-textbook-visuals/20261325-efmp-406-u03-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: next experiment (smallest change to try): have the deck builder normalize markdown and whitespace before
  example: next experiment (smallest change to try): have the deck builder normalize markdown and whitespace before
  evidence: phr:history/prompts/032-textbook-visuals/20261325-efmp-406-u03-flashcards.green.prompt.md
- [phr] x1 recent, 1 total, since 2026-11-30: failure modes observed: one urdu geometry defect caught and fixed (fig-un-n latin "(modus ponens)"/"(modus tollens)" parentheticals were middle-anchored and ove
  example: failure modes observed: one Urdu geometry defect caught and fixed (fig-U3-3 Latin "(modus ponens)"/"(modus tollens)" parentheticals were middle-anchored and overflowed the right edge after mirroring; 
  evidence: phr:history/prompts/032-textbook-visuals/20261320-efmp-304-u03-refresh-figures.green.prompt.md
- [review] x1 recent, 1 total, since 2026-11-30: fn mcq key balance
  example: F1 MCQ key balance
  evidence: review:specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: fn <path> mis-maps assessment ids
  example: F2 concepts/unit-06.md mis-maps assessment IDs
  evidence: review:specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: fn <path> verse list over-states
  example: F3 sources/unit-06.md verse list over-states
  evidence: review:specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: fn topic-n.mdx further reading uses bare urls as anchor text (<url> and <url> render-inspect reports advisory bare-url links
  example: F4 topic-01.mdx Further reading uses bare URLs as anchor text (https://doi.org/10.6007/ijarbss/v12-i6/13322 and https://quran.com); render-inspect reports advisory bare-URL links
  evidence: review:specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: fn render-review exits n on inspector limitations, not content defects
  example: F5 render-review exits 1 on inspector limitations, not content defects
  evidence: review:specs/content/guhq-301/reviews/unit-06/G3/crew-guhq-301-u06-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: mcq n stem misstates the qur'anic wording
  example: MCQ 9 stem misstates the Qur'anic wording
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: n:n quotation diverges from the named translation
  example: 22:4 quotation diverges from the named translation
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: <path> claims "english quotations are under n words and cited by surah and ayah", but four quotations exceed n words
  example: sources/unit-05.md claims "English quotations are under 15 words and cited by surah and ayah", but four quotations exceed 15 words
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: al-hilali (n) is cited in topic-n.mdx prose ("al-hilali (n) showed that english translations ..
  example: Al-Hilali (2026) is cited in topic-01.mdx prose ("Al-Hilali (2026) showed that English translations ..
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: unit-assessment.mdx mcq key is <path> with no item keyed c or d (n,n,n,n,n,n=b; n,n,n,n=a)
  example: unit-assessment.mdx MCQ key is A4/B6 with no item keyed C or D (1,4,6,7,8,10=B; 2,3,5,9=A)
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: topic-n.mdx activity "which principle is at work?" says "about n minutes" but its steps total ~n minutes
  example: topic-01.mdx activity "Which principle is at work?" says "About 20 minutes" but its steps total ~35 minutes
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: the n (al-ikhlas) lesson overreaches the unit's own traceability rule
  example: The 112 (al-Ikhlas) lesson overreaches the unit's own traceability rule
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: further-reading links use bare urls as anchor text (topic-n.mdx
  example: Further-reading links use bare URLs as anchor text (topic-01.mdx
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [review] x1 recent, 1 total, since 2026-11-30: <path> assessment trace is <path>
  example: specs/content/guhq-301/coverage/unit-05.md assessment trace is incomplete/mis-assigned
  evidence: review:specs/content/guhq-301/reviews/unit-05/G3/crew-guhq-301-u05-review_en.json
- [handoff] x1 recent, 1 total, since 2026-11-30: all n urdu headwords are urdu topic-file surfaces, not bank terminology (terminology.csv has n of n pairs); n are proposals in <path> pending gn, so do not cite
  example: All 20 Urdu headwords are Urdu topic-file surfaces, not bank terminology (terminology.csv has 0 of 20 pairs); 12 are proposals in translations/unit-06/handoff.md pending G5, so do not cite them as app
  evidence: job:efmp-406-u06-flashcards
- [handoff] x1 recent, 1 total, since 2026-11-30: the two open fn urdu defects (truncated clause at topic-n.mdx:n, missing <code> at topic-n.mdx:n) sit in sentences no card cites; if a repair rewrites a quoted 
  example: The two open F1 Urdu defects (truncated clause at topic-02.mdx:46, missing `کردار ہے؟` at topic-01.mdx:76) sit in sentences no card cites; if a repair rewrites a quoted sentence, mirror it into that c
  evidence: job:efmp-406-u06-flashcards
- [handoff] x1 recent, 1 total, since 2026-11-30: any <code> run rewrites ~n tracked files under <code> for other courses; <code> before staging.
  example: Any `build-studio-index.mjs` run rewrites ~23 tracked files under `static/studio/flashcards/` for other courses; `git checkout -- static/studio/flashcards/` before staging.
  evidence: job:efmp-406-u06-flashcards
- [handoff] x1 recent, 1 total, since 2026-11-30: the unit's urdu mirror stops at topic-n, so n of the n urdu headwords (all of topics n.n and n.n) are proposals from <code> label ur and other <course> urdu uni
  example: The unit's Urdu mirror stops at topic-01, so 18 of the 27 Urdu headwords (all of topics 1.2 and 1.3) are proposals from `concepts/unit-01.md` Label UR and other EFMP-407 Urdu units, not mirror text or
  evidence: job:efmp-407-u01-flashcards
- [handoff] x1 recent, 1 total, since 2026-11-30: terminology.csv's only pair this deck hits is development = نشوونما, deliberately not used: this unit's urdu reserves نشوونما for growth and writes ترقی for dev
  example: terminology.csv's only pair this deck hits is Development = نشوونما, deliberately not used: this unit's Urdu reserves نشوونما for growth and writes ترقی for development. Do not "correct" the deck to t
  evidence: job:efmp-407-u01-flashcards
- [handoff] x1 recent, 1 total, since 2026-11-30: unit n gn is still unticked pending a fresh independent review (open owner action from the brief notes); if any repair rewords a quoted english sentence, mirror
  example: Unit 1 G3 is still unticked pending a fresh independent review (open owner action from the brief notes); if any repair rewords a quoted English sentence, mirror it into this deck.
  evidence: job:efmp-407-u01-flashcards
- [handoff] x1 recent, 1 total, since 2026-11-30: fresh independent gn needed for unit n (latest ⏳ cmy n-n-n predates the redraw; stale-gn ▢ row appended); carried-over urdu labels still need gn.
  example: Fresh independent G3 needed for Unit 3 (latest ⏳ CMY 2026-11-27 predates the redraw; stale-G3 ▢ row appended); carried-over Urdu labels still need G5.
  evidence: job:efmp-407-u03-refresh_figures
- [handoff] x1 recent, 1 total, since 2026-11-30: centered multi-line labels now carry explicit text-anchor="middle" on their tspans - keep this when editing these figures, or the rtl mirror forces end anchors 
  example: Centered multi-line labels now carry explicit text-anchor="middle" on their tspans  -  keep this when editing these figures, or the RTL mirror forces end anchors and spills labels.
  evidence: job:efmp-407-u03-refresh_figures

Follow `.claude/skills/intel-distill/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/intelligence/daily/2026-12-02.md` only.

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
- (intel-2026-12-01-distill, intel_distill, qwen) The vercel MCP entry in ~/.qwen/settings.json points at a web page, not an MCP endpoint; 44 harvest signals a day are startup noise (2026-12-01 C1) and intel.mjs LOG_NOISE does not filter them.
- (intel-2026-12-01-distill, intel_distill, qwen) nlm-health's one-off 18803 tunnel collides with the persistent davinci media tunnel, so the second NotebookLM lane stays idle until the script reuses the forward and the owner re-logs the account (C2).
- (intel-2026-12-01-distill, intel_distill, qwen) codex is at 39 strikes with a dated Dec 18 reset that resetMinutes still ignores; until C3 lands a lead may want to mark codex down by hand.
- (intel-2026-11-29-distill, intel_distill, qwen) W48 M1 deploy-hold (45c77de8c) and W48 M2 --ci-fonts brief (32ce07b78) are live but have no registry row; the weekly survey should add them so their effect can be measured.
- (intel-2026-11-29-distill, intel_distill, qwen) 61 generated decks under static/studio/flashcards/ are still tracked on main; `git rm -r --cached static/studio/flashcards/` is pending (C7) and every coverage run dirties them until then.

## Response snapshot

Wrote specs/intelligence/daily/2026-12-02.md with 9 evidence-backed intelligence candidates plus this
PHR, committed on crew/intel-2026-12-02-distill. All 14 content gates pass and the 15 intel unit
tests pass.

## Outcome

- Impact: intel_distill for INTEL Unit 0 by claude_crew (attempt 1).
- Tests: `npm run build:content-status` then `npm run check:content` 14/14 PASS; `node --test
  tests/crew/intel.test.mjs` 15/15 PASS.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: specs/intelligence/daily/2026-12-02.md (9 candidates, strongest first) and this
  PHR, committed on crew/intel-2026-12-02-distill, not pushed and no PR opened.
- Decisions the team must respect: this job proposes only; promotion is the weekly survey's job and
  the owner approves any behaviour change. No G3/G5 gate was touched.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected
  path). Weekly survey to promote or retire C1 to C9.
- Notes for the next job on this unit:
  - The vercel MCP entry in ~/.qwen/settings.json still points at a web page; 28 harvest signals a
    day are startup noise (C1) and intel.mjs LOG_NOISE does not filter them.
  - nlm-health's W49 M3 reuse fix (d1ee5fe45) was synced to the live crew-system checkout at 07:15
    on 2026-12-07, after the last failing probe (07:03 PKT); the next probe decides whether C2 retires.
  - The sources registers' verse lists over-state in 5 of 7 GUHQ-301 units (C5); a gate would fail
    them on main until repaired.
  - 61 generated decks under static/studio/flashcards/ are still tracked; `git rm -r --cached`
    is still pending (C6).
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none that reached the daily file. The shell's working directory drifted
  into specs/intelligence/daily mid-task, so a couple of git path queries were re-run from the repo
  root; no file was affected.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14); `node --test
  tests/crew/intel.test.mjs` PASS (15/15).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
