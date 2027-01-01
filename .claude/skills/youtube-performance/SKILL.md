---
name: youtube-performance
description: >-
  Make textbook.com.pk videos that people choose to watch and finish, at the lowest cost in takes. Use before
  choosing a topic, writing a script, title, hook or thumbnail for any Short, lesson or lecture, and when asked
  "why are views low", "improve retention", "which video next" or "review the channel". Holds the evidence from
  our own Shorts, the packaging and hook rules, and the review loop that decides the next change.
---

# YouTube performance

Read this first, then the skill that makes the video (`studio-teaser`, `studio-pack`, `studio-lecture`). It adds
no gate: the owner still approves scripts and publishing, and pacing and media hours do not change.

## What our own Shorts show (24 public, view counts fetched 2026-12-13)

| Group | Shorts | Mean views | Failed takes |
|---|---|---|---|
| teaser@1 to @3: a question about the whole course | 19 | 19 | 15 of 110 |
| teaser@4: one idea taught | 5 | 68 | 5 of 37 |

- The top two (EFMP-409, 151 views; EFPC-411, 112) carry most of the teaser@4 mean. Both tell one small story in one
  place around one everyday object: a dripping tap, a red notebook. EFMP-409 needed no retake.
- Shots whose text names sheets, sticky notes, posters or cards failed 14 of 32 takes; all other shots 20 of 139.
- This is a handful of videos with few views. Treat it as the best current guess and keep testing it.

Refresh these numbers from `specs/studio/teaser-stats.json` and the teaser ledger when you review the channel.

## 1. Choose the video
Start from a moment a teacher recognises, not from a unit title. Go on only when all four have an answer:
1. **Moment:** what happened in the classroom, in one plain sentence? ("You said: very good! Was that feedback?")
2. **Object:** which ordinary thing can carry the whole story?
3. **Payoff:** what can the viewer do tomorrow that they could not do before?
4. **Search:** which words would a teacher type? Check them against Search Console (`textbook-seo`) and YouTube's own
   search suggestions. Never quote a search volume you have not looked up.

## 2. Package before you script
- Write three titles first. The moment or the question comes first and the course code last. If no title makes you
  curious, change the topic, not the wording.
- Title, thumbnail and first sentence make one promise, and the video keeps it. YouTube's own advice is accurate, short
  titles with the main words early (support.google.com/youtube/answer/12340300).
- Thumbnail: the object, one face, at most four words, readable at phone size.
- Long videos: prepare two or three title and thumbnail pairs for "Test & Compare" in YouTube Studio (the owner runs it).

## 3. Hold the viewer
- **Shorts:** the object moves in frame 1 and the problem is said in the first sentence. Change the picture by second
  5: our best Short lost viewers fastest in seconds 5 to 10 (D-2026-0113).
- **Lessons and lectures:** the problem and the promise within 30 seconds, before any greeting or logo.
- Tell it in order: problem, try, result, name of the idea. The term comes after the viewer has seen the thing.
- Every 20 to 40 seconds something changes that carries meaning: a picture, a question, a result. A change with no
  meaning is decoration; cut it.
- End on the result, not on a goodbye.

## 4. Spend fewer takes
- One place, one object, one cast for the whole video. Say the place in the same words in every shot.
- The model sees one prompt at a time: a person described in shot 1 is a stranger in shot 2. Give the same look in every
  shot (`scene.cast`). LICENCE-A shot 2 came back bareheaded because it said only "the teacher" (2026-12-27).
- Make two shots first, one with the presenter and one without. Check dress, count and lips on every frame, then make the rest.
- Give each shot an exact count and an end frame. Give distances, heights and times in numbers, never "slowly".
- Real pages, tables and forms are screenshots or Remotion graphics. Never ask a video or image model for them.
- When a take fails for lettering or drawn marks, do not repeat the same prompt more than once. Move the information to
  a circle shot, or take the prop out and ask for approval again.

## 5. Review and change one thing
Seven days after a batch is public run `node scripts/notebook-studio/teaser-stats.mjs` and
`node scripts/notebook-studio/teaser-analytics.mjs`; look again at 28 days. "Shown in feed" and "viewed vs swiped away"
are read by the owner in YouTube Studio. Compare a video with our own earlier ones of the same kind.

| What is weak | Likely cause | Change next |
|---|---|---|
| Rarely shown in the feed | topic too narrow or unclear, too little history | a more common moment; plainer title |
| Shown, but swiped away | frame 1 or the first sentence | new hook, same story |
| Drop at seconds 5 to 10 | the hook does not lead anywhere | bring the first result forward |
| Watched, but no follows | no reason to return | make the next part of the same story |
| Long video, few clicks | title and thumbnail | Test & Compare; leave the video alone |

- Change one thing per batch and write down what you expect before publishing. Under about 100 views a video, call the
  result a direction, not a finding.
- Private analytics never enter git (this repository is public): put a one-line summary in the PHR.
- When a rule here is disproved, edit this file in the same PR as the evidence.
