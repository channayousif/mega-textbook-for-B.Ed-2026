---
id: crew-efmp-407-u06-review_en-r1
title: crew review_en EFMP-407 unit 6 (cycle 2)
stage: misc
date: 2026-12-13
surface: agent
model: LongCat-2.5
feature: efmp-407
branch: crew/efmp-407-u06-review_en-r1
user: crew
command: crew review_en
labels: ["crew", "claude_crew", "review_en"]
links:
  spec: specs/content/efmp-407/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
  - history/prompts/efmp-407/crew-efmp-407-u06-review_en-r1.misc.prompt.md
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff.json
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/summary.md
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/assessment-solutions.md
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/source-verification.md
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/prior-findings.md
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/manifest.json
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/render-review.mjs
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/render-scroll-check.mjs
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/logs/
  - specs/content/efmp-407/reviews/unit-06/G3/8e83e139-0f03-4982-b9bb-2b1c7df7b1ff/renders/
  - specs/content/efmp-407/tasks.md
tests:
  - npm run check:content
---

## Prompt

# Crew job efmp-407-u06-review_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u06-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of EFMP-407 Unit 6 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/efmp-407/reviews/unit-06/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/efmp-407/unit-06/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs EFMP-407 6 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-407 Unit 6 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-407/`, and `static/img/figures/efmp-407/unit-06/`.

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

Conducted the independent G3 English cycle-2 review of EFMP-407 Unit 6, recorded a validated advisory pass report with render, source and assessment evidence, and appended the advisory tracker row. G3 stays open and unsigned.

## Outcome

- ✅ Impact: review_en for EFMP-407 Unit 6 by claude_crew (cycle 2, advisory pass).
- 🧪 Tests: npm run check:content passed all 14 gates; report validated and provisional acceptance checks pass.
- 📁 Files: 40 file(s) in the commit, listed above.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Independent G3 English cycle-2 review of EFMP-407 Unit 6. Advisory pass (unsigned): all seven criteria pass, live pages render-inspected at deployed SHA 7e160cd0d, assessment solved independently, sources checked against the committed excerpts. Added the evidence report, verification notes, render artifacts and the advisory tracker row.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this commit does not certify anything and does not tick G3.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the commit touches a protected path).
- Notes for the next job on this unit:
  - F1: citedKeysFor still truncates citation keys at the year, so 18 Unit 6 excerpts are absent from the prepared input manifest; engineering owner should fix the regex or the keys before qualification relies on them.
  - F3: the exact author conversation identity is still not recorded; the authoring job identity efmp-407-u06-author is used.
  - The raw render-inspect exits 1 on a lazy-load measurement artifact (fig-U6-2.svg); the scroll-confirmation pass is clean and the asset is served byte-identical.
  - Candidate English content in docs/semester-3/efmp-407/unit-06/ remains clean and passed all 14 content gates.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1, cycle 2
- Next experiment (smallest change to try): none
