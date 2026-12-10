---
id: 20261366
title: GNAS-301 Unit 3 Study Studio publish and place (owner approve-studio)
stage: green
date: 2026-12-10
surface: agent
model: longcat/LongCat-2.5
feature: 029-notebook-studio
branch: crew/gnas-301-u03-studio_publish
user: M Yousif Channa
command: crew job gnas-301-u03-studio_publish
labels: ["claude_crew", "studio", "media"]
links:
  spec: specs/029-notebook-studio/spec.md
  ticket: null
  adr: history/adr/0037-unified-media-studio.md
  pr: null
files:
 - specs/studio/gnas-301/media-unit-03.json
 - specs/studio/gnas-301/unit-03.json
 - history/prompts/029-notebook-studio/20261366-gnas-301-u03-studio-publish.green.prompt.md
tests:
 - youtube-updater list_videos (10 of 10 GNAS-301 Unit 3 items privacy_status public)
 - node scripts/check-studio-manifest.mjs (4 manifest(s) OK)
 - node scripts/build-studio-index.mjs (306 topic(s), 17 public teasers)
 - npm run build:content-status, then scripts/heavy.sh npm run check:content (14 gates, all pass)
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

# Crew job gnas-301-u03-studio_publish

You are the claude_crew worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/gnas-301-u03-studio_publish`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner watched the private Study Studio items of GNAS-301 Unit 3 and approved them with `crew approve-studio` (via web at 2026-12-10T01:15:24.616Z). Approved keys: t1-en-audio-p1, t1-ur-audio-p1, t2-en-audio-p1, t2-ur-audio-p1, t3-en-audio-p1, t3-ur-audio-p1, t4-en-audio-p1, t4-ur-audio-p1, t1-en-video, t1-ur-video. For each approved key still at `qa3-pass`: `node scripts/notebook-studio/media-ledger.mjs advance GNAS-301 3 <key> approved --json '{"gates":{"owner":{"verdict":"approve","by":"owner","date":"2026-12-10","note":"crew approve-studio via web"}}}'`. Then for each approved item (and any already `approved` from an earlier run) set exactly that video public with youtube-uploader `update_video` (privacy_status public), confirm with `list_videos`, and `node scripts/notebook-studio/media-ledger.mjs advance GNAS-301 3 <key> public --json '{"published_at":"<now ISO>"}'`. Then run `node scripts/notebook-studio/place-media.mjs GNAS-301 3`, `node scripts/check-studio-manifest.mjs` and `node scripts/build-studio-index.mjs`, and commit the ledger, the unit's Studio manifest and your PHR. Change no other video.

Follow `.claude/skills/studio-media/SKILL.md` exactly; read it and every file it references before starting.

## Scope
GNAS-301 Unit 3 Study Studio only: `specs/studio/gnas-301/media-unit-03.json`, the unit's manifest `specs/studio/gnas-301/unit-03.json`, its mind map labels files `specs/studio/gnas-301/unit-03-topic-NN-mindmap-labels.json` and the placed mind map and study guide files under `static/studio/gnas-301/unit-03/`, plus your PHR. Audio and video files live under ~/studio-media and never enter git.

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
- (gnas-301-u03-studio_media-r6, studio_media, claude_crew) Owner spot-check list (7 must-hear): https://youtu.be/l3sREFNZwKA · https://youtu.be/fP-E-FjaIOc · https://youtu.be/9nkUjk1sPYQ · https://youtu.be/O3gwH8nqS5w · https://youtu.be/lcMoSPPj95E · https://youtu.be/-u5JuJNx7gk · https://youtu.be/b3wpFeBUOuk - reply `crew approve-studio GNAS-301 3`
- (gnas-301-u03-studio_media-r6, studio_media, claude_crew) All 10 uploads are private; only the owner's approval opens `studio_publish`. The 390 px EN/UR embed check is still deferred to the placement build, as on the earlier items.
- (gnas-301-u03-studio_media-r6, studio_media, claude_crew) The youtube-uploader MCP still mangles the `tags` array, so each new upload needs the 50-quota `yt-describe.mjs` in-place repair (done for both new items).
- (gnas-301-u03-studio_media-r5, studio_media, claude_crew) `t4-en-audio-p1` and `t4-ur-audio-p1` stay at `qa2-pass`; `youtube.upload` is held until 2026-12-08T21:03:54Z and allows one upload per hour, so they need two separate hours (encoded mp4 and thumbnail ready under `~/studio-media/gnas-301/unit-03/topic-04`).
- (gnas-301-u03-studio_media-r5, studio_media, claude_crew) metadata for both is pre-generated in `.crew/t4-en-meta.json` and `.crew/t4-ur-meta.json` (playlists `PLLdTwYdZvUFc` / `PLH7WvExVOw8U`); `youtube-meta.mjs` needs a built `static/content-index.json`, which is git-ignored, so run `npm run build:content-index` first.

## Response snapshot

Read the studio-media and media-studio skills, the ledger, the unit manifest, the four mind map
labels files and the placed static assets before touching anything. The branch had no commits of its
own and a clean tree, so the job started from origin/main.

Ledger before: 10 audio/video items at `qa3-pass`, each with a `youtube_id`; the four mind maps and
two study guides already `placed`.

1. Advanced the ten approved keys `qa3-pass -> approved` with the owner gate (`by: owner`,
   `date: 2026-12-10`, `note: crew approve-studio via web`). The ledger CLI is case-sensitive, so the
   course argument is `gnas-301` (the brief's `GNAS-301` returns an empty ledger).
2. `list_videos` before publishing: six of the ten were already `public` on the channel
   (`9nkUjk1sPYQ`, `O3gwH8nqS5w`, `PCdbqQHvww8`, `lcMoSPPj95E`, `l3sREFNZwKA`, `fP-E-FjaIOc`); four
   were still `private` (`8MOTMtgWdbw`, `-u5JuJNx7gk`, `REFtui04ojg`, `b3wpFeBUOuk`).
3. Called `update_video` with `privacy_status: public` on exactly the ten approved ids. All ten
   answered `{"privacy_status":"success"}`; a follow-up `list_videos` showed all ten `public`, and
   the four that flipped carry `published_at` 2026-12-10T01:32:4xZ. No other video was touched.
4. Advanced all ten `approved -> public` with `published_at` 2026-12-10T01:33:18Z.
5. `place-media.mjs gnas-301 3` wrote the ten placed rows with `host_url` into the unit manifest and
   moved every audio/video item to `placed` (16/16 placed).
6. `check-studio-manifest.mjs` OK (4 manifests), `build-studio-index.mjs` rebuilt
   `static/studio-index.json` (git-ignored). `build-studio-index.mjs` also rewrites every flashcard
   deck; its output reordered keys in 30 unrelated `static/studio/flashcards/**` files, so those were
   reverted with `git checkout -- static/studio/flashcards/`. A stray `specs/studio/--help/`
   directory created by an early `--help` probe was removed.
7. `npm run build:content-status`, then `scripts/heavy.sh npm run check:content`: 14/14 content gates
   pass, no finding against origin/main.

## Outcome

- ✅ Impact: GNAS-301 Unit 3 now has all 16 Study Studio items `placed`; the ten approved audio and
  video items are public on the textbook.com.pk channel and their YouTube links are in the unit
  manifest and the Studio index, so the Listen/Watch tabs of topics 3.1 to 3.4 carry them in both
  locales.
- 🧪 Tests: `node scripts/check-studio-manifest.mjs` (4 manifest(s) OK);
  `node scripts/build-studio-index.mjs` (306 topic(s), 17 public teasers);
  `scripts/heavy.sh npm run check:content` (all 14 content gates pass, no new finding against
  origin/main).
- 📁 Files: `specs/studio/gnas-301/media-unit-03.json` (ten items to `placed` with the owner gate and
  `published_at`), `specs/studio/gnas-301/unit-03.json` (ten placed rows with `host_url`), this PHR.
- 🔁 Next prompts: none for this unit; the next studio unit's `studio_media` job resumes from its own
  ledger.
- 🧠 Reflection: as on EFMP-301 Unit 4, the ledger said `qa3-pass` while YouTube already showed six of
  the ten items `public`, so a publish pass had been run before without its ledger advance. Calling
  `update_video` with `privacy_status: public` is idempotent, so the job stayed correct while still
  recording the owner-approved `published_at` for all ten.

## Handoff (for CEO and agents)

- Shipped / changed: the ten approved GNAS-301 Unit 3 Study Studio items are `placed`; four
  (`8MOTMtgWdbw`, `-u5JuJNx7gk`, `REFtui04ojg`, `b3wpFeBUOuk`) were set public by this job, the other
  six were already public. The manifest rows and `static/studio-index.json` carry the YouTube links.
- Decisions the team must respect: the owner gate is recorded as `by: owner`, `date: 2026-12-10`,
  `via web` (approval timestamp 2026-12-10T01:15:24.616Z); `published_at` is 2026-12-10T01:33:18Z for
  all ten. No other video was touched.
- Pending / next owner: nothing blocks this unit. The 390 px EN/UR embed check stays deferred to the
  placement build, as on the earlier items.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: `build-studio-index.mjs` rewrites every flashcard deck, so running it
  touched 30 unrelated `static/studio/flashcards/**` files (key reordering); revert them after the
  build, or the branch carries another job's diff. A `node scripts/notebook-studio/place-media.mjs
  --help` probe created `specs/studio/--help/`; call the script with a real course and unit only.
- Graders run and results (PASS/FAIL): `list_videos` PASS (10/10 public), `check-studio-manifest`
  PASS, `build-studio-index` PASS, `check:content` 14/14 PASS.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): `studio_publish` could diff the live `privacy_status` of
  each approved id first and skip the `update_video` call for ids already public, so a re-run after a
  crashed publish pass makes zero writes.
