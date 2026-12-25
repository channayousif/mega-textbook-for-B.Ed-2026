# Parked: character Shorts pipeline

Parked by the owner on 2026-12-25. These skills and commands belong to the animated-character Shorts pipeline
(`specs/001-urdu-shorts-pipeline/`, `specs/002-studio-console/`). Eight of the npm scripts they call were never
built, and no episode has moved since 2026-10-31. Agents do not load anything in this folder.

- **Use instead:** `studio-pack` and `studio-teaser` for Shorts (ADR-0040), `studio-lecture` for lectures.
- **Still active in `video-studio/`:** `remotion/`, `kaggle/`, `scripts/`, tests, the brand bible, the approval
  guards in `.claude/settings.json`, and the `remotion-urdu-shorts` and `brand-consistency` skills.
- **Kept as they are:** all episodes, approvals, specs, open tasks and the generated media in `MEDIA_ROOT`.
- **To bring it back:** ask the owner, move `skills/*` to `.claude/skills/` and `commands/` to `.claude/commands/`,
  then build the missing scripts listed as open tasks in `specs/001-urdu-shorts-pipeline/tasks.md`.
