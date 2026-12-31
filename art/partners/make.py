"""python art/partners/make.py <out dir> [width] [samples] [names...]: renders the pictures of the Sponsorship page."""
import sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import cv2
import numpy as np
from PIL import Image
from tracer import STUDIO, develop, render, softbox
from things import THINGS, plinth

# glass shows what stands behind it, so it gets a warm wall there
GLASS = [softbox((0.0, 0.12, -1), 0.5, 0.75, (0.26, 0.06, 0.04)), softbox((-0.55, 0.1, -1), 0.06, 0.8, (3.0, 1.6, 1.2)), softbox((0.6, 0.1, -1), 0.05, 0.8, (3.0, 1.2, 0.8))]


def clean(a):
    """Takes the grain out and leaves the edges."""
    c = cv2.fastNlMeansDenoisingColored(a[..., :3].copy(), None, 5, 7, 5, 17)
    return np.dstack([c, a[..., 3]])


def shine(im, w):
    """Bulbs and neon light up the air around them."""
    hot = np.clip(im[..., :3] - 2.6, 0, 3)
    air = sum(cv2.GaussianBlur(hot, (0, 0), w * q) * k for q, k in ((0.005, 0.5), (0.02, 0.35), (0.06, 0.25)))
    a = im[..., 3:]
    b = a + (1 - a) * np.clip(air.max(2, keepdims=True), 0, 1)
    return np.concatenate([im[..., :3] + air, b], 2)


if __name__ == '__main__':
    out, w, spp = Path(sys.argv[1]), int(sys.argv[2]), int(sys.argv[3])
    out.mkdir(parents=True, exist_ok=True)
    for role, (name, scene, high, zoom) in THINGS.items():
        if len(sys.argv) > 4 and name not in sys.argv[4:]:
            continue
        t = time.time()
        try:
            s = scene()
            s.parts = [(p * zoom, n, u, m) for p, n, u, m in s.parts]
            plinth(s)
            im = render(s, w, int(w * 0.88), spp, (0, high + 0.35, 7.4), (0, 1.07, 0), 25, lights=STUDIO + GLASS if name in ('hydration', 'fragrance') else None, depth=16 if name in ('hydration', 'fragrance') else 7)
            Image.fromarray(clean(develop(shine(im, w), 1.05))).save(out / f'{name}.png')
            print(name, round(time.time() - t, 1), sum(len(p[0]) for p in s.parts), flush=True)
        except Exception as e:
            import traceback
            print('FAILED', name, e, traceback.format_exc()[-500:], flush=True)
