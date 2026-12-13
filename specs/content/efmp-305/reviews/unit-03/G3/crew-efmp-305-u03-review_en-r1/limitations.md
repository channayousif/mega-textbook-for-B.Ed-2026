# Limitations - EFMP-305 Unit 3 G3 review

1. **No dispatcher-prepared frozen handoff.** The reviewer prepared its own clean-tree manifest with
   `scripts/review-evidence.mjs prepare EFMP-305 3 G3` (107 bound inputs) and verified it against a
   fresh `inputManifest()` computation. Preparer and reviewer are the same session, which is the
   crew job's normal shape; independence rests on the reviewer not having authored or translated the
   reviewed bytes.
2. **Author identity.** Recorded as the authoring commit `e7597d297` (PHR
   `history/prompts/efmp-305/0137-efmp305-unit3-and-stale-worktree.misc.prompt.md`, model
   `claude-opus-5`). Repair `9fc813113` (agy) and figure placement `2ae068146` / `2c71b262f` also
   touched the unit. The exact author model build is not exposed beyond the PHR.
3. **Rendered input.** The production build at `https://textbook.com.pk`, deployed SHA
   `029228026eff3f492d4f12032ec6a2fa2aa0dc6b`. `git diff [--quiet] <deployed-sha> HEAD --` over the
   unit English directory and `static/img/figures/efmp-305/unit-03/` exits 0, so the live build is
   the reviewed input. Render artifacts are under
   `specs/content/efmp-305/reviews/unit-03/renders-20261213T094409Z/`.
4. **render-inspect.** Exited 0 with 0 defects on this run (no lazy-load false positive). The raw
   `render-inspect.json` and log are cited as `render-review`.
5. **Urdu scope.** The Urdu mirror and the `.ur.svg` variants are G5 scope and were not evaluated
   against the G3 English rubric.
6. **No new external retrieval.** Source checks are against the bound excerpts in the bundle; claims
   not in a bound passage are recorded as advisory rather than refuted.
7. **Advisory only.** This report does not certify the unit, sign anything, append a tracker row,
   change `translation_status`, alter the registry, merge, or publish.
