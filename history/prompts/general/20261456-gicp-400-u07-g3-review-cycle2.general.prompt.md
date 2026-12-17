---
id: 20261456
title: GICP-400 Unit 7 independent G3 English review, cycle 2 (final)
stage: general
date: 2026-12-17
surface: agent
model: claude-opus-5-5
feature: gicp-400
branch: crew/gicp-400-u07-review_en-r1
user: crew
command: claude worker on .crew/brief.md (crew job gicp-400-u07-review_en-r1)
labels: ["crew", "claude", "gicp-400", "unit-07", "g3-review"]
links:
  spec: specs/content/gicp-400/content-spec.md
  ticket: null
  adr: history/adr/0019-agent-review-independence.md
  pr: null
files:
  - specs/content/gicp-400/reviews/unit-07/G3/d48d352c-4075-467a-881b-53dd6592bd50.json
  - specs/content/gicp-400/reviews/unit-07/G3/d48d352c-4075-467a-881b-53dd6592bd50/
  - specs/content/gicp-400/tasks.md
tests:
  - node scripts/review-evidence.mjs validate (report structurally valid, escalate)
  - validate:content, check:depth-gate, check:figures, check:no-em-dash, check:no-answer-keys, check:docs-sync (all exit 0)
  - render-inspect on https://textbook.com.pk (exit 1, lazy-load artifact; follow-up scroll and print checks exit 0)
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Brief (.crew/brief.md, verbatim):

# Crew job gicp-400-u07-review_en-r1

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gicp-400-u07-review_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GICP-400 Unit 7 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/gicp-400/reviews/unit-07/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/gicp-400/unit-07/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GICP-400 7 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect. This is the second and last review cycle (ADR-0019): repairs were applied for the latest report under the unit's reviews/.../G3/ folder. Verify each of its findings against the current files, carry any that remain unresolved, and give a new name to your report.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GICP-400 Unit 7 only: its docs/licence and i18n files, its rows and folders under
`specs/content/gicp-400/`, and `static/img/figures/gicp-400/unit-07/`.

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

Ran an independent G3 English review of GICP-400 Unit 7 at commit 47c3088a8 (also the deployed SHA, so the
production site was the rendered input). Verified all 19 findings of the latest report
(20261127T192818Z-g3-desk-8c240516.json) against current files and full source texts (Dean 2005, Kennedy 2012,
Berry 1997, Constitution transcription). Solved all 25 items before reading the guidance. Disposition escalate.

## Outcome

- ✅ Impact: advisory G3 report and evidence written; prior F1-F10, F12, F13, F15, F17-F19 resolved; F11 (owner ruling
  on the ideology strand) carried; new blocking N1 (Dean "exclusionary" misattributed, topic-01.mdx:40) and N2
  (ERQ 2 rubric gives 1 mark for an absent article, unit-assessment.mdx:154).
- 🧪 Tests: six content gates exit 0; report validates; render-inspect exit 1 explained by lazy loading.
- 📁 Files: report JSON, evidence/renders/bundle folder, summary.md, one advisory tracker row.
- 🔁 Next prompts: owner ruling on F11 and authorisation for a third cycle (or direct repair of N1, N2).
- 🧠 Reflection: render-inspect reads lazy images without scrolling; a scroll-into-view check is needed before
  calling a below-the-fold figure broken.

## Handoff (for CEO and agents)

- Shipped / changed: report specs/content/gicp-400/reviews/unit-07/G3/d48d352c-4075-467a-881b-53dd6592bd50.json
  (escalate, unsigned, advisory) with evidence, renders and summary; one ▢ advisory G3 row in
  specs/content/gicp-400/tasks.md. No unit content changed.
- Decisions the team must respect: ADR-0019 limit reached (cycle 2 of 2); G3 stays open; nothing signed or ticked.
- Pending / next owner: owner rules on F11 (how far Unit 7 treats ideology, Objectives Resolution/Art. 2A/Art. 31,
  and Dean's Islamic-versus-citizenship-education finding) and on N1 with it; owner authorises a third cycle in
  specs/decisions/log.md, or a repair job fixes N1 and N2 and a fresh reviewer rechecks.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: render-inspect flags lazy-loaded below-the-fold SVGs as not loaded; curl to AKU eCommons,
  muni.cz and pakistani.org is bot-blocked, Firecrawl reads them.
- Graders run and results (PASS/FAIL): validate:content PASS, check:depth-gate PASS, check:figures PASS,
  check:no-em-dash PASS, check:no-answer-keys PASS, check:docs-sync PASS, render-review FAIL (artifact, explained),
  review-evidence validate PASS.
- Prompt variant (if applicable): null
- Next experiment (smallest change to try): have render-inspect scroll each figure into view before reading naturalWidth.
