#!/usr/bin/env python3
"""Adds ō (U+014D) to the site's fonts that lack it, for the word “mōq”: the font's own o under its own macron, spaced and
kerned as the o is, at every weight. Run it after replacing one of the files; it leaves a font that has the letter as it is.
Needs fontTools and brotli. Both fonts are under the OFL, with no reserved font name.

    python3 assets/fonts/macron.py
"""
import pathlib

from fontTools.ttLib import TTFont
from fontTools.ttLib.tables import otTables
from fontTools.ttLib.tables._g_l_y_f import Glyph, GlyphComponent
from fontTools.ttLib.tables.TupleVariation import TupleVariation
from fontTools.varLib.instancer import instantiateVariableFont

NAME, ROUND_XY, METRICS = 'omacron', 0x0006, 0x0200


def middle(font, name):
    glyph = font['glyf'][name]
    glyph.recalcBounds(font['glyf'])
    return (glyph.xMin + glyph.xMax) / 2


def add(path):
    font = TTFont(path)
    font.ensureDecompiled()  # the tables count the letters there are
    glyf, cmap = font['glyf'], font.getBestCmap()
    if 0x14D in cmap:
        return 'has it'
    o, macron = cmap[ord('o')], cmap[0xAF]
    offset = lambda at: middle(at, o) - middle(at, macron)
    x = round(offset(font))
    glyph = Glyph()
    glyph.numberOfContours, glyph.components = -1, []
    for name, left, flags in ((o, 0, ROUND_XY | METRICS), (macron, x, ROUND_XY)):
        part = GlyphComponent()
        part.glyphName, part.x, part.y, part.flags = name, left, 0, flags
        glyph.components.append(part)
    masters = {}
    if 'gvar' in font:
        axis = font['fvar'].axes[0]
        assert len(font['fvar'].axes) == 1 and axis.axisTag == 'wght', 'one axis, the weight'
        for peak, weight in ((-1, axis.minValue), (1, axis.maxValue)):
            if weight != axis.defaultValue:
                at = instantiateVariableFont(TTFont(path), {'wght': weight})
                masters[peak] = (round(offset(at)) - x, at['hmtx'][o][0] - font['hmtx'][o][0])
    glyf[NAME] = glyph
    font['hmtx'][NAME] = font['hmtx'][o]
    for table in font['cmap'].tables:
        if table.isUnicode():
            table.cmap[0x14D] = NAME
    if masters:
        # the two parts, then the left, right, top and bottom of the glyph
        font['gvar'].variations[NAME] = [
            TupleVariation({'wght': (min(peak, 0), peak, max(peak, 0))},
                           [(0, 0), (left, 0), (0, 0), (wider, 0), (0, 0), (0, 0)])
            for peak, (left, wider) in masters.items()]
    if 'HVAR' in font:
        widths = font['HVAR'].table
        if widths.AdvWidthMap is None:
            widths.AdvWidthMap = otTables.VarIdxMap()
            widths.AdvWidthMap.mapping = {name: index for index, name in enumerate(font.getGlyphOrder()) if name != NAME}
        for field in (widths.AdvWidthMap, widths.LsbMap, widths.RsbMap):
            if field is not None:
                field.mapping[NAME] = field.mapping[o]
    for lookup in font['GPOS'].table.LookupList.Lookup if 'GPOS' in font else ():
        for table in lookup.SubTable:
            table = getattr(table, 'ExtSubTable', table)
            for side in ('ClassDef1', 'ClassDef2'):
                classes = getattr(table, side, None)
                if classes is not None and o in classes.classDefs:
                    classes.classDefs[NAME] = classes.classDefs[o]
            if table.LookupType == 2 and table.Format == 2 and o in table.Coverage.glyphs:
                table.Coverage.glyphs.append(NAME)
    glyph.recalcBounds(glyf)
    font.flavor = 'woff2'
    font.save(path)
    return 'added'


if __name__ == '__main__':
    for path in sorted(pathlib.Path(__file__).parent.glob('*.woff2')):
        print(path.name, add(path))
