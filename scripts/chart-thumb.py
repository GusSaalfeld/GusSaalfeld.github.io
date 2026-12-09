# Builds the research report's thumbnail (public/samples/anthropic-research/chart-thumb.png): the chart's
# title, set large enough to read at the 112px thumbnail size, over the top of the plot. Usage:
#   python scripts/chart-thumb.py public/samples/anthropic-research/chapter-features-chart.png public/samples/anthropic-research/chart-thumb.png 34
import sys
from PIL import Image, ImageDraw, ImageFont
src, out, size = sys.argv[1], sys.argv[2], int(sys.argv[3])
S = 400
canvas = Image.new("RGB", (S, S), "white")
d = ImageDraw.Draw(canvas)
font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", size)
lines = ["Anthropic articles on", "Batchelor & Smith’s", "22 key features"]
pad, y = 22, 18
for ln in lines:
    d.text((pad, y), ln, font=font, fill=(17, 17, 17))
    y += int(size * 1.18)
chart = Image.open(src).convert("RGB")
# the plot: data rows from "Public verbs" down, from just left of the bars to the right edge
crop = chart.crop((428, 230, 2160, 1330))
w = S - 2 * 8
h = int(crop.height * w / crop.width)
y += 10
crop = crop.resize((w, h), Image.LANCZOS)
canvas.paste(crop.crop((0, 0, w, min(h, S - y))), (8, y))
canvas.save(out)
print(y, h)
