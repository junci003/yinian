"""Subset the system Noto Serif SC (OFL) to the glyphs used by the prototype.

Usage:
  python scripts/subset-font.py

The generated WOFF2 lives at src/assets/fonts/yinian-serif.woff2.
Keep this script in sync with UI copy changes: rerun it after editing text.
"""

from __future__ import annotations

import pathlib
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
SOURCE_FONT = pathlib.Path(r"C:\Windows\Fonts\NotoSerifSC-VF.ttf")
OUTPUT = ROOT / "src" / "assets" / "fonts" / "yinian-serif.woff2"
EXTRA = (
    "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    " !\"#$%&'()*+,-./:;<=>?@[\\]^_`{|}~"
    "，。、；：！？…—·「」『』（）《》〈〉【】“”‘’￥¥©×→←↑↓●○"
)


def collect_text() -> str:
    chars: set[str] = set(EXTRA)
    patterns = ["src/**/*.ts", "src/**/*.css", "index.html"]
    for pattern in patterns:
        for path in ROOT.glob(pattern):
            if "assets" in path.parts or "node_modules" in path.parts:
                continue
            chars.update(path.read_text(encoding="utf-8"))
    return "".join(sorted(chars))


def main() -> None:
    if not SOURCE_FONT.exists():
        print(f"Source font not found: {SOURCE_FONT}", file=sys.stderr)
        sys.exit(1)
    text = collect_text()
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    font = TTFont(SOURCE_FONT)
    options = subset.Options()
    options.flavor = "woff2"
    options.layout_features = ["*"]
    options.name_IDs = ["*"]
    options.name_legacy = True
    options.name_languages = ["*"]
    options.notdef_outline = True
    options.recommended_glyphs = True
    options.drop_tables += ["DSIG"]
    options.desubroutinize = False
    subsetter = subset.Subsetter(options=options)
    subsetter.populate(text=text)
    subsetter.subset(font)
    font.flavor = "woff2"
    font.save(OUTPUT)
    print(f"Subset {len(set(text))} characters -> {OUTPUT} ({OUTPUT.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
