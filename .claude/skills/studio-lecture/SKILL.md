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

Read `specs/041-lecture-studio/spec.md` once; its FR-1 to FR-9 are the rules. Shared media rules are in
`media-studio`. For generated lessons without a presenter use `studio-pack` instead.

## Steps
1. **Script.** Write `specs/studio/lectures/<key>/script.json` from the live topic page only. Copy the shape
   of `c06-1`. Everyday Urdu, "آپ", sentences that can be said in one breath, no verb that fixes the
   speaker's gender. Then `node scripts/media/lecture/script.mjs check <key>` until it says OK.
2. **Show it.** `node scripts/media/lecture/sync.mjs push <key>`. The owner reads it at
   `/app/admin/lecture-studio#<key>`.
3. **Read the answer.** `sync.mjs pull <key>` prints open notes and decisions, and writes
   `script.approval.json` when this exact version is approved. Fix each note, push again, and close it
   with `sync.mjs reply <note-id> "<what was done>"`. Never write the approval file by hand.
4. **Record.** The owner's part, with the teleprompter. `takes` in the pull output marks lines to repeat.
5. **Edit.** Not built yet (T007). Before writing Remotion code, read the guide for the job in
   `references/remotion-guides.md`. Keep every raw file until the owner says to delete it.
6. **Preview.** A copy of about 480p and under 80 MB: `sync.mjs preview <key> <file> --round <n>`. Then
   pull the notes, which carry the second they belong to. Two rounds are planned.
7. **Final.** After approval, `sync.mjs clear <key>` removes the preview file. Upload private only.

## Layout
The presenter stands in the left third of the frame, so full-screen graphics go on the right. In the
corner the crop is centred on them. Render a short sample first, and read every still before showing it.
