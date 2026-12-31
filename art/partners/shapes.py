"""Shapes for the tracer. Each adds triangles with normals and picture coordinates to a Scene."""
import math
import numpy as np
from scipy import ndimage


def linear(c):
    c = np.asarray(c, float)
    return np.where(c <= 0.04045, c / 12.92, ((c + 0.055) / 1.055) ** 2.4)


def hexa(s):
    return tuple(linear([int(s[i : i + 2], 16) / 255 for i in (1, 3, 5)]))


def turn(x=0, y=0, z=0):
    a, b, c = (math.radians(v) for v in (x, y, z))
    X = np.array([[1, 0, 0], [0, math.cos(a), -math.sin(a)], [0, math.sin(a), math.cos(a)]])
    Y = np.array([[math.cos(b), 0, math.sin(b)], [0, 1, 0], [-math.sin(b), 0, math.cos(b)]])
    Z = np.array([[math.cos(c), -math.sin(c), 0], [math.sin(c), math.cos(c), 0], [0, 0, 1]])
    return Y @ X @ Z


class Scene:
    def __init__(self):
        self.parts, self.mats, self.textures = [], [], []
        self.R, self.at = np.eye(3), np.zeros(3)

    def mat(self, colour, rough=0.4, metal=0.0, tex=None, glow=0.0, shine=1.0, clear=0.0, tex_metal=0.0, tex_rough=0.0, steady=0.0):
        """colour as '#rrggbb'; tex an RGBA picture laid over it."""
        k = -1
        if tex is not None:
            t = np.asarray(tex.convert('RGBA'), np.float32) / 255
            t[..., :3] = linear(t[..., :3])
            k = len(self.textures)
            self.textures.append(t.astype(np.float32))
        c = hexa(colour) if isinstance(colour, str) else colour
        self.mats.append([*c, rough, metal, k, glow, shine, clear, tex_metal, tex_rough, steady])
        return len(self.mats) - 1

    def place(self, at=(0, 0, 0), x=0, y=0, z=0):
        """Everything added from now on is turned and moved like this."""
        self.R, self.at = turn(x, y, z), np.asarray(at, float)
        return self

    def add(self, p, n, uv, faces, mat):
        p, n, uv, faces = np.asarray(p, float), np.asarray(n, float), np.asarray(uv, float), np.asarray(faces)
        p = p @ self.R.T + self.at
        n = n @ self.R.T
        self.parts.append((p[faces], n[faces], uv[faces], np.full(len(faces), mat)))

    def grid(self, P, uv, mat, smooth=True, flip=False):
        """A net of points, h by w by 3."""
        h, w = P.shape[:2]
        du = np.gradient(P, axis=1)
        dv = np.gradient(P, axis=0)
        n = np.cross(du, dv)
        l = np.linalg.norm(n, axis=2, keepdims=True)
        n = np.where(l > 1e-9, n / np.maximum(l, 1e-9), [0, 1, 0])
        i = np.arange(h * w).reshape(h, w)
        a, b, c, d = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel()
        f = np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)])
        self.add(P.reshape(-1, 3), (-n if flip else n).reshape(-1, 3), uv.reshape(-1, 2), f, mat)

    def lathe(self, profile, mat, at=(0, 0, 0), seg=96, uv=None, round_=True, sx=1.0, sz=1.0):
        """Turns [(radius, height), ...] about the upright axis. Corners stay sharp where the profile bends hard."""
        pr = np.asarray(profile, float)
        pts = [pr[0]]
        for a, b in zip(pr[:-1], pr[1:]):
            n = max(1, int(np.linalg.norm(b - a) / 0.08))
            pts += [a + (b - a) * k / n for k in range(1, n + 1)]
        pr = np.array(pts)
        d = np.diff(pr, axis=0)
        d /= np.maximum(np.linalg.norm(d, axis=1, keepdims=True), 1e-9)
        en = np.stack([d[:, 1], -d[:, 0]], 1)
        th = np.linspace(0, 2 * np.pi, seg + 1)
        cs, sn = np.sin(th), np.cos(th)
        y0, y1 = uv if uv else (pr[:, 1].min(), pr[:, 1].max())
        for k in range(len(d)):  # own normals at each edge, shared where it is nearly smooth
            na = en[k] + en[k - 1] if k and en[k] @ en[k - 1] > 0.6 else en[k]
            nb = en[k] + en[k + 1] if k + 1 < len(d) and en[k] @ en[k + 1] > 0.6 else en[k]
            P, N, U = [], [], []
            for (r, y), nn in ((pr[k], na), (pr[k + 1], nb)):
                nn = nn / max(np.linalg.norm(nn), 1e-9)
                P.append(np.stack([r * cs * sx, np.full_like(cs, y), r * sn * sz], 1) + at)
                q = np.stack([nn[0] * cs / sx, np.full_like(cs, nn[1]), nn[0] * sn / sz], 1)
                N.append(q / np.maximum(np.linalg.norm(q, axis=1, keepdims=True), 1e-9))
                U.append(np.stack([(th / (2 * np.pi) + 0.5) % 1.0001, np.full_like(cs, (y - y0) / (y1 - y0))], 1))
            u = np.linspace(0.5, 1.5, seg + 1)
            U[0][:, 0] = U[1][:, 0] = u
            m = seg + 1
            i = np.arange(seg)
            f = np.concatenate([np.stack([i, i + 1, i + 1 + m], 1), np.stack([i, i + 1 + m, i + m], 1)])
            self.add(np.concatenate(P), np.concatenate(N), np.concatenate(U), f, mat)

    def ball(self, at, r, mat, seg=48, squash=(1, 1, 1)):
        a = np.linspace(0, np.pi, seg // 2 + 1)
        b = np.linspace(0, 2 * np.pi, seg + 1)
        A, B = np.meshgrid(a, b, indexing='ij')
        n = np.stack([np.sin(A) * np.sin(B), np.cos(A), np.sin(A) * np.cos(B)], 2)
        s = np.asarray(squash, float)
        w = seg + 1
        i = np.arange(A.size).reshape(A.shape)
        a, b, c, d = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel()
        q = n / s
        q /= np.linalg.norm(q, axis=2, keepdims=True)
        uv = np.stack([B / (2 * np.pi) + 0.5, 1 - A / np.pi], 2)
        self.add((n * r * s + at).reshape(-1, 3), q.reshape(-1, 3), uv.reshape(-1, 2), np.concatenate([np.stack([a, b, c], 1), np.stack([a, c, d], 1)]), mat)

    def tube(self, path, r, mat, seg=20, close=False, flat=1.0):
        """A round bar along a line of points."""
        p = np.asarray(path, float)
        if close:
            p = np.concatenate([p, p[:1]])
        t = np.gradient(p, axis=0)
        if close:
            t[0] = t[-1] = p[1] - p[-2]
        t /= np.maximum(np.linalg.norm(t, axis=1, keepdims=True), 1e-9)
        ref = np.array([0, 0, 1.0]) if abs(t[:, 2]).max() < 0.95 else np.array([0, 1.0, 0]) if abs(t[:, 1]).max() < 0.95 else np.array([0.61, 0.5, 0.61])
        a = np.linspace(0, 2 * np.pi, seg + 1)
        rs = np.broadcast_to(np.asarray(r, float), (len(p),))
        u = np.cross(ref, t)
        u /= np.maximum(np.linalg.norm(u, axis=1, keepdims=True), 1e-9)
        v = np.cross(t, u)
        N = u[:, None] * np.cos(a)[None, :, None] + v[:, None] * np.sin(a)[None, :, None] / flat
        P = p[:, None] + (u[:, None] * np.cos(a)[None, :, None] + v[:, None] * np.sin(a)[None, :, None] * flat) * rs[:, None, None]
        N /= np.linalg.norm(N, axis=2, keepdims=True)
        i = np.arange(P.shape[0] * P.shape[1]).reshape(P.shape[:2])
        A, B, C, D = i[:-1, :-1].ravel(), i[:-1, 1:].ravel(), i[1:, 1:].ravel(), i[1:, :-1].ravel()
        L = np.linspace(0, 1, len(p))
        uv = np.stack([np.broadcast_to(a / (2 * np.pi), P.shape[:2]), np.broadcast_to(L[:, None], P.shape[:2])], 2)
        self.add(P.reshape(-1, 3), N.reshape(-1, 3), uv.reshape(-1, 2), np.concatenate([np.stack([A, B, C], 1), np.stack([A, C, D], 1)]), mat)
        if not close:
            for e, s in ((0, -1), (-1, 1)):
                c = len(P[0])
                self.add(np.concatenate([P[e], p[e][None]]), np.repeat((t[e] * s)[None], c + 1, 0), np.zeros((c + 1, 2)),
                         np.stack([np.arange(c - 1), np.arange(1, c), np.full(c - 1, c)], 1), mat)

    def plate(self, outline, depth, mat, side=None, bevel=0.02, holes=(), z=0.0, uvbox=None, back=None):
        """A flat shape cut from a sheet, with rounded edges. outline: points, anticlockwise, in x and y."""
        import cv2

        o = np.asarray(outline, float)
        lo, hi = o.min(0), o.max(0)
        u0 = uvbox or (*lo, *hi)
        side = mat if side is None else side
        rings = [(0.0, depth / 2 - bevel)] + [(bevel * (1 - math.cos(a)), depth / 2 - bevel + bevel * math.sin(a)) for a in np.linspace(0.3, math.pi / 2, 5)]

        def inset(q, k):
            e = np.roll(q, -1, 0) - q
            n = np.stack([e[:, 1], -e[:, 0]], 1)
            n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
            m = n + np.roll(n, 1, 0)
            m /= np.maximum(np.linalg.norm(m, axis=1, keepdims=True), 1e-9)
            c = np.clip((m * n).sum(1, keepdims=True), 0.4, 1)
            return q - m * k / c, m

        loops = [o] + [np.asarray(h, float)[::-1] for h in holes]
        for q in loops:
            c = len(q)
            for sgn, ma in ((1, mat), (-1, mat if back is None else back)):
                ps, ns = [], []
                for ang, (k, zz) in zip([0.0, *np.linspace(0.3, math.pi / 2, 5)], rings):
                    r, m = inset(q, k)
                    ps.append(np.column_stack([r, np.full(c, z + sgn * zz)]))
                    ns.append(np.column_stack([m * math.cos(ang), np.full(c, sgn * math.sin(ang))]))
                for j in range(len(ps) - 1):
                    i = np.arange(c)
                    k2 = (i + 1) % c
                    f = np.concatenate([np.stack([i, k2, k2 + c], 1), np.stack([i, k2 + c, i + c], 1)])
                    pp = np.concatenate([ps[j], ps[j + 1]])
                    self.add(pp, np.concatenate([ns[j], ns[j + 1]]), (pp[:, :2] - u0[:2]) / np.subtract(u0[2:], u0[:2]), f, side)
            i = np.arange(c)
            k2 = (i + 1) % c
            _, m = inset(q, 0)
            e = np.roll(q, -1, 0) - q
            n = np.stack([e[:, 1], -e[:, 0]], 1)
            n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9)
            zz = rings[0][1]
            pp = np.concatenate([np.column_stack([q, np.full(c, z - zz)]), np.column_stack([q, np.full(c, z + zz)])])
            mm = np.column_stack([m, np.zeros(c)])
            self.add(pp, np.concatenate([mm, mm]), np.zeros((2 * c, 2)), np.concatenate([np.stack([i, k2, k2 + c], 1), np.stack([i, k2 + c, i + c], 1)]), side)
        # the two faces, filled by cutting ears off a single line round the outline and its holes
        flat = [inset(q, bevel)[0] for q in loops]
        ring = [tuple(x) for x in flat[0]]
        for h in sorted((list(map(tuple, x)) for x in flat[1:]), key=lambda x: -max(p[0] for p in x)):
            s = max(range(len(h)), key=lambda i: h[i][0])
            h = h[s:] + h[: s + 1]
            best = min(range(len(ring)), key=lambda i: (ring[i][0] - h[0][0]) ** 2 + (ring[i][1] - h[0][1]) ** 2 + (1e9 if ring[i][0] < h[0][0] else 0))
            ring = ring[: best + 1] + h + ring[best:]
        P = np.array(ring)
        f = ears(P)
        uv = (P - u0[:2]) / np.subtract(u0[2:], u0[:2])
        for sgn, ma in ((1, mat), (-1, mat if back is None else back)):
            self.add(np.column_stack([P, np.full(len(P), z + sgn * depth / 2)]), np.tile([0, 0, sgn], (len(P), 1)), uv, f, ma)

    def box(self, at, size, mat, r=0.03, side=None, seg=5):
        """A box with rounded edges; the front face carries the picture."""
        w, h, d = size
        r = min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4)
        pts = []
        for cx, cy, a0 in ((w / 2 - r, -h / 2 + r, -90), (w / 2 - r, h / 2 - r, 0), (-w / 2 + r, h / 2 - r, 90), (-w / 2 + r, -h / 2 + r, 180)):
            for a in np.linspace(a0, a0 + 90, seg):
                pts.append((cx + r * math.cos(math.radians(a)), cy + r * math.sin(math.radians(a))))
        R, A = self.R, self.at
        self.at = A + R @ np.asarray(at, float)
        self.plate(pts, d, mat, side=side, bevel=min(r, d / 2 - 1e-4) * 0.98, uvbox=(-w / 2, -h / 2, w / 2, h / 2))
        self.R, self.at = R, A

    def puff(self, mask, width, thick, mat, folds=None, back=None, edge=0.22, seg=260):
        """Soft things: a silhouette filled like a cushion. mask is a picture, white inside. folds moves the front, same size."""
        h, w = mask.shape
        k = width / w
        inside = mask > 0.5
        dist = ndimage.distance_transform_edt(np.pad(inside, 1))[1:-1, 1:-1] * k
        z = thick / 2 * np.sqrt(np.clip(1 - (1 - np.clip(dist / edge, 0, 1)) ** 2, 0, 1))
        z = ndimage.gaussian_filter(z, 1.2)
        st = max(1, w // seg)
        ys, xs = np.arange(0, h, st), np.arange(0, w, st)
        ok = inside[np.ix_(ys, xs)]
        X, Y = np.meshgrid((xs - w / 2) * k, (h / 2 - ys) * k)
        uv = np.stack(np.meshgrid(xs / w, 1 - ys / h), 2)
        for sgn, ma in ((1, mat), (-1, mat if back is None else back)):
            Z = z * sgn + (folds if folds is not None else 0) * (1 if sgn > 0 else 0.6) * np.clip(dist / 0.05, 0, 1)
            gz, gx = np.gradient(ndimage.gaussian_filter(Z, 1.0), k)
            n = np.stack([-gx, gz, np.ones_like(Z)], 2)[np.ix_(ys, xs)] * sgn
            n /= np.linalg.norm(n, axis=2, keepdims=True)
            P = np.stack([X, Y, Z[np.ix_(ys, xs)]], 2)
            i = np.arange(X.size).reshape(X.shape)
            a, b, c, d = i[:-1, :-1], i[:-1, 1:], i[1:, 1:], i[1:, :-1]
            t1 = ok[:-1, :-1] & ok[:-1, 1:] & ok[1:, 1:]
            t2 = ok[:-1, :-1] & ok[1:, 1:] & ok[1:, :-1]
            f = np.concatenate([np.stack([a[t1], b[t1], c[t1]], 1), np.stack([a[t2], c[t2], d[t2]], 1)])
            self.add(P.reshape(-1, 3), n.reshape(-1, 3), uv.reshape(-1, 2), f, ma)


def ears(P):
    """Triangles that fill a simple outline."""
    idx = list(range(len(P)))
    out = []

    def cross(a, b, c):
        return (P[b][0] - P[a][0]) * (P[c][1] - P[a][1]) - (P[b][1] - P[a][1]) * (P[c][0] - P[a][0])

    guard = 0
    while len(idx) > 3 and guard < 20000:
        n = len(idx)
        for i in range(n):
            guard += 1
            a, b, c = idx[i - 1], idx[i], idx[(i + 1) % n]
            if cross(a, b, c) <= 1e-12:
                continue
            q = P[[j for j in idx if j not in (a, b, c)]]
            A, B, C = P[a], P[b], P[c]
            s = lambda U, V: (V[0] - U[0]) * (q[:, 1] - U[1]) - (V[1] - U[1]) * (q[:, 0] - U[0])
            if len(q) and ((s(A, B) > 1e-12) & (s(B, C) > 1e-12) & (s(C, A) > 1e-12)).any():
                continue
            out.append((a, b, c))
            idx.pop(i)
            break
        else:
            i = min(range(n), key=lambda i: abs(cross(idx[i - 1], idx[i], idx[(i + 1) % n])))
            idx.pop(i)
    if len(idx) == 3:
        out.append(tuple(idx))
    return np.array(out)


def arc(cx, cy, rx, ry, a0, a1, n=24):
    a = np.radians(np.linspace(a0, a1, n))
    return [(cx + rx * math.cos(t), cy + ry * math.sin(t)) for t in a]


def curve(points, n=16):
    """A smooth line through the points."""
    p = np.asarray(points, float)
    q = np.concatenate([2 * p[:1] - p[1:2], p, 2 * p[-1:] - p[-2:-1]])
    out = []
    for i in range(1, len(q) - 2):
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append(0.5 * (2 * q[i] + (q[i + 1] - q[i - 1]) * t + (2 * q[i - 1] - 5 * q[i] + 4 * q[i + 1] - q[i + 2]) * t**2 + (3 * q[i] - q[i - 1] - 3 * q[i + 1] + q[i + 2]) * t**3))
    return np.array(out + [q[-2]])
