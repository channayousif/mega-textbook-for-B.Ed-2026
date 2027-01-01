---
id: crew-licence-u00-teaser_script
title: crew teaser_script LICENCE, owner note on classroom management
stage: misc
date: 2026-12-29
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: crew/licence-u00-teaser_script
user: crew
command: crew teaser_script
labels: ["crew", "claude", "teaser_script"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/teasers/licence.json
 - specs/studio/teasers/media-teasers.json
tests:
 - node scripts/notebook-studio/teaser.mjs check licence
 - npm run build:content-status
 - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief:

# Crew job licence-u00-teaser_script

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/licence-u00-teaser_script`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner rejected the current licence-ur script: "Delete: Classroom management کا B.Ed اسکیم میں کورس نہیں، اس لیے یہاں پورا پڑھایا گیا ہے۔ It is factually incorrect, classroom management was in the old scheme, however new scheme has merged some courses.". Revise `specs/studio/teasers/licence.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check licence` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash licence-ur`. Stop at `scripted`: the owner approves with `crew approve-script licence-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The LICENCE teaser only: `specs/studio/teasers/licence.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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

Deleted the line the owner rejected (old shot 4, Urdu and Roman Urdu, with its classroom visual). The script now has
8 shots, the lower end of the teaser@5 range, and no replacement claim was written. The other eight narration lines are
unchanged. QG0 passes and `licence-ur` is rehashed at `scripted`.

## Outcome

- ✅ Impact: the LICENCE teaser no longer says the B.Ed scheme has no classroom management course; one Veo clip fewer (80 credits instead of 90).
- 🧪 Tests: `teaser.mjs check licence` passes; `npm run check:content` 14 of 14 gates pass.
- 📁 Files: the script, its ledger item and this PHR.
- 🔁 Next prompts: the owner reads the 8 lines and runs `crew approve-script licence-ur`; then `teaser_clips`.
- 🧠 Reflection: the rejected line repeated a statement on our own licence pages, so the script was faithful to its source and the source needs the correction.

## Handoff (for CEO and agents)

- Shipped / changed: old shot 4 removed; later shots renumbered 4 to 8; the shot numbers in `visual_style` and `narrator` corrected to match (presenter in shots 1, 3 and 8); the classroom management page dropped from `sources` because no line uses it now.
- Checked (local / CI / live, or "not checked"): local checks only; CI and live not checked. No clip was generated and nothing was uploaded.
- Decisions the team must respect: owner, on this script: "It is factually incorrect, classroom management was in the old scheme, however new scheme has merged some courses." Do not repeat the "no course in the B.Ed scheme" claim in any script, post or description.
- Pending / next owner: the owner's script approval. A content job should correct the same claim where it is still published: `licence/pedagogy/c-classroom-management/index.mdx:12` ("the one Part II heading the 2026 B.Ed scheme has no course for") and `licence/index.mdx:63` ("What the degree does not teach, such as most of Classroom Management"). Both are outside this job's scope and were not changed. `specs/content/licence-blueprint.md` (the course mapping table and section C) agrees that `EED-313` was a course in the 2025 scheme but says the 2026 revision left it "with no successor", which differs from the owner's note that courses were merged. Before the pages are reworded, the owner should say which 2026 course or courses now hold it.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: a wrong statement on a source page passed into a script, since QG0 checks that sources exist, not that they are right.
- Graders run and results (PASS/FAIL): `teaser.mjs check licence` PASS; `npm run check:content` 14/14 PASS
- Prompt variant (if applicable): crew brief, owner-rejection revision.
- Next experiment (smallest change to try): none.
