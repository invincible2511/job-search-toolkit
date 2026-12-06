"""Show the plain text a parser would pull out of a resume PDF, and flag problems.

This is a rough self-check, not a simulation of any particular applicant
tracking system. It catches the common failures: no text layer (scanned or
image PDF), icon-font glyphs, broken ligatures, missing section headings,
and pages that are not A4 or Letter.

Requires pypdf:  pip install pypdf

Usage:
    python scripts/check-pdf-text.py resume-template/pdf/*.pdf
    python scripts/check-pdf-text.py --quiet my-resume.pdf
"""

import argparse
import sys
import unicodedata
from pathlib import Path

try:
    from pypdf import PdfReader
except ImportError:
    sys.exit("pypdf is not installed. Run: pip install pypdf")

HEADINGS = ["Experience", "Education", "Skills"]
PAGE_SIZES = {"A4": (595, 842), "Letter": (612, 792)}
LIGATURES = "ﬀﬁﬂﬃﬄ"


def page_size_name(page):
    w, h = round(float(page.mediabox.width)), round(float(page.mediabox.height))
    for name, (pw, ph) in PAGE_SIZES.items():
        if abs(w - pw) <= 2 and abs(h - ph) <= 2:
            return name
    return f"{w}x{h} pt"


def suspicious_chars(text):
    found = {}
    for ch in text:
        cat = unicodedata.category(ch)
        if cat == "Co" or ch == "�" or ch in LIGATURES or (cat == "Cc" and ch not in "\n\t"):
            found[ch] = found.get(ch, 0) + 1
    return found


def check(path, quiet):
    reader = PdfReader(path)
    text = "\n".join(page.extract_text() or "" for page in reader.pages)
    problems = []

    sizes = sorted({page_size_name(p) for p in reader.pages})
    if any(s not in PAGE_SIZES for s in sizes):
        problems.append(f"unusual page size: {', '.join(sizes)}")

    if len(text.strip()) < 200:
        problems.append("little or no text extracted; the PDF may be an image or scan")

    for ch, count in suspicious_chars(text).items():
        problems.append(f"suspicious character U+{ord(ch):04X} x{count} (icon font, ligature or broken glyph)")

    lowered = text.lower()
    for heading in HEADINGS:
        if heading.lower() not in lowered:
            problems.append(f"no '{heading}' heading found")

    print(f"== {path}  ({len(reader.pages)} page(s), {', '.join(sizes)})")
    if not quiet:
        print(text.strip())
        print()
    if problems:
        for p in problems:
            print(f"   problem: {p}")
    else:
        print("   ok: text extracts cleanly")
    print()
    return not problems


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("pdfs", nargs="+", type=Path)
    parser.add_argument("--quiet", action="store_true", help="only print the summary, not the extracted text")
    args = parser.parse_args()
    results = [check(p, args.quiet) for p in args.pdfs]
    sys.exit(0 if all(results) else 1)


if __name__ == "__main__":
    main()
