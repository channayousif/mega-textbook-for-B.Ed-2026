# Feature 041: Lecture Studio

**Status:** in progress. **Owner request:** 2026-12-25. **Track:** teaching licence.

## What
Professional lecture videos on the licence topics, presented by the owner. Claude writes a script with
directions; the owner records it; Claude edits the recording into a finished video. The admin page
`/app/admin/lecture-studio` is where the owner reads and approves the script, uses the teleprompter,
notes and approves the preview, and sees the series plan.

## Owner decisions
- Everyday Urdu with English terms. 6 to 8 minutes, one idea per video.
- Animated slides fill the screen; the presenter is in a corner on a white background and fills the
  screen for the hook, the questions and the close.
- Pilot: C06, video 1, "Rule, procedure or routine?".
- Raw recordings go to a private Google Drive folder, never through the page.

## Requirements
- **FR-1** Every script line names its source heading on the topic page, or is marked `illustration`.
  An illustration is never presented as a finding.
- **FR-2** The script and the preview each need the owner's approval, tied to the sha256 of that version.
  A changed file needs a new decision.
- **FR-3** Only admins can read the studio tables; every write from the page is a checked function
  (migration 0065). `published` cannot be set from the page.
- **FR-4** Recordings, previews and finals never enter git. The bucket holds only the small preview, and
  the file is deleted after approval.
- **FR-5** The recording is only cut, framed, and corrected for light, colour and sound. No change to
  face, body or voice, no synthetic copy, no words that were not said.
- **FR-6** On screen: key words only (12 words at most), five items at most, no music under teaching.
- **FR-7** Two pause-and-answer moments of at least 5 seconds. Never the page's own practice questions.
- **FR-8** Uploads are private. Making a video public stays with the owner.
- **FR-9** The page works at 360 px and passes the WCAG 2.1 AA check, teleprompter included.

## Research behind the format
Guo, Kim and Rubin (2014): median watching time peaks near 6 minutes; a visible, informal presenter
holds attention better than slides alone. Brame (2016) and Szpunar (2013): questions between short parts
help later test results. Meta-analysis of multimedia principles (ScienceDirect S1747938X25000673):
removing attractive but irrelevant detail helps most; full captions beside narrated visuals can hurt, so
subtitles are optional.
