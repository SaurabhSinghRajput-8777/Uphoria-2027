"""Puts each drawing on the background and under the lettering of the Unstop banners.
python compose.py <clean background> <folder of lettering> <folder of drawings> <out> [name ...]"""
import os, sys
import cv2, numpy as np
from concurrent.futures import ThreadPoolExecutor

plate, letters, art, out, *only = sys.argv[1:]
W, H = 900, 1125
P = cv2.imread(plate).astype("float32") / 255
os.makedirs(out, exist_ok=True)
bgr = lambda h: np.array([int(h[i : i + 2], 16) for i in (5, 3, 1)], "float32") / 255
WHITE, HALF, GOLD = bgr("#fff6ee"), bgr("#fba64c"), bgr("#fba64c")

# where on the banner each poster is cut from, inside its frame: left edge, mirrored
CUTS = [(2950, 0), (110, 0), (2950, 1), (2560, 0), (110, 1), (2560, 1)]


def ground(i):
    x, flip = CUTS[i % len(CUTS)]
    a = P[132:1016, x : x + 707]
    a = cv2.resize(a[:, ::-1] if flip else a, (W, H), interpolation=cv2.INTER_CUBIC)
    y = np.linspace(0, 1, H, dtype="float32")[:, None, None]
    # orange that only gets darker turns brown, so it turns red on the way
    a[..., 1:2] *= 1 - 0.5 * np.clip((y - 0.25) / 0.4, 0, 1) * np.clip((a[..., 2:3] - 0.5) / 0.4, 0, 1)
    # calmer than the banner, and dark where the lettering stands
    lum = a.max(2, keepdims=True)
    a = a * (1 - 0.34 * np.clip((lum - 0.45) / 0.55, 0, 1))
    shade = np.clip((y - 0.56) / 0.26, 0, 1) ** 1.3 * 0.86
    return a * (1 - shade) + bgr("#2a0212") * shade


def words(name):
    g = cv2.imread(f"{letters}/{name}.png", 0)
    on = (g > 60).any(0)
    runs, start = [], None
    for x, v in enumerate(list(on) + [True]):
        if not v and start is None: start = x
        if v and start is not None: runs.append((start, x)); start = None
    if name == "cosplay-couture":  # printed "Coutore": its last o becomes the u before the t
        c, lab, st, _ = cv2.connectedComponentsWithStats((g > 60).astype("uint8"))
        order = sorted(range(1, c), key=lambda k: st[k][0])
        o, u = order[-3], order[-5]
        (ox, oy, ow, oh), (ux, uy, uw, uh) = st[o][:4], st[u][:4]
        glyph = g[uy : uy + uh, ux - 1 : ux + uw + 1].copy()
        tail = g[:, ox + ow + 2 :].copy()
        base = oy + oh - uh
        g = np.concatenate([g[:, : ox - 2], np.zeros((g.shape[0], uw + 6), "uint8"), tail], 1)
        g[base : base + uh, ox : ox + uw + 2] = glyph
    if name == "paint-a-pal":  # the site writes it with a capital P: the one from "Paint"
        c, lab, st, _ = cv2.connectedComponentsWithStats((g > 60).astype("uint8"))
        order = sorted((k for k in range(1, c) if st[k][4] > 60), key=lambda k: st[k][0])
        (bx, by, bw, bh), (sx, sy, sw, sh), (lx, ly, lw, lh) = (st[order[k]][:4] for k in (0, -3, -1))
        cap = g[by : by + bh, bx : bx + bw].copy()
        new = np.zeros((g.shape[0], sx + bw + 6 + g.shape[1] - sx - sw), "uint8")
        new[:, : sx - 1], new[:, sx + bw + 6 :] = g[:, : sx - 1], g[:, sx + sw :]
        top = max(0, ly + lh - bh)
        new[top : top + bh, sx : sx + bw] = cap
        g = new
        runs = [r for r in runs if r[1] < sx]
    gaps = [r for r in runs if r[1] - r[0] > 26 and r[0] > 0]
    w = g.shape[1]
    if not gaps or w < 760: return [g]
    if name.startswith("jam"): cut = gaps[0]
    elif name.startswith("mr-ms"): cut = gaps[-1]
    else: cut = min(gaps, key=lambda r: abs((r[0] + r[1]) / 2 - w / 2))
    parts = [g[:, : cut[0] + 1], g[:, cut[1] - 1 :]]
    return parts


def poster(job):
    i, name = job
    im = ground(i)
    read = lambda f: cv2.resize(cv2.imread(f, -1).astype("float32") / 255, (W, H))
    lines = words(name)
    widest = max(l.shape[1] for l in lines)
    cap = 168 if len(lines) == 1 else 132
    s = min(760 / widest, cap / 205)
    sized = [cv2.resize(l, None, fx=s, fy=s, interpolation=cv2.INTER_AREA if s < 1 else cv2.INTER_CUBIC) for l in lines]
    step = int(205 * s) + (28 if name == "raaga-refusion" else 14)  # its g would touch the i below
    y0 = 1052 - step * len(sized) + (0 if len(sized) > 1 else -14)
    ys = np.where(cv2.resize(cv2.imread(f"{art}/{name}.png", -1), (W, H))[..., 3].max(1) > 40)[0]
    top, bottom, floor = ys[0], ys[-1], y0 - 34
    z = min(1.0 if len(lines) == 1 else 0.92, (floor - 40) / (bottom - top))
    up = min(432 - 494 * z, floor - bottom * z)
    lift = lambda a: cv2.warpAffine(a, np.float32([[z, 0, 450 * (1 - z)], [0, z, up]]), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    pic = lift(read(f"{art}/{name}.png"))
    grey, al = pic[..., :1], pic[..., 3:]
    solid = lift(cv2.imread(f"{art}/{name}.png", -1)[..., 3].astype("float32") / 255)[..., None]
    # a pool of dark behind the picture, so that it stands off the glow
    yy, xx = np.mgrid[0:H, 0:W].astype("float32")
    pool = np.exp(-(((xx - 450) / 330) ** 2 + ((yy - 430) / 350) ** 2) ** 1.4)[..., None] * 0.62
    im = im * (1 - pool) + bgr("#3d0118") * pool
    rib = f"{art}/{name}-ribbon.png"
    if os.path.exists(rib):
        r = cv2.warpAffine(read(rib), np.float32([[1, 0, 0], [0, 1, -62]]), (W, H))[..., 3:]
        im = im * (1 - r) + GOLD * r
    drop = cv2.GaussianBlur(cv2.warpAffine(solid, np.float32([[1, 0, 0], [0, 1, 16]]), (W, H)), (0, 0), 16)[..., None]
    im = im * (1 - 0.55 * drop)
    # white is lit, half shade is the banner's gold, cut-out is dark wine
    k = np.clip(grey, 0, 1)
    dark, mid, deep = bgr("#3d0118"), bgr("#f58a3c"), bgr("#a81f2c")
    tone = np.where(k > 0.635, mid + (WHITE - mid) * (k - 0.635) / 0.365, np.where(k > 0.36, deep + (mid - deep) * (k - 0.36) / 0.275, dark + (deep - dark) * k / 0.36))
    im = im * (1 - solid) + tone * solid
    ink = np.zeros((H, W), "float32")
    for n, l in enumerate(sized):
        h, w = l.shape
        x, y = (W - w) // 2, y0 + n * step
        h = min(h, H - y)
        ink[y : y + h, x : x + w] = np.maximum(ink[y : y + h, x : x + w], l[:h].astype("float32") / 255)
    im = im * (1 - ink[..., None]) + ink[..., None]
    grain = np.random.default_rng(i).normal(0, 0.008, (H, W, 1)).astype("float32")
    im = (np.clip(im + grain, 0, 1) * 255).astype("uint8")
    im = cv2.resize(im, (720, 900), interpolation=cv2.INTER_AREA)
    cv2.imencode(".webp", im, [cv2.IMWRITE_WEBP_QUALITY, 84])[1].tofile(f"{out}/{name}.webp")


names = sorted(f[:-4] for f in os.listdir(letters))
jobs = [(i, n) for i, n in enumerate(names) if not only or n in only]
with ThreadPoolExecutor(4) as ex: list(ex.map(poster, jobs))
print(len(jobs), "posters")
