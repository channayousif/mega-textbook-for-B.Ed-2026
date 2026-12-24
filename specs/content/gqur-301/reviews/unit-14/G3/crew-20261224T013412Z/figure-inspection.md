# Figure and page inspection - GQUR-301 Unit 14 G3, cycle 2

Rendered input: https://textbook.com.pk at deployed SHA 8d934c86e32a8e05a28768ec93f36eeebc1fea87,
which is also the reviewed HEAD. All 11 English figure assets are served byte-identical to the
repository (`served-assets.log`), so no stale cache is involved. `render-review.log`: 0 defects.

| Figure | Observed | Result |
|---|---|---|
| fig-U14-5 (index banner) | Eight ribbons held end to end along the row. Only the green ribbon, third from the left, passes the pole. The other six in the group lie wholly to its left or right, as does the young man's. The tutor points along the row at the pole, not at his ribbon | **Fails**: shows 1 of 8 intervals capturing the true value; the alt text says seven of eight |
| fig-U14-6 | Officer, open cabinet, blank card, seven open files among closed ones; marks on pages are not readable text | Matches the lesson; "about fifteen files spread open" overstates the open ones |
| fig-U14-7 | Dot and horizontal shaded band on the whiteboard; hands held one above the other | Acceptable; the hands show height, not the width of the band |
| fig-U14-1 | Scale correct, dot at 34.2. The unknown mean is drawn at 32 and the panel says "The question mark near 32 on the line is the population mean" | Advisory: gives the unknown a position |
| fig-U14-2 | 513/15 = 34.2, 9/15 = 0.60 | Correct |
| fig-U14-3 | Five steps and worked numbers match the prose | Correct arithmetic |
| fig-U14-4 | Endpoints convert at 47.14 px per pupil; officer 32.28 to 36.12; nine of ten cross 33.5, sample 5 starts at 33.79; subtitle wraps on two lines | Correct geometry; the earlier clipping is fixed |

Light and dark variants of figures 1-4 were viewed (`svg-sheet.light.png`, `svg-sheet.dark.png`).
Those sheets were rasterised locally with sharp after inlining each file's own CSS custom
properties, which librsvg does not support; colours and geometry are unchanged. The macron in the
SVG "x-bar" labels is a spacing character and sits to the right of the x, unlike the prose.

Pages: desktop captures of all four pages were viewed in full. In the 360px captures the text,
tables and assessment were viewed; figures 2, 4, 6 and 7 had not painted (lazy loading in the
full-page capture), so their narrow view rests on the logged layout measurements only. A4 print
rests on the print-emulation measurements (no clipping); no PDF was produced, as the job required
`--no-pdf`. Keyboard operation was not tested.

Page order: on the live site Unit 13's assessment links next to Unit 15, and Unit 14's assessment
links next to Unit 16. Unit 14 has no `_category_.json`; Units 13 and 15 have one with a position.

Outside this unit's scope: in every capture the second "Was this page helpful?" button is a red
shape with no visible label. It is a site component, not unit content, and was not investigated.
