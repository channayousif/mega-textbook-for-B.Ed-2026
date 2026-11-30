---
id: crew-intel-2026-11-29-distill
title: crew intel_distill INTEL unit 0
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: crew-intelligence
branch: crew/intel-2026-11-29-distill
user: crew
command: crew intel_distill
labels: ["crew", "qwen", "intel_distill"]
links:
  spec: specs/intelligence/registry.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/intelligence/daily/2026-11-29.md
tests:
 - npm run check:content
---

## Prompt

# Crew job intel-2026-11-29-distill

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/intel-2026-11-29-distill`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, and never touch course content (`docs/`, `licence/`, the Urdu docs trees,
`specs/content/`, `static/img/figures/`, `glossary.json`): the dispatcher rejects any such change. Never change
what an ADR decided, never self-sign, never mark G3/G5 done. Protected paths (scripts, ADRs, skills, CLAUDE.md,
AGENTS.md, catalog, CI) may change only inside your task; those PRs go to the owner.

## Task
Distil today's reusable intelligence (intel-distill skill) into `specs/intelligence/daily/2026-11-29.md`. These clusters grew in the last 24 hours (kind, recent count, total, signature, an example, evidence):

- [failure] x9 recent, 186 total, since 2026-10-28: left out of the batch: <path> conflicts with main (<path>).; merge fix queued
  example: left out of the batch: crew/gnas-301-u04-review_en conflicts with main (specs/content/gnas-301/tasks.md).; merge fix queued
  evidence: job:efmp-302-u03-flashcards, job:efmp-302-u04-flashcards, job:efmp-305-u02-flashcards
- [review] x9 recent, 27 total, since 2026-11-08: inherited unresolved finding from <path>
  example: Inherited unresolved finding from specs/content/efmp-407/reviews/unit-08/G3/crew-efmp-407-u08-review_en/crew-efmp-407-u08-review_en.json
  evidence: review:specs/content/efmp-407/reviews/unit-08/G3/crew-efmp-407-u08-review_en-r1.json, review:specs/content/efmp-407/reviews/unit-08/G3/20261108T203238Z-g3-desk-04abd597.json, review:specs/content/efmp-407/reviews/unit-08/G3/20261127T192818Z-g3-desk-3c69d604.json
- [review] x4 recent, 19 total, since 2026-11-24: render and print inspection (npx viewport, table scrolling, desktop layout, an print, figure clipping) could not be performed
  example: Render and print inspection (360px viewport, table scrolling, desktop layout, A4 print, figure clipping) could not be performed
  evidence: review:specs/content/efpg-402/reviews/unit-01/G3/e9bd17ee-cecf-4f54-9149-3a5da9b53668.json, review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [handoff] x4 recent, 4 total, since 2026-11-27: independent qualified gn english review and gn urdu review (with npx and an print layout inspection) remain open in tasks.md.
  example: Independent qualified G3 English review and G5 Urdu review (with 360px and A4 print layout inspection) remain open in tasks.md.
  evidence: job:efpg-402-u05-illustrate, job:gsos-301-u02-illustrate, job:efpg-402-u06-illustrate
- [failure] x3 recent, 64 total, since 2026-10-19: the worker exited without committing any change
  example: the worker exited without committing any change
  evidence: job:efmp-409-u03-author-conflict1, job:gnas-301-u03-studio_media, job:efmp-302-u01-studio_media
- [review] x3 recent, 6 total, since 2026-11-24: in <path>:n-n, mcq correct keys are distributed as a
  example: In docs/semester-4/gcce-400/unit-06/unit-assessment.mdx:30-81, MCQ correct keys are distributed as A
  evidence: review:specs/content/efpg-402/reviews/unit-01/G3/e9bd17ee-cecf-4f54-9149-3a5da9b53668.json, review:specs/content/efpc-411/reviews/unit-02/G3/cbe2e670-0dc7-446a-a8e2-b41ac6087cdb.json, review:specs/content/efpc-411/reviews/unit-02/G3/20261127T192751Z-g3-desk-74a8990f.json
- [review] x3 recent, 6 total, since 2026-11-26: render and print inspection unavailable
  example: Render and print inspection unavailable
  evidence: review:specs/content/efmp-409/reviews/unit-03/G3/20261127T192818Z-g3-desk-5c9d1a52.json, review:specs/content/gent-401/reviews/unit-01/G3/20261127T192818Z-g3-desk-688055d1.json, review:specs/content/gent-401/reviews/unit-05/G3/20261127T192818Z-g3-desk-f43b7b2c.json
- [review] x3 recent, 5 total, since 2026-11-19: render-review tooling limitation
  example: render-review tooling limitation
  evidence: review:specs/content/efpg-402/reviews/unit-05/G3/crew-job-efpg-402-u05-review_en.json, review:specs/content/efpg-402/reviews/unit-04/G3/b389e9fb-33f5-41f9-ab56-7df8fd3419e9.json, review:specs/content/gcce-400/reviews/unit-03/G3/20261127T192818Z-g3-desk-4b3d1361.json
- [review] x2 recent, 6 total, since 2026-11-07: sources (constitutional accuracy)
  example: sources (constitutional accuracy)
  evidence: review:specs/content/gicp-400/reviews/unit-07/G3/ddc654f7-48bb-4e03-a89f-fea2dde7b9d0.json, review:specs/content/gicp-400/reviews/unit-07/G3/20261108T203238Z-g3-desk-8314fbc3.json, review:specs/content/gicp-400/reviews/unit-07/G3/20261127T192818Z-g3-desk-8c240516.json
- [log-error] x2 recent, 5 total, since 2026-11-24: error: you’ve hit your usage limit. upgrade to plus to continue using codex (<url> or try again at dec nth, n n:n pm.
  example: ERROR: You’ve hit your usage limit. Upgrade to Plus to continue using Codex (https://chatgpt.com/explore/plus), or try again at Dec 18th, 2026 8:11 PM.
  evidence: log:efmp-303-u01-refresh_figures.1.log, log:efmp-303-u04-refresh_figures.1.log, log:pr963-review-82a5bba.1.log
- [review] x2 recent, 4 total, since 2026-10-28: mcq key clustering
  example: MCQ key clustering
  evidence: review:specs/content/efmp-301/reviews/unit-10/G3/20261102T140729Z-g3-desk-2aa34b72.json, review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [review] x2 recent, 2 total, since 2026-11-27: bound source notes misdescribe the cited works
  example: Bound source notes misdescribe the cited works
  evidence: review:specs/content/efpc-411/reviews/unit-01/G3/crew-efpc-411-u01-review_en-cycle2.json, review:specs/content/efpc-411/reviews/unit-01/G3/20261127T192818Z-g3-desk-b2d611b9.json
- [review] x2 recent, 2 total, since 2026-11-27: topic-n.mdx:n "as teacher education scholar donald schön emphasized ..
  example: topic-04.mdx:67 "As teacher education scholar Donald Schön emphasized ..
  evidence: review:specs/content/efpc-411/reviews/unit-01/G3/crew-efpc-411-u01-review_en-cycle2.json, review:specs/content/efpc-411/reviews/unit-01/G3/20261127T192818Z-g3-desk-b2d611b9.json
- [review] x2 recent, 2 total, since 2026-11-27: topic-n.mdx:n "the final phase of the observation cycle is post-observation reflection" contradicts fig-un-n (stage n collaborative feedback), topic-n.mdx:n and
  example: topic-03.mdx:85 "The final phase of the observation cycle is post-observation reflection" contradicts fig-U1-5 (stage 4 Collaborative Feedback), topic-03.mdx:115 and unit-assessment.mdx:32, while topi
  evidence: review:specs/content/efpc-411/reviews/unit-01/G3/crew-efpc-411-u01-review_en-cycle2.json, review:specs/content/efpc-411/reviews/unit-01/G3/20261127T192818Z-g3-desk-b2d611b9.json
- [review] x2 recent, 2 total, since 2026-11-27: rendered desktop, npx and an print inspection could not be performed on the reviewed bytes
  example: Rendered desktop, 360px and A4 print inspection could not be performed on the reviewed bytes
  evidence: review:specs/content/efpc-411/reviews/unit-01/G3/crew-efpc-411-u01-review_en-cycle2.json, review:specs/content/efpc-411/reviews/unit-01/G3/20261127T192818Z-g3-desk-b2d611b9.json
- [review] x2 recent, 2 total, since 2026-11-27: unit-assessment.mdx rrq n asks the learner to "outline the four core chronological sections that must be organized and bound into the completed observation port
  example: unit-assessment.mdx RRQ 8 asks the learner to "Outline the four core chronological sections that must be organized and bound into the completed observation portfolio", but the unit teaches an eight-co
  evidence: review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [review] x2 recent, 2 total, since 2026-11-27: topic-n.mdx activity step n asks students to classify an authoritarian classroom excerpt "using the framework in figure n.n", but fig-un-n compares only authori
  example: topic-03.mdx activity step 1 asks students to classify an authoritarian classroom excerpt "using the framework in Figure 3.6", but fig-U3-6 compares only Authoritative (Structured) and Permissive (Uns
  evidence: review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [review] x2 recent, 2 total, since 2026-11-27: fig-un-n (<path>) records "real leaves used" for the grade n flowering-plants lesson, but the topic-n.mdx scenario establishes that the teacher only wrote terms
  example: fig-U3-3 (static/img/figures/efpc-411/unit-03/fig-U3-3.svg) records "real leaves used" for the Grade 5 flowering-plants lesson, but the topic-02.mdx scenario establishes that the teacher only wrote te
  evidence: review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [review] x2 recent, 2 total, since 2026-11-27: the four-stage reflective cycle "describe, analyse, interpret, plan" (topic-n.mdx:n) and the <path> management typology (topic-n.mdx:n) are both attributed to r
  example: The four-stage reflective cycle "describe, analyse, interpret, plan" (topic-02.mdx:71) and the authoritative/authoritarian/permissive management typology (topic-03.mdx:71) are both attributed to Richa
  evidence: review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [review] x2 recent, 2 total, since 2026-11-27: two formative items assert counts the unit never teaches
  example: Two formative items assert counts the unit never teaches
  evidence: review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [review] x2 recent, 2 total, since 2026-11-27: minor consistency and citation items
  example: Minor consistency and citation items
  evidence: review:specs/content/efpc-411/reviews/unit-03/G3/crew-efpc-411-u03-review_en-r1.json, review:specs/content/efpc-411/reviews/unit-03/G3/20261127T192818Z-g3-desk-f6c9628b.json
- [handoff] x2 recent, 2 total, since 2026-11-27: ci's figure-geometry job must re-run and confirm on pr #n; the local <code> run is the same measurement and exits n.
  example: CI's figure-geometry job must re-run and confirm on PR #947; the local `--ci-fonts --changed 8a962478...` run is the same measurement and exits 0.
  evidence: job:batch-20261127-2117-cifix1, job:batch-20261128-0931-cifix1
- [handoff] x2 recent, 2 total, since 2026-11-27: gn en-review remains unticked and open under adr-n pending independent review and qualification.
  example: G3 en-review remains unticked and open under ADR-0019 pending independent review and qualification.
  evidence: job:gqur-301-u14-illustrate, job:gqur-301-u16-illustrate
- [handoff] x2 recent, 2 total, since 2026-11-27: unit n <path> remain open; review-host items (fn rendered accessibility, fn source bundle, fn authority) remain pending.
  example: Unit 15 G3/G5 remain open; review-host items (F12 rendered accessibility, F13 source bundle, F14 authority) remain pending.
  evidence: job:gqur-301-u15-illustrate, job:gqur-301-u15-illustrate-r1
- [handoff] x2 recent, 2 total, since 2026-11-28: unit n gn en-review and gn urdu tracker rows remain <path> per adr-n; this merge touched no content or gate evidence.
  example: Unit 3 G3 en-review and G5 Urdu tracker rows remain open/stale per ADR-0019; this merge touched no content or gate evidence.
  evidence: job:efmp-302-u03-flashcards-conflict1, job:efmp-302-u03-flashcards-conflict2
- [handoff] x2 recent, 2 total, since 2026-11-28: urdu translation handoff lives in <path>
  example: Urdu translation handoff lives in specs/content/efpg-402/reviews/unit-06/G4/translation-handoff.md.
  evidence: job:efpg-402-u06-illustrate, job:efpg-402-u08-illustrate
- [review] x1 recent, 11 total, since 2026-10-28: visual browser and print inspection (npx viewport, keyboard table scrolling, desktop layout, and an print view) could not be executed because the crew job brief
  example: Visual browser and print inspection (360px viewport, keyboard table scrolling, desktop layout, and A4 print view) could not be executed because the crew job brief explicitly prohibits running npm run 
  evidence: review:specs/content/gnas-301/reviews/unit-04/G3/20261108T203238Z-g3-desk-6fc6eb05.json, review:specs/content/gsos-301/reviews/unit-06/G3/20261108T203238Z-g3-desk-c052da40.json, review:specs/content/efmp-407/reviews/unit-02/G3/20261127T192818Z-g3-desk-72392980.json
- [review] x1 recent, 5 total, since 2026-11-07: no actual browser, narrow-screen or an print inspection; prohibited by brief.
  example: No actual browser, narrow-screen or A4 print inspection; prohibited by brief.
  evidence: review:specs/content/efmp-407/reviews/unit-01/G3/20261107-codex.json, review:specs/content/efmp-407/reviews/unit-01/G3/20261108T203238Z-g3-desk-fb34f257.json, review:specs/content/efmp-407/reviews/unit-01/G3/20261127T192818Z-g3-desk-4cebdc22.json
- [review] x1 recent, 5 total, since 2026-11-07: exact author conversation identity, parent frozen handoff and model build unavailable.
  example: Exact author conversation identity, parent frozen handoff and model build unavailable.
  evidence: review:specs/content/efmp-407/reviews/unit-01/G3/20261107-codex.json, review:specs/content/efmp-407/reviews/unit-01/G3/20261108T203238Z-g3-desk-fb34f257.json, review:specs/content/efmp-407/reviews/unit-01/G3/20261127T192818Z-g3-desk-4cebdc22.json
- [handoff] x1 recent, 5 total, since 2026-11-26: unit banner fig-un-n is placed; unit n gn review and gn review remain open for independent evaluation.
  example: Unit banner fig-U5-7 is placed; Unit 5 G3 review and G5 review remain open for independent evaluation.
  evidence: job:gent-401-u03-illustrate, job:gent-401-u05-illustrate, job:guhq-301-u01-illustrate
- [review] x1 recent, 3 total, since 2026-11-06: handoff provenance incomplete
  example: Handoff provenance incomplete
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: content-spec.md drafting note n requires a qualified islamic studies scholar at gn
  example: content-spec.md drafting note 2 requires a qualified Islamic Studies scholar at G3
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: required actual browser, narrow viewport and an print inspection, plus svg glyph measurement, cannot run under the brief
  example: Required actual browser, narrow viewport and A4 print inspection, plus SVG glyph measurement, cannot run under the brief
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: diagnostic manifest omits the three inspected <path> files
  example: Diagnostic manifest omits the three inspected sources/texts files
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: unit-assessment.mdx:n asks erq n evaluation and an overall judgement, while :n assigns <path> marks to unrequested practical advice
  example: unit-assessment.mdx:109 asks ERQ 2 evaluation and an overall judgement, while :164 assigns 3/12 marks to unrequested Practical advice
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: topic-n.mdx duty-roster table hard cases row and fig-un-n.svg mercy row tell staff why a teacher with a sick parent receives relief, without consent
  example: topic-01.mdx duty-roster table Hard cases row and fig-U7-2.svg Mercy row tell staff why a teacher with a sick parent receives relief, without consent
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: unit-assessment.mdx:n mcq n is labelled apply but merely recalls the next step of the taught sequence; the scenario does not affect the answer
  example: unit-assessment.mdx:83 MCQ 10 is labelled Apply but merely recalls the next step of the taught sequence; the scenario does not affect the answer
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: topic-n.mdx role modelling and summaries assert actions teach more than words categorically
  example: topic-01.mdx Role modelling and summaries assert actions teach more than words categorically
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-06: fig-un-n alt names the values but not each school example
  example: fig-U7-2 alt names the values but not each school example
  evidence: review:specs/content/giss-401/reviews/unit-07/G3/01a1b093-4435-7a02-a21d-e78212bba060.json, review:specs/content/giss-401/reviews/unit-07/G3/20261108T203238Z-g3-desk-750f7524.json, review:specs/content/giss-401/reviews/unit-07/G3/20261127T192818Z-g3-desk-f12f8e8a.json
- [review] x1 recent, 3 total, since 2026-11-07: coverage
  example: coverage
  evidence: review:specs/content/gicp-400/reviews/unit-07/G3/ddc654f7-48bb-4e03-a89f-fea2dde7b9d0.json, review:specs/content/gicp-400/reviews/unit-07/G3/20261108T203238Z-g3-desk-8314fbc3.json, review:specs/content/gicp-400/reviews/unit-07/G3/20261127T192818Z-g3-desk-8c240516.json

Follow `.claude/skills/intel-distill/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/intelligence/daily/2026-11-29.md` only.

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
- (intel-2026-11-28-distill, intel_distill, agy2) 61 git-ignored files under `static/studio/flashcards/` remain tracked on `main`, causing `build-studio-index.mjs` to rewrite and dirty other courses' files during builds until `git rm -r --cached static/studio/flashcards/` is run on `main`.
- (intel-2026-11-28-distill, intel_distill, agy2) Worker briefs still omit `--ci-fonts` for `measure-figure-text.mjs`, causing local runs to pass with system fonts while GitHub Actions CI fails on DejaVu Sans font width fallbacks.
- (intel-2026-11-27-distill, intel_distill, claude) Codex shows 24 strikes in `~/.crew/mega-book/health.json` and its quota resets 2026-12-18; until C2 lands, a lead may want to mark codex down by hand.
- (intel-2026-11-27-distill, intel_distill, claude) 7 content specs (efmp-305, efmp-408, geng-300, geng-301, gqur-300, gqur-301, gsos-301) have no per-unit Bloom bands, so `check:bloom-bands` passes them without checking anything.
- (intel-2026-11-26-distill, intel_distill, agy) In `scripts/crew/batch.mjs` (`trackerLines`), status block parsing consumes until the next `## ` heading; adding `## Units` to `specs/content/efmp-409/tasks.md` or terminating status blocks before table rows will stop `mergeTrackerRows` from dropping newly added unit rows.


## Response snapshot

Wrote specs/intelligence/daily/2026-11-29.md with 8 evidence-backed candidates (strongest: an MCQ answer-key distribution gate) and committed it as e22be4b74, with all 14 content gates and 13 intel tests passing.

## Outcome

- Impact: intel_distill for INTEL Unit 0 by qwen (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 1 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Wrote specs/intelligence/daily/2026-11-29.md with 8 evidence-backed candidates (strongest: an MCQ answer-key distribution gate) and committed it as e22be4b74, with all 14 content gates and 13 intel tests passing.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - W48 M1 deploy-hold (45c77de8c) and W48 M2 --ci-fonts brief (32ce07b78) are live but have no registry row; the weekly survey should add them so their effect can be measured.
  - 61 generated decks under static/studio/flashcards/ are still tracked on main; `git rm -r --cached static/studio/flashcards/` is pending (C7) and every coverage run dirties them until then.
  - codex is at 36 strikes with a dated Dec 18 reset that resetMinutes still ignores; until C6 lands a lead may want to mark codex down by hand.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
