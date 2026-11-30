---
id: crew-guhq-301-u03-repair_en
title: crew repair_en GUHQ-301 unit 3
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u03-repair_en
user: crew
command: crew repair_en
labels: ["crew", "qwen", "repair_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-3/guhq-301/unit-03/topic-01.mdx
 - docs/semester-3/guhq-301/unit-03/topic-02.mdx
 - docs/semester-3/guhq-301/unit-03/unit-assessment.mdx
 - history/prompts/guhq-301/crew-guhq-301-u03-repair_en.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-03/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-03/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-03/unit-assessment.mdx
 - specs/content/guhq-301/figures/unit-03.md
 - specs/content/guhq-301/reviews/unit-03/G2/20261130T073110367Z-gates.json
 - specs/content/guhq-301/reviews/unit-03/G2/logs-20261130T073110367Z/
 - specs/content/guhq-301/sources/unit-03.md
 - specs/content/guhq-301/tasks.md
 - static/img/figures/guhq-301/unit-03/fig-U3-1.dark.svg
 - static/img/figures/guhq-301/unit-03/fig-U3-1.svg
 - static/img/figures/guhq-301/unit-03/fig-U3-4.dark.svg
 - static/img/figures/guhq-301/unit-03/fig-U3-4.svg
 - static/img/figures/guhq-301/unit-03/fig-U3-4.ur.dark.svg
 - static/img/figures/guhq-301/unit-03/fig-U3-4.ur.svg
tests:
 - npm run check:content
 - node scripts/prepare-gate-evidence.mjs guhq-301 3
 - npm run figures:variants:check
 - scripts/heavy.sh node scripts/measure-figure-text.mjs <the six edited SVGs>
 - scripts/heavy.sh node scripts/measure-figure-text.mjs --ci-fonts <the six edited SVGs>
---


## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief (verbatim):

# Crew job guhq-301-u03-repair_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u03-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/guhq-301/reviews/unit-03/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 3 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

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

## Open findings from the latest G3 report
From `specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1.json` (disposition: revise). Resolve each one:
- [blocking] F1: the Arabic term for "sentence" is misspelt جبملة (extra bā') for جملة in three definitions: topic-01.mdx:31 (jumlah ismiyyah), topic-01.mdx:41 (jumlah fi'liyyah), topic-02.mdx:31 (jumlah sharṭiyyah). The Urdu mirror uses the correct جملة. Repair: correct the three Arabic strings to جملة اسمية / جملة فعلية / جملة شرطية.
- [blocking] F2: 2:284 is misquoted مَا فَىٓ أَنفُسِكُمْ (fatha on the fā') for the Uthmani مَا فِىٓ أَنفُسِكُمْ (kasra), verified against api.quran.com 2026-11-30. Occurrences: topic-02.mdx:35 and unit-assessment.mdx:72 (MCQ 9 option B). The transliteration on topic-02.mdx:35 already reads "mā fī", so the script contradicts the unit's own transliteration. Repair: correct both occurrences (and the Urdu mirror for parity).
- [blocking] F3: 2:148 is misquoted وَلِكُلِّ وِجْهَةٍ هُوَ مُوَلِّيهَا for the Uthmani وَلِكُلٍّ وِجْهَةٌ هُوَ مُوَلِّيهَا (corpus 2:148:1 walikullin genitive masculine indefinite, 2:148:2 wij'hatun nominative feminine indefinite). The khabar/mubtada' analysis at topic-01.mdx:55 is built on the misquotation, and the rendering "And for every direction is one that He turns it" is not the Saheeh International wording ("For each [religious following] is a [prayer] direction toward which it faces") the unit says it quotes. Repair: requote the verse correctly, rederive the fronting analysis from the actual t...
- [blocking] F4: the 2:91 worked example (topic-02.mdx:64-69) labels ءَامِنُوا۟ بِمَآ أَنزَلَ ٱللَّهُ as the result clause (jawāb) of إِذَا; it is the content of the saying inside the condition clause. The jawāb is قَالُوا۟ نُؤْمِنُ بِمَآ أُنزِلَ عَلَيْنَا (SI translation; corpus 2:91:8 qālū perfect). The unit's own step 4 ("they answer with pride") contradicts step 2. The activity passage "2:91 (the opening)" at topic-02.mdx:79 inherits the error. Repair: relabel ءَامِنُوا۟ as the content of the saying and extend the fragment to قَالُوا۟ نُؤْمِنُ for the jawāb, or choose another passage, and align th...
- [advisory] F5: fig-U3-4 "provide" row cites the active form razaqnā ("we provided") for 2:3, but the verse has رَزَقْنَاهُمْ razaqnāhum ("We have provided them", corpus 2:3:7 perfect + subject + 3rd masc pl object pronoun). The other rows quote exact verse forms. Suggest citing razaqnāhum or adjusting the gloss/verse. Carried in fig-U3-4.svg, its desc/alt and figures/unit-03.md.
- [advisory] F6: the wāw of the verb is transliterated "waāw" (topic-01.mdx:23 fig alt, :43; unit-assessment.mdx:122 RRQ 4 model; fig-U3-1 alt/desc and manifest). Standard transliteration is wāw; the Urdu mirror writes واؤ.
- [advisory] F7: topic-01.mdx:33 names "The Qur'an Arabic Corpus"; the resource is the "Quranic Arabic Corpus".
- [advisory] F8: ERQ 1 rubric (unit-assessment.mdx:132) labels its first two criteria "Accurate parts identified" and "Inaccurate parts identified", which do not describe what their descriptors score (word-order claims). Relabel to match the descriptors.
- [advisory] F9: MCQ key is B6/C3/A1/D0 with no item keyed D (unit-assessment.mdx:106-115); a candidate who always picks B scores 6/10. Matches the course pattern (Unit 1 B6/C4) but worth balancing.
- [advisory] F10: sources/unit-03.md:3 lists 2:90 among verses "the unit quotes or cites", but the English unit does not cite 2:90. Remove it from the list.
- [advisory] F11: Further-reading links use bare URLs as anchor text in both topics (render-inspect advisory on each page). Use descriptive link text.
- [advisory] F12: in the Topic 3.1 classroom situation (topic-01.mdx:21) the pupil Saba addresses the male trainee Imran as "miss"; the Urdu uses سر. Align the address.

## Notes from earlier jobs on this unit
- (guhq-301-u03-review_en, review_en, qwen) F1-F4 need a bounded revise-topic repair; the Urdu mirror carries F1/F2 byte-for-byte and needs the matching fix at G4.
- (guhq-301-u03-review_en, review_en, qwen) render-inspect exited 0 here (figures within the lazy-load threshold), unlike Unit 1's exit-1 tooling artifact; do not assume that artifact applies to this unit.
- (guhq-301-u03-review_en, review_en, qwen) advisory revise report at specs/content/guhq-301/reviews/unit-03/G3/crew-guhq-301-u03-review_en-r1.json; G3 stays open, nothing certified.
- (guhq-301-u03-illustrate, illustrate, agy) Unit banner fig-U3-5 is placed; Unit 3 G3 English review and G5 Urdu review remain open for independent evaluation.
- (guhq-301-u03-illustrate, illustrate, agy) English defects for G3 or revise-topic: 2:284 is quoted as `فَىٓ` instead of `فِىٓ` (Topic 3.2 and MCQ 9), and Topic 3.2 calls ءَامِنُوا۟ the result clause of إِذَا in 2:91 when it is قَالُوا۟ نُؤْمِنُ.

## Response snapshot

Applied all twelve GUHQ-301 Unit 3 G3 findings in English and, where the defect was carried by the
mirror, in the Urdu draft: F1 the Arabic term for sentence corrected to جملة in the three definitions;
F2 2:284 requoted with the Uthmani kasra مَا فِىٓ in Topic 3.2 and MCQ 9 (EN and UR); F3 2:148 requoted
as وَلِكُلٍّ وِجْهَةٌ, the fronting rederived from the corpus case endings and the Saheeh International
wording used instead of the invented gloss (EN and UR); F4 the 2:91 worked example now teaches
قَالُوا۟ نُؤْمِنُ as the jawāb with ءَامِنُوا۟ as the content of the saying inside the condition, and the
activity passage widened to the reply (EN and UR); F5 fig-U3-4 cites the 2:3 verse form razaqnāhum in
the SVG text, desc, alt and manifest; F6 waāw is now wāw in the prose, the RRQ 4 model, fig-U3-1 and the
manifest; F7 the corpus is named the Quranic Arabic Corpus; F8 the ERQ 1 criteria relabelled to their
descriptors (EN and UR); F9 the MCQ key rebalanced to A2/B3/C3/D2 with the Urdu options reordered
identically; F10 2:90 dropped from the sources verse list; F11 descriptive Further-reading link text in
both topics and both locales; F12 the pupil addresses Imran as "sir". Refreshed the G2 gate evidence,
repointed the G2 row, appended the unticked "advisory: revise; repairs applied" G3 row, and left G3 and
G5 open with no initials and no certification.

## Outcome

- ✅ Impact: repair_en for GUHQ-301 Unit 3 by qwen (attempt 1).
- 🧪 Tests: npm run check:content passed 14/14 in this worktree; prepare-gate-evidence ran all eight
  draft gates PASS; figures:variants:check OK; measure-figure-text.mjs exit 0 with and without --ci-fonts
  on the six edited SVGs.
- 📁 Files: 18 entries, listed above (14 changed plus the new G2 evidence JSON and logs directory).
- 🔁 Next prompts: a fresh independent G3 on a new manifest; then G4/G5 on the repaired Urdu.
- 🧠 Reflection: verify scripted line edits against HEAD; a whole-line replacement silently dropped the
  trailing guidance sentences of two Further-reading bullets, caught only in the final diff review.

## Handoff (for CEO and agents)

- Shipped / changed: the Unit 3 English unit, its Urdu mirror, fig-U3-1 and fig-U3-4 with derived darks,
  the figure manifest, sources/unit-03.md, refreshed G2 evidence and the unticked G3 advisory row.
- Decisions the team must respect: G3 and G5 stay advisory and unticked; nothing is certified and no
  human initials are used; the MCQ key is now A2/B3/C3/D2, so the frozen r1 `assessment-solutions.md`
  records a superseded key; the 2:148 lesson now teaches a fronted prepositional phrase with a
  nominative mubtada', and 2:91 now teaches قَالُوا۟ نُؤْمِنُ as the jawāb.
- Pending / next owner: crew lead for the merge; a fresh independent G3 reviewer for the recheck
  (ADR-0019, two-cycle limit); G5 still owes every rendered verse meaning in the Urdu.
- Notes for the next job on this unit:
  - The r1 report and its evidence are frozen against pre-repair bytes; a recheck needs a new manifest.
  - `translations/unit-03/handoff.md` still states the pre-repair Urdu key ب، ب، ب، ج...; do not treat
    that as current, and do not re-apply its "English defects found" list, which this pass closed.
  - 2:148 now carries square-bracketed SI insertions; keep them if the line is touched again.
- Paperclip issues affected: none (work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: scripted whole-line replacement dropped two English bullet tails (caught in
  review, restored before commit); inline `node -e` with Arabic and shell quoting failed twice, so the
  remaining edits went through scratch scripts under `.crew/`.
- Graders run and results (PASS/FAIL): check:content PASS (14/14); draft gates PASS (8/8);
  figures:variants:check PASS; measure-figure-text PASS (both font modes).
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): have the repair job re-diff Further reading against HEAD
  before commit, or add a gate that flags a bullet whose UR counterpart keeps trailing text EN lost.
