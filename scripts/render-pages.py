# Renders every page of a writing sample for the row of pages on its project page
# (public/samples/pages/<sample>/<n>.webp). Run it after adding or replacing a sample, naming it:
#   python scripts/render-pages.py what-happens-when-you-type-youtube-com
# Each page is whole, margins and all, exactly as it looks in the PDF: a trimmed margin made the pages
# look cramped, as if the document were badly laid out (Augustus, 2026-12-18). TRIM can still take
# some blank margin off if that's ever wanted; when it does, the trim is
# the same for a sample's every page and keeps the paper's proportions, so the pages match in the row.
# Then set `pages` in src/app/data/projects.ts to how many it says
import io
import pathlib
import sys
import pymupdf  # pip install pymupdf pillow
from PIL import Image

SAMPLES = pathlib.Path(__file__).resolve().parent.parent / "public" / "samples"
WIDTH = 800  # pixels: over twice the size they're shown, for sharp screens
TRIM = 0     # points off each side, at most (72 to an inch); 0 keeps the page exactly as printed
KEEP = 14    # points of margin always left beside the widest text, table or picture


def side_margin(doc):
    left, right = [], []
    for page in doc:
        boxes = [pymupdf.Rect(b[:4]) for b in page.get_text("blocks") if b[6] == 1 or b[4].strip()]
        boxes += [pymupdf.Rect(i["bbox"]) for i in page.get_image_info()]
        boxes += [d["rect"] for d in page.get_drawings() if d["rect"].width < page.rect.width - 12]
        left += [b.x0 for b in boxes]
        right += [page.rect.width - b.x1 for b in boxes]
    return min(left + right)


for name in sys.argv[1:]:
    out = SAMPLES / "pages" / name
    out.mkdir(parents=True, exist_ok=True)
    for old in out.glob("*.webp"):
        old.unlink()
    doc = pymupdf.open(SAMPLES / f"{name}.pdf")
    trim = max(0, min(TRIM, side_margin(doc) - KEEP))
    for n, page in enumerate(doc, 1):
        r = page.rect
        clip = r + (trim, trim * r.height / r.width, -trim, -trim * r.height / r.width)
        zoom = WIDTH / clip.width
        png = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom), clip=clip).tobytes("png")
        Image.open(io.BytesIO(png)).save(out / f"{n}.webp", quality=80, method=6)
    size = sum(f.stat().st_size for f in out.glob("*.webp"))
    print(name, doc.page_count, "pages,", size // 1024, "KB, trimmed", round(trim))
