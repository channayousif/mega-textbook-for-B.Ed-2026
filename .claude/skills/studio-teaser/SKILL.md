---
name: studio-teaser
description: >-
  Course and licence-track teaser YouTube Shorts (Feature 029, D-2026-0082, D-2026-0085; recipe teaser@5,
  D-2026-0094, D-2026-0104, D-2026-0107, D-2026-0113, D-2026-0115): write an 8-to-10 shot script, 40 to 60 s once assembled (teaser@4: 5 to 7 shots, 30 to 60 s), per course from its course overview, take the owner's script approval, generate
  each shot with Google Flow (Veo, narration spoken per language) through the gflow-cli MCP on davinci
  (the owner's Windows PC is the fallback), check every take, assemble the Short with captions and a link end card, upload
  it private to the textbook.com.pk channel, take the owner's spot-check and publish. Use when asked
  to "make the course teasers", "make a Short for <course>", "run the teaser pipeline", or to resume
  the teaser ledger. Also holds the gflow setup and tunnel guide.
---

# Course teaser Shorts

Read the **media-studio** skill first: it holds the shared rules (owner gates, recipes, producers,
checks, crew stages, cross-posting, the gflow route and its failure modes). This skill keeps the
teaser-specific steps. Choose the topic, title and hook with **youtube-performance** before writing a script.

Owner ruling D-2026-0082 (2026-11-10, `specs/decisions/log.md`; amended by D-2026-0085 for
illustrations only, by D-2026-0094, which lets the crew draft and upload private, and by D-2026-0104):
- **Flow automation.** Flow is automated only from the owner's Windows PC. Superseded on host by
  the owner on 2026-11-24: Flow now runs on davinci (owner's own sign-in, laptop as fallback); see
  the media-studio skill. Recorded as D-2026-0099.
- **Narration.** Veo speaks the narration, generated separately for EN and UR.
- **Length.** About 45 s: five 8-second shots plus a 5 s end card. Superseded on pace (owner,
  2026-11-17, "slow and lame"): the assembler now cuts dead air, speeds the voice 12% and ends
  on a 3 s card, so a teaser runs about 35 s (step 7). Superseded on the band (reviewer, 2026-12-02):
  teaser@4 runs 30 to 60 s instead of a hard 30 s cap, and its scripts pick 5 to 7 shots, so a unit
  with more to teach gets more value lines.
- **teaser@5 (D-2026-0113).** Hook-first recipe for new Shorts: 8 to 10 shots, 40 to 60 s, an
  8-word hook sentence plus `hook_text`, Roman Urdu `narration_roman` for word-by-word captions,
  optional `layout: "pip"` shots with a `show` screenshot, one spoken subscribe line in the last shot
  only, and a `comment_question`. QG0 enforces all of it. The assembler renders the word-by-word
  Roman Urdu captions (`kinetic-captions.mjs`), the hook text with a flash, punch-in and impact hit,
  key-word ticks, the end-card question and subscribe button, and cuts the picture at the end of the
  hook sentence and every 5.5 s. A shot with `layout: "pip"` shows a page screenshot in a framed
  card with the presenter in an amber-ringed circle (top-left of the card, sliding in); its Veo
  prompt asks for head and shoulders. Take the screenshots first on davinci with
  `node scripts/media/screenshot.mjs <id>` (fresh signed-out browser context through the media
  tunnel, textbook.com.pk only unless the shot has a `source_note`, policy in
  `scripts/media/screenshot-policy.mjs`), read each against its line, then pass
  `--pip-dir <dir>` to `assemble-teaser.mjs`. teaser@5 is the default for new scripts (owner,
  2026-12-18, D-2026-0115); the crew brief covers the screenshot step. The licence track has a Short
  per syllabus heading (`licence-a` to `licence-e`, `"heading"` in the script).
  A local sample: `assemble-teaser.mjs <id> ur <out.mp4> <shots...> --script <file.json>`.
- **teaser@6 (candidate, not the default).** teaser@5 plus "one object, one place", from the shape of the two most
  watched Shorts. The script adds `scene: { place, object }` and gives each full-frame shot a `count` (exactly who and
  what is in the frame) and an `end` (the last picture). `scene.cast` gives the look of each person by the word the shots use
  (`teacher`, `pupil`, `boy`); the builder adds it to every shot that names them, and QG0 refuses a teacher without it.
  `visual_style` is never sent to the model. Do not write the place into `visual`: the builder puts it in
  front of every full-frame shot. The object must be in shot 1 and in at least half of them. QG0 refuses sheets, sticky
  notes, posters, cards and filming words in those shots; show a real page in a `pip` shot instead. Tell one story:
  problem, try, result, then the name of the idea. Use it when the owner asks, or for the comparison batch; the
  default changes only by the owner's ruling (D-2026-0115 set teaser@5).
- **First batch.** One teaser per course (17) plus the licence track.

Owner ruling D-2026-0083 (2026-11-17): **Urdu teasers only for now.** Plan, generate and upload
only the `ur` locale, so the first batch is 18 Shorts. A script's `en` locale is optional; keep it
if it is already written (it still passes QG0), but do not write new English narration until the
owner reopens English. D-2026-0104 (2026-11-28) reopened it for new work through content packs, which
are English first (studio-pack skill); the course and licence Shorts made with this skill stay Urdu.

The video-studio rule against automating subscription sites still binds video-studio; this
skill is the Feature 029 exception.

The ledger is `specs/studio/teasers/media-teasers.json`, one item per teaser × locale. Scripts are
`specs/studio/teasers/<id>.json` (`<id>` is the lower-case course code, or `licence`), with the
schema at `specs/studio/teaser-script.schema.json`. Drive every state change through
`node scripts/notebook-studio/teaser.mjs` (`T` below); never hand-edit the ledger.

States: `planned → scripted → script-approved → clips-generated → clips-qa → assembled → qa-pass → uploaded-private → qa3-pass → approved → public`.

## Hard rules

- **No credits before approval.** A script must pass QG0 (`T check <id>`) and carry the owner's
  approval (`gates.script`, `by: owner`) before any `gflow_generate_video` call. `T clip` refuses
  takes before `script-approved`.
- **Retakes and credit floor.** Each shot gets one take plus at most two retakes (`T clip`
  enforces this). The clip producer keeps a 100-credit floor (`veo_lite` is 10 a shot).
- **Private first, owner last.** Every upload goes in as private; the owner's spot-check decides
  public.
- **Upload limits.** The daily upload guard is shared with `studio-media` (95 a day). On
  `uploadLimitExceeded` (the channel cap), stop for the day.
- **No media in git.** Media lives in `~/studio-media/teasers/<id>/<locale>/`.
- **Host limits.** `assemble-teaser.mjs` and `media-qa.mjs` run through `scripts/heavy.sh`,
  serially. No subagent runs ffmpeg or a browser.
- **AI disclosure.** Every upload sets `contains_synthetic_media: true` and states AI generation
  in the description (`shortMeta`).
- **Imagery.** Classroom and school scenes only. No sacred figures, scripture or calligraphy in
  any shot (D-2026-0081 limits apply to all courses).
- **Records.** One PHR per acting prompt.

## Stages

1. **Script (Claude).** Read the course's `docs/semester-N/<code>/course-overview.mdx` (or
   `licence/index.mdx`), `catalog/courses.json` and the unit pages that hold the teaching itself.
   Write `specs/studio/teasers/<id>.json` with
   `"recipe": { "name": "teaser", "version": 5 }` (`specs/studio/recipes/teaser@5.json`; teaser@4 is `teaser@4.json`, teaser@3 with the value-first beats):
   - **Shots.** 5 to 7, with beats hook → value → value → ... (D-2026-0107, about 90% teaching
     and 10% brand, the rule the content packs follow; the range is the reviewer's direction of
     2026-12-02). Pick the depth the unit earns: each extra shot is one extra paid Veo clip
     (10 credits), and a thin unit does not get padded. Shot 1 poses the question the course answers;
     every later shot teaches one thing a teacher can use the next day: a rule, a distinction, a number,
     or a misconception. Never a syllabus inventory and never the site, the price or a subscription -
     no spoken line may name them, and QG0 fails one that does. Branding lives on the 3 s end card and
     in the small logo shoutout pills. Shot 1 and the last shot: the on-screen
     presenter speaks to the camera. The shots in between: action with a named camera move (push-in,
     crane, dolly, tracking, whip-pan...), voiced by an unseen woman narrator.
   - **Style.** A shared `visual_style` and a `narrator` description of the presenter and the voice.
   - **Narration.** UR ≤ 18 words per shot (the recipe's budget). UR uses the simple spoken
     register, with technical terms in English. Every fact must be on the source pages, so list the
     unit topic pages the value lines came from, not only the overview.
   - **Per locale.** Each locale also gets an `end_card` (headline, cta) and a `youtube_title`
     (≤ 90 chars; `#Shorts` is added). The `cta` is where the free course and the address are said.

   Run `T check <id>` until it passes. Then run `T plan <id> ur` (Urdu only, D-2026-0083) and
   `T advance <id>-<loc> scripted --json '{"script_sha256":"<sha256sum of the file>"}'`.
2. **Owner approval.** Show the owner the Urdu narration lines (a batch of scripts is fine), or
   let the crew list them; the owner may approve with `crew approve-script <key>`.
   When approved:
   `T advance <key> script-approved --json '{"gates":{"script":{"verdict":"approve","by":"owner","date":"<today>"}}}'`.
   If the script changes after approval, the sha256 no longer matches: re-plan and re-approve.
3. **Generate and pre-check.** `node scripts/media/teaser-clips.mjs <id>` makes every missing shot
   from the recipe's prompts (gflow `veo_lite`, one Flow project per teaser, lost-clip recovery),
   records each take with `T clip`, and prints QG1 and the QG2 transcript match with a 3-frame
   strip per take. `--shots 2,4` makes a retake of those shots. Exit 3, 4 or 5 is a MEDIA-HOLD
   (quota, no producer, held for the owner): stop and report it. With the PC off, the manual Flow
   route writes a copy-button prompt page instead (media-studio skill).
4. **Review each take.** Read every strip and transcript. Fail a take with a drawn camera interface
   or viewfinder marks, readable text, a map or flag, wrong dress or setting, or speech that misses
   the line. Record it with
   `T clipqa <key> <N> <take> --json '{"verdict":"pass|pass-with-notes|fail","by":"Claude QG2","notes":"…"}'`.
   A drawn overlay can sometimes be cropped away (an 82% crop as a new take) instead of a retake. Past the take limit
   a crop needs the owner's word: record it with `crop_of`, `credits: 0` and `allowed_by: "owner"`.
   When a take failed for lettering or drawn marks, repeat the same prompt once at most: LICENCE-D shots 1, 2 and 4
   came back with lettering or drawn marks on every take. After that, stop and propose a changed shot to the owner.
   Retake within the limit (two per shot); at the limit, block the item and ask the owner.
5. **Advance.** When every shot has a take: `T advance <key> clips-generated`; when every shot has
   a passing take: `T advance <key> clips-qa --json '{"gates":{"clips":{"verdict":"…","by":"Claude QG2","date":"…","notes":"…"}}}'`.
   The former off-screen-only narrator and the NotebookLM speech check are retired: recipe v2 has
   an on-screen presenter, and QG2 is whisper (`scripts/media/qg2.mjs`: Workers AI, local whisper as fallback).
6. **Assemble.**
   `scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs <id> <loc> <out.mp4> <chosen shot1..N>`
   (use `chosenTakes`, the latest passing take per shot, one path for each of the script's 5 to 7 shots;
   speed and the length band come from the script's recipe, `--speed` overrides; teaser@4 fails over 60 s
   and warns under 30 s). Each segment is rendered on its own and the parts are joined with the concat demuxer, so ffmpeg stays under 1 GB (one graph over every segment ran past 3.5 GB and was killed by the session memory cap). Pauses are found 8 dB under each shot's mean loudness (Veo Lite shots carry an ambience bed that a fixed -35 dB never cut). The assembler crops any letterbox bars
   Veo burned in (cropdetect), cuts pauses of 0.45 s or more and the dead head/tail of each shot,
   speeds the voice (1.4x for teaser@3 and @4), joins segments with hard cuts plus a whoosh, punches in alternate segments,
   pushes in slowly, ducks a generated beat under the voice and ends on a 3 s zooming end card
   (`PACE` in the script; the end-card length and the pill come from the recipe's `branding`). Urdu captions keep the spaces beside English terms through `bidiUr`
   (LTR isolates with NBSP padding); libass is not used (the static ffmpeg has no HarfBuzz). Then run
   `T advance <key> assembled --json '{"encoded_file":"…"}'`.
7. **QG1 encoded.** Run `media-qa.mjs <out.mp4> --kind short --stage encoded`: ≤ 60 s, vertical,
   −16 LUFS, peak ≤ −1 dBTP. Extract about nine frames across the cut and look at them: the caption is fully visible, Urdu reads RTL, and the end card shows the
   exact address. Then `T advance <key> qa-pass` with `gates.qa1`.
8. **Upload private.** Get the metadata with `T meta <key>`.
   - Run `node scripts/media/youtube.mjs upload-intent <key> --title "<title>"` first (media-studio
     "Governed door"): `go` means upload now, `done <id>` means it is already on YouTube (use that
     ID), `hold` means stop and hand off with the time. Then call `upload_video` (YouTube MCP)
     with its `upload_video` fields, and right after it run `node scripts/media/youtube.mjs upload-done <key> <youtube_id>`.
   - Call `update_video` with the teaser playlist "Course teasers (اردو)". The owner creates it;
     record its ID below.
   - Then run `T advance <key> uploaded-private --json '{"youtube_id":"…","uploaded_at":"<ISO>"}'`.
   - Confirm the video plays as a Short at `https://youtube.com/shorts/<id>`.
9. **QG3 + owner.** Check with `list_videos` (private, on the channel), then `T advance <key>
    qa3-pass`. Run `T sheet` and send the owner the must-watch list. On "approve", record
    `gates.owner` (`by: owner`) and advance to `approved`.
10. **Publish.** Run `node scripts/media/youtube.mjs publish <youtube_id> --teaser <key>` (never
    `update_video` for this): it checks the owner's `crew publish`, the stop switch and the pacing,
    and records the action; a `hold` means stop and hand off with the time (D-2026-0108). Then
    `T advance <key> public --json '{"published_at":"<ISO>"}'`. Give the owner the
    `pinned_comment` line from `T meta` to pin in YouTube Studio; the MCP has no comment tool. The
    owner can also set the Short's "Related video" there. Then refresh the view counts with
    `node scripts/notebook-studio/teaser-stats.mjs` and commit `specs/studio/teaser-stats.json`
    in the same PR: the home page's "Courses in 30 seconds" shows the two most watched and the two
    newest public teasers (`pickHomeTeasers` in `scripts/build-studio-index.mjs`).
    To compare recipes (teaser@5 against older ones) run `node scripts/notebook-studio/teaser-analytics.mjs`
    seven days after a batch is public: it reads YouTube Analytics for each Short's first week and
    prints views, engaged views, average viewed, subscribers per 1,000 views and retention at 10% and
    25%, per recipe. It writes only to `~/.cache/mega-book/teaser-analytics/` and refuses any path
    inside the repository, which is public: quote a short summary in a PHR, never the figures file.
11. **Cross-post (D-2026-0084).** Only after step 10. Render one variant per platform (the follow
    reminder and end card differ: TikTok and Instagram say "link in bio"):
    `scripts/heavy.sh node scripts/notebook-studio/assemble-teaser.mjs <id> ur <dir>/teaser.<platform>.mp4 <shots> --platform <platform>`,
    run QG1 on it, then `node scripts/notebook-studio/social-post.mjs post <platform> <key> <file> [--draft]`;
    it records the post in the ledger. Draft behaviour per platform is in the media-studio skill.

## Descriptions, thumbnails and the follow reminder (D-2026-0084)

- **Description (`T meta`).** Built from the script and the repository only:
  - the top: keyword line, the hook and first learn line, the course link and the subscribe link;
  - "More about the course", from `scripts/notebook-studio/describe.mjs`, shared with unit videos.
    It holds the course summary, the objectives, every unit with its live link, a fixed "why
    study" list, and the channel's other published videos in the same locale (never the teaser
    itself);
  - then search phrases, the AI disclosure and hashtags.
- **Urdu facts.** The Urdu overview is not translated, so an Urdu script carries `course_summary`
  and `objectives`, faithful renderings of the overview. QG0 checks that the objectives count
  matches the overview. They, like `keywords`, are metadata: editing them does not reopen the
  script approval. Never add a claim that is not on the course pages.
- **Byte limit.** YouTube allows 5,000 bytes, and Urdu letters take 2. `fitDescription` drops unit
  descriptions, then videos beyond 3, then unit links, until it fits.
- **Captions.** `T social <key> <platform>` gives the cross-post caption. Facebook and LinkedIn
  also carry the objectives.
- **Thumbnail.** `assemble-teaser.mjs` writes `teaser.<platform>.thumb.jpg` (1080×1920) through
  `thumbnail.mjs`:
  - the best frame across the raw shots (no captions, letterbox trimmed);
  - the title's question as a huge hook;
  - the course badge, the "مفت کورس" ribbon and a "ابھی دیکھیں" pill.
- **Thumbnail in the pipeline.** `assembled` requires `thumbnail_file`. `T meta` prints it as
  `update_video.thumbnail_path`; pass it after `upload_video`. Before QG1 passes, Read the JPEG and
  its phone-size check (`node scripts/notebook-studio/thumbnail.mjs preview <jpg>`): the hook must
  read at feed size. `T thumb <key> <file>` records a rebuilt thumbnail.
- **Editing a published description.** Never re-upload for text: run
  `node scripts/notebook-studio/yt-describe.mjs teaser <key>` (in place, same ID, 50 units).
  Unit videos link the teaser playlist rather than a teaser ID, so a replaced teaser never leaves
  a dead link.
- **Follow reminder.** Every render has one layer over the shots in the top safe band, never on the
  end card, and the recipe picks which (`branding.pill` in the recipe, `brandingOf`):
  - teaser@1-@3: the platform ask (`PLATFORM_CTA`, `ctaSvg`), a pill with a drawn bell (YouTube) or
    person-plus icon, shown three times. No platform logos.
  - teaser@4 (D-2026-0107): a smaller shoutout pill (`shoutoutPillSvg`) carrying the logo-kit mark and
    the address instead of an ask, because the spoken lines teach and the end card is the only call
    to action (about 90% value, 10% brand).

## Setup and budget

Cross-post credentials, the gflow route (davinci, with the Windows PC as fallback), its failure modes and the credit
budget are in the media-studio skill.

## Channel facts

- Channel `UC7cQfkGkdNABCiyjmV5ZaFQ` (see the studio-media skill for authentication). The OAuth
  app was moved from Testing to In production on 2026-11-17 (unverified), so the refresh token no
  longer expires after 7 days; sign-in shows an "unverified app" warning (Advanced, then continue).
- Teaser playlist: "Urdu Course teasers" `PLCJn7gAoYIJs` (verified 2026-11-17; `TEASER_PLAYLIST` in `teaser.mjs`).
