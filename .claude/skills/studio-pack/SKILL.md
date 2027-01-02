---
name: studio-pack
description: >-
  Content Pack v2 (Feature 038, ADR-0040): make one teaching pack per topic, a long-form lesson video,
  teaching Shorts cut from it, a slide deck, a mind map and an infographic, English first for teachers
  worldwide with Urdu as a second layer, and put it on the topic page. Covers every stage from intake to
  analytics, the producers (NotebookLM, Gemini Task on Neon, Gemini and Meta images, ElevenLabs free plan,
  Flow), the owner gates and the hard provenance rules. Use when a crew brief names pack_prep, pack_make
  or pack_finish, or when asked to "make the content pack for <course> unit N topic M", "make the lesson
  video", "cut Shorts from the lesson", or "resume a pack".
---

# Studio pack

One topic, one pack. About 90% teaching value and 10% brand. Read `specs/038-content-pack-v2/spec.md`
and ADR-0040 once; this skill is the runbook. Media rules shared with every medium are in the
`media-studio` skill (pacing, quotas, the davinci desktop).

## Where things live

| What | Where |
|---|---|
| Text artefacts (committed) | `specs/studio/packs/<course>/unit-NN/topic-NN/`: `topic.json`, `angle.md`, `script.md`, `script.approval.json`, `pack.json`, `cuts.json`, `highlights.json`, `metadata.json`, `qa.json`, `links.json`, `performance.csv` |
| Media in progress (never committed) | `~/studio-media/packs/<course>/unit-NN/topic-NN/`: `notebooklm/{overview.mp4,deck.pdf,mindmap.png,infographic.png}`, `narration.mp4`, `longform.gemini.mp4`, `longform.mp4`, `shorts/short-NN.mp4` |
| Placed static assets | `static/studio/<course>/unit-NN/topic-NN/{deck.en.pdf,mindmap.en.webp,infographic.en.webp}` |
| Site rows | `specs/studio/<course>/unit-NN.json` (kinds `longform`, `short`, `infographic`, `deck_pdf`), rendered by StudioPanel |
| Owner console | `/app/admin/content-packs` (table `content_packs`, migration 0060) |

Always start with `node scripts/media/pack/pack.mjs status <course> <unit> <topic>`: it derives every
stage from the files and names the next command. End with `pack.mjs sync` so the console shows it: sync also uploads the files and preview stills each stage made, so the owner can read the script and check the cut points on the page.

## Owner gates from the console

The owner decides the script, the cut points and the Shorts on `/app/admin/content-packs`, next to the
files `pack.mjs sync` uploaded (or over chat: `crew approve-pack <course> <unit> <topic> script|cuts|shorts
[short ids]`, `crew reject-pack ... <gate> <what must change>`). The decision is tied to the sha256 of
the file decided on. When a brief opens with "The owner APPROVED ..." or "The owner REJECTED ...", check
that sha first, then record the approval exactly as the brief says (it is the owner's, not yours) or
revise to the note. Never record an approval no brief names.

## Stages

1. **Intake.** `node scripts/media/pack/intake.mjs <course> <unit> <topic>`. Prefer topics that passed
   G3: the disclosure line says the content was written and reviewed by faculty.
2. **Angle.** Choose the moment, object and titles with the `youtube-performance` skill. Write `angle.md` with `specs/studio/prompts/pack/angle.md`.
3. **Script.** Write `script.md` with `specs/studio/prompts/pack/script.md` (front matter: titles,
   summary, tags, thumbnail text, pinned comment, platform captions). Blocks tagged
   `[SHORT-CANDIDATE] hook: ...`; skits use the cast (`specs/studio/characters/`) at most 15 words a
   line. Never answer the topic's self-check or summative questions. **Owner gate:**
   `pack.mjs approve-script ... --by "curriculum owner"` (sha256 recorded; an edit re-opens it). Never
   approve it yourself.
4. **NotebookLM.** With `specs/studio/prompts/pack/notebooklm-steering.md` (topic page only, custom
   style, the script's roadmap), make the Explainer video, slide deck, mind map and infographic into
   `notebooklm/`. Pace `nlm.studio` / `nlm2.studio`.
5. **Flow (optional).** Usually skipped (`pack.json` `"flow": "skip"`): Gemini makes the scenes. If used,
   follow `specs/studio/flow/prompt-formula.md` and record the watermark status.
6. **Long-form.**
   - `debrand.mjs detect notebooklm/overview.mp4 --out cuts.json`. The NotebookLM end logo is the last
     3 s after a cut; the title slide carries narration and is never cut.
   - **Owner gate:** `debrand.mjs confirm cuts.json --by "<role>"`.
   - `debrand.mjs render cuts.json --out narration.mp4`. It encodes on Kaggle CPU, with the same
     `KAGGLE-WAIT` (exit 75) and `KAGGLE-HOLD` rules as `frame.mjs` below.
   - `gemini-task.mjs --account gemini|gemini2 --skill specs/studio/gemini/skills/pack-lesson/SKILL.md
     --file narration.mp4 --file <cast PNGs> --prompt-file <prompt with the exact narration text>`.
     Neon is forced; Hydrogen has no ffmpeg. Fix transcription errors in the text first.
   - `frame.mjs longform.gemini.mp4 --out longform.mp4` (logo bug and closer, -14 LUFS). An input over
     a minute is encoded on Kaggle CPU (D-2026-0110), about 15-25 min. Each run waits up to 8 min; on
     `KAGGLE-WAIT` (exit 75) run the same command again until it writes the file. On `KAGGLE-HOLD`,
     stop with a CREW-HANDOFF line and never encode it locally.
7. **Shorts.**
   - `captions.mjs longform.mp4 --lang en --out-dir <media>`.
   - `highlights.mjs <words.json> --script script.md --out highlights.json`.
   - Every range comes from `shorts-check.mjs ranges <course> <unit> <topic>`; never type a time by hand. A Short starts on a
     sentence that makes sense alone, ends on one that finishes the idea, and shares its idea with no other Short. Write that
     idea as one sentence in `idea`. (Owner, 2027-01-01: three packs came back because Shorts began or ended mid sentence.)
   - **Owner gate:** approve candidates on the console or set `"approved": true`.
   - `shorts-check.mjs plan ...` must be clean before you render anything.
   - Per approved Short: cut the narration slice, render with
     `gemini-task.mjs --skill specs/studio/gemini/skills/pack-short/SKILL.md` (or
     `reframe.mjs` for a plain slide Short), add skit lines with
     `elevenlabs.mjs tts --cast <slug>` and sound effects with `elevenlabs.mjs sfx` if they help, then
     `frame.mjs ... --out shorts/short-NN.mp4`.
   - `shorts-check.mjs run ...` measures the sound of the lesson and every Short, has each Short transcribed again and
     compares it with its plan, and writes `shorts-check.json`. Until it passes the crew sends the pack back to work and
     the owner does not see it. Run it again after any change to a file.
8. **Static.** Optimise the deck PDF, mind map and infographic into `static/studio/...` (images WebP,
   readable on a phone). Check them against the topic page.
9. **Metadata.**
   - `metadata.mjs draft <course> <unit> <topic> --words <words.json>`, then fix what it lists until
     `metadata.mjs check` passes.
   - Subtitles: English SRT from `captions.mjs`; Urdu and 2-4 more with
     `specs/studio/prompts/pack/translate.md`, marked `draft` until a fluent reader checks them.
   - Set `"uses_elevenlabs": true` in metadata when ElevenLabs audio is used (adds the credit line).
10. **QA (owner).** The owner watches the lesson and the Shorts on the Decisions page (`preview.mjs next` puts private copies there)
    and approves or sends back. Only `preview.mjs pass` writes `qa.json`, for exactly the files the owner watched.
11. **Publish** (`publish.mjs`, one record: `uploads.json`).
    - `next` prints the item, its key, the file and the exact fields; upload it **private**, then `uploaded` checks it on
      YouTube and records it. Lesson first, so each Short's description can link to it. The lesson gets the printed thumbnail.
    - **Owner gate** on the Decisions page: every private video with its title and description. A change needs a new yes.
    - `release` makes the next due video public through `youtube.mjs --pack`: the lesson, then one Short a day. It writes
      `links.json`; then `embed.mjs ... --place` and `node scripts/build-studio-index.mjs` put it on the topic page.
    - By hand in YouTube Studio, when wanted: the lesson as Related Video on each Short, subtitles, the pinned comment.
12. **Learn (owner).** 7- and 28-day analytics into `performance.csv`; winners get Urdu versions.

## Producers (D-2026-0105, D-2026-0106)

| Need | Producer |
|---|---|
| Narration | NotebookLM Explainer (long-form); ElevenLabs only for short lines (free plan, about 9,000 credits a month) |
| Lesson and Short assembly | Gemini Task on Neon with our skills, both accounts (`gemini`, `gemini2`) |
| Images and cast sheets | `generate-illustration.mjs` (Gemini first; `--cast <slug> --ref <approved png>`) |
| Sound effects, skit lines | `elevenlabs.mjs sfx|tts --cast <slug>` |
| Character video clips | Flow (optional) |

Profile 1's Chrome (CDP 18802) is shared by Meta, nlm, Gemini and ElevenLabs. Producers take
`/tmp/mega-book-cdp-18802.lock` themselves; never drive that Chrome by hand while a job holds it.

## Hard rules

- Never remove, blur, crop out or inpaint a watermark. Visible ones come off only with an official
  setting or by regenerating. The NotebookLM corner mark stays (owner ruling 2026-11-28).
- Never touch SynthID or C2PA. Nothing aims at making AI content undetectable.
- Upload private first. Every upload carries the AI-content flag and the disclosure line; with
  ElevenLabs audio, also "Some voices and sound effects: elevenlabs.io". Not on a monetised video
  while on the free plan.
- Every claim traces to the topic page or a listed source. Templates set the look, never the content.
- Characters are clearly animated and never presented as real or credentialed experts.
- Third-party skill files are never run.
- No long dashes in anything you write.
- Heavy local work goes through `scripts/heavy.sh`; renders run on Google's sandbox, and long encodes
  on Kaggle CPU (D-2026-0110).
