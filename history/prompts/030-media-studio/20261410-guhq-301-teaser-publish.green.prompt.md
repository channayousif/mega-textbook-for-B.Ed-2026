---
id: 20261410
title: GUHQ-301 Urdu teaser published after owner web approval
stage: green
date: 2026-12-10
surface: agent
model: longcat-2.5
feature: 030-media-studio
branch: crew/guhq-301-u00-media_publish
user: M Yousif Channa
command: crew media_publish
labels: [claude_crew, media-studio, studio-teaser, youtube-shorts]
links:
  spec: specs/030-media-studio/spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
  - specs/studio/teasers/media-teasers.json
  - specs/studio/teaser-stats.json
  - history/prompts/030-media-studio/20261410-guhq-301-teaser-publish.green.prompt.md
tests:
  - list_videos shows UZvUtY20H9Q privacy_status public with title, description and tags intact
  - node scripts/media/pacing.mjs check youtube.publish: go, then record youtube.publish
  - npm run build:content-status: wrote 25 courses
  - npm run check:content: all 14 gates pass
  - node scripts/build-studio-index.mjs: home picks GUHQ-301 (top)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

Contents of .crew/brief.md:

# Crew job guhq-301-u00-media_publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u00-media_publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner approved publishing guhq-301-ur (`crew publish` via web at 2026-12-02T20:30:36.480Z, video UZvUtY20H9Q). If the item is `qa3-pass`, advance it: `node scripts/notebook-studio/teaser.mjs advance guhq-301-ur approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"2026-12-02","note":"crew publish via web"}}}'`. Before setting each video public run `node scripts/media/pacing.mjs check youtube.publish`: if it prints `hold`, set nothing more public, keep the ledger at the state reached (the rest stay `approved`), commit what you advanced, print one CREW-HANDOFF line with the next allowed time and stop; the crew runs this job again then. Right after each video goes public run `node scripts/media/pacing.mjs record youtube.publish`. Any other later `update_video` (a new thumbnail, description or playlist on an existing video) is paced the same way on `youtube.update`. Then set exactly that video (UZvUtY20H9Q) public with youtube-uploader `update_video` (privacy_status public), confirm with `list_videos`, and advance to `public` with `{"published_at":"<now ISO>"}`. Then run `node scripts/notebook-studio/teaser-stats.mjs` and commit `specs/studio/teaser-stats.json` (the home page ranks teasers by it). Change no other video.

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The GUHQ-301 teaser only: `specs/studio/teasers/guhq-301.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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
- (guhq-301-u00-media_assemble, media_assemble, qwen) guhq-301-ur is at qa3-pass, private YouTube UZvUtY20H9Q; owner must-watch (uncovered-hair notes on shots 2-5, also in the thumbnail's shot-2 frame); publish job gets pinned_comment from `teaser.mjs meta guhq-301-ur`.
- (guhq-301-u00-media_assemble, media_assemble, qwen) Urdu objectives remain omitted; scriptSha hashes the whole script file, so adding them breaks the approved sha and needs a fresh owner approval.
- (guhq-301-u00-media_assemble, media_assemble, qwen) youtube.upload pacing is 2/4 today after this upload; the next upload needs the 45 min (+jitter) gap; list_videos reports no processing status, so playback verification stays with the owner spot-check.
- (guhq-301-u00-teaser_clips, teaser_clips, qwen) guhq-301-ur is at clips-qa with a pass-with-notes clips gate (owner must-watch); media_assemble must use chosenTakes s1t1 s2t2 s3t1 s4t2 s5t1, since shots 2/4 take 1 are the failed overlay/bindi clips.
- (guhq-301-u00-teaser_clips, teaser_clips, qwen) Urdu objectives remain omitted (parseOverview reads "## Course learning outcomes", overview says "## Course outcomes"); scriptSha hashes the whole file, so adding objectives now breaks the approved sha and needs a fresh owner approval - the earlier note saying otherwise is wrong.

## Response snapshot

The item was `qa3-pass` and the tree was clean (`git log origin/main..HEAD` empty). The owner's web
`crew publish` approval was confirmed first in `~/.crew/mega-book/media.json`
(2026-12-02T20:30:36.480Z, `via: web`, `youtube_id` UZvUtY20H9Q) before any write. Media hours were
open (20:46 PKT) and `pacing.mjs status` showed `youtube.publish 1/6 today ready`.

Order followed the brief and studio-teaser step 10: `advance guhq-301-ur approved` with the owner
gate verbatim (verdict approve, by owner, 2026-12-02, "crew publish via web"), then
`pacing.mjs check youtube.publish` which printed `go`, then the single `update_video` on exactly
UZvUtY20H9Q with `privacy_status: public` (reported `success`), then
`pacing.mjs record youtube.publish` ("recorded youtube.publish (2 in the ledger)"), then
`list_videos` with a `GUHQ-301` query which confirmed `privacy_status: public` with the title, the
full Urdu description and all tags intact. Then `advance guhq-301-ur public` with
`published_at` 2026-12-10T15:47:32Z (this job's clock; YouTube's own `published_at` field reads
2026-12-01T18:07:42Z). Then `teaser-stats.mjs` refreshed every public teaser and added
UZvUtY20H9Q at 52 views and 2 likes.

`build-studio-index.mjs` now reports `home: GUHQ-301 (top), GICP-400 (top), GISS-401 (latest),
EFPG-401 (latest)`, so the home page's "Courses in 30 seconds" can rank the GUHQ-301 Short as one of
its two most-watched picks. The index script also rewrote tracked files under
`static/studio/flashcards/`; those were unrelated to this job and were reverted, leaving only the
teaser ledger and `teaser-stats.json` modified. No other video was changed and no media file was
touched.

## Outcome

- ✅ Impact: the GUHQ-301 Urdu Short is public at https://youtube.com/shorts/UZvUtY20H9Q and the
  ledger now matches YouTube; `pickHomeTeasers` ranks it a `top` pick (52 views).
- 🧪 Tests: `list_videos` public with metadata intact; `pacing.mjs check youtube.publish` go then
  recorded (2/6 today); `npm run build:content-status` wrote 25 courses; `npm run check:content`
  all 14 gates pass; `build-studio-index` home picks GUHQ-301 (top).
- 📁 Files: teaser ledger (gates.owner, approved and public history rows, published_at), teaser
  stats, this PHR.
- 🔁 Next prompts: owner pins the `pinned_comment` from `teaser.mjs meta guhq-301-ur` in YouTube
  Studio (the MCP has no comment tool) and optionally sets the Short's "Related video";
  cross-posting (studio-teaser step 11) if the owner wants it.
- 🧠 Reflection: the approval record in `~/.crew/mega-book/media.json` is the authority for the
  owner gate; checking it first keeps the ledger write honest. `published_at` follows the job clock
  convention, not YouTube's own `publishedAt`, so the home page's `latest` ordering stays
  predictable.

## Handoff (for CEO and agents)

- Shipped / changed: `guhq-301-ur` at `public`, `gates.owner` (approve, by owner, 2026-12-02, crew
  publish via web), `published_at` 2026-12-10T15:47:32Z, `youtube.publish` recorded once,
  `specs/studio/teaser-stats.json` refreshed (UZvUtY20H9Q 52 views, 2 likes); home picks now
  GUHQ-301 and GICP-400 (top), GISS-401 and EFPG-401 (latest).
- Decisions the team must respect: **D-2026-0108** holds. `youtube.publish` is now 2/6 today, so the
  next publish switch is allowed after the 40 min gap and the 1 an hour cap: about
  2026-12-10T16:27Z at the earliest. `youtube.update` is untouched at 0/30.
- Pending / next owner:
  - owner: pin the comment printed by `node scripts/notebook-studio/teaser.mjs meta guhq-301-ur`
    (`pinned_comment`) in YouTube Studio, and optionally set the Short's "Related video".
  - owner must-watch notes carried on the ledger (uncovered hair on shots 2-5 and in the thumbnail's
    shot-2 frame) were the owner's spot-check basis for the 2026-12-02 approval.
  - crew: other `qa3-pass` items with owner publish approvals may still need the same alignment
    (check live visibility first, then ledger and stats). They are outside this job's scope.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: `list_videos` with `query` plus `max` is the reliable shape; the tool
  reports no processing status and YouTube's `published_at` is the upload time, not the moment the
  crew flips privacy. Running `build-studio-index.mjs` rewrites tracked `static/studio/flashcards/`
  files, so a publish job must revert that path before committing.
- Graders run and results (PASS/FAIL): `list_videos` PASS (public, title/description/tags intact);
  `pacing check youtube.publish` PASS (go); `pacing record youtube.publish` PASS (2 in ledger);
  `teaser-stats.mjs` PASS (19 public teasers, UZvUtY20H9Q 52 views); `npm run build:content-status`
  PASS (25 courses); `npm run check:content` PASS (14/14); `build-studio-index` PASS (home picks
  GUHQ-301 top).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): give the publish job a pre-flight `list_videos` call so
  an already-public item costs no `update_video` write, and have it skip the flashcard-rebuild side
  effect or restore that path automatically.
