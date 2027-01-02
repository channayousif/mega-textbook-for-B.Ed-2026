---
id: 20264692
title: Crew social roundup for 2027-01-02
stage: misc
date: 2027-01-02
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/social-2027-01-02-roundup
user: crew
command: crew social_roundup
labels: [claude, crew, social]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - specs/social/updates.json
 - history/prompts/general/20264692-crew-social-2027-01-02-roundup.misc.prompt.md
tests:
 - node scripts/social/updates.mjs check 2027-01-02-content
 - node scripts/social/updates.mjs check 2027-01-02-feature
 - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job social-2027-01-02-roundup

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2027-01-02-roundup`.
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

Collected two drafts. The content post (2 units of GUHQ-400 reviewed) was checked, rendered, approved by auto and published to Facebook, Instagram and LinkedIn. The feature post (PRs #1458, #1457, #1453) got English and Urdu lines, was checked and rendered, and is left drafted for the owner.

## Outcome

- ✅ Impact: content roundup posted; feature card waits for the owner.
- 🧪 Tests: both drafts pass `updates.mjs check`; both cards read as images.
- 📁 Files: ledger snapshot and this PHR.
- 🔁 Next prompts: owner runs `crew post 2027-01-02-feature` or `crew reject-post 2027-01-02-feature <note>`.
- 🧠 Reflection: the card renderer takes each Urdu line's direction from its first strong character, so a line that starts with Latin text reads in the wrong order.

## Handoff (for CEO and agents)

- Shipped / changed: content post 2027-01-02-content is live on the three platforms (post links are in specs/social/updates.json).
- Checked (local / CI / live, or "not checked"): local checks as above; CI not checked; live posts reported posted by the publish command, pages not opened.
- Decisions the team must respect: none new.
- Pending / next owner: owner approves or rejects 2027-01-02-feature. All three of its items are changes to the admin Decisions page, which public followers cannot use, so rejecting it is worth considering.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: generated Urdu card lines start with the Latin course code and render in the wrong order; the collector counts admin-only PRs as public features.
- Graders run and results (PASS/FAIL): draft check PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): in scripts/social/updates.mjs start `card_ur` with the Urdu title and put the code in brackets; skip admin-page PRs in the feature bucket.
