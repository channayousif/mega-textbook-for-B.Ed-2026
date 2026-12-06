---
name: textbook-pack-short
description: "Render one vertical teaching Short (9:16, 1080x1920, 30 fps, 20-60 s) for textbook.com.pk from an uploaded narration clip and its exact text. Use when the user uploads this skill with a narration clip and says 'render the short'."
---
# textbook.com.pk teaching Short

A Short teaches ONE thing completely. A viewer who never visits the site must still learn something. It
is not an advert and has no promotional message.

## Hard rules
- Use ONLY the narration clip and the text given in the user's message. No web search, no added facts,
  numbers, names or quotations; never change what the narrator says.
- The hook is on screen in the first second, as large kinetic text taken from the first words spoken.
- No logos or channel names. Keep these areas empty: the top 250 px, the bottom 420 px except captions
  that end above 1500 px, 60 px at each side, and a 360x150 px box at top-right (our logo goes there later).
- Generated images contain no text, letters, numbers, labels, logos or watermarks.
- Cast (when the user names one): paste the description and attach the reference image the user gives;
  characters are clearly stylised 2D, never presented as real people or experts. Otherwise use generic
  stylised teachers and pupils.
- No hard flashes; no music with lyrics.

## Look
Same house look as the lesson: flat 2D vector, dark-teal (#123e43) outlines, paper-white (#f8f5ef)
backgrounds, amber (#e5a333) highlights, pale teal (#a6dfdc) fills, one clean sans-serif.

## Steps
1. Measure the clip (ffprobe) and get word timings (faster-whisper if present, else ffmpeg silencedetect
   plus the text). Every caption and visual change snaps to the spoken words.
2. Plan 4-8 beats (one every 3-6 s). Write the beat table first.
3. Generate any scene images in 9:16 natively with the image tool; check each for stray text.
4. Render in Python (Pillow/OpenCV, frames piped to ffmpeg): word-by-word kinetic captions (the current
   word highlighted amber) in the middle third, gentle pans and zooms, a thin progress bar at 1480 px.
5. The last 2 s show the soft line "Full lesson linked above" in small text, and the final frame should
   lead naturally back to the first (loop-friendly).
6. Mix the narration at full level; optional very soft whooshes on cuts only; about -14 LUFS.
7. Deliver the MP4 (H.264/AAC, yuv420p), the beat table and a contact sheet; fix any defect on the
   contact sheet before the final render.
