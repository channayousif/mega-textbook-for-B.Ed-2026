---
id: crew-guhq-301-u00-teaser_clips
title: crew teaser_clips GUHQ-301 unit 0
stage: misc
date: 2026-11-30
surface: agent
model: qwen
feature: guhq-301
branch: crew/guhq-301-u00-teaser_clips
user: crew
command: crew teaser_clips
labels: ["crew", "qwen", "teaser_clips"]
links:
  spec: specs/content/guhq-301/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/teasers/media-teasers.json
 - history/prompts/guhq-301/crew-guhq-301-u00-teaser_clips.misc.prompt.md
tests:
 - npm run check:content
---

## Prompt

# Crew job guhq-301-u00-teaser_clips

You are the qwen worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/guhq-301-u00-teaser_clips`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner approved the guhq-301-ur script with `crew approve-script` (via web at 2026-11-27T23:19:16.967Z, script sha256 5705c610dc42646d66219867754f5c06ec4e12bbeb8781221cccab5ff9a5fb59). If the ledger item is still `scripted`, record it first: `node scripts/notebook-studio/teaser.mjs advance guhq-301-ur script-approved --json '{"gates":{"script":{"verdict":"approve","by":"owner","date":"2026-11-27","note":"crew approve-script via web"}}}'` (it refuses if the script changed). Then run `node scripts/media/teaser-clips.mjs guhq-301`: it makes every missing shot through gflow (recovering a clip Flow finished but did not report, never paying twice), records each take, and prints the QG1 result and the QG2 transcript match with a 3-frame strip. Read every strip image and transcript: fail a take with a drawn camera interface, readable text, a map or flag, wrong dress, or speech that misses the line; record each verdict with `node scripts/notebook-studio/teaser.mjs clipqa guhq-301-ur <shot> <take> --json '{"verdict":"pass|pass-with-notes|fail","by":"claude","notes":"..."}'`. Retake a failed shot once with `node scripts/media/teaser-clips.mjs guhq-301 --shots <n>` (at most two retakes per shot; never retake a shot because gflow timed out, the script recovers it). When every shot has a passing take, advance to `clips-generated` and then `clips-qa` with `{"gates":{"clips":{"verdict":"pass","by":"claude"}}}`. If teaser-clips.mjs exits 3, 4 or 5 (MEDIA-HOLD: quota, no producer, or held for the owner), stop: commit any takes it recorded, print its MEDIA-HOLD line as a CREW-HANDOFF line, and exit. Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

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
- (guhq-301-u00-teaser_script, teaser_script, claude) The optional Urdu `objectives` are missing because `parseOverview` only reads "## Course learning outcomes" and the GUHQ-301 overview says "## Course outcomes". Fix the parser or the heading, then add the 4 objectives (adding them does not reopen script approval).
- (guhq-301-u00-teaser_script, teaser_script, claude) At clip review, reject any take that shows a book cover, Arabic script or calligraphy; the prompts forbid them, but Veo may still draw one for a Quran-themed scene.

## Response snapshot

Recorded the owner's script approval, generated all five GUHQ-301 Urdu shots through gflow (veo_lite, 50 credits), reviewed every strip and transcript at full resolution, failed shot 2 take 1 (drawn viewfinder overlay) and shot 4 take 1 (bindi-like forehead mark, no dupatta), retaken both once (20 credits) and recorded pass-with-notes on the retakes and on shots 3 and 5 (some women's hair uncovered though dress is modest). Advanced the item to `clips-qa` with a pass-with-notes clips gate; chosen takes s1t1 s2t2 s3t1 s4t2 s5t1. `npm run check:content` passed all 14 gates with zero findings.

## Outcome

- ✅ Impact: teaser_clips for GUHQ-301 Unit 0 by qwen (attempt 1); 7 takes, 70 credits, item at clips-qa awaiting media_assemble.
- 🧪 Tests: npm run build:content-status then npm run check:content, all 14 content gates PASS (zero findings, so parity with origin/main holds); QG1 pass on all 7 takes; QG2 1.0 on six takes and 0.929 on shot 5 (whisper wrote the spoken "textbook" as تیکسٹ بک, every word spoken).
- 📁 Files: specs/studio/teasers/media-teasers.json (guhq-301-ur item only) and this PHR; media under ~/studio-media/teasers/guhq-301/ur/ stays out of git.
- 🔁 Next prompts: media_assemble (assemble from chosenTakes, QG1 encoded, upload private, QG3, stop at qa3-pass); the pass-with-notes gate puts this item on the owner's must-watch sheet.
- 🧠 Reflection: the earlier handoff claim that adding objectives "does not reopen script approval" contradicts scriptSha (whole-file hash); left the script untouched and recorded the trap in project memory.

## Handoff (for CEO and agents)

- Shipped / changed: guhq-301-ur advanced scripted -> script-approved -> clips-generated -> clips-qa with 7 recorded takes and per-take QA verdicts; clips gate pass-with-notes.
- Decisions the team must respect: no credits before owner approval and private-first uploads unchanged; G3/G5 stay advisory, nothing certified here; the script file was not edited so the approved sha256 5705c610... still matches.
- Pending / next owner: media_assemble job, then the owner's spot-check (must-watch because of the pass-with-notes gate) and `crew publish`.
- Notes for the next job on this unit:
  - Assemble from chosenTakes: shot 1 take 1, shot 2 take 2, shot 3 take 1, shot 4 take 2, shot 5 take 1. Take 1s of shots 2 and 4 are the failed overlay/bindi clips.
  - Shots 2-5 carry pass-with-notes for uncovered hair on some women (dupattas draped, dress modest); shot 3 first half and shot 5 close-up are the visible spots; owner may reject at spot-check.
  - Urdu objectives remain omitted: parseOverview reads "## Course learning outcomes" but the overview says "## Course outcomes", and scriptSha hashes the whole file, so adding objectives now would break the approved identity and needs a fresh owner approval (the earlier note saying otherwise is wrong).
  - Retake budget left: one retake each for shots 2 and 4, two for shots 1, 3, 5; Flow balance about 454 credits after this job's 70.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: Veo drew a camera viewfinder overlay (corner brackets plus battery/REC icons) on shot 2 take 1 and a bindi-like forehead dot with no dupatta on shot 4 take 1; both removed by one retake each. Whisper transliterated the spoken English "textbook" into Urdu script as two words, costing shot 5 a 0.929 score although the whole line was spoken.
- Graders run and results (PASS/FAIL): check:content PASS (14/14); QG1 PASS on 7/7 takes; QG2 suggested pass on 7/7; reviewer verdicts recorded per take.
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none