---
id: 20261318
title: Fix batch 20261128-1402 e2e decisions link underline
stage: general
date: 2026-11-28
surface: agent
model: longcat/LongCat-2.5
feature: 035-owner-decisions
branch: crew/batch-20261128-1402
user: crew
command: Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.
labels: [claude_crew, crew, ci-fix, 035-owner-decisions]
links:
  spec: specs/035-owner-decisions/spec.md
  ticket: null
  adr: null
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/967
files:
  - src/pages/app/admin/decisions.tsx
  - history/prompts/general/20261318-batch-20261128-1402-cifix1-e2e-decisions-link.general.prompt.md
tests:
  - gh pr checks 967 and gh run view --log-failed 46152693722 (e2e failure read)
  - npm run check:content (14/14 gates PASS)
  - scripts/heavy.sh node scripts/measure-figure-text.mjs on the 16 changed efmp-303 Unit 5 SVGs (exit 0)
---

## Prompt

# Crew job batch-20261128-1402-cifix1

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/batch-20261128-1402`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` on every added or edited SVG until it exits 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file or its figures manifest, sources, coverage or concepts, the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
CI failed on PR #967 (checks: e2e). Run `gh pr checks 967` and `gh run view --log-failed` to read the failure, fix it on this branch with the smallest change, and make `npm run check:content` pass. A build failure is usually malformed MDX or a broken relative link in this unit's files.

## Scope
The files this batch PR (#967) changes, which belong to the crew jobs guhq-301-u02-illustrate, efpg-402-u06-review_en, efmp-303-u05-refresh_figures, guhq-301-u03-illustrate, efmp-302-u06-flashcards, guhq-301-u01-review_en, efmp-301-u07-slides, guhq-301-u04-illustrate. Change only what the merge or CI needs.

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
- (batch-20261128-0931-cifix1, fix, claude_crew) CI's figure-geometry job must re-run and confirm on PR #961; the local `--ci-fonts --changed f5cf2f28821092c6ef886cbfed5053ce008d25ad` run is the same measurement and exits 0.
- (batch-20261128-0931-cifix1, fix, claude_crew) The label now ends at 623.7px under DejaVu (viewBox 780px); a future text or font change there could re-expose a tight margin.
- (batch-20261128-0202-cifix1, fix, claude_crew) CI's build job must re-run and confirm on PR #954; the local full `npm test` is green (636/636).
- (batch-20261128-0202-cifix1, fix, claude_crew) The media ledger is the single record for mind maps and study guides, so keep the mirrored manifest rows; `check-studio-manifest` requires them for placed assets.
- (batch-20261127-2117-cifix1, fix, claude_crew) CI's figure-geometry job must re-run and confirm on PR #947; the local `--ci-fonts --changed 8a962478...` run is the same measurement and exits 0.

## Response snapshot

Read `gh pr checks 967`: only `e2e` failed (run 46152693722, job 141005927522); `build`, `changes`, `figure-geometry` and `rls` passed. The failed test is `tests/e2e/admin-and-dashboard-a11y.spec.ts:21` ("admin can reach the landing page and inspect selected records"), at the `/app/admin/decisions` audit. Axe reported `link-in-text-block` (serious) on every social-post highlight link: the inline `page` link is coloured `#164d53` against surrounding `#123e43` (1.23:1, needs 3:1) and has no underline, because Infima sets `--ifm-link-decoration: none`. The trigger is live queue data (a `social-2026-11-28-feature` item), not this branch's files, so every branch fails while it is queued. The same one-line repair already exists on `origin/main` as PR #966 (`3af118c96 fix(admin): underline Decisions page links`); this branch predates it. Applied the identical change to `ExtLink` in `src/pages/app/admin/decisions.tsx` (underline via inline style). No unit file, manifest, sources, coverage or concepts were touched, so no gate evidence was regenerated.

## Outcome

- ✅ Impact: Smallest possible fix, one rendered attribute; matches the already-merged upstream repair exactly, so the merge is clean.
- 🧪 Tests: All 14 content gates PASS; `measure-figure-text` exits 0 on the 16 changed efmp-303 Unit 5 SVGs; e2e not run locally (forbidden by the brief), CI must confirm.
- 📁 Files: `src/pages/app/admin/decisions.tsx` and this PHR.
- 🔁 Next prompts: CI e2e must re-run on PR #967 and confirm green; the branch is still 7 commits behind `origin/main` (including Feature 038 stage 1), so a rebase or merge of main may be wanted.
- 🧠 Reflection: The failure was data-driven (a queued social post) and the canonical fix was already on main; the right move was to port the exact one-line change rather than invent a new CSS rule.

## Handoff (for CEO and agents)

- Shipped / changed: `ExtLink` in `src/pages/app/admin/decisions.tsx` now renders `style={{ textDecoration: 'underline' }}`, identical to `origin/main` commit `3af118c96` (PR #966).
- Decisions the team must respect: No G3/G5 status, reviewer registry, evidence, publication state, style guide, constitution, ADR, gate script, catalog or content-spec change. No push and no PR opened. No em dash introduced.
- Pending / next owner: CI e2e on PR #967 must confirm; if the live owner queue still holds a social post, the underline fix is what makes the AA audit pass.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a crew-written social highlight link is indistinguishable by colour alone on the Decisions page; Infima's default `--ifm-link-decoration: none` removes the usual underline, so axe `link-in-text-block` fails whenever a queued item carries a link.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14); `scripts/heavy.sh node scripts/measure-figure-text.mjs <16 SVGs>` PASS (exit 0).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): if the contrast half of the rule is also to be fixed rather than only the underline, darken `--ifm-link-color` for app pages; not needed while the underline satisfies the rule.
