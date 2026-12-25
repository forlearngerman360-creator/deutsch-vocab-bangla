#!/usr/bin/env python3
"""Detect Netzwerk neu margin audio/video icons and emit hotspots.

Usage:
  python3 tools/detect-hotspots.py BOOK.pdf --book a2-kursbuch \
      --out /tmp/a2-kursbuch-hotspots.json [--offset auto|N]

The output fragment matches js/allango-hotspots.js values:
  {"<bookPage>": [[kind,x,y,w,h,spec], ...], ...}
spec is exact Allango title(s) only when detected icon count equals
the page's exercise-group count for that kind; otherwise spec="" and
the reader's order-proximity fallback applies (never whole page).

Requires: pdftoppm (poppler), Pillow, numpy, scipy.
Offset: PDF page = book page + offset. --offset auto scores candidate
offsets by agreement between detected icon counts and Allango
audio/video exercise-group counts per page; verify the winner against
one printed page number before shipping (script prints top scores).

AUDIT 2026-12-25 (all 4 books, visual): this detector alone is NOT
sufficient. False positives: exercise-number digits ("1" of 10a at
x~0.09-0.10), person/project icons, photo/map blobs. Misses:
right-column icons (x~0.25/0.51/0.55), light-grey Plattform/R
speakers, speaker+bubble, and ALL exercise/speaking/writing icons
(book/screen/pencil/hatched bubbles, A1 Kursbuch). Always overlay
on rendered pages and visually audit miss/extra pages vs Allango
groups before shipping; hand-measured additions live in
js/allango-hotspots.js. A2 Übungsbuch scan duplicates printed
p.117, so offset drifts -5 -> -3 from PDF 114 (pdfPageDrift).
"""
import argparse, json, re, subprocess, sys, tempfile
from collections import defaultdict
from pathlib import Path

import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parent.parent


def load_media():
    text = (ROOT / "js/allango-media.js").read_text()
    m = re.search(r"ALLANGO_BOOKS\s*=\s*(\{.*\});?\s*$", text, re.S)
    if not m:
        raise SystemExit("cannot parse js/allango-media.js")
    return json.loads(m.group(1))


def render(pdf, dpi=150):
    tmp = tempfile.mkdtemp(prefix="hotspots-")
    subprocess.run(["pdftoppm", "-png", "-r", str(dpi), str(pdf),
                    str(Path(tmp) / "p")], check=True)
    pages = {}
    for f in sorted(Path(tmp).glob("p-*.png")):
        pages[int(f.stem.split("-")[-1])] = f
    return pages


def detect_page(path):
    """Audio icon ~12x20px dark blob, video ~15x16px at 150dpi,
    both in the left margin (x 3.5%-11.5%)."""
    a = np.asarray(Image.open(path).convert("RGB")).astype(int)
    h, w, _ = a.shape
    x0, x1 = int(w * 0.015), int(w * 0.115)
    crop = a[:, x0:x1]
    # Übungsbuch icons are grey-blue (missed at <170); light-blue
    # video icons need the blue mask. Strict size/area filters below
    # keep text out.
    dark = crop.max(axis=2) < 205
    blue = (crop[:, :, 2] > crop[:, :, 0] + 20) & (crop[:, :, 2] > 85)
    found = []
    for mask in (dark, blue):
     # Scan lines through an icon merge it into a page-wide blob;
     # clear rows that are mostly ink across the margin crop.
     mask = mask.copy()
     mask[mask.sum(axis=1) > 60] = False
     # Re-join icon halves split by a cleared line.
     mask = ndimage.binary_closing(mask, structure=np.ones((5, 1)))
     lab, n = ndimage.label(mask)
     for i, s in enumerate(ndimage.find_objects(lab), 1):
        hh = s[0].stop - s[0].start
        ww = s[1].stop - s[1].start
        area = int((lab[s] == i).sum())
        y = s[0].start / h
        if y < 0.07 or y > 0.92:
            continue
        # Validated on A1 Kursbuch: icons sit at x 5.5%-8.2%;
        # wider search picks up exercise letters/text as false icons.
        if not 0.02 <= (s[1].start + x0) / w <= 0.10:
            continue
        kind = None
        if 11 <= ww <= 14 and 18 <= hh <= 23 and 90 <= area <= 220:
            kind = "audio"
        elif 14 <= ww <= 17 and 15 <= hh <= 17 and 55 <= area <= 255:
            kind = "video"
        if kind == "video":
            # Real video icons are blue-grey; photo/text blobs that
            # match the shape are neutral grey.
            px = crop[s][lab[s] == i].astype(float)
            if px[:, 2].mean() - px[:, 0].mean() < 6:
                continue
        if not kind:
            continue
        found.append([kind, round((s[1].start + x0) / w, 4),
                      round(y, 4), round(ww / w, 4),
                      round(hh / h, 4), ""])
    # De-duplicate overlapping detections of the same icon.
    found.sort(key=lambda r: (r[2], r[1]))
    out = []
    for r in found:
        if out and r[0] == out[-1][0] and abs(r[2] - out[-1][2]) < 0.01:
            continue
        out.append(r)
    # The speaker glyph inside an audio icon also matches the video
    # shape; a video detection overlapping an audio icon is that
    # glyph, not a video icon.
    audios = [r for r in out if r[0] == "audio"]
    return [r for r in out if r[0] != "video" or not any(
        abs(r[2] - a[2]) < 0.012 and abs(r[1] - a[1]) < 0.02
        for a in audios)]


def groups_by_page(book):
    """{(bookPage,kind): [[titles...] per exercise group]}"""
    groups = defaultdict(list)
    seen = {}
    for page, typ, title, desc, asset, url in book["items"]:
        if typ not in ("audio", "video"):
            continue
        key = (page, typ, desc)
        if key not in seen:
            seen[key] = []
            groups[(page, typ)].append(seen[key])
        seen[key].append(title)
    return groups


def score_offset(detected, groups, offset, max_page):
    score = 0
    for (page, kind), gs in groups.items():
        got = sum(1 for r in detected.get(page + offset, [])
                  if r[0] == kind)
        score += 2 * min(got, len(gs)) - abs(got - len(gs))
    # Penalise detections on pages Allango says have no such media.
    for pdf_page, rows in detected.items():
        page = pdf_page - offset
        if page < 1 or page > max_page:
            continue
        for kind in ("audio", "video"):
            if (page, kind) not in groups:
                score -= sum(1 for r in rows if r[0] == kind)
    return score


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("pdf")
    ap.add_argument("--book", required=True,
                    help="a1-ubungsbuch|a2-kursbuch|a2-ubungsbuch|...")
    ap.add_argument("--offset", default="auto")
    ap.add_argument("--out", required=True)
    args = ap.parse_args()

    books = load_media()
    if args.book not in books:
        raise SystemExit(f"unknown book {args.book}; have {list(books)}")
    book = books[args.book]
    groups = groups_by_page(book)

    pages = render(args.pdf)
    print(f"rendered {len(pages)} PDF pages", file=sys.stderr)
    detected = {p: detect_page(f) for p, f in pages.items()}
    detected = {p: r for p, r in detected.items() if r}

    if args.offset == "auto":
        scores = sorted(
            ((score_offset(detected, groups, o, book["maxPage"]), o)
             for o in range(-8, 9)), reverse=True)
        print("offset scores:", scores, file=sys.stderr)
        offset = scores[0][1]
    else:
        offset = int(args.offset)
    print(f"using offset {offset} (PDF page = book page + {offset}); "
          "verify against one printed page number", file=sys.stderr)

    result = {}
    exact = fallback = 0
    for pdf_page, rows in sorted(detected.items()):
        page = pdf_page - offset
        if page < 1 or page > book["maxPage"]:
            continue
        # Drop kinds Allango has no media group for on this page
        # (photo/text blobs in the margin).
        rows = [r for r in rows if groups.get((page, r[0]))]
        if not rows:
            continue
        by_kind = defaultdict(list)
        for r in rows:
            by_kind[r[0]].append(r)
        for kind, kind_rows in by_kind.items():
            gs = groups.get((page, kind), [])
            titles = [t for g in gs for t in g]
            if len(kind_rows) == len(titles):
                # One printed icon per track.
                for r, t in zip(kind_rows, titles):
                    r[5] = t
                    exact += 1
            elif len(gs) == len(kind_rows):
                for r, g in zip(kind_rows, gs):
                    r[5] = "|".join(g)
                    exact += 1
            elif len(gs) == 1 and len(titles) == 1:
                # Combined item (e.g. "V06-08") printed as several
                # icons, one per exercise: each plays that item.
                for r in kind_rows:
                    r[5] = titles[0]
                    exact += 1
            else:
                fallback += len(kind_rows)
        result[str(page)] = sorted(rows, key=lambda r: (r[2], r[1]))

    Path(args.out).write_text(json.dumps(result, ensure_ascii=False))
    total = sum(len(v) for v in result.values())
    print(f"{args.book}: {total} hotspots on {len(result)} pages; "
          f"{exact} exact-spec, {fallback} fallback-spec -> {args.out}",
          file=sys.stderr)


if __name__ == "__main__":
    main()
