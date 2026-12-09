---
id: 20261362
title: Fix batch 20261209-0031 e2e pack gate link underline
stage: general
date: 2026-12-09
surface: agent
model: longcat/LongCat-2.5
feature: 038-content-pack-v2
branch: crew/batch-20261209-0031
user: crew
command: Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.
labels: [claude_crew, crew, ci-fix, 038-content-pack-v2]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/1072
files:
  - src/pages/app/admin/decisions.tsx
  - history/prompts/general/20261362-batch-20261209-0031-cifix1-e2e-pack-gate-link.general.prompt.md
tests:
  - gh pr checks 1072 and gh run view --job 147945566284 --log-failed (e2e failure read)
  - npm run build:content-status (wrote static/content-status.json)
  - npm run check:content (14/14 gates PASS)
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

Read `gh pr checks 1072`: only `e2e` failed (run 48196963409, job 147945566284); `build`, `changes`, `figure-geometry` and `rls` passed. The failed test is `tests/e2e/admin-and-dashboard-a11y.spec.ts:21` ("admin can reach the landing page and inspect selected records"), at the `/app/admin/decisions` audit. Axe reported `link-in-text-block` (serious) on one inline link: `Decide this on the <a href="/app/admin/content-packs#pack-geng-300-1-2">Content packs page</a>` in the `pack_gate` branch of `src/pages/app/admin/decisions.tsx:68`. The link text is `#164d53` against surrounding `#123e43` (1.23:1, needs 3:1) and has no underline, so both halves of the rule fail. The trigger is live owner-queue data (a `pack_gate` item for `geng-300` unit 1 topic 2), and the branch was based on `origin/main` (`c210e7500`), so the failure is on main's code too. `pack_gate` was added by `3f3144fb8` (Feature 038) after the earlier underline repair `3af118c96`, and its link never received the underline. Applied the same one-attribute repair the file already uses for `ExtLink`: `style={{ textDecoration: 'underline' }}` on the pack-gate anchor. No unit file, manifest, sources, coverage or concepts were touched, so no gate evidence was regenerated.

## Outcome

- ✅ Impact: Smallest possible fix, one rendered attribute, matching the file's existing `ExtLink` underline pattern and the earlier upstream repair `3af118c96`.
- 🧪 Tests: All 14 content gates PASS; e2e not run locally (forbidden by the brief), CI must confirm.
- 📁 Files: `src/pages/app/admin/decisions.tsx` and this PHR.
- 🔁 Next prompts: CI e2e must re-run on PR #1072 and confirm green.
- 🧠 Reflection: The `pack_gate` link was added after the earlier Decisions-page underline fix, so a new inline link in that page's prose re-opened the same data-dependent axe failure.

## Handoff (for CEO and agents)

- Shipped / changed: the `pack_gate` anchor in `src/pages/app/admin/decisions.tsx` now renders `style={{ textDecoration: 'underline' }}`, matching the file's `ExtLink` pattern.
- Decisions the team must respect: No G3/G5 status, reviewer registry, evidence, publication state, style guide, constitution, ADR, gate script, catalog or content-spec change. No push and no PR opened. No em dash introduced.
- Pending / next owner: CI e2e on PR #1072 must confirm; while a `pack_gate` item sits in the live owner queue, the underline is what makes the AA audit pass.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a newly added inline link in admin prose is indistinguishable by colour alone because Infima sets `--ifm-link-decoration: none`; axe `link-in-text-block` fails whenever live queue data renders it.
- Graders run and results (PASS/FAIL): `npm run check:content` PASS (14/14).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): a global admin CSS rule underlining links in `.dashboard-shell__main p` would cover future inline links in one place instead of per-anchor inline styles.
