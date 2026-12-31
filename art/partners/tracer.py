"""A small path tracer: triangles with real materials under studio light. render(scene, ...) gives an RGBA picture."""
import math
import numpy as np
from numba import njit, prange, set_num_threads

set_num_threads(10)
F = np.float32


@njit(cache=True)
def build(lo, hi, cen):
    """A tree of boxes over the triangles, split where it costs least."""
    n = len(cen)
    order = np.arange(n)
    box = np.zeros((2 * n + 2, 6), np.float32)
    kid = np.zeros((2 * n + 2, 2), np.int32)  # (left child, 0) or (first, count)
    todo = [(0, 0, n)]
    used = 1
    while todo:
        node, a, b = todo.pop()
        for k in range(3):
            mn = 1e30
            mx = -1e30
            for i in range(a, b):
                mn = min(mn, lo[order[i], k])
                mx = max(mx, hi[order[i], k])
            box[node, k] = mn
            box[node, k + 3] = mx
        if b - a <= 3:
            kid[node, 0] = a
            kid[node, 1] = b - a
            continue
        best = 1e30
        axis = -1
        cut = 0.0
        for k in range(3):
            c0 = 1e30
            c1 = -1e30
            for i in range(a, b):
                c = cen[order[i], k]
                c0 = min(c0, c)
                c1 = max(c1, c)
            if c1 - c0 < 1e-7:
                continue
            B = 12
            cnt = np.zeros(B)
            bl = np.full((B, 3), 1e30)
            bh = np.full((B, 3), -1e30)
            for i in range(a, b):
                t = order[i]
                s = min(B - 1, int((cen[t, k] - c0) / (c1 - c0) * B))
                cnt[s] += 1
                for j in range(3):
                    bl[s, j] = min(bl[s, j], lo[t, j])
                    bh[s, j] = max(bh[s, j], hi[t, j])
            for s in range(1, B):
                cost = 0.0
                for r0, r1 in ((0, s), (s, B)):
                    m = 0.0
                    l = np.full(3, 1e30)
                    h = np.full(3, -1e30)
                    for q in range(r0, r1):
                        m += cnt[q]
                        for j in range(3):
                            l[j] = min(l[j], bl[q, j])
                            h[j] = max(h[j], bh[q, j])
                    if m == 0:
                        cost = 1e30
                        break
                    d = h - l
                    cost += m * (d[0] * d[1] + d[1] * d[2] + d[2] * d[0])
                if cost < best:
                    best = cost
                    axis = k
                    cut = c0 + (c1 - c0) * s / B
        if axis < 0:
            mid = (a + b) // 2
        else:
            i = a
            j = b - 1
            while i <= j:
                if cen[order[i], axis] < cut:
                    i += 1
                else:
                    order[i], order[j] = order[j], order[i]
                    j -= 1
            mid = i
            if mid == a or mid == b:
                mid = (a + b) // 2
        kid[node, 0] = used
        todo.append((used, a, mid))
        todo.append((used + 1, mid, b))
        used += 2
    return order, box[:used], kid[:used]


@njit(cache=True, fastmath=True)
def hit(o, d, T, box, kid, tmax, anyhit):
    ix = 1.0 / (d[0] if abs(d[0]) > 1e-9 else 1e-9)
    iy = 1.0 / (d[1] if abs(d[1]) > 1e-9 else 1e-9)
    iz = 1.0 / (d[2] if abs(d[2]) > 1e-9 else 1e-9)
    stack = np.empty(64, np.int32)
    stack[0] = 0
    sp = 1
    tri = -1
    bu = 0.0
    bv = 0.0
    while sp:
        sp -= 1
        n = stack[sp]
        b = box[n]
        x0 = (b[0] - o[0]) * ix
        x1 = (b[3] - o[0]) * ix
        y0 = (b[1] - o[1]) * iy
        y1 = (b[4] - o[1]) * iy
        z0 = (b[2] - o[2]) * iz
        z1 = (b[5] - o[2]) * iz
        near = max(min(x0, x1), min(y0, y1), min(z0, z1))
        far = min(max(x0, x1), max(y0, y1), max(z0, z1))
        if near > far or far < 0 or near > tmax:
            continue
        a = kid[n, 0]
        c = kid[n, 1]
        if c == 0:
            stack[sp] = a
            stack[sp + 1] = a + 1
            sp += 2
            continue
        for i in range(a, a + c):
            t = T[i]
            e1x, e1y, e1z, e2x, e2y, e2z = t[3], t[4], t[5], t[6], t[7], t[8]
            px = d[1] * e2z - d[2] * e2y
            py = d[2] * e2x - d[0] * e2z
            pz = d[0] * e2y - d[1] * e2x
            det = e1x * px + e1y * py + e1z * pz
            if abs(det) < 1e-12:
                continue
            inv = 1.0 / det
            sx, sy, sz = o[0] - t[0], o[1] - t[1], o[2] - t[2]
            u = (sx * px + sy * py + sz * pz) * inv
            if u < 0 or u > 1:
                continue
            qx = sy * e1z - sz * e1y
            qy = sz * e1x - sx * e1z
            qz = sx * e1y - sy * e1x
            v = (d[0] * qx + d[1] * qy + d[2] * qz) * inv
            if v < 0 or u + v > 1:
                continue
            w = (e2x * qx + e2y * qy + e2z * qz) * inv
            if 1e-4 < w < tmax:
                tmax = w
                tri = i
                bu = u
                bv = v
                if anyhit:
                    return tri, tmax, bu, bv
    return tri, tmax, bu, bv


@njit(cache=True, fastmath=True)
def sky(d, L, base):
    """The studio: soft boxes far away (kind 0) in front of a dark wall."""
    c = base[0] + (base[1] - base[0]) * (0.5 + 0.5 * d[1])
    for l in L:
        if l[0] != 0:
            continue
        z = d[0] * l[1] + d[1] * l[2] + d[2] * l[3]
        if z <= 0:
            continue
        x = (d[0] * l[4] + d[1] * l[5] + d[2] * l[6]) / z / l[10]
        y = (d[0] * l[7] + d[1] * l[8] + d[2] * l[9]) / z / l[11]
        if abs(x) < 1 and abs(y) < 1:
            c = c + l[12:15]
    return c


@njit(cache=True, fastmath=True)
def norm(v):
    return v / math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2] + 1e-20)


@njit(cache=True, fastmath=True)
def frame(n):
    a = np.array([0.0, 1.0, 0.0]) if abs(n[0]) > 0.7 else np.array([1.0, 0.0, 0.0])
    t = norm(np.cross(a, n))
    return t, np.cross(n, t)


@njit(cache=True, fastmath=True)
def texel(tex, info, k, u, v):
    off, w, h = info[k]
    x = (u % 1.0) * w - 0.5
    y = (1 - (v % 1.0)) * h - 0.5
    x0 = int(math.floor(x))
    y0 = int(math.floor(y))
    fx = x - x0
    fy = y - y0
    out = np.zeros(4)
    for j in range(2):
        for i in range(2):
            q = off + (min(max(y0 + j, 0), h - 1) * w + (x0 + i) % w) * 4
            s = (fx if i else 1 - fx) * (fy if j else 1 - fy)
            for c in range(4):
                out[c] += tex[q + c] * s
    return out


@njit(cache=True, fastmath=True)
def trace(o, d, T, N, UV, M, box, kid, mats, tex, info, L, base, depth, clampv):
    col = np.zeros(3)
    thr = np.ones(3)
    seen = True  # may this ray add the light it runs into?
    alpha = 0.0
    for bounce in range(depth):
        i, t, u, v = hit(o, d, T, box, kid, 1e30, False)
        if i < 0:
            if bounce > 0 and seen:
                s = sky(d, L, base)
                col += thr * s
            elif bounce > 0:
                col += thr * (base[0] + (base[1] - base[0]) * (0.5 + 0.5 * d[1]))
            break
        if bounce == 0:
            alpha = 1.0
        m = mats[M[i]]
        tr = T[i]
        w0 = 1 - u - v
        ng = norm(np.array([tr[4] * tr[8] - tr[5] * tr[7], tr[5] * tr[6] - tr[3] * tr[8], tr[3] * tr[7] - tr[4] * tr[6]], np.float64))
        n = norm(np.array([N[i, 0, k] * w0 + N[i, 1, k] * u + N[i, 2, k] * v for k in range(3)]))
        inside = ng[0] * d[0] + ng[1] * d[1] + ng[2] * d[2] > 0
        if inside:
            ng = -ng
        if n[0] * ng[0] + n[1] * ng[1] + n[2] * ng[2] < 0:
            n = -n
        c = np.array([m[0], m[1], m[2]], np.float64)
        rough = m[3]
        metal = m[4]
        glow = m[6]
        uu = UV[i, 0, 0] * w0 + UV[i, 1, 0] * u + UV[i, 2, 0] * v
        vv = UV[i, 0, 1] * w0 + UV[i, 1, 1] * u + UV[i, 2, 1] * v
        if m[5] >= 0:
            q = texel(tex, info, int(m[5]), uu, vv)
            c = c * (1 - q[3]) + q[:3] * q[3]
            metal *= 1 - q[3] * (1 - m[9])
            rough = rough * (1 - q[3]) + m[10] * q[3] if m[10] > 0 else rough
        if glow > 0:
            if seen or m[11] > 0:
                col += thr * c * glow
            break
        p = o + d * t
        nd = -(n[0] * d[0] + n[1] * d[1] + n[2] * d[2])
        if nd < 0.02:
            n = norm(n - d * (0.02 - nd) * 1.0)
            nd = 0.02
        f0 = 0.04 * m[7]
        fr = f0 + (1 - f0) * (1 - min(nd, 1.0)) ** 5 * (1 - 0.6 * rough) * min(m[7], 1.0)
        a2 = max(rough * rough, 0.0004)
        x = np.random.random()
        # the shine is looked at more often than it counts, or it would sparkle
        look = min(max(fr, 0.3 if bounce < 2 else fr), 0.95)
        isM = x < metal
        gloss = not isM and np.random.random() < look
        if not isM:
            thr = thr * (fr / look if gloss else (1 - fr) / (1 - look))
        if isM or gloss:
            r1 = np.random.random()
            r2 = np.random.random() * 2 * math.pi
            ct = math.sqrt((1 - r1) / (1 + (a2 * a2 - 1) * r1))
            st = math.sqrt(max(0.0, 1 - ct * ct))
            tx, ty = frame(n)
            h = tx * st * math.cos(r2) + ty * st * math.sin(r2) + n * ct
            dh = d[0] * h[0] + d[1] * h[1] + d[2] * h[2]
            nd2 = d - h * 2 * dh
            if nd2[0] * ng[0] + nd2[1] * ng[1] + nd2[2] * ng[2] <= 0:
                nd2 = d - ng * 2 * (d[0] * ng[0] + d[1] * ng[1] + d[2] * ng[2])
            if isM:
                fm = (1 - min(1.0, abs(dh))) ** 5
                thr = thr * (c + (1 - c) * fm)
            d = norm(nd2)
            o = p + ng * 1e-4
            seen = True
        elif m[8] > 0 and np.random.random() < m[8]:
            eta = 1.45 if inside else 1 / 1.45
            k = 1 - eta * eta * (1 - nd * nd)
            if k < 0:
                d = norm(d + n * 2 * nd)
                o = p + ng * 1e-4
            else:
                d = norm(d * eta + n * (eta * nd - math.sqrt(k)))
                o = p - ng * 1e-4
                thr = thr * np.sqrt(c)
            seen = True
        else:
            thr = thr * c
            # straight to one of the lights
            if len(L):
                l = L[np.random.randint(len(L))]
                a = np.random.random() * 2 - 1
                b = np.random.random() * 2 - 1
                if l[0] == 0:
                    ld = l[1:4] + l[4:7] * a * l[10] + l[7:10] * b * l[11]
                    r = math.sqrt(ld[0] ** 2 + ld[1] ** 2 + ld[2] ** 2)
                    ld = ld / r
                    far = 1e30
                    g = 4 * l[10] * l[11] / r**3
                else:
                    ld = l[1:4] + l[4:7] * a + l[7:10] * b - p
                    far = math.sqrt(ld[0] ** 2 + ld[1] ** 2 + ld[2] ** 2)
                    ld = ld / far
                    face = -(ld[0] * l[15] + ld[1] * l[16] + ld[2] * l[17])
                    g = max(face, 0.0) ** (1 + l[11]) * l[10] / (far * far)
                    far *= 0.999
                cs = ld[0] * n[0] + ld[1] * n[1] + ld[2] * n[2]
                if cs > 0 and g > 0 and ld[0] * ng[0] + ld[1] * ng[1] + ld[2] * ng[2] > 0:
                    j, _, _, _ = hit(p + ng * 1e-4, ld, T, box, kid, far, True)
                    if j < 0:
                        add = thr * l[12:15] * (cs * g / math.pi * len(L))
                        mx = max(add[0], add[1], add[2])
                        if mx > clampv:
                            add = add * (clampv / mx)
                        col += add
            r1 = math.sqrt(np.random.random())
            r2 = np.random.random() * 2 * math.pi
            tx, ty = frame(n)
            d = norm(tx * r1 * math.cos(r2) + ty * r1 * math.sin(r2) + n * math.sqrt(max(0.0, 1 - r1 * r1)))
            if d[0] * ng[0] + d[1] * ng[1] + d[2] * ng[2] <= 0:
                break
            o = p + ng * 1e-4
            seen = False
        if bounce > 2:
            q = min(0.95, max(thr[0], thr[1], thr[2]))
            if np.random.random() > q:
                break
            thr = thr / q
    mx = max(col[0], col[1], col[2])
    if mx > clampv:
        col = col * (clampv / mx)
    return col[0], col[1], col[2], alpha


@njit(parallel=True, cache=True, fastmath=True)
def shoot(w, h, spp, eye, right, up, fwd, T, N, UV, M, box, kid, mats, tex, info, L, base, depth, clampv, lens, focus):
    out = np.zeros((h, w, 4))
    for y in prange(h):
        np.random.seed(y * 7919 + 13)
        for x in range(w):
            s0 = s1 = s2 = s3 = 0.0
            for s in range(spp):
                sx = (x + np.random.random()) / w * 2 - 1
                sy = 1 - (y + np.random.random()) / h * 2
                d = fwd + right * sx + up * sy
                o = eye.copy()
                if lens > 0:
                    at = eye + d * focus
                    r = lens * math.sqrt(np.random.random())
                    a = np.random.random() * 6.2831853
                    o = eye + norm(right) * r * math.cos(a) + norm(up) * r * math.sin(a)
                    d = at - o
                r0, r1, r2, r3 = trace(o, norm(d), T, N, UV, M, box, kid, mats, tex, info, L, base, depth, clampv)
                s0 += r0
                s1 += r1
                s2 += r2
                s3 += r3
            out[y, x, 0] = s0 / spp
            out[y, x, 1] = s1 / spp
            out[y, x, 2] = s2 / spp
            out[y, x, 3] = s3 / spp
    return out


@njit(parallel=True, cache=True, fastmath=True)
def far(w, h, eye, right, up, fwd, T, box, kid):
    """How far away everything is, for haze. 0 where there is nothing."""
    out = np.zeros((h, w))
    for y in prange(h):
        for x in range(w):
            for k in range(4):
                d = norm(fwd + right * ((x + 0.25 + 0.5 * (k % 2)) / w * 2 - 1) + up * (1 - (y + 0.25 + 0.5 * (k // 2)) / h * 2))
                i, t, _, _ = hit(eye, d, T, box, kid, 1e30, False)
                out[y, x] += t / 4 if i >= 0 else 0.0
    return out


def unit(v):
    v = np.asarray(v, float)
    return v / np.linalg.norm(v)


def softbox(towards, w, h, colour):
    z = unit(towards)
    x = unit(np.cross([0, 1, 0], z) if abs(z[1]) < 0.95 else [1, 0, 0])
    y = np.cross(z, x)
    return np.concatenate([[0], z, x, y, [w, h], colour, [0, 0, 0]])


def lamp(at, to, size, colour, tight=0.0):
    """A square lamp in the scene, shining from `at` towards `to`."""
    z = unit(np.subtract(to, at))
    x = unit(np.cross([0, 1, 0], z) if abs(z[1]) < 0.95 else [1, 0, 0])
    y = np.cross(z, x)
    return np.concatenate([[1], at, x * size, y * size, [1.0, tight], colour, z])


STUDIO = [
    softbox((-0.75, 0.75, 0.8), 0.55, 0.75, (5.2, 4.9, 4.6)),
    softbox((1.0, 0.25, 0.1), 0.22, 1.1, (9.0, 3.0, 1.5)),
    softbox((-1.0, 0.1, -0.15), 0.16, 1.1, (6.0, 1.2, 1.1)),
    softbox((0.25, 1.0, -0.15), 0.6, 0.35, (3.6, 3.0, 2.7)),
]
DARK = ((0.05, 0.012, 0.02), (0.16, 0.05, 0.06))


def render(scene, w, h, spp, eye, look, fov, lights=None, base=DARK, depth=7, clampv=8.0, lens=0.0, focus=1.0, depths=False):
    tri, nor, uv, mat = (np.concatenate(x) for x in zip(*scene.parts))
    lo, hi = tri.min(1), tri.max(1)
    order, box, kid = build(lo.astype(F), hi.astype(F), tri.mean(1).astype(F))
    tri, nor, uv, mat = tri[order], nor[order], uv[order], mat[order]
    T = np.concatenate([tri[:, 0], tri[:, 1] - tri[:, 0], tri[:, 2] - tri[:, 0]], 1).astype(np.float64)
    info, flat, off = [], [], 0
    for t in scene.textures:
        info.append((off, t.shape[1], t.shape[0]))
        flat.append(t.reshape(-1))
        off += t.size
    if not flat:
        info, flat = [(0, 1, 1)], [np.zeros(4, F)]
    fwd = unit(np.subtract(look, eye))
    right = unit(np.cross(fwd, [0, 1, 0]))
    up = np.cross(right, fwd)
    k = math.tan(math.radians(fov) / 2)
    L = np.array(STUDIO if lights is None else lights, float)
    if depths:
        return far(w, h, np.array(eye, float), right * k * w / h, up * k, fwd, T, box, kid)
    return shoot(w, h, spp, np.array(eye, float), right * k * w / h, up * k, fwd, T, nor.astype(np.float64), uv.astype(np.float64),
                 mat.astype(np.int32), box, kid, np.array(scene.mats, float), np.concatenate(flat).astype(F), np.array(info, np.int64), L,
                 np.array(base, float), depth, clampv, lens, focus)


def develop(p, exposure=1.0):
    """Film-like: bright parts roll off softly. Returns 0..255 RGBA."""
    a = np.clip(p[..., 3:], 0, 1)
    c = p[..., :3] / np.maximum(a, 1e-3) * exposure
    c = np.clip((c * (2.51 * c + 0.03)) / (c * (2.43 * c + 0.59) + 0.14), 0, 1)
    c = np.where(c <= 0.0031308, 12.92 * c, 1.055 * c ** (1 / 2.4) - 0.055)
    return (np.concatenate([c, a], 2) * 255 + 0.5).astype(np.uint8)
