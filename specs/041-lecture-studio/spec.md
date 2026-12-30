# Feature 041: Lecture Studio

**Status:** in progress. **Owner request:** 2026-12-25. **Track:** teaching licence.

## What
Professional lecture videos on the licence topics, presented by the owner. Claude writes a script with
directions; the owner records it; Claude edits the recording into a finished video. The admin page
`/app/admin/lecture-studio` is where the owner reads and approves the script, uses the teleprompter,
notes and approves the preview, and sees the series plan.

## Owner decisions
- Everyday Urdu with English terms. 6 to 8 minutes, one idea per video.
- Animated slides fill the screen. The presenter is only ever in a small circle, and is hidden behind full-screen
  pictures (2026-12-28; before, they also filled the screen, where a 720p recording looked soft).
- Pilot: C06, video 1, "Rule, procedure or routine?".
- Raw recordings go to a private Google Drive folder, never through the page.
- Script style and no reference to the guide (FR-10, FR-11), and recording at 720p (2026-12-25). Slides are still
  drawn at 1080p.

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
  face, body or voice, no synthetic copy, no words that were not said. At the owner's word a video may play up to 25%
  faster, voice and picture together, with the pitch kept (2026-12-28; C06-1 plays at 1.15).
- **FR-6** On screen: key words only (12 words at most), five items at most, no music under teaching.
- **FR-7** Two pause-and-answer moments of at least 5 seconds. Never the page's own practice questions.
- **FR-8** Uploads are private, or unlisted at the owner's word (2026-12-28, C06-1). Making a video public stays with the owner.
- **FR-9** The page works at 360 px and passes the WCAG 2.1 AA check, teleprompter included.
- **FR-10** A script never refers to "the guide" ("گائیڈ کہتی ہے"); it states the idea itself. The source of each
  line stays in the script file, and the video description credits it. The script check refuses such a line.
- **FR-11** Script style: one clear idea a section, said plainly first, then a real-life example, then the term. A
  friendly tone, two to four light moments a video, each carrying the point and never at anyone's expense. Every
  term is heard and seen in both Urdu and English; the check refuses one that is not.
- **FR-12** Edit engine: the last complete take of a line wins; a missing or broken line is asked for again, never
  guessed. Picture and voice stay within one frame of each other. A test video is marked and cannot reach the page.

- **FR-13** (owner's request, 2026-12-27) A line may be shown as a full-screen illustration instead of words. The presenter
  is hidden for that line only, at most about 20 seconds in a row and 35% of the talk. Each picture says what it adds
  to the words, carries no text of its own, and is approved with the script through its sha256. A picture may cover only the example in a line
  (`until`); the presenter then returns with the card.
- **FR-14** (owner's request, 2026-12-30) What goes out with a video is written before publish day in `youtube.json` and checked: comment, poll,
  share text, cards, end screen, subtitles, thumbnails, older descriptions to refresh. One recorded yes (`crew publish lecture-<key>-<lang>`) covers
  exactly those texts and files. The publish-hour run then sends each step once, paced, in the action ledger. A lecture joins the public
  licence-lecture playlist only when it is public.
- **FR-15** Steps without an API run in YouTube Studio on the davinci desktop, one at a time. The script presses only controls it knows by name, keeps
  a picture outside git, and hands the step to the owner when a control is missing or Google asks for a check.
- **FR-16** The last 20 seconds keep the right third and the lower edge free for YouTube's end screen.
- **FR-17** Lecture analytics at 2, 7 and 28 days, and the realtime view, are written outside git only.
- **FR-18** The comment check only reads. Replies are the owner's to post.
- **FR-19** A Short cut from a lecture is 20 to 40 seconds of whole script lines, and the owner watches it before it is uploaded.
- **FR-20** (owner, 2026-12-30, D-2026-0123) The lecture's one yes also covers its Facebook Page and LinkedIn posts, whose exact text is on the sheet. The
  publish-hour run posts this lecture only, with the usual gaps. Its Shorts, and every other video, keep their own cross-post yes.
- **FR-21** (owner, 2026-12-30, D-2026-0123) A public lecture is shared in the Facebook groups the owner chose. The script fills in one group at a time and
  stops; the owner presses Post. At most five groups a day, an hour apart, each group once, no wording twice on a day. The group list stays outside git.

## Research behind the format
Guo, Kim and Rubin (2014): median watching time peaks near 6 minutes; a visible, informal presenter
holds attention better than slides alone. Brame (2016) and Szpunar (2013): questions between short parts
help later test results. Meta-analysis of multimedia principles (ScienceDirect S1747938X25000673):
removing attractive but irrelevant detail helps most; full captions beside narrated visuals can hurt, so
subtitles are optional.
