"""Technical resize/letterbox only: preserve the approved raster logo on a black icon canvas."""
from pathlib import Path
from PIL import Image
root=Path(__file__).resolve().parent.parent
logo=Image.open(root/'assets/logo-mark.png').convert('RGBA')
logo=logo.crop(logo.getbbox())
for name,size,fraction in [('icon-192.png',192,.87),('icon-512.png',512,.87),('icon-maskable-512.png',512,.72),('apple-touch-icon.png',180,.87)]:
    canvas=Image.new('RGBA',(size,size),'#080c0a')
    copy=logo.copy();copy.thumbnail((int(size*fraction),int(size*fraction)),Image.Resampling.LANCZOS)
    canvas.alpha_composite(copy,((size-copy.width)//2,(size-copy.height)//2))
    canvas.convert('RGB').save(root/'assets'/name,optimize=True)
