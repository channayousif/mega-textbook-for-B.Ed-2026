---
id: crew-social-2026-12-23-roundup
title: Social roundup 2026-12-23 feature post copied and card rendered
stage: misc
date: 2026-12-23
surface: agent
model: claude-sonnet-5-6
feature: none
branch: crew/social-2026-12-23-roundup
user: crew
command: social-updates
labels: [claude]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
  - history/prompts/general/crew-social-2026-12-23-roundup.misc.prompt.md
tests:
  - node scripts/social/updates.mjs check 2026-12-23-feature (pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

````markdown
# Crew job social-2026-12-23-roundup

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2026-12-23-roundup`.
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
````

## Response snapshot

Collected one draft, `2026-12-23-feature` (PR #1281 licence search titles and STEDA note; PR #1270
Decisions page). Wrote EN and UR caption and card lines, checked, rendered and read the card, then
snapshotted the ledger. Nothing was approved or published: feature posts wait for the owner.

## Outcome

- ✅ Impact: feature post ready for the owner's decision.
- 🧪 Tests: `updates.mjs check` passes; card read by eye.
- 📁 Files: ledger snapshot and this PHR.
- 🔁 Next prompts: owner runs `crew post 2026-12-23-feature` or `crew reject-post 2026-12-23-feature <note>`.
- 🧠 Reflection: an Urdu line that starts with a Latin word renders in the wrong order on the card; start it in Urdu script.

## Handoff (for CEO and agents)

- Shipped / changed: draft `2026-12-23-feature` with card rendered and uploaded to the social-cards bucket; not posted.
- Decisions the team must respect: none new.
- Pending / next owner: owner approves or rejects. Highlight 2 (#1270, Decisions page) is an owner-only admin page that the collector classed as a feature; the skill excludes crew tooling, so the owner may prefer to reject.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: bidi reorder of the first Urdu card line (fixed by re-writing and re-rendering); collector includes an admin-only feature.
- Graders run and results (PASS/FAIL): ledger check PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): have `check` refuse an Urdu line whose first strong character is Latin.
