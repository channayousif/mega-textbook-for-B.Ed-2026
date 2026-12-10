---
id: crew-efmp-409-u00-teaser_script-r1
title: crew teaser_script EFMP-409 unit 0
stage: misc
date: 2026-12-10
surface: agent
model: claude
feature: efmp-409
branch: crew/efmp-409-u00-teaser_script-r1
user: crew
command: crew teaser_script
labels: ["crew", "claude", "teaser_script"]
links:
  spec: specs/content/efmp-409/content-spec.md
  ticket: null
  adr: null
  pr: null
files:
 - history/prompts/030-media-studio/20261408-efmp-409-teaser-one-idea.green.prompt.md
 - specs/studio/teasers/efmp-409.json
 - specs/studio/teasers/media-teasers.json
tests:
 - npm run check:content
---

## Prompt

# Crew job efmp-409-u00-teaser_script-r1

You are the claude worker on the B.Ed bilingual textbook repo, working in this checkout on branch `crew/efmp-409-u00-teaser_script-r1`.
Read AGENTS.md first and obey it (CLAUDE.md only imports it): no em dash (U+2014) anywhere, heavy commands only through `scripts/heavy.sh`, never run `npm run build`, a dev server or the Playwright e2e suite (a review job may run `scripts/render-inspect.mjs` only with `--base https://textbook.com.pk`, never against a local server), keep all scratch files inside your worktree (for example `.crew/`), never use `/tmp`. Run `scripts/heavy.sh node scripts/measure-figure-text.mjs <svgs>` and again with `--ci-fonts` (the CI fallback face) on every added or edited SVG until both exit 0. `static/content-status.json` is git-ignored: run `npm run build:content-status` right before `npm run check:content` and never look it up through git, never mark G3/G5 done, never self-sign or use
human initials, never edit the style guide, constitution, ADRs, gate scripts, catalog or an approved content-spec. After changing any English unit file, or any file under `specs/content/<course>/` that names the unit (its figures manifest, sources, coverage, concepts and `translations/unit-NN/`; `reviews/` and `intake/` do not count), the job commits, runs `node scripts/prepare-gate-evidence.mjs <course> <unit>`, commits the JSON and every `logs-*` directory it writes, and points the unit's G2 en-draft tracker row at the new file before `npm run check:content`.

## Task
The owner rejected the current efmp-409-ur script: "take any one idea, all clips should be connected". Revise `specs/studio/teasers/efmp-409.json` to answer that note (keep what was not criticised), run `node scripts/notebook-studio/teaser.mjs check efmp-409` until it passes, then `node scripts/notebook-studio/teaser.mjs rehash efmp-409-ur`. Stop at `scripted`: the owner approves with `crew approve-script efmp-409-ur`. Never call gflow, Flow, Veo or any image or video generator in this job, and never record an approval: no credit may be spent before the owner approves the script (FR-012). Never make a video public, unlisted or scheduled: every upload is `privacy_status: private` and only the owner's `crew publish` starts the one job that may publish (FR-013).

Follow `.claude/skills/studio-teaser/SKILL.md` exactly; read it and every file it references before starting.

## Scope
The EFMP-409 teaser only: `specs/studio/teasers/efmp-409.json` and its own item in `specs/studio/teasers/media-teasers.json` (no other item), plus your PHR. Media files live under ~/studio-media and never enter git.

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
- (efmp-409-u00-teaser_script, teaser_script, qwen) Owner approval pending via `crew approve-script efmp-409-ur`; no Flow credit before it (FR-012).
- (efmp-409-u00-teaser_script, teaser_script, qwen) ur locale omits `objectives` because the overview heading is `## Course outcomes` (parseOverview only matches `## Course learning outcomes`); adding an objectives array fails QG0.
- (efmp-409-u00-teaser_script, teaser_script, qwen) Approved identity sha256 f42b6c790fd2b469f20de33c2fb87428bc68027916b46a811240d933ddc9a018; if the script changes, `teaser.mjs rehash` while still scripted and re-ask the owner.

## Feedback from the previous attempt
worker exited 1:
error: Eligibility check failed: Your current account is not eligible for Antigravity. Verify your account to continue.

Alternatively, try signing in with another personal Google account.

Please verify your account in your browser to continue:
https://accounts.google.com/v3/signin/continue?plt=AKgnsbsmJEOfKouH64j96A0ytF_RxVBFX92SJ_VYHjz22tvy9_AaDCRqVM14XRSizxnymaXdLdiZg-AGwnt2yYtcw6sc3PSw7KV-N-NY9GSRFKRboY24IdKX_ttWb7XTQzmW-_iqS8nG&continue=https://developers.google.com/gemini-code-assist/auth/auth_success_gemini&sarp=1&scc=1&flowName=GlifWebSignIn&authuser



## Response snapshot

Rewrote the efmp-409 Urdu teaser as one connected story (a leaking school tap taught through Dewey's five-step inquiry cycle), passed QG0 and rehashed efmp-409-ur at `scripted` for owner approval.

## Outcome

- Impact: teaser_script for EFMP-409 Unit 0 by claude (attempt 3).
- Tests: npm run check:content passed in the job worktree before the PR was opened.
- Files: 3 file(s), listed above.
- Next prompts: the crew planner derives the unit's next stage from main after merge.
- Reflection: none recorded by the dispatcher.

## Handoff (for CEO and agents)

- Shipped / changed: Rewrote the efmp-409 Urdu teaser as one connected story (a leaking school tap taught through Dewey's five-step inquiry cycle), passed QG0 and rehashed efmp-409-ur at `scripted` for owner approval.
- Decisions the team must respect: G3/G5 stay advisory until a qualified sign-off; this PR does not certify anything.
- Pending / next owner: crew lead (auto-merge when CI is green, unless the PR touches a protected path).
- Notes for the next job on this unit:
  - Awaiting owner approval of efmp-409-ur; script sha256 507b70fb93ebefa1ded5c936bc27c3c08665aced57cafc4337b019d1f55488bb replaces every earlier hash in the notes.
  - Clip prompts carry only each shot's `visual` (not `visual_style`), so continuity is written into every visual; at clip review compare all six strips for the same tap, teacher and pupils.
- Paperclip issues affected: none (Paperclip paused; work tracked by the crew board).

## Evaluation notes (flywheel)

- Failure modes observed: 2 earlier attempt(s); see the board history
- Graders run and results (PASS/FAIL): check:content PASS
- Prompt variant (if applicable): crew brief v1
- Next experiment (smallest change to try): none
