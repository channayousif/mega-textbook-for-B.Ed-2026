---
id: 20261322
title: ElevenLabs voices picked for the cast
stage: green
date: 2026-11-29
surface: agent
model: claude-opus-5-5
feature: 038-content-pack-v2
branch: feature/038-stage3-4-kit-scripts
user: M Yousif Channa
command: board-direct session
labels: ["board-direct", "media-studio", "content-pack", "elevenlabs", "cast"]
links:
  spec: specs/038-content-pack-v2/spec.md
  ticket: null
  adr: history/adr/0040-content-pack-v2-supersedes-the-teaser-model.md
  pr: https://github.com/channayousif/mega-textbook-for-B.Ed-2026/pull/968
files:
 - scripts/media/producers/elevenlabs.mjs
 - scripts/media/pack/elevenlabs.mjs
 - specs/studio/characters/{noor,sami,lena,zara}/voice.yaml
 - specs/studio/characters/README.md
tests:
 - node --test tests/crew/elevenlabs-producer.test.mjs (pass)
 - live: eight samples (English and Urdu per character) generated with --cast and transcribed back accurately on Workers AI
---

## Prompt

turned off sharing, pick voices for all our  cast.

## Response snapshot

Searched the ElevenLabs voice library against each profile and added four voices to My Voices: Noor ->
Tina (calm, confident Indian woman, soft British RP, neutral global), Sami -> Sid (young friendly Indian
man), Lena -> Cassidy (crisp, direct American woman), Zara -> Gudiya (curious, natural child). Rejected
Caty for Lena (apathetic tone) and Kavya for Zara (toddler register). Added voice selection to the
producer (settings voice control, My voices tab, row, Use; a row click only previews) and `--cast
<slug>` to the CLI, reading `elevenlabs_voice` from each voice.yaml. Generated an English and an Urdu
sample per character, all transcribed back accurately, and put them on the cast page with approve or
try-another buttons.

## Outcome

- ✅ Impact: each cast member has a consistent voice for Shorts and skits in English and Urdu.
- 🧪 Tests: listed above.
- 📁 Files: listed above.
- 🔁 Next prompts: owner approves the voices on the cast page; full cast sheets after the looks.
- 🧠 Reflection: a row click in the voice browser previews; only "Use" selects.

## Handoff (for CEO and agents)

- Shipped / changed: voice selection; `--cast`; voices recorded in voice.yaml.
- Decisions the team must respect: cast lines use `--cast <slug>` so the voice comes from voice.yaml; free plan rules of D-2026-0106 still apply.
- Pending / next owner: voice approval on https://claude.ai/artifact/MV8MqbJcWepB1mWDED3hXK; owner turned off Explore sharing in ElevenLabs.
- Paperclip issues affected: none.

## Evaluation notes (flywheel)

- Failure modes observed: the header "Select voice" button and the row click do not select; search results needed DOM row extraction, not page-text slicing.
- Graders run and results (PASS/FAIL): transcription PASS for all eight samples.
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): add an Urdu-native voice (the account already has "Naqi") as an option for Urdu narration.
