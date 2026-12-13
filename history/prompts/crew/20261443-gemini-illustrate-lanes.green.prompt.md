---
id: 20261443
title: Gemini image lanes for stuck illustrations; unblock an approved Short
stage: green
date: 2026-12-13
surface: agent
model: claude-opus-5-5
feature: none
branch: crew/gemini-illustrate-lanes
user: owner
command: none
labels: [board-direct]
links:
  spec: null
  ticket: null
  adr: history/adr/0029
  pr: null
files:
  - scripts/crew/resources.mjs
  - scripts/crew/workers.mjs
  - scripts/crew/planner.mjs
  - tests/crew/resources.test.mjs
  - tests/crew/worker-chains.test.mjs
tests:
  - node --test tests/crew/*.test.mjs (346 pass)
---

## Prompt

move the stuck illustrations to gemini, I approved the short to make it public, but its not yet

## Response snapshot

**Illustrations:**
- `guhq-301-u07-illustrate` (queued 14 days) and `efmp-408-u04-illustrate` (6 days) never launched:
  - their chain was `agy, codex`;
  - agy is retired and codex is out of quota until 18 Dec;
  - the crew had no Gemini image lane, although `generate-illustration.mjs --producer gemini|gemini2`
    works (D-2026-0105).
- `resources.mjs` adds the `gemini` and `gemini2` lanes. They lead `IMAGE_LANES`, map to the
  producers of the same name, and spend the `gemini.image` / `gemini2.image` pacing channels.
- `workers.mjs` adds `claude_crew` to the `illustrate` chain. The worker only runs the pinned script
  and inspects the images; ADR-0029 lets Claude produce through Gemini.

**The gent-401-ur Short:**
- The owner's publish approval was recorded at 05:43Z, but no `media_publish` job was ever queued.
- The cause: `guhq-400-u00-teaser_script` sat queued with every worker in its chain down. It held the
  single teaser ledger, so `limitMedia` dropped the publish job behind it.
- The lead closed that job under the tick lock. The planner queues the publish, and the script job
  again as `-r1`.
- `teaser_script` gains `claude_crew` (before qwen), so a script job can no longer sit unlaunchable on
  the shared ledger. The owner still approves every script before credits are spent.

## Outcome

- ✅ Impact: illustrations run on Gemini while codex cools. The approved Short publishes at the next
  open media hour (after 15:00 PKT).
- 🧪 Tests: 346 crew tests pass.
- 📁 Files: as listed.
- 🔁 Next prompts: none.
- 🧠 Reflection: a queued job that no worker can run still holds its ledger. Chains for ledger-sharing
  stages need a worker that is actually up.

## Handoff (for CEO and agents)

- **Shipped:** Gemini image lanes, and `claude_crew` in the illustrate and teaser_script chains.
- **Decisions to respect:**
  - The owner moved the stuck illustrations to Gemini (2026-12-13).
  - Media hours (closed 09:00-15:00 PKT) and pacing are unchanged.
  - Only `media_publish` through `youtube.mjs` sets the Short public.
- **Pending:** none for agents. The owner sees the Short go public after 15:00 PKT.
- **Issues affected:** none.
