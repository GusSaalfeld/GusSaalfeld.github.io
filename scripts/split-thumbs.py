# Makes the Selected works thumbnails that need more than a plain crop, each a 400px square. In a split
# thumbnail (.split-square in globals.css) the topic shows in the top-left half and the piece in the
# bottom-right half, so what matters in each has to sit in its own half.
# Run it again after replacing a source: python scripts/split-thumbs.py
import io
import pathlib
import pymupdf as fitz  # pip install pymupdf
from PIL import Image, ImageOps

SAMPLES = pathlib.Path(__file__).resolve().parent.parent / "public" / "samples"
SIZE = 400


def save(image, path):
    image.resize((SIZE, SIZE), Image.Resampling.LANCZOS).save(SAMPLES / path, quality=88)


# DEI topic: the team photo, framed so all four faces stay above the diagonal. That takes a frame 87px
# wider than the photo, so its right edge (the white door frame) is mirrored to fill the strip
team = Image.open(SAMPLES / "dei" / "team.jpg").convert("RGB")
left, top, side = 20, 133, 667
extra = left + side - team.width
wide = Image.new("RGB", (team.width + extra, team.height))
wide.paste(team, (0, 0))
wide.paste(ImageOps.mirror(team.crop((team.width - extra, 0, team.width, team.height))), (team.width, 0))
save(wide.crop((left, top, left + side, top + side)), "dei/previews/team-thumb.jpg")

# DEI piece: the Events per Goal chart from the overview dashboard, the largest picture on the final
# report's Figure 6 page. Only the bars and their labels, set low and right on white
report = fitz.open(SAMPLES / "dei" / "final-report.pdf")
page = next(p for p in report if "Figure 6: Tableau Dashboard 1" in p.get_text())
xref = max(page.get_image_info(xrefs=True), key=lambda i: i["width"] * i["height"] if i["height"] > 1000 else 0)["xref"]
dashboard = Image.open(io.BytesIO(report.extract_image(xref)["image"])).convert("RGB")
bars = dashboard.crop((436, 276, 894, 526))
chart = Image.new("RGB", (540, 540), "white")
chart.paste(bars, (70, 540 - bars.height - 22))
save(chart, "dei/previews/dashboard-thumb.png")

# Canvas piece: the export form mockup on page 6, cropped to the form so its buttons fill the lower half
form = fitz.open(SAMPLES / "canvas-course-export.pdf")[5]
r = form.rect
x0, y0, width = r.width * 0.09, r.height * 0.07, r.width * 0.82  # the area render-previews.py starts from
clip = fitz.Rect(x0 + width * 0.03, y0 + width * 0.03, x0 + width * 0.79, y0 + width * 0.79)
pixels = form.get_pixmap(matrix=fitz.Matrix(3, 3), clip=clip)
save(Image.frombytes("RGB", (pixels.width, pixels.height), pixels.samples), "previews/canvas-export-form-thumb.png")

# Anthropic study piece: the lower right of the study's chart, with no title for the diagonal to cut through
chart = Image.open(SAMPLES / "anthropic-research" / "chapter-features-chart.png").convert("RGB")
save(chart.crop((700, 870, 2160, 2330)), "anthropic-research/plot-thumb.png")
