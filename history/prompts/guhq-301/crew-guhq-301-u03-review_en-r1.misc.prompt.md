---
id: crew-guhq-301-u03-review_en-r1
title: crew review GUHQ-301 unit 3 English at G3
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u03-review_en
user: crew
command: crew review
labels: ["crew", "qwen", "review"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1.json
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/manifest.json
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/summary.md
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/limitations.md
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/assessment-solutions.md
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/source-checks.md
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/advisory-tracker-row.md
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/logs-20261130T045200Z/
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/source-checks/
 - specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1/renders/
 - history/prompts/guhq-301/crew-guhq-301-u03-review_en-r1.misc.prompt.md
tests:
 - npm run check:content
 - node scripts/review-evidence.mjs validate specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1.json
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief (verbatim):

# Crew job guhq-301-u03-review_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u03-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GUHQ-301 Unit 3 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/guhq-301/reviews/unit-03/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/guhq-301/unit-03/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 3 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-301 Unit 3 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-03/`.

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

Ran as the independent G3 reviewer on a clean checkout at HEAD a5f8204fa (equal to the deployed SHA;
the two-dot diff over the unit's English dir and figure dir exits 0). Prepared the 94-input manifest,
ran the six deterministic gates (all exit 0), measure-figure-text in both font modes (exit 0), and
render-inspect against the production build (exit 0, defects 0). Re-retrieved every cited verse from
the Quran.com API, the word-by-word morphology and grammar documentation from the corpus, and the
Dukes 2010 LREC PDF. Solved all 25 assessment items independently (derived MCQ key matches 10/10).
Confirmed the translation handoff's flagged English defects against the primary text. Wrote the
advisory report (revise), summary, limitations, assessment solutions, source checks and advisory
tracker row, and validated the report.

## Outcome

- ✅ Impact: GUHQ-301 Unit 3 is structurally sound, correctly keyed and well rendered, but four
  blocking content defects require repair, so the advisory disposition is `revise`: جبملة for جملة
  in three definitions; 2:284 فَىٓ for فِىٓ (prose and MCQ 9B); 2:148 misquoted case endings with a
  non-SI rendering and an analysis built on the misquote; and the 2:91 worked example calling
  ءَامِنُوا۟ the jawāb when it is قَالُوا۟ نُؤْمِنُ. Eight advisories accompany them.
- 🧪 Tests: `npm run check:content` all 14 gates PASS (no finding beyond origin/main);
  `node scripts/review-evidence.mjs validate` exits 0 (`Report structurally valid: revise`).
- 📁 Files: the G3 report JSON plus its evidence folder (manifest, six gate logs, two
  measure-figure-text logs, render-review log, scroll diagnostic, eight render PNGs,
  render-inspect json/log, four source-check retrieval files, five markdown supporting documents)
  and this PHR.
- 🔁 Next prompts: a `revise-topic` job repairs F1-F4 (and optionally the advisories), then the
  parent prepares a fresh manifest and a new reviewer rechecks. The Urdu mirror carries the same
  F1/F2 defects byte-for-byte and needs the matching fix at G4.
- 🧠 Reflection: unlike Unit 1, this unit's figures sit within the lazy-load threshold, so
  render-inspect exited 0 and the disposition turns on real content defects, not a measurement
  artifact. Verifying the Qur'anic quotations against the primary text caught two misquotations and
  a wrong clause analysis that the deterministic gates cannot see.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1.json`
  (advisory `revise`; authority/coverage/accessibility/readability pass, sources/assessment/pedagogy
  fail) with its evidence folder, and this PHR. No tracker row was edited, no gate marked done, no
  signature, no `translation_status` change.
- Decisions the team must respect: G3 stays open; the report is advisory and cannot certify. The
  four blocking findings are observed content defects with precise locators and repair requests;
  they are not tooling artifacts and must be repaired in the prose (and the Urdu mirror for parity).
- Pending / next owner: a bounded `revise-topic` repair of F1-F4, then a fresh G3 run on a new
  manifest. Advisories F5-F12 are optional polish. The scholar requirement (drafting note 7) remains
  scoped to Units 5-6.
- Paperclip issues affected: none; `links.ticket` is null.

## Evaluation notes (flywheel)

- Failure modes observed: deterministic gates pass while the prose misquotes the Qur'an (2:284
  kasra/fatha, 2:148 case endings) and mislabels a clause (2:91 jawāb); only primary-text
  verification catches these. The Arabic term جبملة is a recurring authoring typo (also flagged by
  the translation handoff).
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14);
  `node scripts/review-evidence.mjs validate` PASS; `scripts/heavy.sh node
  scripts/measure-figure-text.mjs <8 svgs>` exit 0 (both font modes); `scripts/heavy.sh node
  scripts/render-inspect.mjs GUHQ-301 3 --base https://textbook.com.pk --no-pdf` exit 0 (defects 0).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): repair F2 (the single-vowel 2:284 fix in prose and MCQ
  9B) first as the smallest bounded change, re-run the gates, then tackle F3/F4 which need the
  analysis rederived.
