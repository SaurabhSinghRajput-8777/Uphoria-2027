"""The things at the fest that carry a partner's name, one scene each. All stand on the same round plinth."""
import math
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter
from scipy import ndimage
from shapes import Scene, arc, curve, turn

LOGO = Image.open('public/assets/logo-white.webp').convert('RGBA')
LOGO = LOGO.crop(LOGO.getbbox())
WINE, PLUM, BLOOD, RED, EMBER, GOLD, CREAM, NIGHT = '#3d011d', '#51011f', '#8f0b21', '#c71c2c', '#f35824', '#e0a04a', '#f6ece4', '#1c0610'
font = lambda size, bold=False, ital=False: ImageFont.truetype(f"C:/Windows/Fonts/georgia{'b' if bold else 'i' if ital else ''}.ttf", size)
rng = np.random.default_rng(7)


def logo(im, cx, cy, w, colour=None):
    l = LOGO.resize((int(w), int(w * LOGO.height / LOGO.width)), Image.LANCZOS)
    if colour:
        l = Image.composite(Image.new('RGBA', l.size, colour), Image.new('RGBA', l.size, (0, 0, 0, 0)), l.getchannel('A'))
    im.alpha_composite(l, (int(cx - l.width / 2), int(cy - l.height / 2)))


def silk(w, h, dark=PLUM, mid=BLOOD, hot=RED, seed=0, amp=1.0):
    """The red waves of the site, as print."""
    c = lambda s: np.array([int(s[i : i + 2], 16) for i in (1, 3, 5)], float)
    y, x = np.mgrid[0:h, 0:w] / max(w, h)
    q = x * 0.8 + y * 1.25 + 0.13 * amp * np.sin(x * 5.2 + seed) + 0.09 * np.sin(y * 6.1 + x * 3 + seed * 2)
    a = (0.5 + 0.5 * np.sin(q * 8 + seed))[..., None] ** 2.2
    b = np.clip(0.5 + 0.5 * np.sin(q * 8 + seed + 0.5), 0, 1)[..., None] ** 14
    im = c(dark) * (1 - a) + c(mid) * a
    im = im * (1 - 0.75 * b) + c(hot) * 0.75 * b
    return Image.fromarray(np.concatenate([im, np.full((h, w, 1), 255.0)], 2).astype(np.uint8))


def words(im, xy, text, size, fill='#ffffff', anchor='mm', **k):
    ImageDraw.Draw(im).text(xy, text, font=font(size, **k), fill=fill, anchor=anchor)


def plinth(s):
    s.place()
    m = s.mat('#4c0719', 0.16, shine=1.3)
    s.lathe([(1.36, -0.2), (1.4, -0.17), (1.4, -0.04), (1.36, 0), (0, 0)], m, seg=160)
    s.lathe([(1.403, -0.125), (1.412, -0.115), (1.412, -0.095), (1.403, -0.085)], s.mat(GOLD, 0.22, 1), seg=160)


def cup():
    s = Scene()
    t = silk(2048, 1024, seed=1)
    logo(t, 1024, 520, 640)
    s.lathe([(0.4, 0.0), (0.42, 0.02), (0.6, 1.62), (0.6, 1.66)], s.mat(CREAM, 0.45, tex=t), uv=(0.1, 1.58))
    lid = s.mat('#f4efe9', 0.25)
    s.lathe([(0.63, 1.6), (0.645, 1.63), (0.645, 1.7), (0.62, 1.72), (0.57, 1.72), (0.55, 1.83), (0.52, 1.85), (0.46, 1.85), (0.44, 1.8), (0, 1.8)], lid)
    st = s.mat(EMBER, 0.3)
    s.tube(curve([(0.05, 0.3, 0), (0.12, 1.8, 0), (0.17, 2.18, 0), (0.24, 2.3, 0), (0.46, 2.38, 0)]), 0.045, st)
    return s


def bottle():
    s = Scene()
    t = silk(2048, 512, seed=3)
    logo(t, 1024, 256, 560)
    s.lathe([(0, 0.02), (0.3, 0.02), (0.4, 0.0), (0.46, 0.06), (0.465, 0.2), (0.44, 0.24), (0.465, 0.28), (0.465, 0.42), (0.44, 0.46), (0.465, 0.5), (0.465, 1.2), (0.45, 1.3), (0.36, 1.5), (0.24, 1.68), (0.19, 1.76), (0.19, 1.9)],
            s.mat('#eef6fa', 0.03, clear=1.0, shine=1.6))
    s.lathe([(0, 0.05), (0.38, 0.05), (0.42, 0.12), (0.42, 1.2), (0.34, 1.46), (0, 1.46)], s.mat('#cfe6f2', 0.03, clear=1.0))
    s.lathe([(0.474, 0.6), (0.474, 1.12)], s.mat(CREAM, 0.35, tex=t))
    s.lathe([(0.471, 1.12), (0.471, 0.6)], s.mat(BLOOD, 0.6))
    c = s.mat(RED, 0.35)
    s.lathe([(0.22, 1.86), (0.235, 1.88), (0.235, 2.05), (0.215, 2.08), (0, 2.08)], c)
    for a in range(0, 360, 12):
        s.box((0.236 * math.sin(math.radians(a)), 1.965, 0.236 * math.cos(math.radians(a))), (0.016, 0.15, 0.016), c, 0.006)
    s.lathe([(0.21, 1.8), (0.225, 1.81), (0.225, 1.84), (0.21, 1.85)], c)
    return s


def can():
    s = Scene()
    t = silk(2048, 1400, NIGHT, '#5a0a1c', EMBER, seed=5)
    d = ImageDraw.Draw(t)
    b = [(1024 + (x - 1060) * 0.62, 110 + (y - 130) * 0.42) for x, y in ((1130, 130), (900, 640), (1010, 640), (880, 1130), (1200, 520), (1070, 520), (1240, 130))]
    d.polygon(b, fill=EMBER)
    d.line(b + b[:1], fill='#ffb060', width=10, joint='curve')
    logo(t, 1024, 760, 700)
    al = s.mat('#d8d4d2', 0.2, 1)
    body = s.mat('#d8d4d2', 0.24, 1, tex=t, tex_metal=0.45, tex_rough=0.26)
    s.lathe([(0, 0.06), (0.32, 0.06), (0.4, 0), (0.45, 0.03)], al)
    s.lathe([(0.45, 0.03), (0.54, 0.16), (0.54, 2.0)], body, uv=(0.1, 2.02))
    s.lathe([(0.54, 2.0), (0.525, 2.07), (0.44, 2.2), (0.44, 2.24), (0.47, 2.26), (0.46, 2.29), (0.43, 2.28), (0.41, 2.2), (0, 2.2)], al)
    s.box((0, 2.215, 0.1), (0.2, 0.012, 0.28), al, 0.005)
    w = s.mat('#ffffff', 0.05, clear=0.8)
    for _ in range(150):  # cold drops
        a, y, r = rng.uniform(-1.5, 1.5), rng.uniform(0.3, 1.95), rng.uniform(0.006, 0.017)
        s.ball((0.54 * math.sin(a), y, 0.54 * math.cos(a)), r, w, 10, (1, 1.25, 0.8))
    return s


def snack():
    s = Scene()
    W, H = 900, 1240
    m = np.zeros((H, W), np.uint8)
    p = []
    for i in range(31):
        p.append((60 + i * 26, 30 + (i % 2) * 16))
    p += [(822, 300), (815, 620), (822, 940)]
    for i in range(31):
        p.append((840 - i * 26, 1210 - (i % 2) * 16))
    p += [(78, 940), (85, 620), (78, 300)]
    cv2.fillPoly(m, [np.array(p, np.int32)], 1)
    t = silk(W, H, BLOOD, RED, EMBER, seed=2)
    d = ImageDraw.Draw(t)
    d.rectangle((0, 0, W, 100), fill=GOLD)
    d.rectangle((0, H - 100, W, H), fill=GOLD)
    for x, y, r, a in ((300, 860, 150, 20), (520, 930, 170, -15), (640, 790, 120, 40)):  # crisps, as print
        q = Image.new('RGBA', (400, 400))
        e = ImageDraw.Draw(q)
        e.ellipse((200 - r, 200 - r * 0.72, 200 + r, 200 + r * 0.72), fill='#f3b64f', outline='#c97a22', width=8)
        for k in range(-3, 4):
            e.arc((200 - r + 16, 150 + k * 30 - 30, 200 + r - 16, 210 + k * 30), 20, 160, fill='#d98f2f', width=5)
        t.alpha_composite(q.rotate(a), (x - 200, y - 200))
    logo(t, 450, 420, 640)
    y, x = np.mgrid[0:H, 0:W]
    n = ndimage.gaussian_filter(rng.standard_normal((H, W)), 34) * 34 * 3.5
    near = np.exp(-((y - 100) / 130.0) ** 2) + np.exp(-((y - H + 100) / 130.0) ** 2)
    f = 0.018 * n + 0.016 * near * np.sin(x / 19.0 + 2.5 * np.sin(x / 70.0))
    f *= 1 - 0.75 * np.exp(-((y - 420) / 150.0) ** 2)
    ends = (y < 100) | (y > H - 100)
    f = np.where(ends, 0.012 * np.sin(y / 3.4), f)
    s.place((0, 1.12, 0), y=-12, x=-4)
    s.puff(m.astype(float), 1.56, 0.62, s.mat(RED, 0.24, 0.25, tex=t, tex_metal=0.2), f, edge=0.62)
    s.place()
    c = s.mat('#eaa63c', 0.55)
    for x, z, a, b in ((0.72, 0.72, 20, 10), (0.98, 0.42, 80, -14), (-0.86, 0.72, 140, 8)):
        u, v = np.meshgrid(np.linspace(0, 2 * np.pi, 50), np.linspace(0, 1, 14))
        X, Z = 0.24 * v * np.cos(u), 0.19 * v * np.sin(u)
        Y = 0.9 * X**2 - 1.2 * Z**2 + 0.055 + 0.006 * np.sin(X * 60)
        s.place((x, 0.02, z), y=a, x=b)
        s.grid(np.stack([X, Y, Z], 2), np.zeros((*X.shape, 2)), c, flip=True)
    return s


def skincare():
    s = Scene()
    t = Image.new('RGBA', (2048, 700), CREAM)
    logo(t, 1024, 330, 480, WINE)
    ImageDraw.Draw(t).rectangle((760, 480, 1288, 486), fill=GOLD)
    g = s.mat(GOLD, 0.2, 1)
    w = s.mat(CREAM, 0.3, tex=t)
    a = (-0.36, 0, -0.1)
    s.lathe([(0, 0), (0.38, 0), (0.42, 0.04), (0.42, 1.24), (0.38, 1.32), (0.2, 1.36), (0, 1.36)], w, a, uv=(0.1, 1.05))
    s.lathe([(0.2, 1.34), (0.21, 1.36), (0.21, 1.52), (0.19, 1.54), (0.07, 1.54), (0.07, 1.78), (0.13, 1.79), (0.15, 1.82), (0.15, 1.9), (0.13, 1.93), (0, 1.94)], g, a)
    s.tube(curve([(-0.36, 1.86, -0.05), (-0.3, 1.87, 0.12), (-0.24, 1.85, 0.28), (-0.22, 1.79, 0.33)]), 0.045, g)
    j = Image.new('RGBA', (2048, 420), BLOOD)
    logo(j, 1024, 215, 420)
    b = (0.5, 0, 0.32)
    s.lathe([(0, 0), (0.42, 0), (0.47, 0.05), (0.47, 0.36), (0.45, 0.4), (0, 0.4)], s.mat(BLOOD, 0.12, tex=j), b, uv=(0.0, 0.4))
    s.lathe([(0.475, 0.41), (0.49, 0.42), (0.49, 0.62), (0.46, 0.66), (0, 0.66)], g, b)
    return s


def makeup():
    s = Scene()
    g = s.mat(GOLD, 0.16, 1)
    n = s.mat(NIGHT, 0.12)
    r = s.mat('#b80f26', 0.28)
    for x, z, h in ((-0.62, 0.2, 1.0),):
        s.lathe([(0, 0), (0.24, 0), (0.25, 0.02), (0.25, 0.72), (0.24, 0.74), (0, 0.74)], n, (x, 0, z))
        s.lathe([(0.255, 0.3), (0.262, 0.31), (0.262, 0.36), (0.255, 0.37)], g, (x, 0, z))
        s.lathe([(0.2, 0.74), (0.2, 1.06), (0.19, 1.07), (0, 1.07)], g, (x, 0, z))
        th, v = np.meshgrid(np.linspace(0, 2 * np.pi, 97), np.linspace(0, 1, 60))
        top = 1.42 + 0.17 * np.cos(th)
        R = 0.155 * np.clip(1 - np.clip((v - 0.55) / 0.45, 0, 1) ** 1.0, 0, 1)
        Y = np.where(v < 0.55, 1.05 + (top - 1.05) * v / 0.55, 0)
        R = np.where(v < 0.55, 0.155, R)
        Y = np.where(v < 0.55, Y, 1.42 + 0.17 * np.cos(th) * R / 0.155 + 0.05 * (1 - (R / 0.155) ** 2))
        s.grid(np.stack([x + R * np.sin(th), Y, z + R * np.cos(th)], 2), np.zeros((*R.shape, 2)), r, flip=True)
    t = Image.new('RGBA', (900, 900), PLUM)
    t.alpha_composite(silk(900, 900, WINE, BLOOD, RED, seed=4))
    logo(t, 450, 450, 560)
    s.place((0.3, 0.13, 0.22), y=-14)
    s.lathe([(0, -0.1), (0.62, -0.1), (0.66, -0.06), (0.66, 0.0), (0.62, 0.03), (0.58, 0.03), (0.56, 0.0), (0, 0.0)], g)
    s.lathe([(0.55, 0.0), (0.53, 0.035), (0, 0.04)], s.mat('#e7a98d', 0.8))
    s.place((0.18, 0.78, -0.36), y=16, x=84)
    s.lathe([(0, -0.05), (0.62, -0.05), (0.66, -0.02), (0.66, 0.03), (0.62, 0.05), (0.575, 0.05), (0.565, 0.03), (0, 0.03)], g)
    s.lathe([(0.56, 0.035), (0, 0.036)], s.mat('#e9dfe0', 0.02, 1))
    e = Image.new('RGBA', (900, 340), (0, 0, 0, 0))
    logo(e, 450, 170, 860)
    s.R = s.R @ turn(x=-90)
    q = np.array([[(x, y, 0.038) for x in (-0.43, 0.43)] for y in (-0.1625, 0.1625)])
    s.grid(q, np.array([[(0.001, 0.001), (0.999, 0.001)], [(0.001, 0.999), (0.999, 0.999)]]), s.mat('#e9dfe0', 0.02, 1, tex=e, tex_rough=0.5))
    s.place()
    s.place((-0.1, 0.16, 0.86), z=90, y=18)
    s.lathe([(0, -0.4), (0.155, -0.4), (0.16, -0.38), (0.16, 0.38), (0.155, 0.4), (0, 0.4)], n)
    s.lathe([(0.163, 0.3), (0.168, 0.31), (0.168, 0.35), (0.163, 0.36)], g)
    return s


def grooming():
    s = Scene()
    k, g, st = s.mat('#26090f', 0.35), s.mat(GOLD, 0.2, 1), s.mat('#dcd8d6', 0.18, 1)
    t = Image.new('RGBA', (2048, 1500), '#26090f')
    logo(t, 1024, 880, 620)
    s.place((-0.3, 0, 0.05), y=10)
    s.lathe([(0, 0), (0.27, 0), (0.31, 0.04), (0.33, 0.4), (0.3, 0.9), (0.33, 1.5), (0.34, 1.56)], s.mat('#26090f', 0.3, tex=t), sz=0.72, uv=(0, 1.56))
    s.lathe([(0.345, 1.56), (0.352, 1.57), (0.352, 1.62), (0.345, 1.63)], g, sz=0.72)
    s.lathe([(0.34, 1.63), (0.33, 1.78), (0.3, 1.86), (0, 1.86)], st, sz=0.62)
    s.box((0, 1.93, 0.1), (0.62, 0.14, 0.05), st, 0.015)
    for i in range(19):
        s.box((-0.288 + i * 0.032, 2.03, 0.1), (0.017, 0.11, 0.035), st, 0.005)
    s.place((-0.3, 1.3, 0.05), y=10)
    s.R = s.R @ turn(x=90)
    s.lathe([(0.075, 0.2), (0.08, 0.25), (0.07, 0.265), (0, 0.265)], g)
    c = s.mat('#b9561c', 0.18)
    s.place((0.55, 0.98, 0.25), z=-14, y=-22, x=-6)
    s.box((-0.17, 0, 0), (0.18, 1.86, 0.085), c, 0.035)
    for i in range(38):
        s.box((0.1, -0.86 + i * 0.0465, 0), (0.38, 0.024 if i > 18 else 0.03, 0.055), c, 0.01) if i > 18 or i % 2 == 0 else None
    for y in (-0.9, 0.9):
        s.box((0.09, y, 0), (0.38, 0.06, 0.07), c, 0.02)
    return s


def perfume():
    s = Scene()
    t = Image.new('RGBA', (1000, 640), (0, 0, 0, 0))
    d = ImageDraw.Draw(t)
    d.rounded_rectangle((8, 8, 992, 632), 20, fill=CREAM, outline=GOLD, width=14)
    logo(t, 500, 300, 700, WINE)
    words(t, (500, 530), 'E A U   D E   P A R F U M', 40, WINE)
    s.place((0, 0.02, 0), y=-16)
    s.box((0, 0.78, 0), (1.3, 1.5, 0.62), s.mat('#fff2e8', 0.02, clear=1.0, shine=1.6), 0.1, seg=9)
    s.box((0, 0.68, 0), (1.12, 1.16, 0.44), s.mat('#ff9a4a', 0.02, clear=1.0), 0.05)
    s.tube([(0, 0.2, 0), (0, 1.6, 0)], 0.022, s.mat('#ffffff', 0.2))
    s.box((0, 0.7, 0.318), (0.94, 0.6, 0.012), s.mat(CREAM, 0.45, tex=t), 0.004)
    g = s.mat(GOLD, 0.15, 1)
    s.lathe([(0.24, 1.53), (0.25, 1.54), (0.25, 1.6), (0.24, 1.61)], g)
    s.lathe([(0.19, 1.6), (0.19, 1.68)], g)
    s.lathe([(0.25, 1.68), (0.27, 1.7), (0.27, 2.14), (0.25, 2.17), (0, 2.17)], s.mat('#4a0b19', 0.1, shine=1.5))
    s.lathe([(0.273, 1.73), (0.28, 1.735), (0.28, 1.77), (0.273, 1.775)], g)
    return s


def dress():
    s = Scene()
    satin = s.mat('#b01226', 0.3, shine=2.2)
    th, v = np.meshgrid(np.linspace(0, 2 * np.pi, 361), np.linspace(0, 1, 120))
    y = 1.42 - 1.4 * v
    r = 0.2 + 0.08 * v + 0.62 * v**2.1
    pl = 0.9 * np.sin(th * 11 + 1.3 * np.sin(th * 3) + v * 0.9) + 0.4 * np.sin(th * 23 + v * 2)
    r = r + 0.075 * pl * np.clip(v - 0.04, 0, 1) ** 1.1
    s.grid(np.stack([r * np.sin(th), y + 0.02 * pl * v**3, 0.86 * r * np.cos(th)], 2), np.stack([th / 6.283, v], 2), satin)
    q = curve([(0.2, 1.42), (0.225, 1.52), (0.285, 1.68), (0.32, 1.8), (0.3, 1.9), (0.285, 1.95)], 8)
    s.lathe(q, satin, sx=1.0, sz=0.72)
    g = s.mat(GOLD, 0.18, 1)
    s.lathe([(0.212, 1.39), (0.222, 1.4), (0.222, 1.46), (0.212, 1.47)], g, sz=0.86)
    sk = s.mat('#ead8c8', 0.7)
    s.lathe(curve([(0.28, 1.9), (0.28, 1.98), (0.25, 2.06), (0.14, 2.12), (0.09, 2.17), (0.085, 2.3)], 8), sk, sx=1.0, sz=0.7)
    s.lathe([(0.095, 2.3), (0.1, 2.31), (0.1, 2.34), (0.06, 2.36), (0.03, 2.39), (0.045, 2.42), (0.03, 2.45), (0, 2.455)], g)
    b = [(0.29 * math.sin(a), 1.95 + 0.03 * math.cos(2 * a), 0.212 * math.cos(a)) for a in np.linspace(0, 2 * np.pi, 80)]
    s.tube(b, 0.012, g, 8)
    for i in range(80):  # small stones along the waist and the hem of the top
        a = i / 80 * 6.283
        s.ball((0.226 * math.sin(a), 1.43, 0.195 * math.cos(a)), 0.012, g, 8)
    return s


def shirt():
    s = Scene()
    W, H = 1200, 1180
    im = Image.new('L', (W, H))
    left = curve([(455, 60), (330, 100), (225, 155), (40, 400)], 14).tolist() + [(205, 510)] + curve([(290, 420), (300, 620), (292, 860), (285, 1130)], 12).tolist()
    neck = curve([(745, 60), (690, 130), (600, 158), (510, 130), (455, 60)], 12).tolist()
    p = left + curve([(285, 1130), (440, 1150), (600, 1154), (760, 1150), (915, 1130)], 10).tolist() + [(W - x, y) for x, y in left[::-1]] + neck
    ImageDraw.Draw(im).polygon([tuple(q) for q in p], fill=255)
    m = np.asarray(im.filter(ImageFilter.GaussianBlur(3)), float) / 255
    t = Image.new('RGBA', (W, H), '#7d0c22')
    logo(t, 600, 420, 470)
    d = ImageDraw.Draw(t)
    c2 = curve([(765, 50), (700, 150), (600, 186), (500, 150), (435, 50)], 14)
    d.line([tuple(q) for q in c2], fill='#5c0618', width=6)
    for k in (1118, 1108):
        d.line([tuple(q) for q in curve([(285, k - 12), (440, k + 8), (600, k + 12), (760, k + 8), (915, k - 12)], 10)], fill='#5c0618', width=3)
    a = np.asarray(t).copy()
    weave = (np.indices((H, W)).sum(0) % 4 < 2)[..., None] * 7
    a[..., :3] = np.clip(a[..., :3].astype(int) + weave - 3, 0, 255)
    y, x = np.mgrid[0:H, 0:W]
    n = ndimage.gaussian_filter(rng.standard_normal((H, W)), (75, 26))
    n /= n.std()
    f = 0.018 * n * np.clip((y - 520) / 300, 0, 1)
    for (ax, ay), (bx, by), amp, wd in (((292, 440), (430, 620), 0.05, 20), ((292, 440), (520, 560), 0.04, 22), ((908, 440), (770, 640), 0.05, 20), ((908, 440), (690, 555), 0.04, 22), ((300, 200), (205, 440), 0.035, 18), ((900, 200), (995, 440), 0.035, 18), ((350, 1100), (400, 700), 0.045, 30), ((840, 1100), (800, 720), 0.045, 30), ((560, 1130), (590, 830), 0.035, 28)):
        L = math.hypot(bx - ax, by - ay)
        u = ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L
        v = ((x - ax) * (by - ay) - (y - ay) * (bx - ax)) / L
        f += amp * np.exp(-((v / wd) ** 2)) * np.clip(u / 40, 0, 1) * np.clip((L - u) / (L * 0.7), 0, 1)
    s.place((0, 1.27, 0), y=-10)
    s.puff(m, 2.02, 0.34, s.mat('#7d0c22', 0.85, tex=Image.fromarray(a), shine=0.5), f, edge=0.3, seg=420)
    cd = [(x / W * 2.02 - 1.01, (H / 2 - y) / W * 2.02) for x, y in curve([(752, 62), (694, 138), (600, 168), (506, 138), (448, 62)], 14)]
    s.tube([(x, y, 0.05 + 0.1 * math.exp(-((x / 0.18) ** 2))) for x, y in cd], 0.024, s.mat('#6a081c', 0.9, shine=0.4), 12)
    h = s.mat(GOLD, 0.2, 1)
    s.tube([(0, -1.27, -0.2), (0, 1.3, -0.2)], 0.025, h)
    s.tube([(0, 1.255, -0.2), (0, 1.255, 0.06)], 0.02, h)
    s.lathe([(0, 0), (0.4, 0), (0.41, 0.02), (0.05, 0.05)], h, (0, -1.27, -0.2))
    s.tube(curve([(0, 1.0, -0.02), (0, 1.12, -0.02), (0.06, 1.19, -0.02), (0.02, 1.27, -0.02), (-0.06, 1.23, -0.02)]), 0.017, h, 12)
    s.tube(curve([(-0.42, 0.79, -0.02), (0, 1.0, -0.02), (0.42, 0.79, -0.02)]), 0.03, s.mat('#6b3314', 0.35), 12)
    return s


def kettlebell():
    s = Scene()
    ir = s.mat('#2a1016', 0.42, 0.55)
    t = Image.new('RGBA', (2048, 1024), (0, 0, 0, 0))
    d = ImageDraw.Draw(t)
    d.rectangle((0, 400, 2048, 660), fill=RED)
    logo(t, 1024, 528, 480)
    c = (-0.22, 0.68, 0)
    s.lathe([(0, 0), (0.42, 0), (0.45, 0.03), (0.47, 0.12)], ir, (-0.22, 0, 0))
    s.ball(c, 0.7, s.mat('#2a1016', 0.42, 0.55, tex=t, tex_metal=0, tex_rough=0.35), 96)
    s.tube(curve([(-0.62, 1.16, 0), (-0.63, 1.45, 0), (-0.56, 1.78, 0), (-0.36, 1.9, 0), (-0.08, 1.9, 0), (0.12, 1.78, 0), (0.19, 1.45, 0), (0.18, 1.16, 0)]), 0.105, ir, 28)
    st = s.mat('#d8d3d1', 0.2, 1)
    s.place((0.62, 0.25, 0.72), y=28)
    s.tube([(-0.42, 0, 0), (0.42, 0, 0)], 0.05, st, 24)
    s.R = s.R @ turn(z=90)
    for sg in (-1, 1):
        for r, a, b, m in ((0.25, 0.2, 0.33, s.mat('#3a0a16', 0.5)), (0.2, 0.33, 0.43, s.mat(RED, 0.4))):
            q = [(0, a), (r - 0.02, a), (r, a + 0.02), (r, b - 0.02), (r - 0.02, b), (0, b)]
            s.lathe(q if sg > 0 else [(x, -y) for x, y in q[::-1]], m, seg=48)
    return s


def coins(s, at, n, m, r=0.2):
    for i in range(n):
        x, z = at[0] + rng.uniform(-0.012, 0.012), at[2] + rng.uniform(-0.012, 0.012)
        y = at[1] + i * 0.047
        s.lathe([(0, y), (r - 0.008, y), (r, y + 0.008), (r, y + 0.036), (r - 0.008, y + 0.044), (r - 0.03, y + 0.044), (r - 0.035, y + 0.038), (0, y + 0.038)], m, (x, 0, z), 64)


def phone():
    s = Scene()
    W, H = 900, 1860
    t = silk(W, H, NIGHT, PLUM, BLOOD, seed=6)
    d = ImageDraw.Draw(t)
    d.rounded_rectangle((330, 36, 570, 92), 28, fill='#000')
    logo(t, 450, 330, 560)
    d.rounded_rectangle((70, 560, 830, 1500), 60, fill=CREAM)
    d.ellipse((330, 650, 570, 890), fill='#1f9d5c')
    d.line([(392, 772), (436, 818), (512, 726)], fill='#fff', width=28, joint='curve')
    words(t, (450, 990), 'Payment done', 68, WINE, bold=True)
    words(t, (450, 1085), 'Uphoria 2027', 52, '#7a3044')
    d.line((150, 1160, 750, 1160), fill='#d9c3bd', width=4)
    r = np.random.default_rng(3)
    for i in range(15):
        for j in range(15):
            if r.random() < 0.5 or (i < 4 and j < 4) or (i > 10 and j < 4) or (i < 4 and j > 10):
                d.rectangle((345 + i * 14, 1210 + j * 14, 358 + i * 14, 1223 + j * 14), fill=WINE)
    d.rounded_rectangle((140, 1580, 760, 1700), 60, fill=EMBER)
    words(t, (450, 1638), 'Done', 58, '#fff', bold=True)
    s.place((-0.12, 1.1, 0), y=17, x=-4)
    fr = s.mat('#c9a08e', 0.22, 1)
    s.box((0, 0, 0), (1.06, 2.14, 0.11), fr, 0.13, seg=10)
    s.box((0, 0, 0.052), (1.02, 2.1, 0.012), s.mat('#050204', 0.05), 0.11, seg=10)
    s.box((0, 0, 0.0585), (0.97, 2.05, 0.003), s.mat('#000000', 0.08, tex=t), 0.0014)
    for y, h in ((0.45, 0.24), (0.1, 0.16), (-0.12, 0.16)):
        s.box((0.535, y, 0), (0.02, h, 0.05), fr, 0.008)
    s.place()
    g = s.mat(GOLD, 0.2, 1)
    coins(s, (0.82, 0, 0.35), 8, g)
    coins(s, (0.62, 0, 0.78), 4, g)
    coins(s, (1.06, 0, 0.72), 2, g)
    return s


def cards():
    s = Scene()
    W, H = 1400, 880

    def face(seed, a, b, c, dark):
        t = silk(W, H, a, b, c, seed=seed)
        d = ImageDraw.Draw(t)
        d.rounded_rectangle((110, 300, 300, 445), 24, fill='#e6bd72', outline='#a87528', width=4)
        for q in ((110, 350, 180, 350), (110, 395, 180, 395), (230, 350, 300, 350), (230, 395, 300, 395), (180, 300, 180, 445), (230, 300, 230, 445)):
            d.line(q, fill='#a87528', width=4)
        for k in range(4):
            d.arc((330 - k * 24, 372 - 30 - k * 24, 370 + k * 24, 372 + 30 + k * 24), -48, 48, fill='#fff', width=9)
        logo(t, 1050, 180, 480)
        words(t, (110, 600), '2027   1402   1502   1602', 74, '#fff', 'lm')
        words(t, (110, 760), 'UPHORIA FEST CARD', 44, '#fff', 'lm')
        words(t, (1290, 760), '02/27', 44, '#fff', 'rm')
        return t

    s.place((0.1, 1.14, -0.18), z=13, y=18, x=-4)
    s.box((0, 0, 0), (2.05, 1.29, 0.035), s.mat(GOLD, 0.25, 0.7, tex=face(2, '#7a3410', '#c9651f', '#ffbf6b', 0), tex_metal=0.35), 0.016)
    s.place((-0.08, 0.82, 0.32), z=-6, y=15, x=-5)
    s.box((0, 0, 0), (2.05, 1.29, 0.035), s.mat(PLUM, 0.2, 0.2, tex=face(7, NIGHT, '#6b0a1e', RED, 0), tex_metal=0.15), 0.016)
    s.place()
    coins(s, (0.95, 0, 0.78), 6, s.mat(GOLD, 0.2, 1), 0.17)
    return s


def badge():
    s = Scene()
    W, H = 900, 1240
    t = Image.new('RGBA', (W, H), CREAM)
    t.paste(silk(W, 620, seed=8), (0, 0))
    logo(t, 450, 360, 700)
    words(t, (450, 760), 'FESTIVAL PASS', 84, WINE, bold=True)
    words(t, (450, 860), '14, 15 and 16 February 2027', 48, '#7a3044')
    d = ImageDraw.Draw(t)
    r = np.random.default_rng(5)
    x = 150
    while x < 740:
        w = int(r.choice([5, 8, 12, 18]))
        d.rectangle((x, 950, x + w, 1130), fill=NIGHT)
        x += w + int(r.choice([6, 9, 13]))
    s.place((0, 0.99, 0.1), y=15, x=-2)
    s.box((0, 0, 0), (1.3, 1.79, 0.03), s.mat(CREAM, 0.4, tex=t), 0.014)
    g = s.mat('#d9d4d2', 0.18, 1)
    s.box((0, 1.0, 0.0), (0.3, 0.1, 0.07), g, 0.025)
    s.tube([(x, y, 0.0) for x, y in arc(0, 1.12, 0.075, 0.1, 0, 351, 40)], 0.02, g, 12, close=True)
    b = Image.new('RGBA', (2048, 160), RED)
    for i in range(6):
        logo(b, 170 + i * 341, 80, 230)

    def ribbon(line, wd=0.13):
        p = curve(line, 24)
        n = np.gradient(p, axis=0)
        n /= np.linalg.norm(n, axis=1, keepdims=True)
        side = np.cross(n, [0, 0, 1.0])
        side /= np.maximum(np.linalg.norm(side, axis=1, keepdims=True), 1e-6)
        P = np.stack([p - side * wd / 2, p + side * wd / 2], 1)
        L = np.linspace(0, 1, len(p))
        s.grid(P, np.stack(np.broadcast_arrays(L[:, None], np.array([[0.0, 1.0]])), 2), rb)

    rb = s.mat(RED, 0.5, tex=b, shine=1.4)
    ribbon([(0.02, 1.16, 0.02), (0.2, 1.36, 0.03), (0.42, 1.58, -0.05), (0.38, 1.7, -0.12), (0.2, 1.78, -0.15), (0, 1.8, -0.15)])
    ribbon([(-0.02, 1.16, 0.0), (-0.2, 1.36, 0.0), (-0.42, 1.58, -0.08), (-0.38, 1.7, -0.13), (-0.2, 1.78, -0.15), (0, 1.8, -0.15)])
    return s


def gift():
    s = Scene()
    t = silk(1100, 760, PLUM, BLOOD, RED, seed=9)
    side = silk(1100, 760, PLUM, BLOOD, RED, seed=11)
    s.place(y=-24)
    b = s.mat(BLOOD, 0.35, tex=t)
    s.box((0, 0.56, 0), (1.56, 1.12, 1.3), b, 0.02, side=s.mat('#7a0b20', 0.35))
    s.box((0, 1.24, 0), (1.68, 0.3, 1.42), s.mat('#a01226', 0.32), 0.025)
    g = s.mat('#e9a94f', 0.3, 0.55)
    for z in (0.652, -0.652):
        s.box((0, 0.55, z), (0.26, 1.08, 0.012), g, 0.004)
    for z in (0.712, -0.712):
        s.box((0, 1.24, z), (0.26, 0.305, 0.012), g, 0.004)
    for x in (0.782, -0.782):
        s.box((x, 0.55, 0), (0.012, 1.08, 0.26), g, 0.004)
        s.box((x * 1.077, 1.24, 0), (0.012, 0.305, 0.26), g, 0.004)
    s.box((0, 1.394, 0), (0.26, 0.012, 1.43), g, 0.004)
    s.box((0, 1.396, 0), (1.69, 0.012, 0.26), g, 0.004)

    def loop(a, tilt, size, wd=0.24):
        u = np.linspace(0, 1, 60)
        x = size * np.sin(np.pi * u) ** 0.8 * (1 - 0.0 * u)
        y = 0.24 * size * np.sin(2 * np.pi * u) + tilt * x
        w = wd * (0.35 + 0.65 * np.sin(np.pi * u) ** 0.6)
        q = np.stack([x, y, np.zeros_like(x)], 1)
        P = np.stack([q + np.outer(w / 2, [0, 0, k]) for k in np.linspace(-1, 1, 9)], 1)
        P[..., 1] += 0.02 * np.cos(np.linspace(-1, 1, 9) * 4)[None]
        s.grid(P @ turn(y=a).T + [0, 1.45, 0], np.zeros((*P.shape[:2], 2)), g)

    for a, ti, z in ((0, 0.42, 0.62), (180, 0.42, 0.62), (62, 0.75, 0.5), (242, 0.75, 0.5), (122, 0.75, 0.5), (302, 0.75, 0.5)):
        loop(a, ti, z)
    s.ball((0, 1.5, 0), 0.12, g, 32, (1, 0.8, 1))
    c = Image.new('RGBA', (700, 420), CREAM)
    logo(c, 350, 210, 540, WINE)
    s.place(turn(y=-24) @ [0.44, 0.62, 0.69], y=-24, z=-7)
    s.box((0, 0, 0), (0.62, 0.37, 0.018), s.mat(CREAM, 0.5, tex=c), 0.008)
    s.tube(curve([(-0.27, 0.12, 0.01), (-0.33, 0.35, -0.02), (-0.36, 0.6, -0.03)]), 0.009, s.mat(GOLD, 0.3, 0.8), 8)
    return s


def trophy():
    s = Scene()
    g = s.mat('#e2a13f', 0.14, 1)
    cup_ = curve([(0.07, 0.86), (0.1, 0.92), (0.3, 1.04), (0.46, 1.3), (0.53, 1.62), (0.56, 2.0), (0.6, 2.12)], 10)
    s.lathe(np.concatenate([cup_, [(0.615, 2.13), (0.6, 2.15), (0.56, 2.12)], curve([(0.54, 2.0), (0.5, 1.62), (0.42, 1.32), (0.0, 1.1)], 8)]), g, seg=128)
    s.lathe(curve([(0.34, 0.44), (0.3, 0.5), (0.14, 0.56), (0.08, 0.66), (0.075, 0.72)], 10), g)
    s.ball((0, 0.78, 0), 0.115, g, 40, (1, 0.8, 1))
    for sg in (-1, 1):
        s.tube(curve([(sg * 0.55, 1.95, 0), (sg * 0.78, 2.02, 0), (sg * 0.95, 1.88, 0), (sg * 0.92, 1.6, 0), (sg * 0.72, 1.38, 0), (sg * 0.45, 1.27, 0)]), 0.045, g, 20)
        s.ball((sg * 0.55, 1.95, 0), 0.07, g, 20)
    for i in range(26):  # a bead rim
        a = i / 26 * 6.283
        s.ball((0.47 * math.sin(a), 1.32, 0.47 * math.cos(a)), 0.024, g, 10)
    w = s.mat('#33060f', 0.14, shine=1.4)
    s.box((0, 0.2, 0), (1.05, 0.4, 0.85), w, 0.03)
    s.box((0, 0.42, 0), (0.86, 0.06, 0.7), w, 0.02)
    t = Image.new('RGBA', (900, 330), '#e8b45c')
    logo(t, 450, 165, 560, '#33060f')
    s.box((0, 0.2, 0.43), (0.78, 0.29, 0.012), s.mat('#e8b45c', 0.25, 0.8, tex=t, tex_metal=0.6), 0.004)
    h = [(16 * math.sin(a) ** 3, 13 * math.cos(a) - 5 * math.cos(2 * a) - 2 * math.cos(3 * a) - math.cos(4 * a)) for a in np.linspace(0, 2 * np.pi, 60)[:-1]]
    s.place((0, 1.75, 0.54), x=-5)
    s.plate(np.array(h)[::-1] * 0.0125, 0.05, s.mat(RED, 0.15, shine=1.5), bevel=0.015)
    return s


def night():
    """A sign with a neon moon."""
    s = Scene()
    k, g = s.mat('#2a0712', 0.3), s.mat(GOLD, 0.25, 1)
    o = arc(0, 0, 0.8, 0.8, 52, 308, 60)
    a = math.radians(52)
    X, Y = 0.8 * math.cos(a), 0.8 * math.sin(a)
    cx = 0.36
    r = math.hypot(X - cx, Y)
    b = math.degrees(math.atan2(Y, X - cx))
    m = o + arc(cx, 0, r, r, 360 - b, b, 50)[1:-1]
    s.place((-0.02, 1.36, 0), z=18, y=-12)
    s.plate(m, 0.16, s.mat('#6b0a1e', 0.35), side=g, bevel=0.03)
    glow = s.mat((1.0, 0.42, 0.13), glow=5.0)
    for line in (arc(0, 0, 0.73, 0.73, 66, 294, 60), arc(cx, 0, r + 0.07, r + 0.07, 360 - b - 14, b + 14, 60)):
        s.tube([(x, y, 0.12) for x, y in line], 0.018, glow, 12)
    bulb = s.mat((1.0, 0.66, 0.32), glow=6.0)
    for i in range(13):
        t = math.radians(84 + i * 16)
        s.ball((0.58 * math.cos(t) - 0.02, 0.58 * math.sin(t), 0.1), 0.034, bulb, 14)
    s.place((0.3, 1.5, 0.05), y=-12)
    st = [((0.3 if i % 2 == 0 else 0.115) * math.cos(math.radians(90 + i * 36)), (0.3 if i % 2 == 0 else 0.115) * math.sin(math.radians(90 + i * 36))) for i in range(10)]
    s.plate(st, 0.1, s.mat('#e8a040', 0.2, 0.9), bevel=0.02)
    s.place()
    t = silk(1300, 420, NIGHT, PLUM, BLOOD, seed=3)
    logo(t, 650, 210, 720)
    s.place((0, 0.3, 0.32), y=-12)
    s.box((0, 0, 0), (1.62, 0.56, 0.16), k, 0.04)
    s.box((0, 0, 0.078), (1.4, 0.4, 0.02), s.mat(WINE, 0.3, tex=t), 0.006)
    for i in range(20):
        for y in (-0.24, 0.24):
            s.ball((-0.74 + i * 0.078, y, 0.085), 0.018, bulb, 10)
    s.place((0, 0, -0.02), y=-12)
    s.tube([(-0.2, 0.0, 0), (-0.2, 0.7, 0)], 0.04, g)
    return s


def stall():
    s = Scene()
    s.place(y=-20)
    wd, g = s.mat('#6b3516', 0.5), s.mat(GOLD, 0.3, 1)
    for i in range(11):  # planks
        s.box((-0.95 + i * 0.19, 0.4, 0.42), (0.18, 0.78, 0.05), wd, 0.01)
    s.box((0, 0.83, 0.22), (2.2, 0.06, 0.62), s.mat('#8a4a20', 0.35), 0.02)
    for x in (-1.0, 1.0):
        s.box((x, 0.4, 0.05), (0.05, 0.78, 0.7), wd, 0.01)
        for z in (-0.4, 0.42):
            s.tube([(x, 0, z), (x, 1.96 if z < 0 else 1.7, z)], 0.032, g, 16)
    s.box((0, 0.95, -0.42), (2.0, 1.9, 0.03), s.mat('#560a1c', 0.6), 0.01)
    t = silk(1400, 420, PLUM, BLOOD, RED, seed=2)
    logo(t, 700, 210, 800)
    s.box((0, 0.42, 0.455), (1.5, 0.5, 0.02), s.mat(BLOOD, 0.4, tex=t), 0.006)
    A, B = s.mat('#c4182b', 0.65), s.mat(CREAM, 0.65)
    n = 12
    for i in range(n):  # the awning, strip by strip
        x0, x1 = -1.14 + i * 2.28 / n, -1.14 + (i + 1) * 2.28 / n
        u, v = np.meshgrid(np.linspace(0, 1, 12), np.linspace(0, 1, 24))
        X = x0 + (x1 - x0) * u
        Z = -0.46 + 1.24 * v
        Y = 2.1 - 0.42 * v - 0.16 * v**2 - 0.03 * np.sin(np.pi * v) * np.sin(np.pi * u)
        s.grid(np.stack([X, Y, Z], 2), np.zeros((*X.shape, 2)), A if i % 2 else B)
        q = [(x0, 0), *[(x, y) for x, y in arc((x0 + x1) / 2, -0.1, (x1 - x0) / 2, 0.085, 180, 360, 14)], (x1, 0)]
        P = np.array([[(x0 + (x1 - x0) * a, 1.52, 0.785), (x0 + (x1 - x0) * a, 1.42 - 0.075 * math.sin(math.pi * a), 0.8)] for a in np.linspace(0, 1, 14)])
        s.grid(P, np.zeros((14, 2, 2)), A if i % 2 else B)
    bulb = s.mat((1.0, 0.68, 0.34), glow=7.0)
    for i in range(12):
        x = -1.0 + i * 0.182
        s.ball((x, 1.36 - 0.05 * abs(math.sin(i * math.pi / 3)), 0.7), 0.03, bulb, 12)
    s.tube([(-1.05 + i * 0.0525, 1.4 - 0.05 * abs(math.sin(i * math.pi / 12)), 0.7) for i in range(41)], 0.006, s.mat(NIGHT, 0.5), 6)
    r, w = s.mat(RED, 0.35), s.mat(CREAM, 0.4)
    for i, x in enumerate((-0.8, -0.6, -0.4)):
        s.lathe([(0, 0.86), (0.055, 0.86), (0.08, 1.06), (0.085, 1.07), (0.085, 1.09), (0, 1.09)], r if i % 2 else w, (x, 0, 0.3), 32)
        s.tube([(x + 0.01, 1.08, 0.3), (x + 0.04, 1.22, 0.3)], 0.008, s.mat(EMBER, 0.4), 8)
    s.box((0.1, 0.95, 0.24), (0.42, 0.18, 0.28), s.mat('#a8622b', 0.6), 0.012)
    for i in range(16):
        s.ball((-0.04 + (i % 4) * 0.095, 1.05 + (i // 8) * 0.03, 0.15 + (i // 4 % 2) * 0.1), 0.055, s.mat('#e2792a' if i % 3 else '#c4182b', 0.35), 16)
    s.lathe([(0, 0.86), (0.13, 0.86), (0.15, 0.88), (0.15, 1.14), (0.13, 1.16), (0, 1.17)], g, (0.66, 0, 0.26), 40)
    return s


def key():
    s = Scene()
    g = s.mat('#dca04a', 0.2, 1)
    t = silk(1240, 760, '#4a0a14', '#6f1020', '#8f1a2a', seed=4)
    d = ImageDraw.Draw(t)
    for i in range(46):  # stitches
        d.line((70 + i * 24, 44, 84 + i * 24, 44), fill='#f0c07a', width=6)
        d.line((70 + i * 24, 716, 84 + i * 24, 716), fill='#f0c07a', width=6)
    logo(t, 660, 330, 760)
    words(t, (660, 600), 'WELCOME, GUEST', 62, '#f6dcb8')
    o = [(0.86, -0.46), *arc(0.86, 0.4, 0.06, 0.06, 0, 90, 6), (-0.55, 0.46), (-0.86, 0.2), (-0.86, -0.2), (-0.55, -0.46)]
    s.place((0.1, 0.62, 0.42), z=-7, y=14, x=-4)
    s.plate(o, 0.07, s.mat('#6f1020', 0.55, tex=t), side=s.mat('#4a0a14', 0.6), bevel=0.02, holes=[arc(-0.68, 0, 0.07, 0.07, 0, 360, 25)[:-1]], uvbox=(-0.86, -0.46, 0.92, 0.46))
    s.place((-0.68, 1.0, 0.36), y=30)
    s.tube([(x, y, 0) for x, y in arc(0, 0, 0.32, 0.32, 0, 353, 60)], 0.026, g, 14, close=True)
    s.place((-0.02, 1.5, 0.05), z=-34, y=-16)
    k = 0.06
    o = arc(0, 0, 0.36, 0.36, 10, 350, 44) + [(0.86, -k), (0.86, -0.27), (0.95, -0.27), (0.95, -0.19), (1.01, -0.19), (1.01, -0.32), (1.12, -0.32), (1.12, -k), (1.22, -k), (1.26, 0), (1.22, k)]
    s.plate(o, 0.09, g, bevel=0.022, holes=[arc(-0.02, 0, 0.22, 0.22, 0, 360, 37)[:-1]])
    s.place((-0.02, 1.5, 0.05), z=-34, y=-16)
    s.R = s.R @ turn(z=90)
    for y in (-0.42, -0.5):
        s.lathe([(0.06, y - 0.025), (0.085, y - 0.015), (0.085, y + 0.015), (0.06, y + 0.025)], g, seg=32)
    return s


def mic():
    s = Scene()
    s.place((0, 0, 0), z=0, y=-20)
    k, st = s.mat('#26090f', 0.4), s.mat('#cfc9c7', 0.25, 1)
    s.lathe([(0, 0), (0.42, 0), (0.44, 0.02), (0.44, 0.05), (0.4, 0.075), (0.06, 0.09), (0.045, 0.12), (0.045, 0.3)], s.mat('#33060f', 0.25), seg=96)
    s.lathe([(0.1, 0.22), (0.12, 0.25), (0.16, 0.8), (0.2, 1.12), (0.22, 1.2)], k)
    s.lathe([(0.225, 1.62), (0.24, 1.64), (0.24, 1.7), (0.225, 1.72)], st)
    s.lathe([(0.2, 1.1), (0.21, 1.66)], k)
    s.ball((0, 1.98, 0), 0.315, s.mat('#170409', 0.8), 48)
    for i in range(-6, 7):  # the wire grille
        a = i / 7 * math.pi / 2
        r = 0.33 * math.cos(a)
        s.tube([(r * math.sin(b), 1.98 + 0.33 * math.sin(a), r * math.cos(b)) for b in np.linspace(0, 2 * np.pi, 64)[:-1]], 0.0075, st, 6, close=True)
    for j in range(26):
        b = j / 26 * math.pi * 2
        s.tube([(0.33 * math.cos(a) * math.sin(b), 1.98 + 0.33 * math.sin(a), 0.33 * math.cos(a) * math.cos(b)) for a in np.linspace(-1.35, 1.5, 26)], 0.0075, st, 6)
    s.lathe([(0.332, 1.95), (0.347, 1.96), (0.347, 2.0), (0.332, 2.01)], st)
    t = silk(900, 640, BLOOD, RED, EMBER, seed=1)
    logo(t, 450, 320, 760)
    m = s.mat(RED, 0.3, tex=t)
    for a in (0, 90, 180, 270):
        R = s.R
        s.R = R @ turn(y=a)
        s.box((0, 1.22, 0.43), (0.9, 0.62, 0.03), m, 0.014)
        s.R = R
    s.box((0, 1.22, 0), (0.88, 0.58, 0.86), s.mat('#7d0c22', 0.4), 0.03)
    s.box((0, 1.53, 0), (0.9, 0.012, 0.9), s.mat('#a01226', 0.4), 0.005)
    return s


def truck():
    s = Scene()
    s.place((0.06, 0, 0), y=-28)
    t = silk(1700, 1000, PLUM, BLOOD, EMBER, seed=6)
    logo(t, 850, 460, 1080)
    b = [(1460, 120), (1370, 330), (1430, 330), (1370, 520), (1530, 270), (1460, 270), (1520, 120)]
    ImageDraw.Draw(t).polygon(b, fill='#ffb347')
    s.box((-0.3, 0.95, 0), (1.66, 1.0, 0.86), s.mat(BLOOD, 0.3, tex=t), 0.03, side=s.mat('#6f0a1e', 0.35))
    fr, ch = s.mat('#1c0a10', 0.5), s.mat('#d6d0ce', 0.2, 1)
    s.box((0.06, 0.36, 0), (2.4, 0.1, 0.7), fr, 0.02)
    for x in np.linspace(-1.1, 0.5, 9):
        s.box((x, 1.47, 0), (0.05, 0.04, 0.88), ch, 0.01)
    cab = [(0.0, 0.0), (0.64, 0.0), (0.68, 0.06), (0.67, 0.42), (0.52, 0.86), (0.46, 0.92), (0.0, 0.92)]
    c = s.mat('#e4572a', 0.2, shine=1.5)
    R, A = s.R, s.at
    s.at = A + R @ np.array([0.6, 0.38, 0])
    s.plate(cab, 0.82, c, bevel=0.05)
    gl = s.mat('#12060c', 0.03, shine=2)
    s.plate([(0.12, 0.48), (0.58, 0.48), (0.46, 0.8), (0.12, 0.8)], 0.835, gl, bevel=0.006)
    s.box((0.2, 0.36, 0.415), (0.1, 0.02, 0.02), ch, 0.006)
    s.tube([(0.05, 0.08, 0.413), (0.05, 0.86, 0.413)], 0.005, fr, 6)
    ws = np.array([[(0.665, 0.45, z), (0.53, 0.84, z)] for z in np.linspace(-0.34, 0.34, 6)]) + [0.012, 0.004, 0]
    s.grid(ws, np.zeros((6, 2, 2)), gl)
    s.at = A
    lampm = s.mat((1.0, 0.86, 0.6), glow=5.0)
    for z in (-0.28, 0.28):
        s.box((1.285, 0.56, z), (0.03, 0.1, 0.16), lampm, 0.012)
    s.box((1.3, 0.42, 0), (0.08, 0.1, 0.84), ch, 0.02)
    s.box((1.285, 0.56, 0), (0.02, 0.12, 0.34), fr, 0.006)
    ti = s.mat('#140a0c', 0.75)
    for x in (-0.86, -0.42, 0.92):
        for sg in (-1, 1):
            s.at = A + R @ np.array([x, 0.24, sg * 0.36])
            s.R = R @ turn(x=90 * sg)
            s.lathe([(0.12, 0.0), (0.21, 0.0), (0.24, 0.025), (0.24, 0.11), (0.21, 0.135), (0.15, 0.135)], ti, seg=56)
            s.lathe([(0.155, 0.13), (0.15, 0.11), (0.08, 0.09), (0.07, 0.13), (0, 0.13)], ch, seg=40)
            for i in range(6):
                q = i / 6 * 6.283
                s.ball((0.11 * math.sin(q), 0.105, 0.11 * math.cos(q)), 0.014, ch, 8)
            s.R, s.at = R, A
    s.tube(curve([(-1.13, 0.6, 0.2), (-1.3, 0.3, 0.3), (-1.2, 0.05, 0.5), (-0.7, 0.03, 0.62), (0.0, 0.03, 0.7), (0.5, 0.03, 0.62)]), 0.024, s.mat(EMBER, 0.45), 12)
    return s


def truss(s, a, b, w, m, r=0.018, n=8):
    """A square lattice beam."""
    a, b = np.asarray(a, float), np.asarray(b, float)
    d = (b - a) / np.linalg.norm(b - a)
    u = np.cross(d, [0, 0, 1.0])
    u = u / np.linalg.norm(u) if np.linalg.norm(u) > 1e-6 else np.array([1.0, 0, 0])
    v = np.cross(d, u)
    c = [(u * i + v * j) * w / 2 for i, j in ((1, 1), (1, -1), (-1, -1), (-1, 1))]
    for q in c:
        s.tube([a + q, b + q], r, m, 10)
    for i in range(4):
        p, q = c[i], c[(i + 1) % 4]
        for k in range(n):
            x, y = a + (b - a) * k / n, a + (b - a) * (k + 1) / n
            s.tube([x + (p if k % 2 else q), y + (q if k % 2 else p)], r * 0.55, m, 6)


def gate():
    s = Scene()
    s.place(y=15)
    al = s.mat('#c9c3c1', 0.28, 1)
    for x in (-0.92, 0.92):
        truss(s, (x, 0.04, 0), (x, 1.95, 0), 0.24, al, 0.016, 9)
        s.box((x, 0.03, 0), (0.42, 0.05, 0.42), al, 0.012)
    truss(s, (-1.1, 1.86, 0), (1.1, 1.86, 0), 0.24, al, 0.016, 10)
    t = silk(1900, 480, PLUM, BLOOD, RED, seed=10)
    logo(t, 950, 240, 1000)
    s.box((0, 1.82, 0.17), (2.1, 0.53, 0.05), s.mat(BLOOD, 0.6, tex=t, shine=0.6), 0.015)
    v = silk(240, 1000, PLUM, BLOOD, EMBER, seed=2)
    for x in (-0.92, 0.92):
        s.box((x, 0.8, 0.16), (0.3, 1.26, 0.02), s.mat(BLOOD, 0.6, tex=v, shine=0.6), 0.006)
    bulb = s.mat((1.0, 0.68, 0.34), glow=7.0)
    for i in range(22):
        for y in (1.53, 2.11):
            s.ball((-1.03 + i * 0.098, y, 0.2), 0.02, bulb, 10)
    u, w = np.meshgrid(np.linspace(-1, 1, 24), np.linspace(-0.6, 1.1, 40))
    s.grid(np.stack([0.42 * u, np.full_like(u, 0.012) + 0.004 * np.sin(w * 30), w], 2)[::-1], np.zeros((*u.shape, 2)), s.mat('#c4182b', 0.95, shine=0.3))
    g = s.mat(GOLD, 0.18, 1)
    for x in (-0.55, 0.55):
        for z in (0.12, 0.82):
            s.lathe([(0, 0), (0.1, 0), (0.105, 0.015), (0.03, 0.04), (0.018, 0.06), (0.018, 0.5)], g, (x, 0, z), 40)
            s.ball((x, 0.53, z), 0.04, g, 24)
        s.tube(curve([(x, 0.47, 0.12), (x, 0.36, 0.34), (x, 0.34, 0.47), (x, 0.36, 0.6), (x, 0.47, 0.82)]), 0.022, s.mat('#8f0b21', 0.8), 14)
    return s


# role on the page: (file, scene, camera height, size)
THINGS = {
    'Powered By Partner': ('power', truck, 1.7, 1.0), 'Associate Partner': ('associate', gate, 1.5, 1.0), 'Night Partner': ('night', night, 1.5, 1.0),
    'Event Partner': ('event', trophy, 1.6, 1.0), 'Campus Stalls': ('stalls', stall, 1.7, 0.93), 'Hospitality Partner': ('hospitality', key, 1.8, 1.0),
    'Media Partner': ('media', mic, 1.6, 1.0), 'Beverage Partner': ('beverage', cup, 1.7, 1.0), 'Hydration Partner': ('hydration', bottle, 1.6, 1.0),
    'Energy Drink Partner': ('energy', can, 1.8, 1.0), 'Snack Partner': ('snack', snack, 1.7, 1.0), 'Skincare Partner': ('skincare', skincare, 1.8, 1.0),
    'Makeup Partner': ('makeup', makeup, 2.0, 1.0), 'Grooming Partner': ('grooming', grooming, 1.7, 1.0), 'Fragrance Partner': ('fragrance', perfume, 1.7, 1.0),
    'Fashion Partner': ('fashion', dress, 1.6, 1.0), 'Merchandise Partner': ('merchandise', shirt, 1.5, 0.92), 'Fitness Partner': ('fitness', kettlebell, 1.9, 1.0),
    'Payment Partner': ('payment', phone, 1.6, 1.0), 'Banking Partner': ('banking', cards, 1.6, 1.0), 'Printing Partner': ('printing', badge, 1.6, 0.84),
    'Gifting Partner': ('gifting', gift, 2.1, 1.0),
}
