"""Generates gold line-art floral Lottie animations for the wedding invite.
Each file has an intro (draw-in) segment and a seamless idle loop segment.
"""
import json, math, os, sys

OUT = sys.argv[1] if len(sys.argv) > 1 else "."
GOLD = [0.831, 0.686, 0.216, 1]
GOLD_LIGHT = [0.953, 0.851, 0.545, 1]
FPS = 30


# ---------- primitives ----------
def st(v):
    return {"a": 0, "k": v}


def kf(frames, dims=1):
    """frames: list of (t, value). Smooth ease-in-out between keys."""
    out = []
    for idx, (t, v) in enumerate(frames):
        vv = v if isinstance(v, list) else [v]
        k = {"t": t, "s": vv}
        if idx < len(frames) - 1:
            n = len(vv)
            k["o"] = {"x": [0.33] * n, "y": [0] * n}
            k["i"] = {"x": [0.67] * n, "y": [1] * n}
        out.append(k)
    return {"a": 1, "k": out}


def tr(p=(0, 0), a=(0, 0), s=100, r=0, o=100):
    return {
        "ty": "tr",
        "p": p if isinstance(p, dict) else st(list(p)),
        "a": st(list(a)),
        "s": s if isinstance(s, dict) else st([s, s]),
        "r": r if isinstance(r, dict) else st(r),
        "o": o if isinstance(o, dict) else st(o),
        "sk": st(0),
        "sa": st(0),
    }


def path(v, i, o, closed=False):
    return {"ty": "sh", "ks": st({"i": i, "o": o, "v": v, "c": closed})}


def stroke(w=2, color=GOLD, op=100):
    return {"ty": "st", "c": st(color), "o": st(op), "w": st(w), "lc": 2, "lj": 2, "ml": 4}


def fill(color=GOLD, op=100):
    return {"ty": "fl", "c": st(color), "o": st(op), "r": 1}


def trim(end):
    return {"ty": "tm", "s": st(0), "e": end, "o": st(0), "m": 1}


def group(items, transform=None, nm="g"):
    return {"ty": "gr", "nm": nm, "it": items + [transform or tr()]}


def ellipse(r, p=(0, 0)):
    return {"ty": "el", "s": st([r * 2, r * 2]), "p": st(list(p))}


def smooth_path(pts):
    """Catmull-Rom -> cubic bezier (Lottie relative tangents)."""
    n = len(pts)
    I, O = [], []
    for k in range(n):
        prev = pts[k - 1] if k > 0 else pts[k]
        nxt = pts[k + 1] if k < n - 1 else pts[k]
        tx, ty = (nxt[0] - prev[0]) / 6, (nxt[1] - prev[1]) / 6
        if k == 0 or k == n - 1:
            tx, ty = tx * 2, ty * 2
        O.append([tx, ty])
        I.append([-tx, -ty])
    return path([list(p) for p in pts], I, O)


def leaf_shape(length, width, angle_deg):
    """Closed almond leaf from (0,0) pointing at angle."""
    a = math.radians(angle_deg)
    dx, dy = math.cos(a), math.sin(a)
    px, py = -dy, dx
    tip = [dx * length, dy * length]
    h = length * 0.38
    w = width
    o0 = [dx * h + px * w, dy * h + py * w]
    i1 = [-dx * h + px * w, -dy * h + py * w]
    o1 = [-dx * h - px * w, -dy * h - py * w]
    i0 = [dx * h - px * w, dy * h - py * w]
    return path([[0, 0], tip], [i0, i1], [o0, o1], closed=True)


def spiral(cx, cy, r0, turns, start_deg, direction=1, steps=22):
    pts = []
    for k in range(steps + 1):
        t = k / steps
        ang = math.radians(start_deg) + direction * t * turns * 2 * math.pi
        r = r0 * (1 - 0.78 * t)
        pts.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
    return pts


def layer(shapes, ind, op, ks=None, nm="layer"):
    return {
        "ddd": 0, "ind": ind, "ty": 4, "nm": nm, "sr": 1, "ao": 0,
        "ks": ks or {"o": st(100), "r": st(0), "p": st([0, 0, 0]), "a": st([0, 0, 0]), "s": st([100, 100, 100])},
        "shapes": shapes, "ip": 0, "op": op, "st": 0, "bm": 0,
    }


def anim(name, w, h, op, layers, markers=None):
    return {"v": "5.7.4", "fr": FPS, "ip": 0, "op": op, "w": w, "h": h, "nm": name,
            "ddd": 0, "assets": [], "layers": layers, "markers": markers or []}


def pop_scale(t0, dur=16, hold_until=None, pulse=None):
    frames = [(0, [0, 0]), (t0, [0, 0]), (t0 + dur * 0.7, [108, 108]), (t0 + dur, [100, 100])]
    if pulse:
        a, b, c, amt = pulse
        frames += [(a, [100, 100]), (b, [amt, amt]), (c, [100, 100])]
    return kf(frames)


def flower(cx, cy, r, t0, petals=5, pulse=None, rot0=0):
    items = []
    for k in range(petals):
        items.append(group([leaf_shape(r, r * 0.42, rot0 + k * 360 / petals - 90),
                            fill(GOLD, 22), stroke(1.6)], nm=f"petal{k}"))
    items.append(group([ellipse(r * 0.22), fill(GOLD_LIGHT, 100)], nm="core"))
    return group(items, tr(p=(cx, cy), s=pop_scale(t0, 18, pulse=pulse),
                           r=kf([(0, -40), (t0, -40), (t0 + 22, 0)])), nm="flower")


# ---------- 1. corner flourish ----------
def corner_flourish():
    W = H = 500
    INTRO, LOOP_END = 100, 280
    draw = kf([(0, 0), (70, 100)])
    shapes = []

    # two mirrored arms (along top edge and along left edge) + diagonal stem
    arm_top = [(0, 34), (60, 30), (130, 44), (200, 40), (262, 62)] + spiral(300, 96, 46, 1.15, 225, 1)[1:]
    arm_left = [(y, x) for (x, y) in arm_top]
    diag = [(0, 0), (40, 38), (90, 80), (140, 134), (178, 176)]
    sub_top = [(130, 44), (150, 80), (180, 110), (205, 150)] + spiral(214, 176, 26, 1.0, 270, -1)[1:]
    sub_left = [(y, x) for (x, y) in sub_top]

    for nm, pts, w in [("armTop", arm_top, 2.4), ("armLeft", arm_left, 2.4), ("diag", diag, 2.0),
                       ("subTop", sub_top, 1.6), ("subLeft", sub_left, 1.6)]:
        shapes.append(group([smooth_path(pts), trim(draw), stroke(w * 3.2, GOLD, 12), stroke(w)], nm=nm))

    # leaves along the arms
    leaves = [((95, 34), -60, 34, 0.55), ((175, 44), 60, 30, 0.6), ((235, 50), -55, 28, 0.7),
              ((60, 30), 55, 24, 0.45), ((160, 84), 10, 24, 0.7), ((60, 52), 45, 22, 0.4)]
    for k, ((x, y), ang, L, tt) in enumerate(leaves):
        for mx, (px, py, a) in enumerate([(x, y, ang), (y, x, 90 - ang)]):
            t0 = 8 + tt * 60
            shapes.append(group([leaf_shape(L, L * 0.34, a), fill(GOLD, 30), stroke(1.4)],
                                tr(p=(px, py), s=pop_scale(t0, 14)), nm=f"leaf{k}{mx}"))

    # small dots
    for k, (x, y) in enumerate([(112, 18), (18, 112), (250, 28), (28, 250), (120, 120)]):
        shapes.append(group([ellipse(3.2), fill(GOLD_LIGHT)], tr(p=(x, y), s=pop_scale(50 + k * 4, 10)), nm=f"dot{k}"))

    # flowers: at diagonal end and inside the two spirals
    shapes.append(flower(196, 194, 34, 62, 6, pulse=(INTRO, 190, LOOP_END, 106), rot0=0))
    shapes.append(flower(300, 96, 18, 72, 5, pulse=(INTRO, 200, LOOP_END, 108)))
    shapes.append(flower(96, 300, 18, 76, 5, pulse=(INTRO, 180, LOOP_END, 108)))
    shapes.append(flower(216, 176, 10, 80, 5))
    shapes.append(flower(176, 216, 10, 84, 5))

    ks = {"o": st(100), "p": st([0, 0, 0]), "a": st([0, 0, 0]), "s": st([100, 100, 100]),
          "r": kf([(0, 0), (INTRO, 0), (190, 1.6), (LOOP_END, 0)])}
    return anim("flourish-corner", W, H, LOOP_END, [layer(list(reversed(shapes)), 1, LOOP_END, ks)],
                [{"tm": 0, "cm": "intro", "dr": INTRO}, {"tm": INTRO, "cm": "loop", "dr": LOOP_END - INTRO}])


# ---------- 2. rose bloom (mandala flower) ----------
def rose_bloom():
    W = H = 400
    INTRO, END = 60, 300
    C = (200, 200)
    draw = kf([(0, 0), (48, 100)])
    shapes = []

    def ring(n, R0, L, wdt, rot_off, spin, opf, sw, nm):
        items = []
        for k in range(n):
            items.append(group([leaf_shape(L, wdt, -90), trim(draw), fill(GOLD, opf), stroke(sw)],
                               tr(p=(0, 0), r=rot_off + k * 360 / n, a=(0, R0)), nm=f"{nm}p{k}"))
        rot = kf([(0, 0), (INTRO, 0), (END, spin)])
        return group(items, tr(p=C, r=rot), nm=nm)

    shapes.append(ring(8, -40, 140, 38, 0, 45, 10, 1.8, "outer"))
    shapes.append(ring(8, -28, 100, 30, 22.5, -45, 14, 1.6, "mid"))
    shapes.append(ring(6, -16, 62, 22, 0, 60, 22, 1.4, "inner"))

    dots = []
    for k in range(16):
        a = math.radians(k * 360 / 16)
        dots.append(group([ellipse(2.6), fill(GOLD_LIGHT)], tr(p=(176 * math.cos(a), 176 * math.sin(a)))))
    shapes.append(group(dots, tr(p=C, r=kf([(0, 0), (INTRO, 0), (END, -22.5)]),
                                 o=kf([(0, 0), (30, 0), (INTRO, 100), (180, 55), (END, 100)])), nm="dots"))

    shapes.append(group([ellipse(22), stroke(1.6)], tr(p=C), nm="ring"))
    shapes.append(group([ellipse(11), fill(GOLD_LIGHT)], tr(p=C), nm="core"))

    root = group(list(reversed(shapes)),
                 tr(p=C, a=C, s=kf([(0, [60, 60]), (INTRO, [100, 100]), (180, [104, 104]), (END, [100, 100])]),
                    o=kf([(0, 0), (20, 100)])), nm="root")
    return anim("rose-bloom", W, H, END, [layer([root], 1, END)],
                [{"tm": 0, "cm": "intro", "dr": INTRO}, {"tm": INTRO, "cm": "loop", "dr": END - INTRO}])


# ---------- 3. divider ----------
def divider():
    W, H = 520, 80
    INTRO, END = 60, 180
    cx, cy = 260, 40
    draw = kf([(6, 0), (50, 100)])
    shapes = []
    right = [(cx + 22, cy), (cx + 80, cy), (cx + 150, cy - 2), (cx + 200, cy + 4)] + spiral(cx + 214, cy - 6, 16, 1.1, 150, -1)[1:]
    left = [(2 * cx - x, y) for (x, y) in right]
    for nm, pts in [("r", right), ("l", left)]:
        shapes.append(group([smooth_path(pts), trim(draw), stroke(5, GOLD, 12), stroke(1.6)], nm=nm))
    for k, dx in enumerate([-92, 92]):
        shapes.append(group([leaf_shape(16, 5, -90 - (25 if dx < 0 else -25)), fill(GOLD, 40), stroke(1.2)],
                            tr(p=(cx + dx, cy - 1), s=pop_scale(26, 12)), nm=f"lf{k}"))
        shapes.append(group([leaf_shape(16, 5, 90 + (25 if dx < 0 else -25)), fill(GOLD, 40), stroke(1.2)],
                            tr(p=(cx + dx * 1.25, cy), s=pop_scale(30, 12)), nm=f"lfb{k}"))
    diamond = path([[0, -11], [11, 0], [0, 11], [-11, 0]], [[0, 0]] * 4, [[0, 0]] * 4, closed=True)
    shapes.append(group([diamond, fill(GOLD_LIGHT)],
                        tr(p=(cx, cy), s=pop_scale(18, 14, pulse=(INTRO, 120, END, 118)),
                           r=kf([(0, 0), (INTRO, 0), (END, 90)])), nm="diamond"))
    for k, dx in enumerate([-36, 36]):
        shapes.append(group([ellipse(2.6), fill(GOLD_LIGHT)],
                            tr(p=(cx + dx, cy), s=pop_scale(24, 10),
                               o=kf([(0, 100), (INTRO, 100), (120, 35), (END, 100)])), nm=f"d{k}"))
    return anim("divider", W, H, END, [layer(list(reversed(shapes)), 1, END)],
                [{"tm": 0, "cm": "intro", "dr": INTRO}, {"tm": INTRO, "cm": "loop", "dr": END - INTRO}])


# ---------- 4. mandala halo (pure loop) ----------
def mandala():
    W = H = 700
    END = 600
    C = (350, 350)
    shapes = []

    def petal_ring(n, Rc, L, wdt, spin, sw, opf, nm):
        """n leaves whose midpoint sits exactly on the circle of radius Rc"""
        items = [group([leaf_shape(L, wdt, -90), fill(GOLD, opf), stroke(sw)],
                       tr(r=k * 360 / n, a=(0, Rc - L / 2))) for k in range(n)]
        return group(items, tr(p=C, r=kf([(0, 0), (END, spin)])), nm=nm)

    for nm, (R, n, L, w, spin, sw, opf, cw) in {
        "r1": (322, 36, 24, 7, 10, 1, 18, 1.0),
        "r2": (252, 18, 50, 15, -20, 1.2, 10, 0.8),
        "r3": (172, 12, 62, 21, 30, 1.2, 8, 0.8),
    }.items():
        shapes.append(group([ellipse(R), stroke(cw)], tr(p=C), nm="c" + nm))
        shapes.append(petal_ring(n, R, L, w, spin, sw, opf, nm))
    shapes.append(group([ellipse(96), stroke(0.8)], tr(p=C), nm="c4"))
    return anim("mandala", W, H, END, [layer(list(reversed(shapes)), 1, END)])


# ---------- 5. hanging lantern (fanoos) ----------
WARM = [1.0, 0.80, 0.42, 1]


def lantern():
    W, H = 160, 420
    END = 180
    pulse = kf([(0, 38), (60, 62), (120, 44), (END, 38)])
    halo = kf([(0, 10), (70, 22), (END, 10)])
    items = [
        group([ellipse(52, (80, 252)), fill(WARM, 100)], tr(o=halo), nm="halo"),
        group([path([[80, 0], [80, 176]], [[0, 0], [0, 0]], [[0, 0], [0, 0]]), stroke(1.4)], nm="chain"),
        group([ellipse(6, (80, 182)), stroke(1.6)], nm="ring"),
        group([path([[54, 214], [80, 186], [106, 214]], [[0, 0], [-16, 0], [0, -14]], [[0, -14], [16, 0], [0, 0]], closed=True),
               fill(GOLD, 35), stroke(1.6)], nm="dome"),
        group([path([[50, 214], [110, 214], [118, 252], [110, 292], [50, 292], [42, 252]],
                    [[0, 0]] * 6, [[0, 0]] * 6, closed=True), fill(WARM, 100), stroke(1.8)],
              tr(o=pulse), nm="glass"),
        group([path([[50, 214], [110, 214], [118, 252], [110, 292], [50, 292], [42, 252]],
                    [[0, 0]] * 6, [[0, 0]] * 6, closed=True), stroke(1.8)], nm="frame"),
    ]
    for x in (64, 80, 96):
        items.append(group([path([[x, 216], [x, 290]], [[0, 0]] * 2, [[0, 0]] * 2), stroke(1, GOLD, 70)], nm=f"bar{x}"))
    items.append(group([path([[44, 252], [116, 252]], [[0, 0]] * 2, [[0, 0]] * 2), stroke(1, GOLD, 70)], nm="mid"))
    items.append(group([path([[56, 292], [104, 292], [94, 308], [66, 308]], [[0, 0]] * 4, [[0, 0]] * 4, closed=True),
                        fill(GOLD, 45), stroke(1.6)], nm="base"))
    items.append(group([path([[80, 308], [80, 334]], [[0, 0]] * 2, [[0, 0]] * 2), stroke(1.4)], nm="tassel"))
    items.append(group([leaf_shape(16, 6, 90), fill(GOLD, 80), stroke(1)], tr(p=(80, 332)), nm="drop"))
    items.append(group([ellipse(4, (80, 196)), fill(GOLD_LIGHT)], nm="finial"))
    root = group(list(reversed(items)), tr(p=(80, 0), a=(80, 0), r=kf([(0, -5), (90, 5), (END, -5)])), nm="swing")
    return anim("lantern", W, H, END, [layer([root], 1, END)])


# ---------- 6. crescent moon with twinkling stars ----------
def sparkle(cx, cy, r, t0, END):
    pts, I, O = [], [], []
    for k in range(8):
        a = math.radians(k * 45 - 90)
        rr = r if k % 2 == 0 else r * 0.28
        pts.append([rr * math.cos(a), rr * math.sin(a)])
        I.append([0, 0]); O.append([0, 0])
    sc = kf([(0, [40, 40]), (t0, [40, 40]), (t0 + 30, [120, 120]), (t0 + 60, [40, 40]), (END, [40, 40])])
    return group([path(pts, I, O, closed=True), fill(GOLD_LIGHT)], tr(p=(cx, cy), s=sc,
                 o=kf([(0, 40), (t0, 40), (t0 + 30, 100), (t0 + 60, 40), (END, 40)])), nm="spark")


def crescent():
    W = H = 220
    END = 180
    cx, cy, R = 110, 112, 56
    ix, iy, r = 136, 98, 48
    pts = []
    for k in range(121):  # outer arc, skipping the part inside the inner circle
        a = 2 * math.pi * k / 120
        x, y = cx + R * math.cos(a), cy + R * math.sin(a)
        if math.hypot(x - ix, y - iy) >= r:
            pts.append((a, x, y))
    # rotate list so the arc is continuous
    angs = [p[0] for p in pts]
    gaps = [(angs[(k + 1) % len(angs)] - angs[k]) % (2 * math.pi) for k in range(len(angs))]
    cut = gaps.index(max(gaps)) + 1
    outer = [(x, y) for _, x, y in (pts[cut:] + pts[:cut])]
    (sx, sy), (ex, ey) = outer[0], outer[-1]
    a0, a1 = math.atan2(ey - iy, ex - ix), math.atan2(sy - iy, sx - ix)
    inner = []
    span = (a1 - a0) % (2 * math.pi)
    mid = a0 + span / 2
    if math.hypot(ix + r * math.cos(mid) - cx, iy + r * math.sin(mid) - cy) > R:
        span -= 2 * math.pi  # go the other way round, through the inside of the moon
    for k in range(1, 60):
        a = a0 + span * k / 60
        inner.append((ix + r * math.cos(a), iy + r * math.sin(a)))
    poly = [list(p) for p in outer + inner]
    n = len(poly)
    moon = group([path(poly, [[0, 0]] * n, [[0, 0]] * n, closed=True), fill(GOLD, 85), stroke(1.4, GOLD_LIGHT)],
                 tr(p=(cx, cy), a=(cx, cy), r=kf([(0, -6), (90, 4), (END, -6)])), nm="moon")
    glow = group([ellipse(70, (cx, cy)), fill(GOLD, 100)], tr(o=kf([(0, 5), (90, 12), (END, 5)])), nm="glow")
    stars = [sparkle(178, 52, 10, 0, END), sparkle(170, 150, 7, 50, END), sparkle(44, 60, 6, 95, END),
             sparkle(150, 186, 5, 130, END), sparkle(196, 104, 5, 20, END)]
    return anim("crescent", W, H, END, [layer(list(reversed([glow, moon] + stars)), 1, END)])


# ---------- 7. wedding rings ----------
def rings():
    W = H = 220
    END = 180
    r1 = group([ellipse(34, (90, 124)), stroke(5, GOLD), stroke(1.2, GOLD_LIGHT)], nm="ring1")
    r2 = group([ellipse(34, (132, 124)), stroke(5, GOLD), stroke(1.2, GOLD_LIGHT)], nm="ring2")
    gem = group([path([[0, -13], [11, -2], [0, 12], [-11, -2]], [[0, 0]] * 4, [[0, 0]] * 4, closed=True),
                 fill(GOLD_LIGHT), stroke(1.2, GOLD)], tr(p=(132, 84)), nm="gem")
    seat = group([path([[124, 92], [140, 92]], [[0, 0]] * 2, [[0, 0]] * 2), stroke(3, GOLD)], nm="seat")
    body = group([r1, r2, seat, gem], tr(p=(110, 124), a=(110, 124), r=kf([(0, -4), (90, 4), (END, -4)]),
                                       s=kf([(0, [100, 100]), (90, [104, 104]), (END, [100, 100])])), nm="body")
    sparks = [sparkle(150, 66, 9, 10, END), sparkle(70, 80, 6, 80, END), sparkle(176, 150, 6, 130, END)]
    return anim("rings", W, H, END, [layer(list(reversed([body] + sparks)), 1, END)])


os.makedirs(OUT, exist_ok=True)
for fn, data in [("flourish-corner", corner_flourish()), ("rose-bloom", rose_bloom()),
                 ("divider", divider()), ("mandala", mandala()), ("lantern", lantern()),
                 ("crescent", crescent()), ("rings", rings())]:
    p = os.path.join(OUT, fn + ".json")
    with open(p, "w") as f:
        json.dump(data, f, separators=(",", ":"))
    print(fn, os.path.getsize(p), "bytes")
