---
name: studio-lecture
description: >-
  Lecture Studio (Feature 041): make a professional licence-track lecture video presented by the owner,
  from script to finished video. Covers writing the Urdu script with directions, the admin page and
  teleprompter, checking and editing the recording, the preview rounds and the private upload. Use when
  asked to "write a lecture script", "edit my recording", "make the lecture video", or "check the
  Lecture Studio".
---

# Studio lecture

Read `specs/041-lecture-studio/spec.md` once; its FR-1 to FR-19 are the rules. Shared media rules are in
`media-studio`; topic, title and hook rules are in `youtube-performance`. For generated lessons without a presenter use `studio-pack` instead.

## Steps
1. **Script.** Write `specs/studio/lectures/<key>/script.json` from the live topic page only. Copy the shape
   of `c06-1`. Everyday Urdu, "آپ", sentences that can be said in one breath, no verb that fixes the
   speaker's gender. Follow "Script style" below. Then `node scripts/media/lecture/script.mjs check <key>` until it says OK.
2. **Show it.** `node scripts/media/lecture/sync.mjs push <key>`. The owner reads it at
   `/app/admin/lecture-studio#<key>`.
3. **Read the answer.** `sync.mjs pull <key>` prints open notes and decisions, and writes
   `script.approval.json` when this exact version is approved. Fix each note, push again, and close it
   with `sync.mjs reply <note-id> "<what was done>"`. Never write the approval file by hand.
4. **Record.** The owner's part, with the teleprompter. `takes` in the pull output marks lines to repeat.
5. **Edit.** Bring the files to the host, then `node scripts/media/lecture/edit.mjs status <key>` always names
   the next command: `ingest`, `align`, `cut`, `render`. After `align`, run `sync.mjs checks <key>` so the page
   shows what to record again, and listen to every line it lists under "check these by ear". To correct a cut,
   edit its `parts` in `edit.json` and set `"locked": true`. Put `scripts/heavy.sh` before `cut` and `render`.
   A render over a minute runs on Kaggle; on `KAGGLE-WAIT`, run the same command again. `--sample` is for tests
   on an unapproved script. Before changing the Remotion code, read the guide for the job in
   `references/remotion-guides.md`. Keep every raw file until the owner says to delete it.
6. **Preview.** `sync.mjs preview <key> <out/preview.mp4> --round <n>`. It is a small copy of `out/master.mp4`, so
   approving it approves that exact video; do not render again. Then
   pull the notes, which carry the second they belong to. Two rounds are planned.
7. **Final.** After approval, `sync.mjs clear <key>` removes the preview file. Upload private, or unlisted when the owner says so,
   never public. Keep title, description and chapters in `youtube.json` beside the script, and upload through the governed door in
   `media-studio` with the key `lecture-<key>-ur`.
8. **After the upload.** Follow "Publish day" below.

## Publish day
1. Fill the post-publish fields of `youtube.json` (`scripts/media/lecture/youtube-package.mjs` lists them; copy C06-1). The comment asks a
   question of a pause section in the script's own words. The poll asks the other one. Quote no number that is not in the script.
   `group_texts` are five different one-line questions for the owner's Facebook groups, in the owner's voice ("میری اس ویڈیو میں"), with the video link.
2. Read `out/captions.ur.srt` against the script **and** the cut list, write down words the voice left out, then record its sha256.
3. `scripts/heavy.sh node scripts/notebook-studio/thumbnail.mjs lecture <key>` makes the thumbnail versions: at most four words, `panel` narrow
   enough to keep off every face. Look at each, and at its phone-size preview.
4. `node scripts/media/lecture/after-publish.mjs check <key>` prints everything. Show it to the owner; their yes is `crew publish lecture-<key>-ur`
   and covers exactly these texts and files. Any change needs a new yes. Never record it yourself.
5. `after-publish.mjs run <key>`: public, playlist, subtitles, comment, older descriptions, then the Facebook Page and LinkedIn posts under the same
   yes (a platform that must wait goes out from the crew tick), and the WhatsApp text. Exit 4 is a pacing
   hold: run it again later. What YouTube already has is recorded, not sent twice (the uploader MCP may have added the subtitles already).
6. The Studio steps it prints, one at a time: `studio.mjs pin|poll|end-screen|cards|compare <key>`. Exit 5 is a handoff: give the owner the message
   and the picture, and run `studio.mjs done <step> <key>` once they have finished it. Look at every picture it saves.
7. Facebook groups, after the Studio steps: `node scripts/social/fb-groups.mjs next <key>` opens the next chosen group on the davinci desktop with the text
   filled in, and stops. **The owner presses Post**; never send it, by script or by hand. Show them the picture, wait for their word, then `done <key>`,
   or `pass <key> <why>`. Five groups a day, an hour apart, each group once a video. Exit 5 is a handoff; after a Facebook warning nothing goes on until the
   owner says so (`resume`). It fills in nothing unless Facebook is switched to the profile set with `as <name>`; the owner switches it. New groups: `read`, `list`, then `use` and `skip` with the owner's choice. Group names stay out of git.
8. If the owner made the video public by hand, set `published_at` in `youtube.json` and run step 5 all the same.
9. After 1 to 2 hours `studio.mjs realtime <key>`; at 2, 7 and 28 days `analytics.mjs <key>` (YouTube's numbers run two to three days
   behind). Now and then `node scripts/media/comments.mjs`, which only reads; the owner posts the replies.
10. `shorts.mjs propose <key>`, then correct the choice by hand: a Short must open on a hook and end on its result. `shorts.mjs cut` makes the draft
   the owner watches. There is no `crew publish` for lecture Shorts yet.

The last 20 seconds of every new lecture keep the right side and lower edge free for the end screen, so write the recap and the task to fall there.

## Script style (owner, 2026-12-25)
- Never mention the guide ("گائیڈ کہتی ہے"). Say the idea; keep its source in `source`.
- One idea a section: the plain sentence, then an example from a Pakistani home, street or classroom (`source`:
  `illustration`), then the term.
- Friendly, as to one colleague. Two to four light moments a video, each carrying the point ("if announcing made a
  routine, every home would have its shoes in place"). Never at the expense of pupils, teachers, a gender, a region
  or a belief; none inside a definition or an exam tip.
- Terms in both languages: list them under `terms`, say "قاعدہ، یعنی rule" at first use and in the recap, and put
  the English on screen with `en`, or `items_en` for lists.
- One drawing a line. A new effect type needs its drawing in `Shows.tsx`; a test checks this.

## Full-screen pictures
Use a picture where the viewer should see a situation: the hook, a real-life example, an action in order. Keep
definitions, comparisons, questions and exam tips as they are.
1. In the script give the line `{"type": "picture", "picture": "signal.png", "move": "in", "text": "قاعدہ", "en": "rule"}`.
   `move` is `in`, `out`, `left` or `right`. To show only the example and then come back, add `"until": "یہ قاعدہ ہے"` (words
   said once in the line) and put the card as a second drawing: the picture ends on those words. Up to three `items` come in on the words that name them;
   `"place": "left"` moves them off a head that stands on the right.
2. List it under the script's `pictures`: `"signal.png": { "point", "brief", "alt", "sha256" }`. `point` says what the
   viewer understands from it that the words alone do not give. If you cannot write it, do not draw the picture.
3. Write the brief like a shot: place, who and how many, where each thing stands, the one action, the light. No text in
   the image; Remotion writes every word. Keep the top fifth and the lower right corner calm for the labels. Use the
   same people, room and car in all pictures of a video: pass the first approved image to the next with `--ref`.
4. `node scripts/generate-illustration.mjs --lecture <key> --picture signal.png` (media hours). Look at it, record the
   hash it prints, then run the check (`check <key> --draft` while images are still missing). The hash ties the image to the script approval, and `render` refuses another file.
   The admin page shows only the picture's name, so send the owner the images with the script. Count the people, and look for
   lettering, forehead marks and hands. For a small mark, retouch those pixels and keep the first image in `pictures/originals/`.
5. The presenter is hidden while a picture is up. The check allows about 20 s in a row and 35% of the talk. Rewrite
   that line's `do`, because gestures are not seen. Add pictures before recording: each change reopens the approval.

## Layout
The presenter is always in a small circle at the lower left, never enlarged, and is hidden behind full-screen pictures (owner,
2026-12-28). If they were not in the middle of the frame, set `"stand"` in `edit.json` (0 left, 1 right). A dark face against a
bright wall takes `"gamma": 1.35` under `picture`. Pace is corrected by shortening pauses first; `"speed": 1.15`
speeds the video up with the pitch kept, only when the owner asks (FR-5).
After `cut`, transcribe `voice.wav` again and compare it with the script: it shows lost words and restarts left inside a line.
Render a short sample first, and read every still before showing it.

## Corrections carried from C06-1 to the next video (owner accepted C06-1 as a beginning, 2026-12-28)
- Read the recording checklist (page and shooting sheet) with the owner before they record; it now holds these lessons.
- After `align`, compare every line with the script the same day and ask at once for lines with a missing word, so they can
  be said again in the same light. In C06-1 line 29 lacks "یا design", line 9 lacks "خود سے" and line 30 has an extra word.
- Write shorter sentences where the recording showed pauses inside a line. Aim for 130 words a minute as spoken, so that
  no speed-up is needed.
- Look at the YouTube response before writing the next script, and change one thing at a time (`youtube-performance`, section 5).
