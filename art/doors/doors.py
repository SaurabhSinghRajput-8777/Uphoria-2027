"""Draws the four gates of the Accommodation page: two frames (one leaf, two leaves), the leaves and the lit hallway.

Everything is a relief: a height for each point, a colour and a gloss, lit by one lamp from the upper left with real
shadows. Run: python -I doors.py <output folder> [scale]   (scale 6 is final, 3 is a quick look)
Sizes are in units; a single gate is 260 by 510, the double one 403 by 510. app/pages.css uses the same numbers."""
import os, sys
import numpy as np
from numba import njit, prange, set_num_threads
from PIL import Image
from scipy.ndimage import distance_transform_edt as edt, gaussian_filter as blur

set_num_threads(max(1, (os.cpu_count() or 4) // 2))
OUT, S = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 6
H, TOP, SPRING, LEAF, STEP = 510, 36, 130, 144, 474
rng = np.random.default_rng(27)
lin = lambda h: ((np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)]) / 255) ** 2.2)
GOLD, RED, WINE, STONE = lin('#dc9a44'), lin('#700a1c'), lin('#640820'), lin('#6b4440')


def grid(w, h):
    y, x = np.mgrid[0:round(h * S), 0:round(w * S)]
    return ((x + .5) / S).astype(np.float32), ((y + .5) / S).astype(np.float32)


def box(x, y, x0, y0, x1, y1, r=0):
    """signed distance to a box, negative inside"""
    qx, qy = abs(x - (x0 + x1) / 2) - (x1 - x0) / 2 + r, abs(y - (y0 + y1) / 2) - (y1 - y0) / 2 + r
    return np.hypot(np.maximum(qx, 0), np.maximum(qy, 0)) + np.minimum(np.maximum(qx, qy), 0) - r


def smooth(a, b, v):
    t = np.clip((v - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def bump(c, r, v):
    """a half round bead of radius r at c"""
    return np.sqrt(np.maximum(1 - ((v - c) / r) ** 2, 0))


def noise(shape, sx, sy):
    n = blur(rng.standard_normal(shape).astype(np.float32), (sy * S, sx * S), mode='wrap')
    return n / n.std()


def grain(x, y, across=False):
    """long wood fibres with fine pores"""
    a, b = ((14, .5) if across else (.5, 14)), ((5, .16) if across else (.16, 5))
    return .6 * noise(x.shape, *a) + .4 * noise(x.shape, *b)


@njit(parallel=True, fastmath=True, cache=False)
def shadow(z, lx, ly, lz, steps, soft):
    """how much of the lamp each point of the relief sees"""
    h, w = z.shape
    out = np.ones_like(z)
    for j in prange(h):
        for i in range(w):
            v = 1.0
            for k in range(1, steps):
                t = k * k * .12 + k * .6
                a, b = int(j + ly * t), int(i + lx * t)
                if a < 0 or b < 0 or a >= h or b >= w:
                    break
                d = z[j, i] + lz * t - z[a, b]
                v = min(v, .5 + soft * d / t)
                if v <= 0:
                    v = 0.0
                    break
            out[j, i] = v
    return out


def light(z, col, gloss, metal, warm=None):
    """z in units, col linear; returns linear colour"""
    zp = (z * S).astype(np.float32)
    gy, gx = np.gradient(zp)
    n = np.dstack([-gx, -gy, np.ones_like(zp)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    L = np.array([-.42, -.62, .66]); L /= np.linalg.norm(L)
    sh = shadow(zp, L[0], L[1], L[2], 46, 5.)
    sh = smooth(0, 1, sh)
    ao = 1.
    for r, k in ((1.2, .32), (3.5, .3), (9, .22)):
        ao = ao * np.exp(-k * np.maximum(blur(zp, r * S / 2) - zp, 0) / (r * S / 2) * 2.2)
    nl = np.clip(n @ L, 0, 1)
    v = np.array([0, 0, 1.]); hv = L + v; hv /= np.linalg.norm(hv)
    nh = np.clip(n @ hv, 0, 1)
    a2 = np.clip(1 - gloss, .08, 1) ** 4
    spec = a2 / (np.pi * (nh * nh * (a2 - 1) + 1) ** 2) * nl * sh
    # what the shine reflects: a dim evening above, a warm floor below
    ry, rx = 2 * n[..., 2] * n[..., 1], 2 * n[..., 2] * n[..., 0]
    env = .16 + 1.1 * np.exp(-((ry + .62) / .2) ** 2) + .5 * np.exp(-((ry - .7) / .3) ** 2) + .35 * np.exp(-((rx + .5) / .16) ** 2)
    f = .045 + .955 * (1 - n[..., 2]) ** 5
    base = col * (((.22 + .1 * n[..., 1:2] * -1) * ao[..., None]) + (1.15 * nl * sh)[..., None] * np.array([1.05, .97, .88]))
    m = metal[..., None]
    lit = base * (1 - m) + (spec * .05 + env * f * gloss * ao)[..., None] * (1 - m) * np.array([1, .9, .8])
    lit += m * col * ((spec * .55 + env * 1.25 * ao)[..., None] + .12)
    if warm is not None:  # the glow of the window and the hall on whatever is close to it
        lit += warm[..., None] * (col * (1 - m) * 1.6 + m * col * 1.2 + .012) * np.array([1.5, .78, .34]) * ao[..., None]
    return lit


def tone(c):
    c = np.maximum(c, 0) * 1.25
    c = c * (1 + c / 6) / (1 + c * .62)
    return np.clip(c, 0, 1) ** (1 / 2.2)


def save(name, rgb, alpha=None, k=2):
    a = np.ones(rgb.shape[:2]) if alpha is None else alpha
    im = np.dstack([tone(rgb), np.clip(a, 0, 1)])
    h, w = im.shape[0] // k * k, im.shape[1] // k * k
    im = im[:h, :w]; im[..., :3] *= im[..., 3:]
    im = im.reshape(h // k, k, w // k, k, 4).mean((1, 3))
    im[..., :3] /= np.maximum(im[..., 3:], 1e-4)
    im = (im * 255 + rng.random(im.shape) - .5).clip(0, 255).round().astype(np.uint8)
    Image.fromarray(im if alpha is not None else im[..., :3]).save(f'{OUT}/{name}.png')


def frame(name, W):
    x, y = grid(W, H)
    c, a, b = W / 2, W / 2 - 36, SPRING - TOP  # half width and rise of the arch
    ex, ey = (x - c) / a, (y - SPRING) / b
    arch = (y < SPRING) & (ex ** 2 + ey ** 2 < 1)
    door = (abs(x - c) < a) & (y >= SPRING) & (y < STEP + 1)
    hole = arch | door
    long = np.vstack([hole, np.repeat(hole[-1 - round((H - STEP) * S):][:1], round(40 * S), 0)])  # the sides run on into the step
    d = blur((edt(~long) - edt(long)).astype(np.float32), .45 * S / 2)[:x.shape[0]] / S
    z, col = np.zeros_like(x), np.zeros(x.shape + (3,)) + WINE
    gloss, metal, alpha = np.full_like(x, .5), np.zeros_like(x), np.zeros_like(x)
    # the casing, outwards from the opening
    case = 7 * smooth(-.5, 2.5, d) - 2.2 * smooth(3, 4, d) + 4.4 * smooth(9, 17, d) - 1.3 * smooth(18, 18.7, d) + 1.3 * smooth(20, 20.7, d)
    case += 2.4 * bump(6.4, 1.9, d) + 3 * bump(24.6, 2.9, d) - 9 * smooth(26.8, 28.4, d)
    on = (d > -.4) & (d < 28.2)
    z = np.where(on, case, z)
    alpha = np.maximum(alpha, smooth(28.3, 27.8, d) * (d > -.4))
    gold = (abs(d - 6.4) < 1.9) | (abs(d - 19.35) < .55)
    # small beads all along the inner gold line
    s = np.where(y < SPRING, np.arctan2(-ey, ex) * (a + b) / 2, SPRING - y)
    z += on * (abs(d - 6.4) < 1.9) * .55 * np.cos(s * 2 * np.pi / 4.4)
    # carved flutes down the sides
    side = on & (y > SPRING + 10) & (y < STEP - 40)
    z -= side * 1.5 * bump(13, 1.7, d) * smooth(SPRING + 14, SPRING + 18, y) * smooth(STEP - 44, STEP - 48, y)
    z -= side * 1. * bump(9.4, 1., d) * smooth(SPRING + 14, SPRING + 18, y) * smooth(STEP - 44, STEP - 48, y)

    def block(x0, y0, x1, y1, h, bev=2.2, r=.8, inner=None):
        nonlocal z, alpha, gold
        q = box(x, y, x0, y0, x1, y1, r)
        t = h * smooth(.4, -bev, q)
        if inner:
            t += -1.6 * smooth(-inner, -inner - 1.6, q) + 2.6 * smooth(-inner - 2.6, -inner - 7, q)
        m = q < .3
        z = np.where(m, np.maximum(z * (h < 9), 0) * 0 + t + 1.5, z)
        alpha = np.maximum(alpha, smooth(.35, -.25, q)); gold &= ~m
        return q
    for sx in (-1, 1):
        o, i = c + sx * (a + 31), c + sx * (a - .3)
        x0, x1 = min(o, i), max(o, i)
        block(x0, STEP - 36, x1, STEP + 1, 14, inner=5)
        q = block(x0 - .6, STEP - 40.5, x1 + .6, STEP - 36, 15.5, 1.6)
        block(x0, SPRING - 3, x1, SPRING + 9, 13.5, 2.4)
        q = box(x, y, x0, SPRING + 2, x1, SPRING + 3.4); gold |= q < 0; z += (q < 0) * 1.2
        block(x0 - 1.4, SPRING - 6.5, x1 + 1.4, SPRING - 2.6, 16, 1.6)
    # the keystone, with the flower of the logo
    ky, half = (y - (TOP - 32)) / 37, None
    half = 17.5 - 5 * ky
    q = np.maximum(abs(x - c) - half, abs(y - (TOP - 13.5)) - 18.5)
    m = q < .3
    z = np.where(m, 17 * smooth(.4, -2.4, q) - 1.4 * smooth(-3, -4, q) + 1, z); gold &= ~m
    alpha = np.maximum(alpha, smooth(.35, -.25, q))
    fx, fy = x - c, y - (TOP - 14)
    fr, ft = np.hypot(fx, fy), np.arctan2(fy, fx)
    w = np.abs(np.cos(ft * 4))
    reach = 9.6 * (.42 + .58 * w ** .45)
    petal = (fr < reach) & (fr > 2.4)
    z += m * petal * (2.9 * np.sqrt(np.clip(1 - (fr / reach) ** 4, 0, 1)) * (.55 + .45 * w) + .5 * np.sin(fr / 9.6 * 3.1))
    z += m * 3.6 * np.sqrt(np.clip(1 - (fr / 2.9) ** 2, 0, 1))
    gold |= m & (petal | (fr < 2.9))
    # the bar between the window and the door
    bar = (abs(x - c) < a + .2) & (y > SPRING - .5) & (y < LEAF)
    t = y - SPRING
    z = np.where(bar, 5 + 3.5 * smooth(-.5, 3, t) * smooth(14, 11.5, t) + 2.2 * bump(7, 3.2, t) - 1.2 * smooth(9.8, 10.6, t) * smooth(12, 11.4, t), z)
    gold = np.where(bar, abs(t - 7) < 3.2, gold); alpha = np.where(bar, 1, alpha)
    z += bar * (abs(t - 7) < 3.2) * .5 * np.cos((x - c) * 2 * np.pi / 6)
    # the window: a ring of coloured panes in lead around one clear pane, where the date stands
    rr = np.sqrt(ex ** 2 + ey ** 2); th = np.arctan2(-ey * b, ex * a)
    panes = 11 if a > 120 else 9
    u = (np.arctan2(-ey, ex) / np.pi * panes)
    lead = np.minimum(abs(rr - .8) * (b * .93), np.where(rr > .8, abs(u - np.round(u)) / panes * np.pi * rr * b * (1.35 if a > 120 else 1), 99))
    glass = arch & (d < -.3)
    zl = 3.4 * np.sqrt(np.clip(1 - (lead / 1.25) ** 2, 0, 1))
    z = np.where(glass, zl + 1, z)
    came = glass & (lead < 1.25)
    alpha = np.where(arch, 1, alpha); gold |= came
    # the steps
    st = y - STEP
    for x0, y0, y1, h in ((1.5, 0, 17, 20), (0, 16.5, 36, 26)):
        q = box(x, y, x0, STEP + y0, W - x0, STEP + y1 - .4, 1.4)
        m = q < .3
        z = np.where(m, h * smooth(.4, -2.6, q) - .9 * smooth(5, 5.8, st - y0) * smooth(7.6, 6.8, st - y0), z)
        alpha = np.maximum(alpha * ~m, smooth(.35, -.25, q)); gold &= ~m
        col[m] = STONE
        gloss = np.where(m, .34, gloss)
    stone = st > 0
    # surfaces
    g = grain(x, y); gh = grain(x, y, True)
    gr = np.where(bar | (abs(y - SPRING) < 9) | (y > STEP - 41), gh, g)
    z += np.where(stone, .1 * noise(x.shape, .35, .35) + .16 * noise(x.shape, 2, 1.2), .045 * gr) * ~gold * ~glass
    col = col * (1 + np.where(stone, .1 * noise(x.shape, 3, 2), .13 * gr).clip(-.5, .5))[..., None]
    gold &= ~stone
    metal = blur(gold.astype(np.float32), .12 * S)
    col = col * (1 - metal[..., None]) + GOLD * (1 + .1 * noise(x.shape, 2, 2))[..., None] * metal[..., None]
    gloss = gloss * (1 - metal) + .66 * metal
    near = np.maximum(d, 0)
    warm = .5 * np.exp(-near / 5) * (y < SPRING + 4) + .16 * np.exp(-near / 7) * (y >= SPRING + 4)
    warm = blur(warm.astype(np.float32), 1.5 * S) + 1.25 * stone * np.exp(-((x - c) / (a * .8)) ** 2) * np.exp(-np.maximum(st, 0) / 19)
    rgb = light(z, col, gloss, metal, warm)
    # the glass shines by itself
    wav = noise(x.shape, 2.4, 3.4)
    # a lamp hangs low behind the clear pane, so it is brightest there
    lamp = np.exp(-(((x - c) / (a * .75)) ** 2 + ((y - SPRING + 6) / (b * .7)) ** 2))
    clear = np.array([1.12, .5, .115]) * (.62 + .95 * lamp + .03 * wav)[..., None]
    k = np.floor(u).astype(int) % 2
    ring = np.where(k[..., None] == 0, np.array([.95, .3, .045]), np.array([.36, .012, .022])) * (.95 + .09 * wav + .3 * np.sin((rr - .8) / .2 * np.pi))[..., None]
    shine = np.where((rr < .8)[..., None], clear, ring)
    edge = smooth(-.3, -5, d) * .35 + .65
    pane = glass & ~came
    rgb = np.where(pane[..., None], shine * (edge * (1 - .4 * np.exp(-np.maximum(lead - 1.25, 0) / 1.1)))[..., None], rgb)
    save(name, rgb, alpha)


def leaf(name, w, flip=False):
    h = STEP - LEAF
    x, y = grid(w, h)
    if flip: x = w - x
    e = box(x, y, 0, 0, w, h)
    z = 3 * smooth(0, -1.6, e)
    st = 21 if w > 180 else 18  # the upright boards
    lock = h * .6  # top of the board that carries the handle
    shapes = []
    r0, r1 = st, w - st
    ax = (x - w / 2) / ((r1 - r0) / 2); rise = 26
    top = np.where(y < 26 + rise, np.where(ax ** 2 + ((y - 26 - rise) / rise) ** 2 < 1, -1, 1), np.where((abs(ax) < 1) & (y < lock), -1, 1))
    up = blur((edt(top > 0) - edt(top < 0)).astype(np.float32), .22 * S) / -S
    shapes.append(-up if up[round(100 * S), round(w / 2 * S)] > 0 else up)
    shapes.append(box(x, y, r0, lock + 24, r1, h - 40, 1))
    field = np.zeros_like(x)
    gold = np.zeros(x.shape, bool)
    for q in shapes:
        m = q < .4
        p = -q
        t = 1.9 * bump(1.2, 1.8, p) - 3.6 * smooth(1.8, 4.2, p) + .9 * bump(5.4, 1.1, p) + 4.6 * smooth(7.5, 17, p) + .5 * smooth(17, 17.6, p)
        z = np.where(m, 3 + t, z); field = np.maximum(field, m)
        gold |= abs(p - 5.4) < .85
    # joints between the boards
    joint = np.minimum(np.where((abs(x - w / 2) < w / 2 - st), np.minimum(abs(y - lock - 12 + 12), 99), 99), 99)
    for jx in (st, w - st): joint = np.minimum(joint, np.where(field > 0, 99, abs(x - jx)))
    z -= .7 * np.exp(-(joint / .35) ** 2) * (field == 0)
    # a brass plate at the foot, with its pins
    q = box(x, y, 7, h - 30, w - 7, h - 7, 2); foot = q < 0
    z = np.where(foot, 3 + 1.1 * smooth(0, -1.1, q), z)
    for px in np.linspace(13, w - 13, 5):
        for py in (h - 25, h - 12): z += 1.1 * np.sqrt(np.clip(1 - np.hypot(x - px, y - py) ** 2 / 2.2, 0, 1))
    gold |= foot
    # the handle: a long plate, a lever and a keyhole
    hx, hy = w - st / 2, lock + 8
    q = box(x, y, hx - 5.6, hy - 27, hx + 5.6, hy + 31, 5); m = q < 0
    z = np.where(m, 3 + 1.8 * smooth(0, -1.3, q) - .6 * smooth(-1.9, -2.6, q), z); gold |= m
    key = np.minimum(np.hypot(x - hx, y - hy - 17) - 1.9, box(x, y, hx - .9, hy + 17, hx + .9, hy + 23.5)) < 0
    rose = np.hypot(x - hx, y - hy)
    z = np.maximum(z, np.where(rose < 5, 4.5 + 3 * np.sqrt(np.clip(1 - (rose / 5) ** 2, 0, 1)), 0))
    lx = np.clip((hx - x) / 25, 0, 1)
    ly = hy + 2.6 * np.sin(lx * np.pi) - 1.5 * lx
    r = 3 - .9 * lx + .7 * smooth(.86, 1, lx)
    q = np.hypot(x - (hx - lx * 25), y - ly) / r; m = q < 1
    z = np.where(m, np.maximum(z, 8 + 1.6 * r * np.sqrt(np.clip(1 - q * q, 0, 1))), z); gold |= m | (rose < 5)
    z = np.where(key, 1, z)
    # three hinges
    for py in (40, h * .52, h - 52):
        q = box(x, y, -2, py - 11, 3.4, py + 11, 1); m = q < 0
        z = np.where(m, 4 + 2.4 * np.sqrt(np.clip(1 - ((x - 1) / 2.6) ** 2, 0, 1)) - .8 * (abs((y - py) % 7.3 - 3.6) < .35), z); gold |= m
    g, gh = grain(x, y), grain(x, y, True)
    rail = (field == 0) & (x > st) & (x < w - st)
    gr = np.where(rail, gh, g)
    z += .032 * gr * ~gold
    col = RED * (1 + (.1 * gr + .07 * noise(x.shape, 9, 30)).clip(-.55, .55))[..., None]
    metal = blur((gold & ~key).astype(np.float32), .12 * S)
    col = col * (1 - metal[..., None]) + GOLD * (1 + .1 * noise(x.shape, 3, 1))[..., None] * metal[..., None]
    col[key] = .002
    if flip: z, col, metal = z, col, metal
    rgb = light(z, col, .58 * (1 - metal) + .7 * metal, metal)
    # the door stands back in its frame: darker towards the top and the sides
    rgb *= (.62 + .38 * smooth(0, 90, y))[..., None]
    # polish: a long soft shine down the wood and across the brass foot
    side = w - x if flip else x
    glow = np.exp(-(((side - w * .33 - (y - h / 2) * .1) / 22) ** 2)) * .5 + np.exp(-(((side - w * .8 - (y - h / 2) * .1) / 9) ** 2)) * .22
    fine = noise(x.shape, 8, .12)
    rgb += (glow * (1 - metal) * .085)[..., None] * np.array([1, .42, .38])
    plate = blur(foot.astype(np.float32), .12 * S)
    rgb = rgb * (1 + plate * (.55 * np.cos((side / w - .33) * 9) + .1 * fine + .35))[..., None]
    save(name, rgb)


def hall():
    """the hallway behind the doors, seen in perspective"""
    w, h = 331, 330
    x, y = grid(w, h)
    dx, dy, dz = (x - w / 2) / 210, (y - h * .46) / 210, np.ones_like(x)
    X, UP, DN, Z = .62, .72, .74, 5.2
    t = np.minimum.reduce([X / np.maximum(abs(dx), 1e-6), np.where(dy < 0, UP / np.maximum(-dy, 1e-6), DN / np.maximum(dy, 1e-6)), np.full_like(x, Z)])
    px, py, pz = dx * t, dy * t, dz * t
    end, floor, ceil = pz > Z - 1e-3, abs(py - DN) < 1e-3, abs(py + UP) < 1e-3
    wall = ~(end | floor | ceil)
    nrm = np.dstack([np.where(wall, -np.sign(px), 0), np.where(floor, -1, np.where(ceil, 1, 0)), np.where(end, -1, 0)]).astype(np.float32)
    E = np.zeros_like(x)
    for lz in (1.5, 2.9, 4.3):
        v = np.dstack([-px, -.42 - py, lz - pz]); r2 = (v ** 2).sum(2)
        E += np.clip((v * nrm).sum(2), .0, None) / np.sqrt(r2) / (r2 + .06) * .42
    E += .16
    col = np.zeros(x.shape + (3,)) + lin('#e9b06a')
    col[wall & (py > .22)] = lin('#9c2a2c'); col[wall & (abs(py - .22) < .025)] = lin('#f3cf96')
    seam = wall & (py > .3) & (py < .66) & ((pz % .8) > .12) & ((pz % .8) < .68); col[seam] = lin('#b43a34')
    tile = ((np.floor(px / .207) + np.floor(pz / .414)) % 2 == 0); col[floor] = np.where(tile[..., None], lin('#c98a55'), lin('#5b1420'))[floor]
    col[floor & (abs(px) < .3)] = lin('#8f0b21'); col[floor & (abs(abs(px) - .27) < .014)] = lin('#e2a24c')
    rgb = col * E[..., None] * np.array([1.6, 1.2, .82])
    # an arched window at the far end, and the lamps
    ends = end & (abs(px) < .3) & ((py > -.12) | (np.hypot(px, py + .12) < .3)) & (py < .5)
    rgb[ends] = np.array([2.6, 1.75, .85]); rgb[ends & ((abs(px) < .012) | (abs(py - .12) < .012))] = lin('#7a3a1c')
    for lz in (1.5, 2.9, 4.3):
        r = np.hypot(dx * lz, dy * lz + .42)
        rgb += (3 * np.exp(-(r / .05) ** 4) + .5 * np.exp(-(r / .16) ** 2))[..., None] * np.array([1.5, .95, .45])
        rgb[(abs(dx * lz) < .006) & (dy * lz < -.46) & (dy * lz > -UP)] = lin('#5a2a18')
    save('hall', np.dstack([blur(rgb[..., i], .35 * S) for i in range(3)]) * .95, k=3)


JOBS = {'gate': lambda: frame('gate', 260), 'gate-wide': lambda: frame('gate-wide', 403), 'leaf': lambda: leaf('leaf', 188),
        'leaf-left': lambda: leaf('leaf-left', 165.5), 'leaf-right': lambda: leaf('leaf-right', 165.5, True), 'hall': hall}
os.makedirs(OUT, exist_ok=True)
for n in sys.argv[3:] or JOBS:
    JOBS[n](); print(n, flush=True)
