---
id: crew-social-2026-12-11-publish
title: crew social_roundup SOCIAL unit 12111
stage: misc
date: 2026-12-11
surface: agent
model: claude_crew
feature: social
branch: crew/social-2026-12-11-publish
user: crew
command: crew social_roundup
labels: ["crew", "claude_crew", "social_roundup"]
links:
  spec: specs/content/social/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/031-social-updates/20261422-publish-2026-12-10-feature.green.prompt.md
 - specs/social/updates.json
tests:
 - npm run check:content
---

## Prompt

# Crew job social-2026-12-11-publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2026-12-11-publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Publish the approved social posts: for each post `node scripts/social/updates.mjs show` lists as approved, run `node scripts/social/updates.mjs publish <id>` (it posts to Facebook, Instagram and LinkedIn, retries only the platforms that failed, and records each permalink). Print each result. A platform that fails twice: print a SOCIAL-HOLD line with the error and leave it for the next run. A platform reported `unknown` may already be live: never post it again; print a SOCIAL-HOLD line naming the post and platform so the lead checks the platform and runs `node scripts/social/updates.mjs resolve <id> <platform> <post-id|none>`. Follow the social-updates skill. Never post anything that is not approved; never approve a feature post yourself (only the owner does, with `crew post <id>`). When done, run `node scripts/social/updates.mjs snapshot` and commit `specs/social/updates.json` with your PHR.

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

Published the owner-approved feature post 2026-12-10-feature to Facebook, Instagram and LinkedIn after the pacing window opened, and committed the ledger snapshot with PHR 20261422.

## Outcome

- Impact: social_roundup for SOCIAL Unit 12111 by claude_crew (attempt 1).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 2 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Published the owner-approved feature post 2026-12-10-feature to Facebook, Instagram and LinkedIn after the pacing window opened, and committed the ledger snapshot with PHR 20261422.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - The snapshot also carries the 2026-12-11-content post; the unmerged `crew/social-2026-12-11-roundup` branch adds the same block byte-for-byte, so the two should merge cleanly.
  - No post is approved-and-waiting now; the next social job is a roundup. A publish run inside the same hour as another post can only pace-hold, so wait for the window rather than recording failures.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: none
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
