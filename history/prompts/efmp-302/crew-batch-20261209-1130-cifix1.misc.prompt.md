---
id: crew-batch-20261209-1130-cifix1
title: crew fix EFMP-302 unit 1
stage: misc
date: 2026-12-09
surface: agent
model: claude_crew
feature: efmp-302
branch: crew/batch-20261209-1130
user: crew
command: crew fix
labels: ["crew", "claude_crew", "fix"]
links:
  spec: specs/content/efmp-302/content-spec.md
  ticket: null
  adr: null
  pr: 1076
files:
 - history/prompts/efmp-302/crew-batch-20261209-1130-cifix1.misc.prompt.md
 - static/studio/efmp-302/unit-01/topic-01/studyguide.en.md
tests:
 - npm run check:content
 - npm run check:studio
---

## Prompt

# Crew job batch-20261209-1130-cifix1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/batch-20261209-1130`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
CI failed on PR #1076 (checks: build). Run `gh pr checks 1076` and `gh run view --log-failed` to read the failure, fix it on this branch with the smallest change, and make `npm run check:content` pass. A build failure is usually malformed MDX or a broken relative link in this unit's files.

## Scope
The files this batch PR (#1076) changes, which belong to the crew jobs efmp-302-u01-studio_media-r5. Change only what the merge or CI needs.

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
- (batch-20261209-0031-cifix1, fix, claude_crew) CI e2e on PR #1072 must re-run and confirm; the underline (not contrast) is what satisfies axe `link-in-text-block`.
- (batch-20261209-0031-cifix1, fix, claude_crew) The un-underlined anchor is on `origin/main` (via `3f3144fb8`), so any other branch based on main stays red at this audit until it takes this fix or main does.
- (batch-20261128-1402-cifix1, fix, claude_crew) CI e2e on PR #967 must re-run and confirm; the underline (not contrast) is what satisfies axe `link-in-text-block`, matching main's #966.
- (batch-20261128-1402-cifix1, fix, claude_crew) This branch is still 7 commits behind `origin/main` (including Feature 038 stage 1); a merge/rebase of main may be wanted before merge.
- (batch-20261128-0931-cifix1, fix, claude_crew) CI's figure-geometry job must re-run and confirm on PR #961; the local `--ci-fonts --changed f5cf2f28821092c6ef886cbfed5053ce008d25ad` run is the same measurement and exits 0.

## Response snapshot

Reworded the industrial-model example in the EFMP-302 Unit 1 English study guide so it no longer contains the phrase "answer key", which the build job's `check:no-answer-keys` step flagged in `build/studio/efmp-302/unit-01/topic-01/studyguide.en.md` and its `build/ur` mirror; all 14 content gates and `check:studio` pass.

## Outcome

- Impact: fix for EFMP-302 Unit 1 by claude_crew (attempt 1).
- Tests: npm run check:content passed (14/14) and npm run check:studio passed (4 manifests OK).
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Reworded the industrial-model example in `static/studio/efmp-302/unit-01/topic-01/studyguide.en.md` ("answer key" to "expected responses") to clear the build job's answer-key safety check on PR #1076.
- Decisions the team must respect: the study guide is a Studio asset, not unit content, so no `prepare-gate-evidence` run and no G2 tracker change were required; G3/G5 stay advisory.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - CI's build job must re-run and confirm on PR #1076; the local `check:no-answer-keys` does not scan `static/studio`, so it passes even on the unfixed file. The built copy is what CI scans.
  - `static/img/figures/efmp-302/unit-04/fig-U4-4.svg` (and its `.dark.svg`) contain the words "A correct answer to an unplanned question". The gate skips `.svg`, so this is not a finding, but a future gate that scans figure text would flag it.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: the Studio study-guide placer strips answer-key sections but left the inline phrase "answer key" in a prose example, which the build-output answer-key gate caught.
- Graders run and results (PASS/FAIL): check:content PASS; check:studio PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): extend `place-media`'s section cleaner to also catch the inline phrase, or add `static/studio` to the local answer-key scan so this class of leak is caught before CI.
