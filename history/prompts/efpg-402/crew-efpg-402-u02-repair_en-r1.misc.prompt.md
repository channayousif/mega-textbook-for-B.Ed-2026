---
id: crew-efpg-402-u02-repair_en-r1
title: crew repair_en EFPG-402 unit 2 (run 1)
stage: misc
date: 2026-12-07
surface: agent
model: claude
feature: efpg-402
branch: crew/efpg-402-u02-repair_en-r1
user: crew
command: crew repair_en
labels: ["crew", "claude_crew", "repair_en"]
links:
  spec: specs/content/efpg-402/content-spec.md
  ticket: null
  adr: specs/014-agent-review-governance/contracts/review-evidence.md
  pr: null
files:
 - docs/semester-4/efpg-402/unit-02/topic-03.mdx
 - docs/semester-4/efpg-402/unit-02/topic-04.mdx
 - history/prompts/efpg-402/crew-efpg-402-u02-repair_en-r1.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-02/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-02/topic-04.mdx
 - specs/content/efpg-402/reviews/unit-02/G2/20261206T224115629Z-gates.json
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/check-bloom-bands.txt
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/check-concept-graph.txt
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/check-depth-gate.txt
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/check-docs-sync.txt
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/check-figures.txt
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/check-no-answer-keys.txt
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/check-no-em-dash.txt
 - specs/content/efpg-402/reviews/unit-02/G2/logs-20261206T224115629Z/validate-content.txt
 - specs/content/efpg-402/reviews/unit-02/G3/crew-efpg-402-u02-repair_en-r1/advisory-tracker-row.md
 - specs/content/efpg-402/sources/unit-02.md
 - specs/content/efpg-402/tasks.md
tests:
 - npm run check:content
 - node scripts/prepare-gate-evidence.mjs efpg-402 2
---

## Prompt

# Crew job efpg-402-u02-repair_en-r1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efpg-402-u02-repair_en-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Apply the findings of the latest G3 report under specs/content/efpg-402/reviews/unit-02/G3/. Make the smallest edits that resolve each finding, then append a new tracker row for Unit 2 G3 whose Suggestion begins "advisory: revise; repairs applied" and names the report. Leave G3 unticked.

Follow `.claude/skills/revise-topic/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFPG-402 Unit 2 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efpg-402/`, and `static/img/figures/efpg-402/unit-02/`.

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
From `specs/content/efpg-402/reviews/unit-02/G3/20261202T210304Z-g3-desk-2a37d1d9.json` (disposition: revise). Resolve each one:
- [blocking] Misattributed NCP SLO (carries run-1 F1, which is otherwise repaired). docs/semester-4/efpg-402/unit-02/topic-03.mdx:54 states that in Grade 8 pupils explain that living organisms have a "complex transport system" and cites S-08-A-14. In the published NCP Science progression grid that outcome is S-07-A-15 (Grade 7); S-08-A-14 is "Identify the three major parts of the brain - cerebrum, cerebellum, the fore brain, mid brain and hind brain". Wrong code and wrong grade, presented as an exact reference. Repair: cite S-07-A-15 and Grade 7, or substitute a real Grade 8 life-sciences SLO.
- [blocking] Invented NCP quotation. docs/semester-4/efpg-402/unit-02/topic-04.mdx:46 writes "If the NCP asks pupils to 'plan a fair test with one variable changed'". The full 74-page NCP Science PDF names "fair test" only as one of the five scientific-enquiry types and never uses the word "variable". Same class as the run-1 fabricated quotations. Repair: remove the quotation marks and reframe it as the unit's own example, or bind the real SLO wording.
- [advisory] docs/semester-4/efpg-402/unit-02/topic-03.mdx:48 quotes Bruner (1960) as "any subject can be taught in some intellectually honest form to any child at any stage of development". The canonical wording, bound at specs/content/efmp-301/sources/texts/seifert2009.md:112 and :373, is "any subject can be taught effectively in some intellectually honest form...". Restore "effectively" or paraphrase without quotation marks.
- [advisory] The Urdu mirror propagates finding F1: i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efpg-402/unit-02/topic-03.mdx:54 also cites S-08-A-14 for the "complex transport system" outcome. G3 certifies English only, but the G5 review must check this line.
- [uncertain] Render and print inspection (desktop, 360px narrow, table scrolling, A4 print, figure clipping) could not be performed. deployed SHA b7b7e00c9a8640158b8d336ba1215e4fcfed01e9 differs from HEAD b2dc2715255b31026bf257e58e451ecbf983d001 on the four repaired unit files and the four fig-U2-3 SVGs, so the production build is not the reviewed input; the crew brief prohibits a local build, dev server or Playwright run. Accessibility is unverified rather than passed.

## Notes from earlier jobs on this unit
- (efpg-402-u02-slides, slides, qwen) Deck is 19 slides (5 topics make the 10-16 range unreachable with figures kept); to trim, cut figure slides, never a topic's section slide.
- (efpg-402-u02-slides, slides, qwen) Unused core-idea candidates are fig-U2-4 (curriculum-to-classroom chain) and fig-U2-7 (six-criterion table); fig-U2-11 and fig-U2-12..16 are .webp-only, so they can never be figure slides.
- (efpg-402-u02-slides, slides, qwen) Any re-export needs build-studio-index re-run after the .pptx exist, plus `git checkout -- static/studio/flashcards/` (23 tracked files churn).
- (efpg-402-u02-review_en-r1, review_en, claude_crew) ADR-0019's two-cycle limit for this submission is reached; the two blocking repairs are precise and actionable, but any further repair-and-review cycle needs owner authorization in `specs/decisions/log.md`.
- (efpg-402-u02-review_en-r1, review_en, claude_crew) G5 must check `i18n/ur/.../efpg-402/unit-02/topic-03.mdx:54`, which still cites `S-08-A-14` for the Grade 7 transport-system outcome.

## Response snapshot

Repaired both blocking findings, the Bruner misquotation and the Urdu mirror, and corrected the sources declaration. Re-verified every claim against a fresh download of the published NCP Science progression grid (74 pages, 19606893 bytes; rendered pages 13 and 15), because `pdftotext -layout` interleaves the grade columns and a text-only read mis-assigns SLO codes. Refreshed G2 gate evidence, repointed the G2 row, appended the Unit 2 G3 row with G3 left unticked, and `npm run check:content` passes 14/14.

## Outcome

- Impact: repair_en for EFPG-402 Unit 2 by claude_crew (run 1).
- Tests: `npm run check:content` passed 14/14 in the job worktree; `node scripts/prepare-gate-evidence.mjs efpg-402 2` wrote clean gate evidence.
- Files: 17 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge; a fresh independent G3 on the repaired bytes needs owner authorization first (ADR-0019 cycle limit).
- Reflection: the desk report's line numbers were right but its `pdftotext` evidence could not settle the grade, because the layout extraction interleaves the columns. Rendering the pages was what made the S-07-A-15 / S-08-A-14 assignment checkable.

## Handoff (for CEO and agents)

- Shipped / changed: both blocking findings repaired (topic-03.mdx now cites S-07-A-15 at Grade 7; topic-04.mdx no longer quotes the invented fair-test wording), the Bruner quotation restored to the canonical wording, sources/unit-02.md corrected, all four repairs mirrored in the Urdu draft, G2 evidence refreshed (20261206T224115629Z) and the G2 row repointed, and a new Unit 2 G3 row appended with G3 left unticked. `npm run check:content` passes 14/14.
- Decisions the team must respect: G3/G5 stay advisory; nothing is certified, no initials, no signature. ADR-0019's two-cycle limit for this submission is reached, so a further repair-and-review cycle needs owner authorization in `specs/decisions/log.md`.
- Pending / next owner: crew lead (merge when CI is green). A fresh independent G3 on the repaired bytes, then G5 (which no longer needs the advisory F5 stale-mirror check, since the Urdu line is repaired).
- Paperclip issues affected: none.
- Notes for the next job on this unit:
  - Render and print inspection was not performed and accessibility stays unverified. The crew brief prohibits a local build, dev server or Playwright run, and the deployed SHA is not these bytes, so a production render would not certify this input.
  - Verification evidence for the SLO repair is in the worktree scratch file `.crew/r1/ncp-verification-20261207.md` (git-ignored); it records the download, the byte count and the rendered page numbers.
  - `specs/content/efpg-402/sources/unit-02.md` names S-08-A-14 once, deliberately, to record the collision. Do not "clean up" that mention.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14); `node scripts/prepare-gate-evidence.mjs efpg-402 2` PASS.
- Prompt variant (if applicable): crew brief v1.
- Next experiment (smallest change to try): none.
