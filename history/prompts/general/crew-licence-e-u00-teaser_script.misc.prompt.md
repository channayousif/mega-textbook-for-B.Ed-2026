---
id: crew-licence-e-u00-teaser_script
title: crew teaser_script LICENCE-E, owner note on shot 8
stage: misc
date: 2026-12-29
surface: agent
model: claude-opus-5-6
feature: 030-media-studio
branch: crew/licence-e-u00-teaser_script
user: crew
command: crew teaser_script
labels: ["crew", "claude", "teaser_script"]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - specs/studio/teasers/licence-e.json
 - specs/studio/teasers/media-teasers.json
 - history/prompts/general/crew-licence-e-u00-teaser_script.misc.prompt.md
tests:
 - node scripts/notebook-studio/teaser.mjs check licence-e
 - npm run build:content-status
 - npm run check:content
---

## Prompt

Read .crew/brief.md in the current directory and carry it out completely. It is your whole task.

The brief:

# Crew job licence-e-u00-teaser_script

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/licence-e-u00-teaser_script`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner rejected the current licence-e-ur script: "Comments on shot 8. | Shot 8: Epstein is controversial term, use something else". Revise `specs/studio/teasers/licence-e.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check licence-e` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash licence-e-ur`. Stop at `scripted`: the owner approves with `crew approve-script licence-e-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The LICENCE-E teaser only: `specs/studio/teasers/licence-e.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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

Shot 8 no longer names Epstein. It now opens "والدین کی شرکت کی چھ قسمیں ہیں:" (Roman: "Walidain ki shirkat ki chhe qismein hain:"),
followed by the same six English terms. The search keyword "Epstein parental involvement" became "six types of parental
involvement", because keywords go into the public description. The other eight narration lines and all visuals are
unchanged. QG0 passes and `licence-e-ur` is rehashed at `scripted`.

## Outcome

- ✅ Impact: the name the owner objected to is gone from the narration, captions and metadata of the LICENCE-E teaser.
- 🧪 Tests: `teaser.mjs check licence-e` passes; `npm run check:content` 14 of 14 gates pass.
- 📁 Files: the script, its ledger item and this PHR.
- 🔁 Next prompts: the owner reads the lines and runs `crew approve-script licence-e-ur`; then `teaser_clips`.
- 🧠 Reflection: naming a researcher in a Short adds nothing a teacher can use the next day; the six types do.

## Handoff (for CEO and agents)

- Shipped / changed: shot 8 narration (Urdu and Roman Urdu) and one keyword in `specs/studio/teasers/licence-e.json`; the ledger item's hash.
- Checked (local / CI / live, or "not checked"): local checks only; CI and live not checked. No clip was generated and nothing was uploaded.
- Decisions the team must respect: owner, on this script: "Epstein is controversial term, use something else". Do not name Epstein in a teaser script, caption or description.
- Pending / next owner: the owner's script approval. Two things seen but not changed, because the owner did not criticise them: shot 4 ends "بتاتا ہوں" (masculine) although the voice is a woman's, so "بتاتی ہوں" would fit; and the Urdu of shot 7 ends "بچے بہتر" while its Roman caption says "bachche behtar karte hain". The academic citation of Epstein (1995) stays on `licence/pedagogy/e-school-community-teacher/school-and-community.mdx` and `licence/pedagogy/b-child-dev-and-ed-psych/motivation-in-context.mdx`; the owner's note was about the teaser only.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): `teaser.mjs check licence-e` PASS; `npm run check:content` 14 of 14 gates pass
- Prompt variant (if applicable): crew brief, owner-rejection revision.
- Next experiment (smallest change to try): none.
