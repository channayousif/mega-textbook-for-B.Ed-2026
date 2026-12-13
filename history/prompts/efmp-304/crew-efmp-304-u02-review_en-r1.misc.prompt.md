---
id: crew-efmp-304-u02-review_en-r1
title: crew review_en EFMP-304 unit 2 (G3 cycle 2)
stage: misc
date: 2026-12-13
surface: agent
model: LongCat-2.5
feature: efmp-304
branch: crew/efmp-304-u02-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude", "review_en"]
links:
  spec: specs/content/efmp-304/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
  - history/prompts/efmp-304/crew-efmp-304-u02-review_en-r1.misc.prompt.md
  - specs/content/efmp-304/reviews/unit-02/G3/agent-g3-efmp304-u02-crew-run001.json
  - specs/content/efmp-304/reviews/unit-02/G3/crew-run001/advisory-tracker-row.md
  - specs/content/efmp-304/reviews/unit-02/G3/crew-run001/summary.md
  - specs/content/efmp-304/reviews/unit-02/G3/logs-claude-crew-run001/
  - specs/content/efmp-304/reviews/unit-02/G3/renders-claude-crew-run001/
tests:
  - npm run check:content (14/14 gates pass)
  - scripts/heavy.sh node scripts/measure-figure-text.mjs (16 SVGs, default and --ci-fonts, exit 0)
  - scripts/heavy.sh node scripts/render-inspect.mjs EFMP-304 2 --base https://textbook.com.pk --no-pdf (exit 1, two lazy-load flags)
  - scripts/heavy.sh node specs/content/efmp-304/reviews/unit-02/G3/logs-claude-crew-run001/render-probe.mjs (exit 0)
  - scripts/heavy.sh node specs/content/efmp-304/reviews/unit-02/G3/logs-claude-crew-run001/render-probe-360.mjs (exit 0)
  - node scripts/review-evidence.mjs validate specs/content/efmp-304/reviews/unit-02/G3/agent-g3-efmp304-u02-crew-run001.json (exit 0)
---

## Prompt

# Crew job efmp-304-u02-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-304-u02-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-304 Unit 2 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-304/reviews/unit-02/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-304/unit-02/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-304 2 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-304 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-304/`, and `static/img/figures/efmp-304/unit-02/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.

## Response snapshot

Completed the independent G3 English cycle-2 review of EFMP-304 Unit 2 and produced a
validated `pass` evidence report, `agent-g3-efmp304-u02-crew-run001.json`, with the
advisory tracker row, summary, blind assessment derivation, repair recheck, command logs
and rendered-page/print artifacts.

## Outcome

- Impact: all nine blocking findings and both in-scope advisories of the latest desk report
  (`20261122T175629Z-g3-desk-7249f67a.json`) verified resolved against HEAD; no new
  blocking or uncertain content defect found.
- Tests: all 14 content gates pass; measure-figure-text exits 0 in both font modes; the
  report validates; the rendered input is the production build at deployed SHA
  `029228026eff3f92d4f12032ec6a2fa2aa0dc6b` (diff against HEAD empty).
- Files: report JSON, advisory tracker row, summary, blind derivation, repair recheck,
  16 command logs, 16 rendered PNGs and 4 figure element screenshots.
- Next prompts: the crew planner derives the unit's next stage from main after merge; the
  course owner still owes the course-overview 60/40 versus 30/70 weighting fix.
- Reflection: render-inspect's two "visible image did not load" flags were lazy-load timing
  artifacts (both figures below the fold, both load after scroll), so a targeted probe was
  needed before the accessibility criterion could honestly pass.

## Handoff (for CEO and agents)

- Shipped / changed: independent G3 cycle-2 review evidence for EFMP-304 Unit 2, advisory
  only. No unit prose, figures, tracker rows, registry, rubrics or publication state were
  changed. The report grants no certification.
- Decisions the team must respect: the report is unsigned and unregistered, so G3 stays open
  and unticked (ADR-0019). The reviewer run identity is
  `1f1d2ec5-4a82-4a61-9b02-757f52a4f2a5`; the reviewed state is bound as
  `commit:245ed1349b4010c06f2fabf575be43a924e50537`. Do not treat the `pass` disposition as
  a gate transition.
- Pending / next owner: course owner to correct `course-overview.mdx` (60/40 to the guide's
  30/70); optional wording fix in `sources/unit-02.md` (verified malone2003/qin2016 sit
  under the "Unverifiable sources" heading); a trusted signer and tracker transition before
  any G3 certification; dependent G5 still pending.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: render-inspect's immediate naturalWidth check flags below-fold
  `loading="lazy"` figures as broken; a scroll-and-remeasure probe resolves the class.
- Graders run and results (PASS/FAIL): check:content PASS (14/14); measure-figure-text PASS
  (both faces); render-probe PASS; render-probe-360 PASS; review-evidence validate PASS;
  render-inspect FAIL (two lazy-load flags, resolved by probe).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none; the tool flag is a known timing artifact
  and the probe is committed as the resolution pattern.
