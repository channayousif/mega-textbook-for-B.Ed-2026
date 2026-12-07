---
id: crew-social-2026-12-07-roundup
title: crew social_roundup SOCIAL unit 12071
stage: misc
date: 2026-12-07
surface: agent
model: claude_crew
feature: social
branch: crew/social-2026-12-07-roundup
user: crew
command: crew social_roundup
labels: ["crew", "claude_crew", "social_roundup"]
links:
  spec: specs/content/social/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/social/crew-social-2026-12-07-roundup.misc.prompt.md
 - specs/social/updates.json
tests:
 - npm run check:content
---

## Prompt

# Crew job social-2026-12-07-roundup

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2026-12-07-roundup`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Make today's social roundup of deployed work. Run `node scripts/social/updates.mjs collect`. For each new draft: if it is a feature post, write the English and Urdu line for every highlight marked needs_copy from its PR (`gh pr view <n>`) with `node scripts/social/updates.mjs copy <id> <n> --en "..." --ur "..." --card-en "..." --card-ur "..."` (the caption line explains the change in plain words for an ordinary reader, at most 320 characters; the card line is at most 68; never edit the ledger file by hand); then `node scripts/social/updates.mjs check <id>` until it passes and `node scripts/social/updates.mjs render <id>`, and read the card image (nothing clipped, Urdu right to left, the address visible). A content draft: `node scripts/social/updates.mjs approve <id> --by auto` (the ledger refuses during the pilot; then leave it for the owner) and `node scripts/social/updates.mjs publish <id>`. A feature draft: stop at the rendered card; the owner approves it. Follow the social-updates skill. Never post anything that is not approved; never approve a feature post yourself (only the owner does, with `crew post <id>`). When done, run `node scripts/social/updates.mjs snapshot` and commit `specs/social/updates.json` with your PHR.

Follow `.claude/skills/social-updates/SKILL.md` exactly; read it and every file it references before starting.

## Scope
`specs/social/updates.json` (the ledger snapshot) and your PHR only. Cards live in ~/studio-media/social and the public social-cards bucket; they never enter git.

## Continue, do not restart
Earlier attempts may have left work on this branch. Check `git log origin/main..HEAD` and `git status` and build on it.

## Done when
1. `npm run check:content` reports no finding that origin/main does not also report (run it, read every
   failure, fix those in your scope, rerun). Findings that already exist on main belong to other jobs.
2. All work is committed on this branch with a conventional commit message. Do not push and do not open a PR.
3. Your final output ends with one line: `CREW-SUMMARY: <what you changed, in one sentence>`.
4. Optional, just before it: up to 3 lines `CREW-HANDOFF: <note>` for facts the next job on this unit needs
   (known leftovers, risky spots it should check). Not a summary; omit them when there is nothing.


## Response snapshot

Collected today's roundup (one content draft, no feature draft), checked it, rendered and read the card, auto-approved it (pilot is off) and published it to Facebook, Instagram and LinkedIn, then snapshotted the host ledger to `specs/social/updates.json`. All 14 content gates pass.

## Outcome

- Impact: social_roundup for SOCIAL Unit 12071 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the commit.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Published `2026-12-07-content` (EFMP-408 Educational Assessment and Evaluation Unit 4 now in Urdu, plus new diagrams in EFMP-408, EFMP-409, EFPC-411 and EFPG-402; 7 further items rolled into "and 7 more") to Facebook, Instagram and LinkedIn, and committed the ledger snapshot.
  - Facebook: https://www.facebook.com/1404300426106517_122116230747545614
  - Instagram: https://www.instagram.com/p/DgpLJzCDed-/
  - LinkedIn: https://www.linkedin.com/feed/update/urn:li:share:7535645727335587842/
  - Card: https://api.textbook.com.pk/storage/v1/object/public/social-cards/2026-12-07-content.jpg
- Decisions the team must respect: content roundups auto-approve only because `config.pilot` is `false`; feature posts still wait for the owner. G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - No feature draft today. `2026-12-06-feature` is `rejected` in the host ledger, so no feature card waits on the owner.
  - Social channels are 2/3 for PKT 2026-12-07 and held until about 12:05:46Z (17:05 PKT); a second post today needs that gap.
  - Generator quirk worth a future fix (out of scope here): a single-unit `urdu` caption repeats the unit label ("EFMP-408 ..., Unit 4: Unit 4: Performance-Based ...") because the live feed's `title_en` for urdu events already starts with "Unit N:". The card line is clean; only the caption sentence is affected.
  - The ledger `since` pointer is now `2026-12-07T10:01:37.108Z`.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
