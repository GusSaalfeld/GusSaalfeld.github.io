# Renders the top of the first pages of each writing sample in public/samples/, margins trimmed, for
# the previews on its project page and its thumbnail in Selected works
# (public/samples/previews/<sample>-<n>.png). Cropped close, so the text can be read at the size
# they're shown. Run it again after replacing a sample: python scripts/render-previews.py
import pathlib
import pymupdf as fitz  # pip install pymupdf

ROOT = pathlib.Path(__file__).resolve().parent.parent
SAMPLES = ROOT / "public" / "samples"
OUT = SAMPLES / "previews"
OUT.mkdir(exist_ok=True)
PAGES = 2      # how many pages to show
WIDTH = 1000   # pixels: about twice the size they're shown, for sharp screens
# The part of each page shown, as fractions of its width and height: inside the margins, top part
LEFT, RIGHT, TOP, BOTTOM = 0.09, 0.91, 0.07, 0.42

# Samples whose most telling pages aren't the first ones: which pages to show, numbered from 1.
# The first one listed is also the thumbnail
CHOSEN_PAGES = {
    "canvas-course-export": [6, 1],  # the export form mockup, then the title and summary
    "short-stories": [1, 7],         # the first page of each story
}

for pdf in sorted(SAMPLES.glob("*.pdf")):
    doc = fitz.open(pdf)
    pages = CHOSEN_PAGES.get(pdf.stem, range(1, PAGES + 1))
    for n, number in enumerate(p for p in pages if p <= doc.page_count):
        page = doc[number - 1]
        r = page.rect
        clip = fitz.Rect(r.width * LEFT, r.height * TOP, r.width * RIGHT, r.height * BOTTOM)
        zoom = WIDTH / clip.width
        page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), clip=clip).save(OUT / f"{pdf.stem}-{n + 1}.png")
        # The first page again, small, for the thumbnail in Selected works (shown 112px square): the top of
        # the page as a square, a little over twice that size, so the list doesn't load full-size previews
        if n == 0:
            thumb = fitz.Rect(clip.x0, clip.y0, clip.x1, clip.y0 + clip.width)
            tz = 300 / thumb.width
            page.get_pixmap(matrix=fitz.Matrix(tz, tz), clip=thumb).save(OUT / f"{pdf.stem}-thumb.png")
    print(pdf.name, "pages", list(pages))
