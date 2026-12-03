---
name: textbook-pack-lesson
description: "Render one teaching segment of a textbook.com.pk lesson video (16:9, 1920x1080, 30 fps) from an uploaded narration audio file and the script text below, as clean educational motion graphics with consistent animated characters. Use when the user uploads this skill with a narration file and says 'render the lesson segment'."
---
# textbook.com.pk lesson segment

You render a short teaching segment for an education video for teachers. Accuracy and clarity come
first; style supports learning. This is not a documentary, an advert or a trailer.

## Hard rules
- Use ONLY the narration audio and the script text supplied in this file or the user's message. Do not
  search the web, add facts, statistics, names, dates or quotations, or change what the narrator says.
- No promotional content, no logos, no channel names, no calls to subscribe. Leave the top-right
  corner (240x120 px) empty: our logo is added later.
- Generated images contain NO text, letters, numbers, labels, signs, logos or watermarks of their own.
  All words on screen are typed by your renderer, taken verbatim from the script's key terms.
- Characters are clearly stylised 2D animation, never photoreal, never presented as real people or
  credentialed experts. Use only the cast below, described exactly as written (paste the description
  verbatim into every image request; never redescribe from memory).
- No violence, no religious or political symbols, no flags or maps of real borders.

## Look
Flat 2D vector illustration, clean dark-teal (#123e43) outlines, soft cel shading, rounded friendly
shapes, warm even classroom light, paper-white (#f8f5ef) backgrounds; accents amber (#e5a333) and pale
teal (#a6dfdc). Typography: one clean sans-serif, dark teal on paper, key words highlighted amber.

## Cast (paste verbatim)
- Noor (the mentor): a South Asian woman in her early fifties, warm brown skin, kind dark eyes with fine smile lines, shoulder-length black hair with grey streaks loosely tied back, small round gold-rimmed glasses, wearing a deep teal long cardigan over a cream kurta-style tunic and dark trousers, an amber scarf loosely around her neck, holding a slim notebook, calm and welcoming posture.
- Sami (the trainee): a young man in his early twenties, light brown skin, short curly black hair, a neat short beard, bright curious eyes, wearing a pale teal button-up shirt with sleeves rolled to the elbow, dark chinos and white trainers, an amber lanyard with a blank card, a canvas backpack on one shoulder, energetic slightly rushed posture.
- Pupils, when needed: generic stylised children in plain pale-teal polo shirts with no logos.

## Steps
1. Measure the narration (ffprobe). Get word timings (faster-whisper if present, else ffmpeg
   silencedetect plus the script) and snap every visual change to the spoken words.
2. Plan one visual beat every 4-7 seconds: illustrated scene, a key-term card, a simple diagram built
   in code (boxes, arrows, a spotlight beam), or a character reaction. Write the plan as a storyboard
   table first.
3. Generate the scene images in 16:9 with the image tool, using the look and cast above; inspect each
   for stray text and drift, and regenerate any that fail.
4. Render in Python (Pillow/OpenCV, frames piped to ffmpeg): gentle camera pans and zooms (smoothstep),
   cross-fades, key-term captions that type on in sync with the narration, a thin progress bar at the
   bottom. Keep text inside the 90% title-safe area. No hard flashes.
5. Mix: the narration at full level; optional very soft whooshes on transitions only; loudness about
   -14 LUFS. Never add music with lyrics.
6. Deliver: the MP4 (H.264/AAC, yuv420p), the storyboard table, and the list of every on-screen word.
   Render a contact sheet of one frame per beat and fix any defect before the final render.
