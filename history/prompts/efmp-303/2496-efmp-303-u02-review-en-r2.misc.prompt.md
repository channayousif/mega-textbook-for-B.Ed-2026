---
id: 2496
title: crew review_en EFMP-303 unit 2 (cycle 2)
stage: misc
date: 2026-12-13
surface: agent
model: claude
feature: efmp-303
branch: crew/efmp-303-u02-review_en
user: crew
command: crew review_en
labels: ["crew", "claude", "review_en"]
links:
  spec: specs/content/efmp-303/content-spec.md
  ticket: null
  adr: history/adr/0019-independent-agents-for-g3-g5-review.md
  pr: null
files:
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2.json
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/manifest.json
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/source-verification.md
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/assessment-solutions.md
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/summary.md
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/limitations.md
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/advisory-tracker-row.md
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/make-report.mjs
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/logs/
 - specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/renders/
 - history/prompts/efmp-303/2496-efmp-303-u02-review-en-r2.misc.prompt.md
tests:
 - node scripts/review-evidence.mjs validate specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2.json (exit 0, revise)
 - npm run check:content (14/14 pass)
 - node scripts/measure-figure-text.mjs static/img/figures/efmp-303/unit-02/*.svg (exit 0)
 - node scripts/measure-figure-text.mjs --ci-fonts static/img/figures/efmp-303/unit-02/*.svg (exit 0)
 - scripts/heavy.sh node scripts/render-inspect.mjs EFMP-303 2 --base https://textbook.com.pk --no-pdf (exit 0, 0 defects)
---

## Prompt

# Crew job efmp-303-u02-review_en

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-303-u02-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-303 Unit 2 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-303/reviews/unit-02/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-303/unit-02/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-303 2 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-303 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-303/`, and `static/img/figures/efmp-303/unit-02/`.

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

Acted as the independent G3 English reviewer for EFMP-303 Unit 2 (second and last ADR-0019 cycle).
Prepared a 105-input manifest over the clean tree, verified it against a fresh computation, ran the
six required gates plus the wider content suite, measured all 24 unit SVGs locally and with the CI
fallback font, and inspected the production render (desktop, 360px, A4 print, SVG geometry) against
deployed SHA 24220b9f. Retrieved the two cited government policy PDFs in full and read them at
passage level. Verified all three findings of the latest report (20261122T175629Z-g3-desk-1eac8187)
as resolved, then found two new cited-source defects and recorded four advisories. Because this is
the second and last ADR-0019 cycle, the unresolved blocking defects escalate. Disposition:
escalate.

## Outcome

- ✅ Impact: The prior blocking figure-geometry finding and the repository-wide check:figures finding
  are closed, and the production render is clean. Two blocking sources findings (F1 "within ten
  years" for the NEP 2009 seven-per-cent target, F2 an unsupported "five pillars" framework for NEP
  2017) remain, and with the cycle limit exhausted the report escalates to the owner.
- 🧪 Tests: review-evidence validate exit 0 (escalate); check:content 14/14 pass; measure-figure-text
  exit 0 local and --ci-fonts; render-review exit 0, 0 defects; all six required command logs exit 0.
- 📁 Files: G3 report JSON, manifest, source-verification.md, assessment-solutions.md, summary.md,
  limitations.md, advisory-tracker-row.md, 18 command logs, 13 render PNGs, make-report.mjs, this PHR.
- 🔁 Next prompts: a repair_en job (needs owner authorisation, this being the last cycle) to fix
  topic-02.mdx:57 and topic-03.mdx:39-45 plus unit-assessment.mdx:24 and the Urdu mirror, then a
  fresh G3 recheck.
- 🧠 Reflection: The unit's own "Unverifiable sources" declaration was honest but the two government
  PDFs are in fact retrievable; reading them at passage level is what surfaced both defects.

## Handoff (for CEO and agents)

- Shipped / changed: the G3 cycle-2 report and its evidence under
  specs/content/efmp-303/reviews/unit-02/G3/crew-efmp-303-u02-review_en-r2/ plus this PHR. No content,
  tracker, registry or translation file was touched.
- Decisions the team must respect: G3 stays open and unticked; the report is advisory; the unit is
  at its second and last ADR-0019 cycle, so any further repair needs owner authorisation.
- Pending / next owner: owner decision on authorising a repair for F1 and F2; the Urdu mirror repeats
  F2 and must be repaired in the same job.
- Paperclip issues affected: none recorded in the brief; the crew job is efmp-303-u02-review_en.

## Evaluation notes (flywheel)

- Failure modes observed: a sign-off desk report and an earlier independent review both passed the
  sources criterion on the strength of the "Unverifiable sources" declaration without reading the
  retrievable government PDFs; passage-level reading found the two defects.
- Graders run and results (PASS/FAIL): review-evidence validate PASS (revise); check:content PASS
  14/14; measure-figure-text PASS local and CI fonts; render-review PASS (0 defects); check:figures
  PASS; check:depth-gate PASS; check:no-em-dash PASS; check:no-answer-keys PASS; check:docs-sync PASS.
- Prompt variant (if applicable): N/A.
- Next experiment (smallest change to try): for future cycles, retrieve and read every source listed
  under "## Unverifiable sources" before accepting the declaration.
