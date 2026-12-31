"""python art/partners/stage.py <out.png> [width] [samples]: the main stage at night, seen from the crowd. Metres."""
import math, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import cv2
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
from shapes import Scene, curve, turn
from things import EMBER, GOLD, NIGHT, BLOOD, PLUM, RED, WINE, logo, silk, truss, words
from tracer import develop, lamp, render, unit

rng = np.random.default_rng(12)
EYE, LOOK, FOV = np.array([0, 2.75, 27.0]), np.array([0, 4.75, 0.0]), 25.5
W, SPP = int(sys.argv[2]), int(sys.argv[3])
H = int(W * 0.46)

s = Scene()
black = s.mat('#0d0508', 0.5)
steel = s.mat('#8f8380', 0.3, shine=1.6)  # painted, so it shows in any light
deck = s.mat('#160509', 0.12, shine=1.6)

# the deck, its lit edge and the steps
s.box((0, 0.75, -3.2), (22, 1.5, 9.4), deck, 0.04)
front = silk(4096, 260, NIGHT, PLUM, BLOOD, seed=4)
for x in (700, 2048, 3396):
    logo(front, x, 130, 420)
s.box((0, 0.72, 1.52), (21.6, 1.1, 0.05), s.mat(NIGHT, 0.4, tex=front), 0.01)
s.box((0, 1.46, 1.53), (21.9, 0.05, 0.05), s.mat((1.0, 0.36, 0.1), glow=6.0), 0.01)
s.box((0, 0.1, 1.53), (21.9, 0.04, 0.05), s.mat((1.0, 0.12, 0.1), glow=3.0), 0.01)

# the screens
m = silk(2000, 1060, PLUM, '#a00d25', EMBER, seed=6)
logo(m, 1000, 510, 1420)
s.box((0, 5.35, -6.2), (11.2, 6.0, 0.3), black, 0.04)
s.box((0, 5.35, -6.03), (10.9, 5.72, 0.03), s.mat('#000000', tex=m, glow=2.1), 0.004)
for sg in (-1, 1):
    q = silk(700, 1060, PLUM, BLOOD, EMBER, seed=3 + sg)
    if sg < 0:
        for i, d in enumerate(('14', '15', '16')):
            words(q, (350, 230 + i * 290), d, 270, '#fff')
    else:
        words(q, (350, 360), 'Some', 150, '#fff', ital=True)
        words(q, (350, 520), 'Stories', 150, '#fff', ital=True)
        words(q, (350, 680), 'Never End', 128, '#fff', ital=True)
    s.place((sg * 8.0, 0, -5.2), y=-sg * 16)
    s.box((0, 5.35, -0.17), (3.95, 5.95, 0.3), black, 0.04)
    s.box((0, 5.35, 0), (3.74, 5.72, 0.03), s.mat('#000000', tex=q, glow=1.7), 0.004)
    s.place()

# towers, roof and lamps
for x in (-11.3, 11.3):
    for z in (0.9, -6.6):
        truss(s, (x, 0, z), (x, 10.6, z), 0.55, steel, 0.045, 16)
    truss(s, (x, 10.3, -6.8), (x, 10.3, 1.1), 0.5, steel, 0.04, 12)
for z in (0.9, -3.0, -6.6):
    truss(s, (-11.5, 10.3, z), (11.5, 10.3, z), 0.6, steel, 0.045, 34)
heads, lights = [], []
glass = s.mat((1.0, 0.8, 0.62), glow=26.0)
ember = s.mat((1.0, 0.3, 0.12), glow=22.0)


def head(at, to, warm):
    at, to = np.array(at, float), np.array(to, float)
    d = unit(to - at)
    s.box(at + [0, 0.42, 0], (0.42, 0.18, 0.34), black, 0.03)
    for k in (-0.22, 0.22):
        s.box(at + [k, 0.18, 0], (0.06, 0.5, 0.14), black, 0.02)
    x = unit(np.cross([0, 0, 1.0], d))
    s.R, s.at = np.stack([x, d, np.cross(x, d)], 1), at
    s.lathe([(0, -0.26), (0.13, -0.24), (0.17, -0.1), (0.18, 0.2), (0.165, 0.24), (0.15, 0.2)], black, seg=24)
    s.lathe([(0.15, 0.19), (0, 0.2)], glass if warm else ember, seg=24)
    s.place()
    c = (1.0, 0.72, 0.5) if warm else (1.0, 0.2, 0.1)
    heads.append((at + d * 0.22, d, c))
    return c


for i, x in enumerate(np.linspace(-10, 10, 11)):
    c = head((x, 9.55, 0.9), (x * 0.45 + (-1) ** i * 2.2, 1.5, -2.0), i % 2 == 0)
    if i % 2 == 0:
        lights.append(lamp((x, 9.4, 1.0), (x * 0.45, 1.5, -2.4), 0.25, np.array(c) * 95, 5))
for i, x in enumerate(np.linspace(-9.2, 9.2, 10)):
    head((x, 9.5, -3.0), (x * 1.6, -2.0, 9.0), i % 3 == 1)
for i, x in enumerate((-10.4, -9.2, 9.2, 10.4)):
    head((x, 1.95, -4.4), (x * 1.5, 12.0, 4.0), False)

# line arrays: twelve boxes on each side, hanging in a curve
for sg in (-1, 1):
    y, z, a = 9.7, 1.9, 0.0
    s.tube([(sg * 10.2, 9.75, 1.9), (sg * 10.2, 10.6, 1.4)], 0.03, steel)
    for i in range(11):
        s.place((sg * 10.2, y, z), x=a, y=-sg * 8)
        s.box((0, 0, 0), (1.25, 0.35, 0.7), s.mat('#17151a', 0.35), 0.03)
        s.box((0, 0, 0.355), (1.14, 0.25, 0.01), s.mat('#34323a', 0.5), 0.004)
        for k in (-0.36, 0.36):
            s.ball((k, 0, 0.34), 0.11, s.mat('#121014', 0.25), 16, (1, 1, 0.3))
        a += 0.4 + i * 0.32
        y -= 0.375 * math.cos(math.radians(a))
        z -= 0.375 * math.sin(math.radians(a))
    s.place()
    for i in range(3):  # subs on the ground
        for j in range(2):
            s.box((sg * (9.0 + i * 1.25), 0.45 + j * 0.88, 2.6), (1.2, 0.85, 0.9), black, 0.04)
            s.box((sg * (9.0 + i * 1.25), 0.45 + j * 0.88, 3.055), (1.08, 0.73, 0.01), s.mat('#241016', 0.7), 0.004)

# the drums, on a riser
chrome, shell, gold = s.mat('#e4dedc', 0.12, 1), s.mat('#a50f24', 0.14, shine=1.6), s.mat('#e9b25a', 0.2, 1)
skin = s.mat('#f3ece6', 0.5)
D = np.array([0, 2.0, -3.9])
s.box((0, 1.75, -4.1), (4.4, 0.5, 2.9), black, 0.03)
s.box((0, 1.97, -2.63), (4.35, 0.04, 0.04), s.mat((1.0, 0.36, 0.1), glow=5.0), 0.01)


def drum(at, r, h, tilt=0, spin=0, lying=False, head_tex=None):
    s.place(D + at, x=90 if lying else tilt, y=spin)
    s.lathe([(r, 0), (r, h)], shell, seg=56)
    for y in (0.0, h):
        s.lathe([(r + 0.005, y - 0.03), (r + 0.03, y - 0.025), (r + 0.03, y + 0.025), (r + 0.005, y + 0.03), (r - 0.02, y + 0.02)], chrome, seg=56)
    s.lathe([(r, h - 0.01), (0, h)], skin, seg=56)
    if head_tex is not None:
        k = r * 1.1
        R = s.R
        s.at = s.at + R @ np.array([0, h + 0.004, 0])
        s.R = R @ turn(x=-90)
        s.box((0, 0, 0), (k * 1.6, k * 0.7, 0.004), head_tex, 0.0015)
    for i in range(8):
        q = i / 8 * 6.283
        s.R = turn(y=spin) @ turn(x=90 if lying else tilt)
        s.at = D + at
        s.tube([((r + 0.03) * math.sin(q), 0.02, (r + 0.03) * math.cos(q)), ((r + 0.03) * math.sin(q), h - 0.02, (r + 0.03) * math.cos(q))], 0.009, chrome, 6)
    s.place()


def cymbal(at, r, tilt, spin):
    s.tube([D + [at[0], 0, at[2]], D + at], 0.016, chrome, 8)
    for q in (0.3, 2.4, 4.5):
        s.tube([D + [at[0], 0.45, at[2]], D + [at[0] + 0.32 * math.cos(q), 0.0, at[2] + 0.32 * math.sin(q)]], 0.013, chrome, 6)
    s.place(D + at, x=tilt, y=spin)
    s.lathe([(r, 0), (r * 0.25, 0.045), (r * 0.2, 0.085), (0, 0.1)], gold, seg=64)
    s.lathe([(0, 0.09), (r * 0.2, 0.075), (r * 0.25, 0.035), (r, -0.005)], gold, seg=64)
    s.place()


t = Image.new('RGBA', (800, 350), (0, 0, 0, 0))
logo(t, 400, 175, 760, RED)
drum(np.array([0, 0.34, -0.1]), 0.34, 0.5, lying=True, head_tex=s.mat('#f3ece6', 0.5, tex=t))
drum(np.array([-0.26, 0.82, 0.05]), 0.2, 0.22, tilt=-12)
drum(np.array([0.26, 0.82, 0.05]), 0.2, 0.22, tilt=-12)
drum(np.array([-0.78, 0.18, 0.12]), 0.27, 0.42)
drum(np.array([0.68, 0.48, 0.18]), 0.22, 0.15)
for at, r, tl, sp in (((-0.72, 1.32, -0.05), 0.31, 14, 20), ((0.74, 1.36, -0.05), 0.33, 14, -20), ((-1.22, 1.12, 0.15), 0.36, 10, 30), ((1.12, 0.86, 0.2), 0.24, 0, 0)):
    cymbal(np.array(at), r, tl, sp)


def micstand(x, z, h=1.62):
    b = np.array([x, 1.5, z])
    s.lathe([(0, 0), (0.17, 0), (0.17, 0.02), (0.02, 0.04), (0.012, 0.06), (0.012, h)], chrome, b, 24)
    s.tube([b + [0, h - 0.02, 0], b + [0.05, h + 0.08, 0.16]], 0.022, black, 12)
    s.ball(b + [0.055, h + 0.1, 0.2], 0.045, chrome, 16)
    s.tube([b + [0, h - 0.1, 0], b + [0.02, 0.6, 0.05], b + [0.12, 0.03, 0.2], b + [0.9, 0.02, 0.3], b + [1.5, 0.02, -0.9]], 0.009, black, 6)


for x, z in ((0, 0.3), (-3.0, 0.0), (3.0, 0.0)):
    micstand(x, z)


def guitar(x, z, colour, a):
    s.place((x, 2.05, z), z=a, x=-10)
    b = curve([(0, -0.34), (0.2, -0.32), (0.25, -0.16), (0.17, 0.0), (0.23, 0.17), (0.12, 0.24), (0.06, 0.12), (-0.06, 0.12), (-0.14, 0.27), (-0.22, 0.15), (-0.17, 0.0), (-0.25, -0.16), (-0.2, -0.32), (0, -0.34)], 8)[:-1]
    s.plate(b, 0.07, s.mat(colour, 0.1, shine=1.6), bevel=0.02)
    s.plate(b * [0.62, 0.55] - [0, 0.06], 0.078, s.mat('#f2e6da', 0.2), bevel=0.004)
    s.box((0, 0.5, 0.045), (0.062, 0.86, 0.03), s.mat('#5b2f14', 0.4), 0.008)
    s.box((0, 1.0, 0.04), (0.11, 0.22, 0.025), s.mat(colour, 0.15), 0.01)
    for y in (-0.05, -0.16):
        s.box((0, y, 0.045), (0.13, 0.05, 0.02), chrome, 0.006)
    s.place()
    s.tube([(x - 0.22, 1.5, z + 0.15), (x, 1.95, z - 0.12), (x + 0.22, 1.5, z + 0.15)], 0.014, black, 8)


guitar(-3.9, -0.9, '#c4182b', 6)
guitar(3.9, -0.9, '#e08a2c', -6)
for x in (-5.4, 5.4):  # amplifiers
    for j in range(2):
        s.box((x, 1.95 + j * 0.86, -3.4), (1.0, 0.84, 0.5), black, 0.03)
        s.box((x, 1.95 + j * 0.86, -3.145), (0.9, 0.72, 0.01), s.mat('#4a4246', 0.7), 0.004)
    s.box((x, 3.36, -3.4), (0.95, 0.34, 0.42), black, 0.03)
    s.box((x, 3.36, -3.185), (0.86, 0.12, 0.01), gold, 0.004)
s.box((6.6, 2.45, -1.0), (1.5, 0.11, 0.4), black, 0.02)  # keys
s.box((6.6, 2.51, -0.9), (1.36, 0.02, 0.2), skin, 0.005)
for k in (-0.45, 0.45):
    s.tube([(6.6 + k, 1.5, -1.2), (6.6 - k, 2.4, -1.0)], 0.02, chrome, 8)
for x in (-4.4, -1.6, 1.6, 4.4):  # monitors
    s.place((x, 1.5, 0.95), y=180)
    s.R = s.R @ turn(y=90)
    s.plate([(-0.3, 0), (0.3, 0), (0.3, 0.12), (-0.02, 0.42), (-0.3, 0.42)], 0.8, black, bevel=0.02)
    s.place()

# the crowd, from behind
cloth = [s.mat(c, 0.8) for c in ('#2a0a12', '#3c0d18', '#1a0a14', '#52121c', '#241016', '#33161a')]
hair, face = s.mat('#0c0406', 0.55), s.mat('#5a3022', 0.6)
glow = s.mat((0.75, 0.82, 1.0), glow=2.2)
row = 0
z = 5.2
while z < 24.0:
    n = int(8 + (27.0 - z) * 1.05 / 0.62)
    n = min(n, 40)
    for i in range(n):
        x = (i - (n - 1) / 2) * 0.66 + rng.uniform(-0.16, 0.16) + (row % 2) * 0.33
        half = (27 - z) * math.tan(math.radians(FOV / 2)) * W / H + 1
        if abs(x) > half:
            continue
        h = rng.uniform(1.55, 1.86) + (0.0 if z < 17 else -0.12)
        zz = z + rng.uniform(-0.15, 0.15)
        c = cloth[rng.integers(len(cloth))]
        s.place((x, 0, zz), y=rng.uniform(-18, 18), z=rng.uniform(-3, 3))
        q = curve([(0.13, h - 0.72 - 0.35), (0.2, h - 0.6), (0.23, h - 0.38), (0.2, h - 0.29), (0.09, h - 0.24), (0.06, h - 0.2), (0.058, h - 0.12)], 4)
        s.lathe(np.concatenate([[(0.17, 0.3)], q]), c, seg=14, sz=0.62)
        s.ball((0, h - 0.02, 0), 0.108, hair, 14, (0.92, 1.18, 1.05))
        if rng.random() < 0.3:  # long hair
            s.ball((0, h - 0.16, 0.05), 0.12, hair, 12, (0.95, 1.6, 0.6))
        r = rng.random()
        for sg in (-1, 1):
            sh = np.array([sg * 0.2, h - 0.33, 0])
            if r < 0.2 or (r < 0.5 and sg == (1 if i % 2 else -1)):
                e = sh + [sg * rng.uniform(0.03, 0.16), rng.uniform(0.16, 0.25), -0.08]
                w = e + [sg * rng.uniform(-0.1, 0.08), rng.uniform(0.22, 0.29), -0.05]
                s.tube(curve([sh, e, w], 5), [*np.linspace(0.062, 0.04, 11)], c, 8)
                s.ball(w + [0, 0.05, 0], 0.045, face, 10, (0.9, 1.3, 0.6))
                if r > 0.44:
                    s.box(w + [0, 0.12, 0.02], (0.085, 0.16, 0.012), black, 0.005)
                    s.box(w + [0, 0.12, 0.028], (0.075, 0.145, 0.003), glow, 0.001)
            else:
                s.tube(curve([sh, sh + [sg * 0.08, -0.28, 0], sh + [sg * 0.06, -0.55, -0.1]], 4), 0.052, c, 8)
    row += 1
    z += 0.95
s.place()
s.box((0, -0.05, 8), (60, 0.1, 50), s.mat('#120508', 0.35), 0.02)

lights += [
    lamp((-3.6, 5.3, -5.9), (-3.6, 4.0, 10), 1.8, np.array((1.0, 0.24, 0.14)) * 60, 0),
    lamp((3.6, 5.3, -5.9), (3.6, 4.0, 10), 1.8, np.array((1.0, 0.24, 0.14)) * 60, 0),
    lamp((-9, 9.6, 3.0), (-3, 1, 13), 0.4, np.array((1.0, 0.36, 0.2)) * 620, 2),
    lamp((9, 9.6, 3.0), (3, 1, 13), 0.4, np.array((1.0, 0.36, 0.2)) * 620, 2),
    lamp((0, 11, -8.5), (0, 2, 16), 0.8, np.array((1.0, 0.5, 0.25)) * 620, 1),
    # white light from the front of house, so metal, drums and speakers show their own colour
    lamp((-7, 11.0, 17.0), (-2, 3.5, -2), 1.3, np.array((1.0, 0.86, 0.76)) * 150, 2),
    lamp((7, 11.0, 17.0), (2, 3.5, -2), 1.3, np.array((1.0, 0.86, 0.76)) * 150, 2),
    lamp((0, 3.0, 9.0), (0, 10.5, -3), 1.6, np.array((1.0, 0.8, 0.68)) * 330, 1),
    # over the crowd, so heads and hands stand out
    lamp((0, 13.0, 9.0), (0, 1, 15), 2.5, np.array((1.0, 0.4, 0.26)) * 260, 0),
    # up the towers
    lamp((-9.6, 0.4, 5.0), (-11.3, 8, 0), 0.4, np.array((1.0, 0.5, 0.3)) * 420, 3),
    lamp((9.6, 0.4, 5.0), (11.3, 8, 0), 0.4, np.array((1.0, 0.5, 0.3)) * 420, 3),
    lamp((-5, 7.0, 13.0), (-10.2, 8, 1.9), 0.8, np.array((1.0, 0.75, 0.66)) * 330, 6),
    lamp((5, 7.0, 13.0), (10.2, 8, 1.9), 0.8, np.array((1.0, 0.75, 0.66)) * 330, 6),
]
t0 = time.time()
if SPP:
    im = render(s, W, H, SPP, EYE, LOOK, FOV, lights, base=((0.006, 0.001, 0.002), (0.02, 0.005, 0.008)), depth=6, clampv=6.0)
    np.save(sys.argv[1] + '.npy', im.astype(np.float32))
else:  # 0 samples: only do the haze and colour again
    im = np.load(sys.argv[1] + '.npy')
print('rendered', round(time.time() - t0, 1), sum(len(p[0]) for p in s.parts))

# light in the haze: a soft cone from every lamp
fwd = unit(LOOK - EYE)
right = unit(np.cross(fwd, [0, 1, 0]))
up = np.cross(right, fwd)
k = math.tan(math.radians(FOV / 2)) * W / H


def spot(p):
    d = p - EYE
    z = d @ fwd
    return np.array([(d @ right / z / k * 0.5 + 0.5) * W, H / 2 - d @ up / z / k * 0.5 * W]), z


haze = np.zeros((H, W, 3), np.float32)
Y, X = np.mgrid[0:H, 0:W].astype(np.float32)
for at, d, c in heads:
    a, za = spot(at)
    b, zb = spot(at + d * 9)
    v = b - a
    L = np.linalg.norm(v)
    v /= L
    al = (X - a[0]) * v[0] + (Y - a[1]) * v[1]
    ac = np.abs((X - a[0]) * -v[1] + (Y - a[1]) * v[0])
    wd = W * 0.0032 + np.clip(al, 0, None) * 0.075
    g = np.exp(-((ac / wd) ** 2) * 1.6) * (al > 0) * np.exp(-al / (L * 0.8)) * (W * 0.0032 / wd) ** 0.55
    haze += g[..., None] * np.array(c, np.float32) * 0.5
    r = np.hypot(X - a[0], Y - a[1]) / W
    haze += (np.exp(-((r / 0.004) ** 2)) * 1.4 + np.exp(-r / 0.012) * 0.28)[..., None] * np.array(c, np.float32)
smoke = ndimage.gaussian_filter(rng.standard_normal((H // 8, W // 8)), (W / 500, W / 190))
smoke = cv2.resize((smoke / smoke.std()).astype(np.float32), (W, H), interpolation=cv2.INTER_CUBIC)
# the beams pass in front of the screens without washing them out
lit = np.clip((ndimage.gaussian_filter(im[..., :3].max(2), W * 0.002) - 0.35) / 0.5, 0, 1) * ((Y > H * 0.27) & (Y < H * 0.72))
haze *= (0.85 - 0.6 * lit - 0.4 * np.clip((Y - H * 0.7) / (H * 0.1), 0, 1))[..., None]
haze *= np.clip(0.85 + 0.2 * smoke, 0.35, 1.4)[..., None]
away = render(s, W, H, 1, EYE, LOOK, FOV, lights, depths=True)
fog = np.where(away > 0, 1 - np.exp(-np.clip(away - 7, 0, 24) / 27), 0)  # smoke between the rows, lit by the screens
fog *= np.clip((Y - H * 0.7) / (H * 0.12), 0, 1) * np.exp(-(((X - W / 2) / (W * 0.42)) ** 2)) * np.clip(0.9 + 0.22 * smoke, 0.4, 1.4)
haze += fog[..., None] * np.array((0.11, 0.012, 0.016), np.float32)
im[..., :3] *= 1 + 1.5 * np.clip((Y - H * 0.74) / (H * 0.08), 0, 1)[..., None] * np.clip(1.2 - im[..., :3].max(2, keepdims=True), 0, 1)  # a longer exposure for the crowd
bright = np.clip(im[..., :3] - 0.9, 0, 3)
bloom = sum(ndimage.gaussian_filter(bright, (W * q, W * q, 0)) * f for q, f in ((0.0016, 0.2), (0.008, 0.11), (0.035, 0.08)))
light = haze + bloom
a = im[..., 3:4]
glowA = np.clip(light.max(2, keepdims=True) * 1.1, 0, 1)
A = a + (1 - a) * glowA
C = (im[..., :3] + light) / np.maximum(A, 1e-3)
o = develop(np.concatenate([C * A, A], 2), 1.45)
rgb = cv2.fastNlMeansDenoisingColored(o[..., :3].copy(), None, 6, 7, 5, 17).astype(np.float32)
calm = cv2.fastNlMeansDenoisingColored(o[..., :3].copy(), None, 24, 16, 5, 21)
calm = cv2.bilateralFilter(calm, 7, 26, 2.2).astype(np.float32)
# only the roof, speakers and towers: the screens have no grain, and the drums and the crowd need their detail
frame = np.where(np.abs(X - W / 2) > W * 0.335, np.clip((H * 0.745 - Y) / (H * 0.01), 0, 1), np.clip((H * 0.6 - Y) / (H * 0.02), 0, 1))
amps = (np.abs(np.abs(X - W / 2) - W * 0.182) < W * 0.0195) & (Y < H * 0.735)
m = 1 - ndimage.gaussian_filter(np.maximum(frame, amps) * (1 - lit), W * 0.0006)[..., None]
rgb = rgb * m + calm * (1 - m)
for q, f in ((W * 0.0004, 0.7), (W * 0.004, 0.16)):  # crisp edges, then a little local contrast
    rgb += (rgb - cv2.GaussianBlur(rgb, (0, 0), q)) * f
rgb = np.clip(rgb, 0, 255).astype(np.uint8)
Image.fromarray(np.dstack([rgb, o[..., 3]])).save(sys.argv[1])
b = Image.new('RGBA', (W, H), '#40011e')
b.alpha_composite(Image.open(sys.argv[1]))
b.convert('RGB').save(sys.argv[1].replace('.png', '-on.png'))
print('done', round(time.time() - t0, 1))
