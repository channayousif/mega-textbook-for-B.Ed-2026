---
id: crew-efmp-408-u04-translate
title: crew translate EFMP-408 unit 4
stage: misc
date: 2026-12-07
surface: agent
model: claude
feature: efmp-408
branch: crew/efmp-408-u04-translate
user: crew
command: crew translate
labels: ["crew", "claude_crew", "translate"]
links:
  spec: specs/content/efmp-408/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-408/crew-efmp-408-u04-translate.misc.prompt.md
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/index.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/topic-01.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/topic-02.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/topic-03.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/unit-assessment.mdx
 - i18n/ur/docusaurus-plugin-content-docs/current/semester-4/efmp-408/unit-04/unit-teacher-notes.mdx
 - specs/content/efmp-408/reviews/unit-04/G4/translation-handoff.md
 - specs/content/efmp-408/tasks.md
 - static/img/figures/efmp-408/unit-04/fig-U4-1.ur.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-1.ur.dark.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-2.ur.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-2.ur.dark.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-3.ur.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-3.ur.dark.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-5.ur.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-5.ur.dark.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-6.ur.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-6.ur.dark.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-7.ur.svg
 - static/img/figures/efmp-408/unit-04/fig-U4-7.ur.dark.svg
tests:
 - npm run check:content
 - scripts/heavy.sh node scripts/measure-figure-text.mjs static/img/figures/efmp-408/unit-04/*.ur.svg
 - scripts/heavy.sh node scripts/measure-figure-text.mjs --ci-fonts static/img/figures/efmp-408/unit-04/*.ur.svg
 - npm run figures:variants:check
---

## Prompt

# Crew job efmp-408-u04-translate

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-408-u04-translate`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Translate EFMP-408 Unit 4 into its complete Urdu mirror at G4 (translate-unit skill), bound to specs/content/terminology.csv. Record the G4 tracker row as the skill says; translation_status stays draft. Topic titles read "موضوع N.M - ...", matching the English numbering.

Follow `.claude/skills/translate-unit/SKILL.md` exactly; read it and every file it references before starting.

## Scope
EFMP-408 Unit 4 only: its docs/licence and i18n files, its rows and folders under
`specs/content/efmp-408/`, and `static/img/figures/efmp-408/unit-04/`.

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
- (efmp-408-u04-author-conflict5, fix, claude_crew) The merge was clean because origin/main had not touched `glossary.json` or `specs/content/efmp-408/tasks.md` since this branch's last merge, so no conflict resolution was needed; the branch keeps all 589 main glossary terms plus its 8, and every main Unit row plus Unit 4.
- (efmp-408-u04-author-conflict5, fix, claude_crew) Unit 4 is still English-only at `translation_status: draft` with G3/G5 open, and banner `fig-U4-4` remains `prompt-only` for the illustrate job.
- (efmp-408-u04-author-conflict5, fix, claude_crew) `crew/efmp-408-u02-author` also edits `specs/content/efmp-408/tasks.md` (Unit 2 rows), so its next merge will conflict on that file again.
- (efmp-408-u04-author-conflict4, fix, claude_crew) Any further edit to `specs/content/efmp-408/sources/texts/seifert-sutton-2009.md` re-invalidates the G2 evidence of Units 1, 3, 4, 5 and 6; run `node scripts/prepare-gate-evidence.mjs --refresh-stale` afterwards.
- (efmp-408-u04-author-conflict4, fix, claude_crew) Unit 4 is still English-only at `translation_status: draft` with G3/G5 open, and banner `fig-U4-4` remains `prompt-only` for the illustrate job.

## Response snapshot

Translated EFMP-408 Unit 4 into its complete six-page Urdu mirror at G4 with six localized RTL schematic SVGs and derived dark variants, verified clean against all content gates.

## Outcome

- ✅ Impact: translate for EFMP-408 Unit 4 by claude_crew (attempt 1).
- 🧪 Tests: `npm run check:content` passed all 14 gates; `measure-figure-text.mjs` passed with local and `--ci-fonts`; `figures:variants:check` passed; the temporary `reviewed` flip reported only the two expected open G4/G5 rows.
- 📁 Files: 22 file(s), listed above.
- 🔁 Next prompts: the crew planner derives the unit's next stage from main after merge.
- 🧠 Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Translated EFMP-408 Unit 4 into its complete six-page Urdu mirror at G4 with six localized RTL schematic SVGs and derived dark variants, verified clean against all content gates.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this job does not certify anything and `translation_status` stays `draft`.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Unit 4 translation_status remains draft pending independent G5 review; translation handoff recorded at `specs/content/efmp-408/reviews/unit-04/G4/translation-handoff.md`.
  - Banner figure `fig-U4-4` remains `prompt-only` in `specs/content/efmp-408/figures/unit-04.banner.md` for the illustrate job.
  - Rendered-page inspection was not run (the brief forbids a local build or dev server); G5 should inspect the rendered Urdu.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS; measure-figure-text PASS (local and --ci-fonts); figures:variants:check PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
