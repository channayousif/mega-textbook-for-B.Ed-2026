# GUHQ-400 Unit 3 G5: render inspection

- Input: production build at deployed SHA `d98bb4e65d72a09d7378c7fef7841cbec5bb7ab9`. `git diff --quiet d98bb4e65d72a09d7378c7fef7841cbec5bb7ab9 5168b269a8bf303945981d0f346767bbd498943c` over the unit's English, Urdu and figure directories exits 0.
- The 13 WebP/Urdu light figures and 8 Urdu dark figures served live are byte-identical to the repository (`logs/live-asset-digests.log`), so no stale image was judged.
- Views: desktop 1280x900, narrow 360x780, A4 print emulation at 794px. `--no-pdf` was used as the job required, so print was checked by measurement only and there is no print image.
- Inspected by eye: all six pages in the desktop and narrow views, and full-size crops of figures 1, 2, 3, 5, 6, 7, 8 and 10. The narrow pages were read as reduced contact sheets, with a full-size look where something seemed wrong. Figure 4 and the topic illustrations were seen only at page size.

## Result

- Good: Nastaliq shaping, heading line height, table column order, no page overflow at 360px, no clipped element in print, all images served with alt text, answers not shown publicly.
- `render-inspect.mjs` exits 1 with 14 "overlaps the wordmark" defects (figures 2-8, both themes). These are false positives: line 382 assumes the wordmark is on the right, but these mirrored figures have it at x=12 and the flagged notes start at x=477 or more. The crops show no overlap. `measure-figure-text.mjs` exits 0 with default and CI fonts.
- Real defects the tools did not report: R1 (text leaves its cell), R2 (mixed-direction labels in the wrong order), R3 (note printed over a box), R4 (number badge hides the first word of every question), R6 (chip label rises out of its pill).
- In the narrow screenshots of Topics 3.1-3.4, some lazy-loaded figures were not painted. Their measured width is correct and they load on desktop, so this is a screenshot limit, not a finding.
