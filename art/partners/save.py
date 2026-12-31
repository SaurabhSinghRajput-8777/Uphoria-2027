"""python art/partners/save.py <dir of renders>: takes out the last grain and writes the .webp files of the site."""
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import cv2
import numpy as np
from PIL import Image

src, out = Path(sys.argv[1]), Path('public/assets/partners')
(out / 'things').mkdir(parents=True, exist_ok=True)


def save(f):
    a = np.asarray(Image.open(f).convert('RGBA'))
    if f.stem == 'stage':
        Image.fromarray(a).save(out / 'main-stage.webp', quality=88, method=6)
        return
    k = 8 if f.stem in ('hydration', 'fragrance') else 6
    c = cv2.fastNlMeansDenoisingColored(a[..., :3].copy(), None, k, 9, 5, 19)
    Image.fromarray(np.dstack([c, a[..., 3]])).save(out / 'things' / f'{f.stem}.webp', quality=88, method=6)


with ThreadPoolExecutor(6) as pool:
    list(pool.map(save, [f for f in sorted(src.glob('*.png')) if f.stem != 'stage-on' and f.stem[0] != '_']))
