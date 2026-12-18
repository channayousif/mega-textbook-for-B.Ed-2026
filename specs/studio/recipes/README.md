# specs/studio/recipes

Versioned prompt and pacing recipes, one file per `<name>@<version>.json`. Every media job records the recipe version it used (FR-009).

- `teaser@1.json`: batches 1 and 2 (voice-over only, voice 1.12x, 22 Urdu words a line). A teaser script without a `recipe` field uses it.
- `teaser@2.json`: recipe v2 (D-2026-0094): presenter on camera in shots 1 and 5, voice-over over named camera moves in shots 2-4, voice 1.25x, 18 Urdu words a line, at most 30 s (QG1 fails a longer Short).
- `teaser@3.json`: recipe v3 (owner 2026-11-22): teaser@2 with the voice at 1.4x so batch 3 fitted 30 s.
- `teaser@4.json` (previous default, D-2026-0107; length band from the reviewer 2026-12-02): value-first. Declares `beats` (a hook, then value lines) so QG0 enforces where the teaching happens, plus `brand_in_narration: false` with `brand_words`: the site, the price and a subscription may not be spoken. `branding` pins the render: a 3 s end card and a small logo shoutout pill instead of the follow ask. `shots` is the range `[5, 7]`, so each script picks the depth its unit earns (one shot is one paid Veo Lite clip at 10 credits, so a Short costs 50 to 70); `final_shot_presenter` keeps the presenter on the last shot at any depth; `min_seconds`/`max_seconds` make QG1 warn under 30 s and fail over 60 s.

- `teaser@5.json` (owner 2026-12-15, D-2026-0113; the default for new scripts since 2026-12-18, D-2026-0115; the assembler renders its captions, hook and cues, and pip circle shots with screenshots from `scripts/media/screenshot.mjs`): hook first. `shots` `[8, 10]`, 40 to 60 s, so 80 to 100 credits. `hook` (8-word first sentence and 3 to 6 word `hook_text`), `captions` (kinetic, Roman Urdu from `narration_roman`), `pip` (at most four circle-layout shots), `ask` (the spoken subscribe line allowed in the last shot only) and `comment_question` are enforced by QG0 in `recipeFindings`.

Schema: `specs/studio/recipe.schema.json`. Loader and prompt builder: `scripts/media/recipes.mjs`. The aspect ratio is a generator argument and never appears in a prompt (the words "9:16" made Veo draw viewfinder marks).
