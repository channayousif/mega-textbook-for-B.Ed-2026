---
id: crew-guhq-301-u04-repair_en
title: crew repair_en GUHQ-301 unit 4
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u04-repair_en
user: crew
command: crew repair_en
labels: ["crew", "qwen", "repair_en"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - docs/semester-3/guhq-301/unit-04/topic-01.mdx
 - docs/semester-3/guhq-301/unit-04/topic-02.mdx
 - docs/semester-3/guhq-301/unit-04/topic-03.mdx
 - docs/semester-3/guhq-301/unit-04/unit-assessment.mdx
 - history/prompts/guhq-301/crew-guhq-301-u04-repair_en.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-3/guhq-301/unit-04/unit-assessment.mdx
 - specs/content/guhq-301/concepts/unit-04.md
 - specs/content/guhq-301/coverage/unit-04.md
 - specs/content/guhq-301/figures/unit-04.md
 - specs/content/guhq-301/reviews/unit-04/G2/20261130T085649052Z-gates.json
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-bloom-bands.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-concept-graph.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-depth-gate.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-docs-sync.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-figures.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-no-answer-keys.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/check-no-em-dash.txt
 - specs/content/guhq-301/reviews/unit-04/G2/logs-20261130T085649052Z/validate-content.txt
 - specs/content/guhq-301/sources/unit-04.md
 - specs/content/guhq-301/tasks.md
 - static/img/figures/guhq-301/unit-04/fig-U4-1.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-1.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-1.ur.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-1.ur.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.ur.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-2.ur.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.ur.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-3.ur.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-6.dark.svg
 - static/img/figures/guhq-301/unit-04/fig-U4-6.svg
tests:
 - npm run check:content
 - scripts/heavy.sh node scripts/measure-figure-text.mjs <14 edited SVGs>
 - scripts/heavy.sh node scripts/measure-figure-text.mjs --ci-fonts <14 edited SVGs>
 - node scripts/prepare-gate-evidence.mjs guhq-301 4
---

## Prompt

# Crew job guhq-301-u04-repair_en

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u04-repair_en`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/guhq-301/reviews/unit-04/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 4 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it referenced before starting.

## Scope
GUHQ-301 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/guhq-301/`, and `static/img/figures/guhq-301/unit-04/`.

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
From `specs/content/guhq-301/reviews/unit-04/G3/crew-guhq-301-u04-review_en.json` (disposition: revise). Resolve each one:
- [blocking] Verse numbering of 103:1/103:2 is wrong throughout the worked example.
- [blocking] The ruku' marker symbol is wrong (۝ U+06DD is ARABIC END OF AYAH; a ruku' is marked by ع).
- [blocking] إِنَّ is transliterated 'innā' (long ā) in the prose.
- [blocking] False prerequisite cross-reference (ص ل ح and ص ب ر were not taught as roots in Unit 1).
- [advisory] sources/unit-04.md rafei-2024-ruqu records the wrong OpenAlex id W4206656713.
- [advisory] unit-assessment.mdx MCQ key is B7/C3 with no item keyed A or D.
- [advisory] coverage/unit-04.md design/assessment trace counts MCQ 1 twice and mis-attributes RRQ 10.
- [advisory] fig-U4-6.svg key-word transliteration nits (riblat, ṣallī, sabḥ).
- [advisory] ERQ 2 repeats the Topic 4.2 summative task.
- [advisory] Further-reading links use bare URLs as anchor text.
- [advisory] render-review exits 1 on a tool limitation, not content defects.

## Notes from earlier jobs on this unit
Carried in the brief: the review_en job's repair list, its render-inspect warning, its OpenAlex warning, and the illustrate job's note that all four raster illustrations are placed while G3/G5 remain open.

## Response snapshot

Applied every GUHQ-301 Unit 4 G3 finding in English and Urdu: the worked example is now 103:1-2 (Split step, both prose tables, fig-U4-1/2/3 plus manifest rows, MCQ 2, RRQ 1, practicum example, sources locators); the ruku' marker is the letter ع in all nine English and nine Urdu places; إِنَّ reads inna; topic-02 no longer claims ص ل ح / ص ب ر were taught as roots in Unit 1. Advisories: OpenAlex locator corrected to W7165405460 (bronze OA), MCQ key rebalanced from B7/C3 to A3/B3/C2/D2 with option order and key lines mirrored across locales, coverage trace recounted, fig-U4-6 transliterations fixed, ERQ 2 re-based on Surah al-Maʿūn 107:1-4 with a rewritten rubric, and bare-URL further reading given descriptive anchors. Regenerated dark variants, refreshed G2 gate evidence (eight draft gates exit 0), and appended the unticked "advisory: revise; repairs applied" G3 tracker row.

## Outcome

- ✅ Impact: repair_en for GUHQ-301 Unit 4 by qwen; four blocking factual defects removed from the published corpus in both languages.
- 🧪 Tests: measure-figure-text exit 0 on all 14 edited SVGs in normal and --ci-fonts modes (2 cosmetic fig-U4-1.ur wordmark collisions reported, not failed); prepare-gate-evidence guhq-301 4 → validate:content, check:depth-gate, check:figures, check:concept-graph, check:bloom-bands, check:no-em-dash, check:no-answer-keys, check:docs-sync all PASS; npm run check:content run after this record.
- 📁 Files: 35 file(s), listed above.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge; a fresh G3 recheck needs a new manifest and an independent reviewer.
- 🧠 Reflection: the review's locators were accurate and every blocking claim reproduced against api.quran.com and api.openalex.org, so primary-source verification stayed cheap; the two failed Urdu replacements were both the known whitespace/bidi trap, not wrong text.

## Handoff (for CEO and agents)

- Shipped / changed: GUHQ-301 Unit 4 verse division (103:1 = وَٱلْعَصْرِ alone), ruku' marker (ع), inna transliteration, Unit 1 root claim, MCQ key balance, ERQ 2 passage, fig-U4-1/2/3/6 labels and dark twins, sources OpenAlex locator, coverage trace, descriptive further-reading links, refreshed G2 evidence and a new unticked G3 row.
- Decisions the team must respect: G3 and G5 stay open and advisory; nothing here is certified, signed or ticked. The ruku' marker is the letter ع in both languages, and the worked example of Surah al-Asr is 103:1-2 (five words), never 103:1 (one word). ERQ 2 now samples Surah al-Maʿūn 107:1-4, so the frozen G3 evidence file `assessment-solutions.md` describes the pre-repair paper.
- Pending / next owner: crew lead (batch merge when CI is green). A fresh independent G3 reviewer must re-solve the MCQ key (A3/B3/C2/D2), the option order, and ERQ 2 against the repaired bytes under a new manifest (ADR-0019, max two cycles).
- Notes for the next job on this unit:
  - Do not "repair" fig-U4-8/9/10: the render-review exit 1 is the render-inspect `.webp`-probed-as-`.svg` limitation. A clean pass needs the inspector to probe the real `.webp` src, or an owner ruling.
  - `specs/content/guhq-301/translations/unit-04/handoff.md` still records the pre-repair Urdu MCQ key (ب، ج، ب، ج، ج، ب، ب، ب، ب، ب) and lists the 103:1 and innā defects as carried over; both are now repaired in this branch, so that handoff is historical, not current.
  - Unit 4's Urdu pages remain uninspected at 360px and A4 (crew rules forbid a local build), so G5 still carries that check.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: two assertion-checked Urdu replacements failed on first run (an assumed U+200F before `103:1` that is not in the file, and item 10's 4-space option indent versus items 1-9's 3); both were caught by the "exactly one match" guard before any write.
- Graders run and results (PASS/FAIL): measure-figure-text PASS (both modes); prepare-gate-evidence draft gates PASS (8/8); check:content recorded in the repair commit that follows this file.
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): dump target line bytes before writing any EN-to-UrD mirror script, so the indent and bidi assumptions are checked rather than guessed.
