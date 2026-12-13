---
id: crew-social-2026-12-13-publish
title: Publish 2026-12-13 content post to Facebook and LinkedIn
stage: misc
date: 2026-12-13
surface: agent
model: claude_crew
feature: 031-social-updates
branch: crew/social-2026-12-13-publish
user: crew
command: crew job social-2026-12-13-publish
labels: [claude_crew, social_roundup]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
  - history/prompts/social/crew-social-2026-12-13-publish.misc.prompt.md
tests:
  - updates.mjs check 2026-12-13-content: pass
  - updates.mjs publish 2026-12-13-content: facebook, instagram and linkedin posted
  - npm run check:content: all 14 content gates pass
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Brief task (verbatim):

# Crew job social-2026-12-13-publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2026-12-13-publish`.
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

`show` listed one approved post, 2026-12-13-content. It had already been attempted earlier that day: Instagram was posted, while Facebook and LinkedIn had failed on the ordinary daily pacing cap (next allowed 2026-12-13T19:00Z). The card was already rendered and public; I read the JPEG (nothing clipped, Urdu right to left, the textbook.com.pk address visible). `publish` retried the two failed platforms; both succeeded on the daily update card's own slot (D-2026-0112) and recorded their permalinks, and Instagram reported already posted. The post is now `posted` and no approved post remains. `snapshot` wrote specs/social/updates.json; `npm run check:content` passed all 14 gates.

## Outcome

- Impact: 2026-12-13-content (GUHQ-400 Fehm-e-Quran - II course, 4 units, 4 Urdu units, EFPG-402 Teaching of Science teaser) is live on Facebook, Instagram and LinkedIn.
- Tests: updates.mjs check pass; publish returned posted for all three platforms; npm run check:content all 14 gates pass.
- Files: specs/social/updates.json (snapshot), this PHR.
- Next prompts: none; no post is approved-and-waiting, so the next social job is a roundup.
- Reflection: the earlier attempt ran before the daily-slot change (76c5fb184) and hit the ordinary cap; the retry used the card's own slot and went through.

## Handoff (for CEO and agents)

- Shipped / changed: published 2026-12-13-content on Facebook, Instagram and LinkedIn; committed the ledger snapshot.
- Decisions the team must respect: content posts auto-approve, feature posts only the owner approves (`crew post <id>`); the daily update card has its own posting slot (D-2026-0112) besides the three ordinary posts.
- Pending / next owner: none. No approved post is waiting; the next social job is a roundup.
- Paperclip issues affected: none

## Evaluation notes (flywheel)

- Failure modes observed: a content post attempted before the daily-slot commit hit the ordinary cap and was held to the next day; retrying after the commit succeeded.
- Graders run and results (PASS/FAIL): updates.mjs check PASS; npm run check:content PASS (14/14)
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): none
