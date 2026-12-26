# Video overview, debranded with the cast (v1, owner note 2026-12-08)
Options: --format explainer --style classic

For a remake of a Feature 029 video overview that the owner asked to redo ("Redo all videos
according to new instructions, debranding and character cast"): NotebookLM supplies the narration
only. The NotebookLM intro, outro and logo frames are trimmed with `scripts/media/pack/debrand.mjs`
after the cut points are confirmed, the trimmed narration is assembled with the four-character cast
(Noor the mentor, Sami the trainee, Lena the sceptic, Zara the pupil, from `specs/studio/characters/`)
by Gemini Task on Neon with the pack-lesson skill, and `scripts/media/pack/frame.mjs` lays our own
logo bug and closer on the result. The NotebookLM corner mark stays (owner ruling 2026-11-28).

The narration focus is the v1 `video.md` focus, kept exactly:

```focus
Explain this topic to B.Ed student teachers in Pakistan, starting from the classroom situation in the source and returning to it at the end. Keep every example in a Pakistani school. Use only the source; do not add studies, statistics or names it does not contain. Do not answer the self-check or summative questions.
```

The owner's note is answered by the assembly and framing, not by the NotebookLM text: the narration
stays a plain explainer, and every branded frame and every cast scene is produced afterwards.
