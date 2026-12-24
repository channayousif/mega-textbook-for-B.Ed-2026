# /// script
# dependencies = ["fonttools[woff]", "uharfbuzz"]
# ///
"""Build the two tiny Urdu "mark" fonts that English pages use for a few fixed words (#995).

English pages show only the language switch and the tagline in Urdu, yet each pulled in a whole
Urdu font (92 KB and 156 KB). This keeps just the glyphs those words shape to.

    uv run scripts/fonts/subset-marks.py

Add a word here, and rerun, before setting new Urdu text in a "mark" font.
"""
import io
from pathlib import Path

import uharfbuzz as hb
from fontTools import subset
from fontTools.ttLib import TTFont

FONTS = Path(__file__).resolve().parents[2] / "static" / "fonts"
JOBS = [
    ("NotoNastaliqUrdu-Regular.woff2", "NotoNastaliqUrdu-mark.woff2", ["علم سے عمل تک", "اردو"]),
    ("NotoNaskhArabic-arabic-variable.woff2", "NotoNaskhArabic-mark.woff2", ["اردو"]),
]


def shape(data, order, text, seen=None):
    """Glyphs and positions for text; `seen` also collects every glyph used on the way there."""
    buf = hb.Buffer()
    buf.add_str(text)
    buf.guess_segment_properties()
    if seen is not None:
        def trace(_message):
            seen.update(order[i.codepoint] for i in buf.glyph_infos if i.codepoint < len(order))
            return True
        buf.set_message_func(trace)
    hb.shape(hb.Font(hb.Face(data)), buf)
    return [(order[i.codepoint], p.x_advance, p.x_offset, p.y_offset)
            for i, p in zip(buf.glyph_infos, buf.glyph_positions)]


def sfnt(path):
    font = TTFont(path)
    font.flavor = None
    out = io.BytesIO()
    font.save(out)
    return out.getvalue(), font.getGlyphOrder()


for source, target, phrases in JOBS:
    data, order = sfnt(FONTS / source)
    # The browser takes the space from another font, so each word is also shaped on its own.
    runs = sorted({r for p in phrases for r in [p, *p.split()]})
    seen = set()  # Nastaliq substitutes in steps, so the in-between glyphs must stay too.
    want = {r: shape(data, order, r, seen) for r in runs}
    # Joining forms are named base.variant; keep every variant of a letter in use.
    bases = {g.split(".")[0] for g in seen}
    seen |= {g for g in order if g.split(".")[0] in bases}
    opts = subset.Options(flavor="woff2", layout_features=["*"], layout_closure=False,
                          hinting=False, glyph_names=True, notdef_outline=True)
    font = subset.load_font(str(FONTS / source), opts)
    s = subset.Subsetter(opts)
    s.populate(text="".join(phrases), glyphs=seen | {g for run in want.values() for g, *_ in run})
    s.subset(font)
    subset.save_font(font, str(FONTS / target), opts)
    got_data, got_order = sfnt(FONTS / target)
    for r in runs:
        got = shape(got_data, got_order, r)
        assert got == want[r], f"{target}: {r} shapes differently\n want {want[r]}\n got  {got}"
    print(f"{target}: {(FONTS / target).stat().st_size} bytes, {len(runs)} runs shape identically")
