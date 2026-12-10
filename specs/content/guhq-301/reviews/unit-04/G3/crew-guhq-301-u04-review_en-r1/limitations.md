# Limitations - GUHQ-301 Unit 4, G3 cycle 2

- The work ran over more than one session. An earlier attempt of this job collected the command
  logs, source checks and renders (from 11:05 UTC on 2026-12-10), then stopped without a verdict.
  This session rechecked the manifest (identical), read all pages and evidence, and wrote the
  verdict.
- The reviewed pages equal the live site: deployed commit and reviewed commit are both
  17ee1f96633172438945385b2d5db5de43687896.
- Print was checked by print emulation at 794px, not from a PDF (`--no-pdf`).
- At 360px the full-page screenshots leave some figures blank because they load on scroll. The
  scroll diagnostic confirms that they load.
- Alt text and reading order were checked in the page, not with a screen reader.
- This agent cannot give the religious check the tracker asks for.
- The Urdu mirror was not reviewed (G5). It was made from the English, so expect the same errors.
- The marked quiz answers on the live site were not tested; that needs a sign-in.
