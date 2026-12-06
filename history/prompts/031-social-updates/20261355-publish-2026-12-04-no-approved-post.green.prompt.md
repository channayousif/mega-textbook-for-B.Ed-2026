---
id: 20261355
title: Publish approved social posts (2026-12-04 job): none left, ledger snapshot
stage: green
date: 2026-12-06
surface: agent
model: LongCat-2.5
feature: 031-social-updates
branch: crew/social-2026-12-04-publish
user: M Yousif Channa
command: crew social publish (crew/social-2026-12-04-publish)
labels: [claude_crew, social-updates]
links:
  spec: specs/031-social-updates/spec.md
  ticket: null
  adr: null
  pr: null
files:
  - specs/social/updates.json
  - history/prompts/031-social-updates/20261355-publish-2026-12-04-no-approved-post.green.prompt.md
tests:
  - node scripts/social/updates.mjs show (0 approved posts)
  - node scripts/social/updates.mjs snapshot
  - npm run check:content (all 14 content gates pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief, verbatim:

# Crew job social-2026-12-04-publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/social-2026-12-04-publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
Publish the approved social posts: for each post `node scripts/social/updates.mjs show` lists as approved, run `node scripts/social/updates.mjs publish <id>` (it posts to Facebook, Instagram and LinkedIn, retries only the platforms that failed, and records each permalink). Print each result. A platform that fails twice: print a SOCIAL-HOLD line with the error and leave it for the next run. Follow the social-updates skill. Never post anything that is not approved; never approve a feature post yourself (only the owner does, with `crew post <id>`). When done, run `node scripts/social/updates.mjs snapshot` and commit `specs/social/updates.json` with your PHR.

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

## Feedback from the previous attempt
worker exited 1:
Authentication required. Please visit the URL to log in:
  https://accounts.google.com/o/oauth2/auth?access_type=offline&client_id=1071006060591-tmhssin2h21lcre235vtolojh4g403ep.apps.googleusercontent.com&code_challenge=_EgpcO-KQTemOVeWVqTsmACkt2l2QgCbqCVAGT-ocpw&code_challenge_method=S256&prompt=consent&redirect_uri=https%3A%2F%2Fantigravity.google%2Foauth-callback&response_type=code&scope=https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcloud-platform+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.email+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fuserinfo.profile+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fcclog+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Fexperimentsandconfigs+https%3A%2F%2Fwww.googleapis.com%2Fauth%2Faicode+openid&state=RYaWB-COV_X1t1gxgdYJVA

Waiting for authentication (timeout 60s)...
Or, paste the authorization code here and press Enter:
Error: authentication timed out.
error: authentication failed or timed out


## Response snapshot

`updates.mjs show` listed 12 posts and none in `approved` state. The only post this job was
queued for, `2026-11-28-feature`, was already published at 2026-12-06T17:32:21Z by the earlier
`social-2026-12-01-publish` run (all three permalinks recorded, batch PR #1043 open). The host
ledger is shared, so this run had nothing to post and did not post anything.

`updates.mjs snapshot` wrote `specs/social/updates.json`; the result is byte-identical to the
snapshot commit `194aacd07` on `crew/social-2026-12-01-publish`. `npm run build:content-status`
then `npm run check:content` passed all 14 content gates.

## Outcome

- Impact: the ledger record in `specs/social/updates.json` now shows `2026-11-28-feature` as posted with the owner approval and all three permalinks.
- Tests: `show` reported 0 approved posts; `check:content` passed 14/14.
- Files: `specs/social/updates.json` and this PHR.
- Next prompts: none. No post is approved-and-waiting; the next roundup collects new deployed work.
- Reflection: the 2026-12-04 publish job was queued for a post the 2026-12-01 job had not yet reached; the shared host ledger means the later run is a no-op publish. The prior attempt's Antigravity OAuth timeout is unrelated to this path.

## Handoff (for CEO and agents)

- Shipped / changed: `specs/social/updates.json` records `2026-11-28-feature` as posted (owner approval via web 2026-12-01, Facebook, Instagram and LinkedIn permalinks).
- Decisions the team must respect: only the owner approves feature posts (`crew post <id>`); the crew never self-approves. A platform that fails is retried on the next publish run.
- Pending / next owner: PR #1043 (`batch-20261206-1746`) carries the same snapshot change; this branch duplicates it byte for byte, so the two merges must stay clean (identical content merges without conflict).
- Issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: two publish jobs can be queued for the same approved post; the shared host ledger makes the second a no-op. The earlier attempts failed on an Antigravity eligibility check, not on the publish path.
- Graders run and results (PASS/FAIL): `show` PASS (0 approved); `check:content` PASS (14/14).
- Prompt variant (if applicable): crew publish brief (approved-post publishing).
- Next experiment (smallest change to try): have the publish phase skip queueing when `pending(L).toPublish` is already covered by an in-flight or ready publish job.
