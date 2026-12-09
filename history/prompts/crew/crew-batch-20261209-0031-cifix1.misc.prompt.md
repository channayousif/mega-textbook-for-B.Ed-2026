---
id: crew-batch-20261209-0031-cifix1
title: crew fix CREW unit 0
stage: misc
date: 2026-12-09
surface: agent
model: claude_crew
feature: crew
branch: crew/batch-20261209-0031
user: crew
command: crew fix
labels: ["crew", "claude_crew", "fix"]
links:
  spec: specs/content/crew/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/efmp-302/crew-efmp-302-u01-studio_media-r2.misc.prompt.md
 - history/prompts/general/20261362-batch-20261209-0031-cifix1-e2e-pack-gate-link.general.prompt.md
 - specs/studio/efmp-302/media-unit-01.json
 - specs/studio/efmp-302/unit-01-topic-01-mindmap-labels.json
 - specs/studio/efmp-302/unit-01-topic-02-mindmap-labels.json
 - specs/studio/efmp-302/unit-01.json
 - src/pages/app/admin/decisions.tsx
 - static/studio/efmp-302/unit-01/topic-01/mindmap.en.json
 - static/studio/efmp-302/unit-01/topic-01/mindmap.ur.json
 - static/studio/efmp-302/unit-01/topic-02/mindmap.en.json
 - static/studio/efmp-302/unit-01/topic-02/mindmap.ur.json
tests:
 - npm run check:content
---

## Prompt

# Crew job batch-20261209-0031-cifix1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/batch-20261209-0031`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
CI failed on PR #1072 (checks: e2e). Run `gh pr checks 1072` and `gh run view --log-failed` to read the failure, fix it on this branch with the smallest change, and make `npm run check:content` pass. A build failure is usually malformed MDX or a broken relative link in this unit's files.

## Scope
The files this batch PR (#1072) changes, which belong to the crew jobs efmp-302-u01-studio_media-r2. Change only what the merge or CI needs.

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
- (batch-20261128-1402-cifix1, fix, claude_crew) CI e2e on PR #967 must re-run and confirm; the underline (not contrast) is what satisfies axe `link-in-text-block`, matching main's #966.
- (batch-20261128-1402-cifix1, fix, claude_crew) This branch is still 7 commits behind `origin/main` (including Feature 038 stage 1); a merge/rebase of main may be wanted before merge.
- (batch-20261128-0931-cifix1, fix, claude_crew) CI's figure-geometry job must re-run and confirm on PR #961; the local `--ci-fonts --changed f5cf2f28821092c6ef886cbfed5053ce008d25ad` run is the same measurement and exits 0.
- (batch-20261128-0931-cifix1, fix, claude_crew) The label now ends at 623.7px under DejaVu (viewBox 780px); a future text or font change there could re-expose a tight margin.
- (batch-20261128-0202-cifix1, fix, claude_crew) CI's build job must re-run and confirm on PR #954; the local full `npm test` is green (636/636).


## Response snapshot

Underlined the `pack_gate` "Content packs page" anchor in `src/pages/app/admin/decisions.tsx` to clear the axe `link-in-text-block` e2e failure, and committed it with a PHR; all 14 content gates pass.

## Outcome

- Impact: fix for CREW Unit 0 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 11 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Underlined the `pack_gate` "Content packs page" anchor in `src/pages/app/admin/decisions.tsx` to clear the axe `link-in-text-block` e2e failure, and committed it with a PHR; all 14 content gates pass.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - CI e2e on PR #1072 must re-run and confirm; the underline (not contrast) is what satisfies axe `link-in-text-block`.
  - The un-underlined anchor is on `origin/main` (via `3f3144fb8`), so any other branch based on main stays red at this audit until it takes this fix or main does.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
