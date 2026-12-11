---
id: 20261415
title: Per-stage MCP access for the Claude crew workers
stage: green
date: 2026-12-11
surface: agent
model: claude-opus-5-5
feature: 040-process-automation
branch: feature/040-stage-mcp
user: owner
command: none
labels: [board-direct]
links:
  spec: specs/040-process-automation/spec.md
  ticket: "#1099"
  adr: null
  pr: null
files:
  - scripts/crew/workers.mjs
  - tests/crew/stage-mcp.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (293 pass, 2 new)
  - live check with claude-crew: with the deny flag the worker reported no youtube-uploader or gflow tools; without it, all five youtube-uploader tools
---

## Prompt

yes, fix the test and start phase 2

## Response snapshot

T013 applies least privilege to tools. Every crew worker had every MCP server: context7, 9remote,
two NotebookLM servers, youtube-uploader and gflow. Three of those act on the owner's Google and
YouTube accounts.

`workers.mjs` now denies `mcp__youtube-uploader`, `mcp__gflow`, `mcp__gemini-notebook-studio` and
`mcp__gemini-notebook-api` to every stage whose skill does not use them. Only the media stages
(studio-teaser, studio-media, studio-pack) keep them. This was checked against the skills: only
those and the media-studio router mention the servers. The deny is passed as `--disallowedTools`
on the `claude` and `claude_crew` workers. A live run showed that it removes the server's tools
even under `--dangerously-skip-permissions`.

Not covered: qwen has its own `--disable-mcp-server` flag, but it is out of quota until 12-30 and
could not be tested live, so it is left for a follow-up. Codex has only 9remote.

## Outcome

- ✅ Impact: a review, authoring or maintenance job can no longer upload, edit or generate on the owner's YouTube, Flow or NotebookLM accounts, whatever text it reads.
- 🧪 Tests: 293 crew tests pass (2 new).
- 📁 Files: workers.mjs, stage MCP test. T013 is ticked in a later PR, so the neighbouring tasks.md lines of the parallel Phase 2 PRs do not conflict.
- 🔁 Next prompts: fenced briefs and the injection test (#1100); social intent (#1097) after #1120; qwen MCP deny when qwen is back.
- 🧠 Reflection: deny by server name is simpler and safer than generating per-stage MCP config files, which would copy server definitions and their secrets.

## Handoff (for CEO and agents)

- Shipped: per-stage MCP deny for the Claude workers.
- Decisions to respect: a new stage that needs a media server must use one of the media skills, or be added to `MEDIA_SKILLS`.
- Pending: the owner approves this PR; qwen's equivalent once its quota returns.
- Issues: closes #1099 on merge.
