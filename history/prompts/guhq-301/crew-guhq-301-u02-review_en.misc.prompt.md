---
id: crew-guhq-301-u02-review_en
title: crew review GUHQ-301 unit 2 English at G3
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u02-review_en
user: crew
command: crew review
labels: ["crew", "qwen", "review"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en.json
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/manifest.json
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/summary.md
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/limitations.md
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/assessment-solutions.md
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/source-checks.md
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/advisory-tracker-row.md
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/logs-20261130T042153Z/
 - specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en/renders/
tests:
 - npm run check:content
 - node scripts/review-evidence.mjs validate specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en.json
---

## Prompt

# Crew job guhq-301-u02-review_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u02-review_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Act as the INDEPENDENT G3 English reviewer of GUHQ-301 Unit 2 (review-unit skill, .claude/agents/g3-reviewer.md). You did not write this unit. Produce the evidence report the skill specifies and the advisory tracker row; write the report JSON directly under specs/content/guhq-301/reviews/unit-02/G3/ (supporting evidence may sit in a subfolder). Never tick G3, never add reviewer initials, never self-sign. For the rendered-page and print evidence, inspect the production build (CI-built from main) and never build or serve the site: if `git diff --quiet "$(cat ~/deploy/deployed-sha)" HEAD -- <this unit's English dir> static/img/figures/guhq-301/unit-02/` exits 0, run `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 2 --base https://textbook.com.pk --no-pdf`, record its log and PNGs (stage the folder with `git add --sparse`) as the `render-review` command evidence, and cite the deployed SHA as the rendered input identity. If the diff is not empty, the live site is not your input: record `render-review` as unavailable and name the deployed SHA and HEAD. Changed images can be served stale for up to 30 days, so treat a missing or mismatched asset as unverified, not as a content defect.

Follow `.claude/skills/review-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GUHQ-301 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-02/`.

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

Ran as the independent G3 reviewer (agent:qwen) on a clean checkout at HEAD a5f8204fa. The
deployed SHA b7f4be206 is an ancestor of HEAD and the unit's English dir and figures are
byte-identical to it, so the production build was a valid rendered input. Prepared the
106-input manifest, ran the six deterministic gates (all exit 0) plus measure-figure-text in
both font modes (exit 0), and ran render-inspect against https://textbook.com.pk. Verified all
40 cited verses against the Quran.com API (HTTP 200), the corpus root counts and the kitāb
gender tag against the live dictionary/morphology pages, and the Dukes 2010 DOI via Crossref
plus the LREC PDF. Solved all 25 assessment items independently (MCQ key matches 10/10). Wrote
the advisory report, summary, limitations, assessment solutions, source checks and advisory
tracker row, and validated the report.

## Outcome

- ✅ Impact: advisory disposition `revise`. Three blocking content defects (topic-02 calls
  kitāb feminine in Arabic though the Corpus tags it masculine at 2:2:2; topic-04 calls ism a
  "particle" though it is a noun; topic-01 counts al-ḥamd among "the twenty" high-frequency
  words though it is not in fig-U2-1), two uncertain findings (the unbound "top 300 ... 70-80%"
  coverage attribution; the unverifiable Urdu phrase "ilā mashāʾ Allāh"), and eight advisories.
  authority, coverage, assessment, accessibility and readability pass; sources and pedagogy fail.
- 🧪 Tests: `npm run check:content` all 14 gates PASS; `node scripts/review-evidence.mjs validate`
  exits 0 (`Report structurally valid: revise`).
- 📁 Files: the G3 report JSON plus its evidence folder (manifest, six gate logs, two
  measure-figure-text logs, render-review log, verse-api-check log, lazy-load diagnostic, twelve
  render PNGs, render-inspect json/log, five markdown supporting documents) and this PHR.
- 🔁 Next prompts: a separate author repairs the three blocking defects and resolves the two
  uncertain findings; the parent prepares a fresh manifest and a fresh reviewer rechecks (at most
  two cycles). Optional polish: rebalance the MCQ key, align RRQ 2 wording, de-duplicate ERQ 3,
  add 96:2 khalaqa to the Topic 2.3 table, fix the coverage summary sentence, use descriptive
  further-reading link text.
- 🧠 Reflection: render-review exit 1 was again the known WebP/lazy-load tool limitation (eight
  .webp .svg-probe 404s plus one fig-U2-6 lazy-load false positive); HTTP 200 checks and a scroll
  diagnostic proved them false, so they were recorded as an advisory, not a content failure. The
  real defects were grammatical facts contradicted by the bound Corpus, found by reading the
  prose against the source rather than by the gates.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/content/guhq-301/reviews/unit-02/G3/crew-guhq-301-u02-review_en.json`
  (advisory `revise`) with its evidence folder, and this PHR. No tracker row was edited, no gate
  marked done, no signature, no `translation_status` change. The advisory tracker row is saved as
  evidence (advisory-tracker-row.md), not appended to tasks.md.
- Decisions the team must respect: G3 stays open; the report is advisory and cannot certify
  (registry empty, no signing host). The render-review exit 1 is a tooling artifact, not a content
  defect, and must not be "fixed" by editing the unit or recording a false exit 0. The kitāb
  gender, ism-as-particle and al-ḥamd errors are real and must be repaired by an author, not by
  the reviewer.
- Pending / next owner: author repair of findings 1-5, then a fresh G3 run. The qualified-scholar
  confirmation the sources file asks for remains with the owner/G3 desk (drafting note 7 scopes
  the scholar requirement to interpretation Units 5-6); this agent confirmation is advisory.
- Paperclip issues affected: none; `links.ticket` is null.

## Evaluation notes (flywheel)

- Failure modes observed: `scripts/render-inspect.mjs` probes placed `.webp` illustrations as
  `<id>.svg`/`<id>.dark.svg` (404 by construction) and reads desktop `naturalWidth` without
  scrolling, so fig-U2-6 (offsetTop ~4845px) is flagged "visible image did not load". Both are
  tool limitations confirmed by HTTP 200 checks and a scroll diagnostic.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14);
  `node scripts/review-evidence.mjs validate` PASS; `scripts/heavy.sh node
  scripts/measure-figure-text.mjs <16 EN svgs>` exit 0 (both normal and --ci-fonts);
  `scripts/heavy.sh node scripts/render-inspect.mjs GUHQ-301 2 --base https://textbook.com.pk
  --no-pdf` exit 1 (nine tool-limitation false positives).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): author repair of the three blocking grammar/fact
  errors, then a fresh manifest and re-review; separately, a scroll pass and real-src probe in
  `scripts/render-inspect.mjs` would let a clean unit reach a pass disposition.
