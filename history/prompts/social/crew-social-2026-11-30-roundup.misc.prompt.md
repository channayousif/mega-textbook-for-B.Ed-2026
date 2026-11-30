---
id: crew-social-2026-11-30-roundup
title: crew social_roundup social-2026-11-30-roundup
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: social
branch: crew/social-2026-11-30-roundup
user: crew
command: crew social_roundup
labels: ["crew", "qwen", "social_roundup"]
links:
  spec: specs/031-social-updates/spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/social/crew-social-2026-11-30-roundup.misc.prompt.md
 - specs/social/updates.json
tests:
 - node scripts/social/updates.mjs check 2026-11-30-content-3 (pass)
 - npm run check:content (14/14 content gates pass)
---

## Prompt

# Crew job social-2026-11-30-roundup

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2026-11-30-roundup`.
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

Ran `node scripts/social/updates.mjs collect` (after a `--dry` pass). Since the last roundup
(`since 2026-11-29T22:36:22.600Z`) it added one draft, `2026-11-30-content-3`, a content post with
one highlight and no check findings: "GUHQ-301 Fehm-e-Quran - I: 2 units improved", over the
deployed events `updated:GUHQ-301:3` and `updated:GUHQ-301:2`. No feature draft: no user-facing
`feat(...)` PR had a merge commit in the deploy log since that time, so there was no `needs_copy`
line to write and no `copy` call was needed.

`check 2026-11-30-content-3` passed on the first run. Rendered the card through
`scripts/heavy.sh node scripts/social/updates.mjs render 2026-11-30-content-3`, which wrote
`~/studio-media/social/2026-11-30-content-3.jpg` and uploaded it to the public `social-cards`
bucket. Read the JPEG: logo, eyebrow date, both headlines, the two-line English bullet and its
Urdu line sit inside the margins, nothing is clipped, the Urdu runs right to left with the Latin
course code at the far left exactly as in the card already published today
(`2026-11-30-content-2.jpg`), and the "Read free: textbook.com.pk" pill and "English & اردو" are
both visible.

The ledger pilot is over (`config.pilot: false`), so `approve 2026-11-30-content-3 --by auto`
succeeded and `publish` posted it to all three platforms. Pacing was checked first: media hours
were open (15:19 PKT) and `social.facebook`, `social.instagram` and `social.linkedin` each
reported `go` at 1/3 for the day.

Took the snapshot and committed `specs/social/updates.json` with this PHR. `npm run check:content`
passed all 14 content gates on this branch.

## Outcome

- ✅ Impact: today's deployed work is announced. `2026-11-30-content-3` is live on Facebook,
  Instagram and LinkedIn, and the ledger snapshot in git now records it.
- 🧪 Tests: `updates.mjs check 2026-11-30-content-3` PASS; `npm run check:content` PASS (14/14
  gates, run through `scripts/heavy.sh` after `npm run build:content-status`).
- 📁 Files: `specs/social/updates.json` (ledger snapshot) and this PHR. No content, gate or script
  file was touched.
- 🔁 Next prompts: the owner decides `crew post 2026-11-28-feature` or
  `crew reject-post 2026-11-28-feature <note>`; a publish run then posts it.
- 🧠 Reflection: the deterministic content copy needed no hand writing, so the run stayed inside
  the ledger's own paths. Comparing the new card with the card already published the same day was
  the reliable way to confirm the Urdu bidi rendering is the established output, not a defect.

## Handoff (for CEO and agents)

- Shipped / changed: published `2026-11-30-content-3` (GUHQ-301 Fehm-e-Quran - I, 2 units improved)
  to Facebook (1404300426106517_122113423401545614), Instagram (DgXLfhWjOKT) and LinkedIn
  (urn:li:share:7533113198682513409); card at
  https://api.textbook.com.pk/storage/v1/object/public/social-cards/2026-11-30-content-3.jpg;
  `specs/social/updates.json` snapshot committed with this PHR.
- Decisions the team must respect: content roundups auto-approve and publish while
  `config.pilot` is false; feature posts still wait for the owner's `crew post`, and a worker never
  approves one. Cards and ledgers under `~/studio-media/` stay out of git; only the snapshot is
  committed. Ledgers are written through the CLI only, never by hand.
- Pending / next owner: the owner still owes a decision on `2026-11-28-feature` (drafted, 5
  highlights, copy complete, card rendered and uploaded). Nothing else waits in the ledger.
  Platform pacing after this post: 2/3 for each of the three platforms on 2026-11-30.
- Paperclip issues affected: none (work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: `zoom_image` on the rendered card failed with "sharp image module could
  not be loaded" on this host, so the card was verified by reading the full JPEG instead; the full
  read was enough for the clip/RTL/address checks.
- Graders run and results (PASS/FAIL): `updates.mjs check` PASS; `npm run check:content` PASS
  (14/14).
- Prompt variant (if applicable): crew social_roundup brief (daily roundup), same brief as
  2026-11-29.
- Next experiment (smallest change to try): none needed; collect, check, render, approve and
  publish each passed on the first attempt.
