---
id: "20264613"
title: Right tools and process, skills stocktake
stage: general
date: 2026-12-25
surface: agent
model: claude-opus-5-6
feature: none
branch: chore/skills-stocktake
user: owner
command: none
labels: [board-direct, skills, process, maintenance]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
  - scripts/ops/skill-stocktake.mjs
  - tests/unit/skill-stocktake.test.mjs
  - AGENTS.md
  - .specify/templates/phr-template.prompt.md
  - .claude/skills/weekly-maintenance/references/survey-checklist.md
  - .claude/skills/studio-lecture/SKILL.md
  - .claude/skills/studio-lecture/references/remotion-guides.md
  - video-studio/CLAUDE.md
  - video-studio/parked/
  - video-studio/.claude/skills/remotion-urdu-shorts/SKILL.md
tests:
  - tests/unit/skill-stocktake.test.mjs
---

## Prompt

Check the repo and evaluate it if it is useful for our project, if it can make our workflow efficient: https://github.com/affaan-m/ECC

Yes, we have to take or adopt what is right for us from that repo. We don't need lot of tools, we need the right tools and process. More organized and mature.

## Response snapshot

Read ECC 2.2.3 without installing or running it. Did not adopt the package: about 290 skills, 68 agents and hooks
around almost every action. Took three ideas and wrote them to our own rules: a stocktake of skills, a "done means
checked where it runs" report, and a rule for judging outside tools. No ECC code or text was copied.

## Outcome

- ✅ Impact: skills are audited from evidence each month, and stale instructions are found by a command.
- 🧪 Tests: see the PR for results.
- 📁 Files: listed above.
- 🔁 Next prompts: build the lecture edit engine (#1337).
- 🧠 Reflection: our main skills were sound. The errors were all in one unfinished sub-project.

## Handoff (for CEO and agents)

- **Shipped:** `node scripts/ops/skill-stocktake.mjs` (read-only; `--check` lists broken references), a "Skills and
  tools" part in the weekly survey, two default policies in `AGENTS.md`, a "Checked" line in the PHR template, and
  pinned Remotion guides for lecture editing.
- **Checked (local / CI / live, or "not checked"):** local, see the PR; CI, see the PR; live, not applicable.
- **Decisions the team must respect:** ECC is not installed. Few tools, each tied to a real gap (owner, 2026-12-25).
- **Known and left:** `--check` counts, but does not fail on, missing commands under `video-studio/.claude`. They
  belong to the parked character Shorts pipeline.
- **Parked (owner answer "Park it", 2026-12-25):** the character Shorts commands and five unused skills moved to
  `video-studio/parked/`. Episodes, specs, Remotion and Kaggle code are untouched. No one restarts it unasked.
- **Pending, owner:** switch off connectors that are not used.
- **Issues affected:** none.

## Evaluation notes (flywheel)

- Failure modes observed: a skill told agents to load another skill that was never installed.
- Graders run and results (PASS/FAIL): see the PR.
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): run the monthly stocktake in the first survey of January 2027.
