---
id: 20261338
title: Crew efmp-407-u06-flashcards - EFMP-407 Unit 6 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-407-u06-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-407/unit-06.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/make-deck.mjs (validateDeck, headwords verbatim in their own topic file, 300-char limit, no long dash)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-407/6 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-407-u06-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-407-u06-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-407 Unit 6 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-407/unit-06.json` as { "course": "EFMP-407", "unit": 6, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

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

## Notes from earlier jobs on this unit
- (efmp-407-u06-illustrate, illustrate, agy) Placed banner fig-U6-7.webp in English and Urdu index.mdx and updated unit-06.banner.md to placed.
- (efmp-407-u06-illustrate, illustrate, agy) Refreshed G2 gate evidence to 20261108T144356015Z-gates.json with all 14 content gates passing cleanly.
- (efmp-407-u06-illustrate, illustrate, agy) Independent G3 English review and G5 Urdu review remain open and uncertified.
- (efmp-407-u06-translate, translate, codex) G4 tracker unchanged per translate-unit Step 7; terminology proposals and validation logs are recorded in the handoff.
- (efmp-407-u06-translate, translate, codex) Translation remains draft; browser geometry, narrow-screen/A4 inspection and independent G5 remain pending.

## Response snapshot

Authored the Unit 6 deck: 29 cards in English and 29 in Urdu across the unit's three topics (10, 9 and 10), each
term taken from the topic it is filed under. Topic 6.1 carries Economy, Green economy, Social equity, Inclusive
green economy, Linear economy, Circular economy, Consume, Sustainable consumption, Immediate consumption and
Contextual consumption. Topic 6.2 carries Corporation, Corporate social responsibility (CSR), Internal CSR,
External CSR, Charity, Greenwashing, Self-regulation, Disclosure and Certificate. Topic 6.3 carries Ethical
consumerism, Positive choice, Avoidance or boycott, Conscious consumers, Behavioural spillover, Label, Pakistan
Energy Label, PS mark, Halal logo and Fairtrade. Headwords are the topic's own bolded or defined terms; three are
defined but unbolded because the law and label sections turn on them (External CSR, Disclosure, Certificate), and
two come from the topic's quoted phrases (Self-regulation, Behavioural spillover).

Each definition restates only its own topic and keeps that topic's caveats rather than flattening them: the
circular-economy card keeps "it says little about fairness, so it is not the whole of a green economy"; the charity
card keeps "the gift is real but does not cancel the harm: a mill can give desks and still pollute a canal"; the
disclosure card keeps that the law "makes companies tell without showing that what they tell is true or enough";
the certificate card keeps that it "shows only what someone reported at one time" and must be read with what
workers and neighbours say; the conscious-consumers card keeps "the researchers call this flexibility, not
failure"; the label card keeps that each trustworthy label answers one narrow question; the Pakistan Energy Label
card keeps "it tells you nothing about how the workers were treated"; the halal card keeps "not a claim about wages
or packaging"; the Fairtrade card keeps that it covers certified products only; and the sustainable-consumption
card keeps basic needs, whole-life harm, future generations and Goal 12. No card states the ILO, SECP, FAFEN,
Ember, NEECA, PSQCA or Ali Enterprises facts beyond what its own topic says, and none adds an example the text
does not give.

Unlike Unit 5, this unit has a complete Urdu mirror, so the brief's second limb applied as written: every one of
the 29 Urdu fronts is the term as the unit's own topic mirror writes it, and 28 of them occur byte-for-byte in
their own file. The one exception is سب کو شامل کرنے والی معیشتِ سبز, where the mirror italicises only the
qualifier (*سب کو شامل کرنے والی* معیشتِ سبز), so the front is contiguous once emphasis markers are stripped. The
Urdu definitions are the mirror's own sentences, lightly re-personed for a card front.

One terminology.csv pair surfaced and was deliberately not used. An exact case-insensitive join of the finished
headword list against the bank returned a single hit, Self-Regulation = خود انضباطی, but that is the classroom
sense the corpus attests (EFMP-409 unit-03 topic-06, EFPC-411 unit-03, GISS-401 unit-03: a pupil's or teacher's
own self-discipline), not a company regulating itself. This unit's mirror writes اپنی نگرانی خود کرنا for the
business sense, so the deck follows the published mirror and records the deviation here as the brief's "when a
pair exists" limb would otherwise force a wrong-sense front. The other 28 English headwords have no bank row.

Verification: all 29 English headwords occur in their own topic file (17 byte-for-byte, 12 found case-insensitively
because the topics bold or write several terms in lower case, for example "A **trade-off** occurs" style: **economy**,
**consume**, **internal CSR**, **conscious consumers**, **halal logo**), 0 needed markdown stripping and 0 lived
only inside a Figure alt. Longest English definition 284 characters (Sustainable consumption) and longest Urdu 272
(پائیدار صرف), both inside the 300 cap; en and ur counts are equal per topic; no U+2014, U+2015, U+2E3A or U+2E3B
anywhere; no duplicate Urdu front inside a topic or across the deck, and no front is shared between topics in a
different sense. The file is script-generated rather than typed, so the JSON shape, one-space indent and trailing
newline match the Unit 1, 2, 4 and 5 decks.

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed and no SVG was measured. The coverage run again rewrote 23 tracked
files under `static/studio/flashcards/` for unrelated courses (efmp-303, efmp-304, gcce-400, geng-301, gict-300,
gpks-402, gqur-300, gqur-301, gsos-301); they were reverted with `git checkout -- static/studio/flashcards/`
before staging, leaving only the deck and the needed-list line.

## Outcome

- Impact: EFMP-407 Unit 6 gains a bilingual flashcard deck and leaves flashcards-needed.json (100 units covered,
  69 still needing a deck, from 99 and 70 before this commit).
- Tests: repo `validateDeck` PASS (0 errors; topics of 10, 9 and 10 cards); headword-verbatim script PASS
  (29 of 29 English in their own topic, 29 of 29 Urdu in their own mirror); long-dash and stray-script scans PASS;
  the coverage run printed no skip for this unit and dropped efmp-407/6 from the needed list; `npm run
  check:content` PASS, 14 of 14 content gates green after `npm run build:content-status`.
- Files: one new deck, one line removed from the needed list, this record and its misc twin.
- Next prompts: crew lead to push and open the PR. Unit 6 G3 (English) and G5 (Urdu) stay open for other jobs.
- Reflection: reading the bank with greps would have reported zero pairs here too, and the single real hit is a
  wrong-sense trap, so the join-plus-sense-check step is what kept خود انضباطی out of a business-ethics deck.

## Handoff (for CEO and agents)

- Shipped / changed: specs/studio/flashcards/efmp-407/unit-06.json (29 EN + 29 UR cards, 10/9/10 across topics
  6.1 to 6.3) and the needed-list line, committed on crew/efmp-407-u06-flashcards, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no
  prepare-gate-evidence and touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. All 29
  Urdu fronts are mirror-attested, not proposals, but the deck is NOT bank-approved: it declines the only bank hit
  (Self-Regulation = خود انضباطی) because that pair is the classroom self-discipline sense, and uses the mirror's
  اپنی نگرانی خود کرنا instead. If G5 later fixes the mirror's wording for that phrase, fix the card with it.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and still open after
  this job: the independent G3 English review and G5 Urdu review remain unticked and unsigned, and the translate
  job left browser geometry and narrow-screen/A4 inspection pending, which this brief blocks (no build, no dev
  server, no e2e). Two things a G5 reviewer will meet in this deck: the fig-U6-1 alts differ on purpose (the
  English puts the linear panel on the left, the Urdu mirror on the right, which is the expected RTL flip of the
  twin SVG, not an error), and the deck's two Urdu fronts خطی معیشت and دائری معیشت depend on that pair, so if the
  mirror renames either term the 6.1 cards change with it. Also note that
  docs/semester-3/efmp-407/unit-06/index.mdx still renders `<TranslationStatusBadge status="untranslated" />`
  and every topic front matter still reads `translation_status: draft` although a full Urdu mirror now exists;
  reconciling that is a G4/review job, not this one. If any repair rewords a quoted sentence in a Unit 6 topic,
  mirror it into this deck.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: two, both caught before commit. (1) A raw substring test on the English side false-fails
  12 of 29 headwords, because the topics bold defined terms in lower case, so a case-insensitive match against the
  own-topic text is required, not optional. (2) The one real terminology.csv pair is a wrong-sense match, so
  joining the bank is not enough: each hit still has to be checked against how the corpus uses that Urdu surface.
  Nothing on the Urdu side needed inventing, which is the difference between this unit and Unit 5.
- Graders run and results (PASS/FAIL): validateDeck PASS (0 errors); headword-verbatim script PASS (29 of 29 EN,
  29 of 29 UR); bank-pair join ran, 1 hit rejected for sense, 28 correctly unmatched; long-dash scan PASS;
  stray-script scan PASS; build-studio-index --coverage PASS (no skip, unit left the needed list); npm run
  check:content PASS (14/14 gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): have the brief say that a
  bank pair is used only when its sense matches the unit, and name the mirror as the authority when it does not,
  because the current wording ("the Urdu term from terminology.csv when a pair exists") reads as unconditional and
  would have put a classroom-management term on a business-ethics card.
