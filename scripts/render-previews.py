# Renders the thumbnail of each writing sample in public/samples/ for Selected works: the top of a page as a
# square, margins trimmed (public/samples/previews/<sample>-thumb.png). Run it again after replacing
# a sample: python scripts/render-previews.py
# The pages on a sample's own project page come from render-pages.py
import pathlib
import pymupdf as fitz  # pip install pymupdf

ROOT = pathlib.Path(__file__).resolve().parent.parent
SAMPLES = ROOT / "public" / "samples"
OUT = SAMPLES / "previews"
OUT.mkdir(exist_ok=True)
SIZE = 300  # pixels: a little over twice the 112px it's shown, for sharp screens
LEFT, RIGHT, TOP = 0.09, 0.91, 0.07  # inside the margins, as fractions of the page

# Samples whose most telling page isn't the first, numbered from 1
CHOSEN_PAGE = {"canvas-course-export": 6}  # the export form mockup

for pdf in sorted(SAMPLES.glob("*.pdf")):
    page = fitz.open(pdf)[CHOSEN_PAGE.get(pdf.stem, 1) - 1]
    r = page.rect
    side = r.width * (RIGHT - LEFT)
    clip = fitz.Rect(r.width * LEFT, r.height * TOP, r.width * LEFT + side, r.height * TOP + side)
    zoom = SIZE / side
    page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), clip=clip).save(OUT / f"{pdf.stem}-thumb.png")
    print(pdf.name)
