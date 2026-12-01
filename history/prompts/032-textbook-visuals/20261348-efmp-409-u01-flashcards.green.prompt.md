---
id: 20261348
title: Crew efmp-409-u01-flashcards - EFMP-409 Unit 1 bilingual flashcard deck
stage: green
date: 2026-12-01
surface: agent
model: qwen
feature: 032-textbook-visuals
branch: crew/efmp-409-u01-flashcards
user: crew
command: crew flashcards job
labels: [crew, qwen, flashcards]
links:
  spec: specs/032-textbook-visuals/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/studio/flashcards/efmp-409/unit-01.json
  - specs/studio/flashcards-needed.json
tests:
  - node .crew/check.mjs (validateDeck rules, headwords verbatim in their own topic file, 300-char limit, no long dash, no duplicate front, terminology.csv join)
  - node scripts/build-studio-index.mjs --coverage (no skip for this unit, efmp-409/1 leaves the needed list)
  - npm run build:content-status
  - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job efmp-409-u01-flashcards

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-409-u01-flashcards`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Author the flashcard deck for EFMP-409 Unit 1 (Feature 032 phase C; owner, 2026-11-23: "Terms + server marking"). Read every English topic file of the unit and its Urdu mirror. For each topic, pick 6 to 10 key terms a learner must know from that topic, each one used in the topic's own text; prefer the topic's bold or defined terms. Write a plain definition of each in one or two sentences (at most 300 characters), saying only what the topic says (no new facts, no examples the text does not give), and its Urdu card: the Urdu term from `specs/content/terminology.csv` when a pair exists, otherwise the term as the Urdu topic writes it, and an academic-plain Urdu definition matching the English one. Write `specs/studio/flashcards/efmp-409/unit-01.json` as { "course": "EFMP-409", "unit": 1, "topics": { "1": { "en": [{ "term": "...", "definition": "..." }], "ur": [ ...same order... ] }, ... } }. No long dashes. Run `node scripts/build-studio-index.mjs --coverage` (it must not print "skipped" for this unit, and the unit leaves flashcards-needed.json) and commit both files. Do not edit glossary.json, terminology.csv, topic MDX or any file under specs/content/: decks stay outside the review evidence.

## Scope
EFMP-409 Unit 1 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-409/`, and `static/img/figures/efmp-409/unit-01/`.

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
- (efmp-409-u01-review_en, review_en, claude_crew) A rendered-page and A4 print inspection of the current bytes is still owed: deploy this commit (or an owner-run build) and re-run `scripts/render-inspect.mjs EFMP-409 1 --base https://textbook.com.pk --no-pdf`; the report escalates until then.
- (efmp-409-u01-review_en, review_en, claude_crew) The Islamic material (Qur'an 96:1-5, 39:9; tarbiyah, ta'lim, ta'dib) was checked against the bound notes and the live Susanti article, but content-spec drafting note 8 still requires a qualified scholar.
- (efmp-409-u01-review_en, review_en, claude_crew) The reviewer does not edit the tracker; the crew lead should append `advisory-tracker-row.md` to `specs/content/efmp-409/tasks.md` (G3 stays unticked).
- (efmp-409-u01-illustrate, illustrate, agy) Unit 1 G3 en-review and G5 ur-review rows remain open and require fresh independent review runs following banner placement.
- (efmp-409-u01-illustrate, illustrate, agy) The Islamic material in Topic 1.1 (Qur'an 96:1-5, 39:9; tarbiyah, ta'lim, ta'dib with al-Attas attribution) requires checking by a qualified scholar during review.

## Response snapshot

Authored the Unit 1 deck: 20 cards in English and 20 in Urdu across the unit's two topics (10 and 10), each term
taken from the topic it is filed under. Topic 1.1 carries Philosophy, Foundations of education, Narrow meaning,
Broad meaning, Tarbiyah, Ta'lim, Ta'dib, Metaphysics, Epistemology and Axiology. Topic 1.2 carries Aim, Objective,
Scope, Philosophy of education, Curriculum, Individual aim, Social aim, Vocational aim, Moral aim and Spiritual
aim. Both topics complete the set the unit itself drills: the narrow/broad pair, the three Muslim terms, the three
branches of philosophy, the aim/objective distinction, the definition of scope and all five aims.

Headwords are the topic's own bold or defined terms. Topic 1.1 bolds **foundations**, **Metaphysics**,
**Epistemology**, **Axiology**, **Ethics**, **Aesthetics** and the two meaning leads, and prints *Tarbiyah*,
*Ta'lim* and *Ta'dib* in its table, so those cards come straight off the markup. Ethics and Aesthetics are folded
into the Axiology definition rather than given their own cards, because the topic itself calls them the two parts
of one branch, and logic is left out because the topic says it "is less a branch with its own question than a tool
that all three branches use". Topic 1.2 bolds **aim** and **objective**, the five aim leads and **Scope**, and
defines philosophy of education in its own bold section lead.

No card imports a fact or example the topic does not give. Where the topic records a caveat the definition keeps
it: the Narrow meaning and Broad meaning cards carry Kneller's technical-sense and broad-sense labels because the
topic attributes them by name; the Ta'dib card carries the al-Attas preference because the topic's table states it;
each of the five aim cards quotes the National Education Policy 2009 phrase the topic quotes; and the Spiritual aim
card keeps the topic's closing link back to *ta'dib*, that knowledge should lead to right conduct. The Philosophy
card keeps "a search, not a finished set of answers" because the topic draws exactly that distinction on the word
"lover".

The unit has a complete Urdu mirror (both topics translated, front matter `translation_status: draft`), so the
brief's Urdu limb applied as written. An exact case-insensitive join of the finished headword list against
`specs/content/terminology.csv` returned **1 pair of 20**: Curriculum = نصاب, which is also the `key_terms` row the
unit's own Urdu index carries, and the deck front matches the bank byte-for-byte. Every other front is the term as
the topic's own mirror writes it. The bank's 150 rows cover educational-psychology and assessment-policy vocabulary,
not the philosophy-of-education vocabulary of this unit (no row for Philosophy, Metaphysics, Epistemology, Axiology,
Aim, Objective, Tarbiyah or the five aims), so the mirror limb carries 19 of 20 cards.

Urdu forms worth naming, because a later terminology ruling could move them. The foundations card takes the prose
citation form بنیادیں, which the mirror writes in "آپ کو بنیادیں نظر نہیں آتیں", because the concept graph's Label
UR, تعلیم کی بنیادیں, is contiguous in this topic only inside the Further reading entry title (the HEC course
guide's Urdu name), never in the prose. Axiology copies قدرِیات byte-for-byte with the izafa kasra the mirror writes.
Philosophy of education copies the mirror's headed construct فلسفۂ تعلیم. The three settings were left out partly
because the mirror is not stable about them: its body writes non-formal as غیر رسمی / نیم رسمی and informal as
غیر منظم / فطری, while its own summary lists رسمی، نیم رسمی اور غیر رسمی, so the same word غیر رسمی means
non-formal in one place and informal in the other. A card cannot be cut from an unstable pair, so the three labels
wait for a G5 ruling rather than freeze one reading of them.

Verification: all 20 English headwords occur in their own topic file (18 byte-for-byte after markdown and whitespace
normalisation and JSX-attribute lifting; the other 2, Narrow meaning and Broad meaning, only after case folding,
because Topic 1.1 writes them bolded in lower case as the leads "**The narrow meaning.**" and
"**The broad meaning.**"). All 20 Urdu fronts occur as contiguous substrings of their own topic mirror, each tested
against its own topic only. Longest English definition 272 characters (Foundations of education) and longest Urdu
287 (محدود مفہوم, trimmed from 301 after the first check run flagged it), both inside the 300 cap; en and ur counts
are equal per topic; no U+2014, U+2015, U+2E3A or U+2E3B anywhere in the file; no duplicate front within a topic;
no stray non-Latin, non-Arabic character (the CJK and mixed-script scan is clean).

No file under `docs/`, `i18n/`, `specs/content/`, `static/img/` or `glossary.json` was edited, so no G2 gate
evidence was refreshed, no tracker row changed and no SVG was added or edited, so `measure-figure-text.mjs` was not
run. The coverage run again rewrote 23 tracked files under `static/studio/flashcards/` for unrelated courses
(efmp-303, efmp-304, gcce-400, geng-301, gict-300, gpks-402, gqur-300, gqur-301, gsos-301); the diff is card
re-ordering only, so they were reverted with `git checkout -- static/studio/flashcards/` before staging, leaving only
the deck and the needed-list line.

## Outcome

- Impact: EFMP-409 Unit 1 gains a bilingual flashcard deck and leaves flashcards-needed.json (106 units covered,
  63 still needing a deck, from 105 and 64 before this commit).
- Tests: repo `validateDeck` PASS (0 errors; topics of 10 and 10 cards); headword-verbatim script PASS (20 of 20
  English in their own topic, 20 of 20 Urdu in their own mirror); long-dash, duplicate-front and stray-script scans
  PASS; the coverage run printed no skip for this unit, dropped efmp-409/1 from the needed list, and the rebuilt
  `static/studio-index.json` points `efmp-409/1/1` and `efmp-409/1/2` at
  `/studio/flashcards/efmp-409/unit-01.json#1` and `#2`, with the generated static deck holding the authored 10/10
  cards, which proves the authored deck beat the glossary-derived one; `npm run check:content` PASS, 14 of 14
  content gates green after `npm run build:content-status`.
- Files: one new deck, one line removed from the needed list, this record and its misc twin.
- Next prompts: crew lead to push and open the PR. efmp-409/3, /4 and /5 stay on the needed list for other
  flashcards jobs.
- Reflection: this unit is the first flashcards job whose deck lost cards to an unstable Urdu pair rather than to
  the card cap alone. The formal/non-formal/informal trio is examinable (MCQ 8 and RRQ 7 both test it) yet cannot be
  carded honestly while the mirror contradicts itself on غیر رسمی, so the honest move is to record it for G5 and
  leave the three slots to another term; here they went to Scope, Philosophy of education and Curriculum.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/studio/flashcards/efmp-409/unit-01.json` (20 EN + 20 UR cards, 10 per topic across
  topics 1.1 and 1.2) and the `efmp-409/1` line removed from `specs/studio/flashcards-needed.json`, committed as
  `e27c87672` on `crew/efmp-409-u01-flashcards`, not pushed and no PR opened.
- Decisions the team must respect: decks stay outside the review evidence, so this job ran no prepare-gate-evidence,
  touched no tracker row, no topic MDX, no glossary.json and no terminology.csv. 19 of 20 Urdu fronts are
  mirror-attested and one (نصاب) is bank-attested. The deck certifies nothing: Unit 1 G3 en-review and G5 ur-review
  stay `▢` in `specs/content/efmp-409/tasks.md:10` and unsigned.
- Pending / next owner: crew lead to push and open the PR. Carried from the brief's notes and untouched by this job:
  the unappended `advisory-tracker-row.md` for Unit 1 (the G3 folder holds
  `crew-efmp-409-u01-review_en-r1{,.json}` and `tasks.md` has no advisory row yet); the qualified-scholar check on
  the Islamic material; and the render/A4 print inspection, unverified until a permitted render job runs after the
  deploy reaches HEAD.
- If a repair rewords or re-cases a bolded sentence in Topic 1.1, mirror it into this deck: **Narrow meaning** and
  **Broad meaning** are the two fronts that match only after case folding, and the Urdu front تعلیم doubles as the
  general word for education and as the Muslim term Ta'lim, disambiguated only by its definition, so a G5 pass that
  coins a separate surface for ta'lim must move that card. تعلیم کی بنیادیں (concept-graph Label UR) is not in the
  topic's prose, so the card uses بنیادیں; standardising the compound moves it too.
- Carded later, once the mirror is stable: formal, non-formal and informal education. The Urdu body and summary
  disagree on غیر رسمی (non-formal in the body's table, informal in the summary), so the three cards wait on a G5
  ruling; educare and educere stay un-cardable because the mirror keeps both as bare Latin italics with no coined
  Urdu surface, which would print the same string on both sides.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: one, caught by the checker before commit. The Urdu محدود مفہوم definition came in at 301
  characters, one over `validateDeck`'s cap, which silently drops *every card in that topic* with
  `skipped efmp-409 unit 1 topic 1` while the deck still builds; trimming two redundant words to 287 cleared it.
  Three more were pre-empted rather than hit. A case-sensitive verbatim test would have failed Narrow meaning and
  Broad meaning, which the topic bolds in lower case, so the checker normalises markdown, collapses whitespace,
  lifts JSX attribute text out of tags before deleting them, and buckets case-folded matches separately instead of
  reporting them as misses. A grep for bank pairs would have reported zero pairs for this unit, so the join was run
  against the finished headword list instead and found نصاب. The unstable غیر رسمی pair would have produced three
  plausible-looking but unsound cards, so it is escalated instead of carded.
- Graders run and results (PASS/FAIL): `validateDeck` PASS (0 errors); headword-verbatim script PASS (20 of 20 EN,
  20 of 20 UR); bank-pair join ran, 1 hit, accepted (deck front equals bank form); long-dash scan PASS;
  duplicate-front scan PASS; stray-script scan PASS; `build-studio-index --coverage` PASS (no skip, unit left the
  needed list, authored deck present in the generated static file); `npm run check:content` PASS (14/14 gates).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to tell this apart from a glossary-derived deck): the coverage run prints
  "106 unit(s) covered" but not whether each covered unit came from an authored deck or from glossary ranking, so a
  unit can look covered while its authored deck was silently skipped for a 301-character definition. Have the
  coverage line print the authored-unit count, or the per-unit card count, so "no skip" also proves the authored
  cards were the ones read. `scripts/build-studio-index.mjs` is a gate-adjacent script, so this job only records the
  suggestion.
