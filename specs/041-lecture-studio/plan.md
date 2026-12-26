# Plan: Lecture Studio

| Part | Where |
|---|---|
| Script, one per video | `specs/studio/lectures/<key>/script.json`, key `c06-1` = topic C06, video 1 |
| Script checks, shooting script | `scripts/media/lecture/script.mjs` |
| Page to git and back | `scripts/media/lecture/sync.mjs` |
| Page | `src/pages/app/admin/lecture-studio.tsx`, `src/lib/lectureStudio.ts`, `src/components/Teleprompter/` |
| Tables, functions, preview bucket | `supabase/migrations/0065_lecture_studio.sql` |
| Edit engine | `scripts/media/lecture/edit.mjs`, with `align.mjs`, `props.mjs` and `sound.mjs` (pure) |
| Cut list, one per video | `specs/studio/lectures/<key>/edit.json` |
| Video layout | `video-studio/remotion/src/lecture/`, composition `Lecture`, 1920x1080 |
| Recordings and renders | `~/studio-media/lectures/<key>/`, never in git |

**Source of truth.** Git holds the script. The table holds a copy for the page, plus what only the owner
writes: takes, notes, decisions, order and hold. The sync never overwrites those.

**Stages** are worked out from the row and the decisions (`whereIs`), not stored, so they cannot drift:
script, recording, check, edit, preview, final, upload, published.

**Decisions** are taken in the studio, beside the thing being judged, through `decide_lecture`. The
Decisions page only lists what waits and links here. They do not go through the crew's `owner_queue`,
because no crew worker makes these videos.

**Build order.** 1: script tools, layout and page (this PR). 2: edit engine (ingest, align, cut, audio,
render). 3: publish path (metadata, private upload, topic page embed).

**Tools.** Remotion for layout and effects; Whisper timing through `scripts/media/pack/captions.mjs`;
pauses are found from the sound's own level; noise removal is chosen by ear on a real test; renders
over a minute run on Kaggle, and the recording is deleted there afterwards.
No paid plan. Sounds under the Mixkit licence stay out of git.
