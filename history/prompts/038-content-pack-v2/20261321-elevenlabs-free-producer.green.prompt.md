---
id: 20261321
title: ElevenLabs free plan as sound-effect and short-voice producer
stage: green
date: 2026-11-28
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/038-stage3-4-kit-scripts
user: M Yousif Channa
command: board-direct session
labels: ["board-direct", "media-studio", "content-pack", "elevenlabs"]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/968
files:
 - scripts/media/producers/elevenlabs.mjs
 - scripts/media/pack/elevenlabs.mjs
 - scripts/media/pack/metadata.mjs
 - scripts/media/pacing.mjs
 - specs/decisions/log.md
 - .claude/skills/media-studio/SKILL.md
 - tests/crew/elevenlabs-producer.test.mjs
tests:
 - node --test tests/crew/elevenlabs-producer.test.mjs tests/crew/gemini-producer.test.mjs tests/crew/media-pacing.test.mjs (17 pass)
 - scripts/heavy.sh npx vitest run tests/unit/media-pack-scripts.test.mjs (17 pass)
 - live: whoosh SFX by hand (4 variants, ~68 credits); English and Urdu TTS lines transcribed back exactly; CLI sfx (chalk tap, 1.0 s, 48 kHz WAV) and CLI tts (Noor line) end to end; about 300 of 10,000 credits used in total
---

## Prompt

i have also logged in elevenlabs account on dava in chrome profile. it will be useful for audio and sound effects

(answer to the plan question) Free: SFX and short voices (Recommended)

## Response snapshot

Found ElevenLabs signed in on davinci profile 1 (shared Chrome), on the Free plan: 10,000 credits a
month and no commercial licence. Asked the owner how to use it; the owner chose free-plan sound effects
and short voices with NotebookLM keeping long narration. Learned the UI by hand, then built a producer
that drives the page over DevTools and takes audio straight from the page's network responses (no
downloads on davinci): TTS from the `text-to-dialogue/stream` MP3, SFX from the chosen variant's
playback (Opus converted to WAV). Added the `elevenlabs.credits` pacing pool (9,000 a cycle, hard stop),
the CLI, the description credit line and D-2026-0106.

## Outcome

- ✅ Impact: Shorts and skits get sound effects and voice lines, including Urdu, within the free allowance.
- 🧪 Tests: listed above.
- 📁 Files: listed above.
- 🔁 Next prompts: pick cast voices in ElevenLabs (lines use whichever voice is selected, currently "Adam"); decide on Starter before any monetisation.
- 🧠 Reflection: taking audio from the network response avoids download dialogs and stray files on davinci.

## Handoff (for CEO and agents)

- Shipped / changed: ElevenLabs producer and CLI; pacing pool; D-2026-0106.
- Decisions the team must respect: free plan only; credit line "Some voices and sound effects: elevenlabs.io" on every upload using it; not for monetised videos; long narration stays with NotebookLM.
- Pending / next owner: choose voices for Noor, Sami, Lena and Zara in ElevenLabs (or approve Claude picking from the library); "Generations may be shared to Explore" is on in the account (owner setting).
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the download menu needed a second click and saved nothing over DevTools; the voice picker sits where the editor seemed to be; free-plan library downloads are blocked (own generations work).
- Graders run and results (PASS/FAIL): tests PASS; live PASS.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): select a voice by name from "My voices" before generating.
