---
id: 20261472
title: Publish approved social post 2026-12-22-feature
stage: general
date: 2026-12-22
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/social-2026-12-22-publish
user: M Yousif Channa
command: crew social_roundup publish
labels: [claude, social]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
  - history/prompts/general/20261472-social-publish-2026-12-22-feature.general.prompt.md
tests:
  - updates.mjs check 2026-12-22-feature (pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Contents of .crew/brief.md:

# Crew job social-2026-12-22-publish

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2026-12-22-publish`.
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

Published the owner-approved feature post 2026-12-22-feature (PRs 1256, 1257, 1259):

- Facebook: https://www.facebook.com/1404300426106517_122120341821545614
- Instagram: https://www.instagram.com/p/DhQKxBmoMRA/
- LinkedIn: https://www.linkedin.com/feed/update/urn:li:share:7541133640894840833/

## Outcome

- ✅ Impact: the approved platform update is live on all three platforms.
- 🧪 Tests: post check passed before publishing.
- 📁 Files: ledger snapshot and this PHR.
- 🔁 Next prompts: none.
- 🧠 Reflection: one approved post, no retries needed.

## Handoff (for CEO and agents)

- Shipped / changed: post 2026-12-22-feature is posted on Facebook, Instagram and LinkedIn; ledger snapshot updated.
- Decisions the team must respect: never repost it; the host ledger is the authority.
- Pending / next owner: none.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): updates.mjs check PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): none.
