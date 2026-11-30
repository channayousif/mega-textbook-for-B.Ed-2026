---
id: 20261320
title: Crew efmp-406-u02-flashcards - EFMP-406 Unit 2 bilingual flashcard deck
stage: green
date: 2026-11-30
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-406-u02-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-406/unit-02.json
  - specs/studio/flashcards-needed.json
tests:
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit)
  - npm run build:content-status
  - npm run check:content (14 gates PASS)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-406-u02-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-406-u02-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-406 Unit 2 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-406/unit-02.json` as { "course": "EFMP-406", "unit": 2, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-406 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-406/`, and `static/img/figures/efmp-406/unit-02/`.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there are none.

## Notes from earlier jobs on this unit
- (efmp-406-u02-illustrate-r1, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u02-illustrate-r1, illustrate, agy) Figures fig-U2-5 through fig-U2-7 remain preserved at prompt-only across unit-02.banner.md and unit-02.md with all 14 content gates passing.
- (efmp-406-u02-illustrate, illustrate, agy) Upstream image model gemini-3.1-flash-image quota remains exhausted (HTTP 429 RESOURCE_EXHAUSTED) resetting at 2026-11-17T11:00:06Z.
- (efmp-406-u02-illustrate, illustrate, agy) Figures fig-U2-5 through fig-U2-7 remain preserved at prompt-only across unit-02.banner.md and unit-02.md with all 14 content gates passing.
- (efmp-406-u02-plan_illustrations, plan_illustrations, claude) The illustrate job needs to generate, inspect and place `fig-U2-5`, `fig-U2-6` and `fig-U2-7`, swap the EN and UR markers for `<Figure>`, then rerun G2 evidence.

## Response snapshot

Authored the Unit 2 deck: 19 cards in English and 19 in Urdu across the unit's two topics (9 and 10).
Topic 2.1 carries Critical literacy, Purpose, Audience, Representation, Power, Digital literacy, Digital
identity, Observation and Inference. Topic 2.2 carries Media, Media literacy, Information literacy, Media
and information literacy, Claim, Evidence, Source, Visual literacy, Multimodal literacy and Mode. Each
card states only what its own topic states; no example or fact outside the topic text was added. A scratch
script (`.crew/make-deck.mjs`, not committed) checked every headword against its own topic file in both
languages, ran `validateDeck` from scripts/build-studio-index.mjs, and scanned for the four long-dash
code points before and after writing. The longest definition is 198 characters. `terminology.csv` holds no
EFMP-406 row and no pair for any of these 19 terms, so every Urdu headword is the form the Urdu topic file
itself uses (for example تنقیدی خواندگی, ڈیجیٹل شناخت, کثیر طرز خواندگی, طرز). Topic MDX, glossary.json,
terminology.csv and everything under specs/content/ were left untouched.

## Outcome

- ✅ Impact: EFMP-406 Unit 2 gains a bilingual flashcard deck and leaves flashcards-needed.json.
- 🧪 Tests: verbatim-headword script PASS (38 of 38 found in their own topic file); validateDeck PASS with
  0 errors for both topics; the coverage run printed no skip and reported 90 units covered; all 14 content
  gates pass.
- 📁 Files: one new deck, one line removed from the needed list, this record and its crew mirror.
- 🔁 Next prompts: crew lead to push and open the PR. An illustrate job still owns fig-U2-5/6/7.
- 🧠 Reflection: `--coverage` again rewrote 23 tracked files under static/studio/flashcards/ for unrelated
  courses (card re-ordering only). Restoring that path kept the diff to two files. `static/studio/` is
  git-ignored, but files already tracked there still show as modified.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-406/unit-02.json (topics 1 and 2, 19 en and 19 ur cards)
  and the `efmp-406/2` line removed from specs/studio/flashcards-needed.json, committed on the crew branch,
  not pushed.
- Decisions the team must respect: decks stay outside the review evidence, so no
  `prepare-gate-evidence.mjs` run was made and no tracker row changed; no G3/G5 claim is made here. The
  Urdu headwords are exactly what the Urdu topic files write, not new coinages, because terminology.csv has
  no EFMP-406 pair for any of them.
- Pending / next owner: crew lead to push and open the PR. EFMP-406 Units 1, 3, 4, 5 and 6 still need decks
  (unit 1 is on the unmerged crew/efmp-406-u01-flashcards branch). Both branches delete an adjacent line of
  flashcards-needed.json, so the batch merge will conflict there; resolve by keeping both deletions. If G5
  changes Unit 2 wording, mirror it into this deck.
- Notes for the next job on this unit:
  - `npm run build-studio-index --coverage` dirties static/studio/flashcards/; run
    `git checkout -- static/studio/flashcards/` before committing.
  - The English topic files still carry the `:::note Urdu translation` "not yet available" admonition while
    `i18n/ur/.../unit-02/topic-01.mdx` and `topic-02.mdx` exist as drafts, and
    `specs/content/efmp-406/translations/unit-02/handoff.md` states "No Urdu files were authored". One of
    those three is stale; an authoring or translate job should reconcile them.
  - That handoff also records unrepaired G3 findings in `docs/semester-3/efmp-406/unit-02/unit-assessment.mdx`
    (RRQ 2, RRQ 3 and RRQ 9 ask for less than the marking scheme awards). Not touched here.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none in the authored cards. Picking "Media and information literacy (MIL)" as a
  headword would have quoted a string the topic never writes, so MIL was moved into the definition text and
  the headword kept the exact phrase the topic bolds.
- Graders run and results (PASS/FAIL): headword-verbatim script PASS; validateDeck PASS; long-dash scan
  PASS; `node scripts/build-studio-index.mjs --coverage` PASS with no skip for this unit; npm run
  check:content PASS (14 of 14).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): have the deck builder warn when an authored headword is absent
  from its own topic file, so the check is not left to each crew run.
