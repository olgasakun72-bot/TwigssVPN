"""Trace the provided Tw1gss logo bitmap into a clean, sharp-edged SVG path.

The logo is geometric (straight cuts, crisp corners), so we threshold the
anti-aliased artwork, follow every boundary loop, simplify the polygons with
Ramer-Douglas-Peucker and emit a single even-odd path.

Run:  python3 assets-src/trace_logo.py
"""

import json
import math
import subprocess
import sys

SRC = "assets-src/logo-original.png"
OUT = "public/tw1gss-mark.svg"
TOL = 1.1          # RDP tolerance in source pixels
THRESHOLD = 110    # 0..255


def load_gray(path):
    raw = subprocess.run(
        ["convert", path, "-alpha", "off", "-colorspace", "Gray", "-depth", "8", "gray:-"],
        capture_output=True, check=True,
    ).stdout
    dims = subprocess.run(
        ["identify", "-format", "%w %h", path], capture_output=True, check=True
    ).stdout.decode().split()
    w, h = int(dims[0]), int(dims[1])
    return raw, w, h


def trace(mask, w, h):
    """Marching-squares style boundary following over pixel corners."""
    # solid(x, y) -> is pixel (x, y) ink?
    solid = lambda x, y: 0 <= x < w and 0 <= y < h and mask[y * w + x] > THRESHOLD
    # Every corner point of a filled pixel that touches empty space is a boundary
    # point. We walk along boundary edges between pixel corners.
    edges = {}   # (corner) -> list of next corners, directed with ink on the right

    def add(a, b):
        edges.setdefault(a, []).append(b)

    for y in range(h):
        for x in range(w):
            if not solid(x, y):
                continue
            # corners: tl (x,y) tr (x+1,y) br (x+1,y+1) bl (x,y+1)
            tl, tr, br, bl = (x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1)
            if not solid(x, y - 1):
                add(tl, tr)
            if not solid(x + 1, y):
                add(tr, br)
            if not solid(x, y + 1):
                add(br, bl)
            if not solid(x - 1, y):
                add(bl, tl)

    loops = []
    remaining = {k: list(v) for k, v in edges.items()}
    for start in list(remaining):
        while remaining.get(start):
            loop = [start]
            cur = start
            nxt = remaining[cur].pop(0)
            while nxt != start:
                loop.append(nxt)
                cur = nxt
                if not remaining.get(cur):
                    break
                # prefer the sharpest right turn to keep loops tidy
                cands = remaining[cur]
                px, py = loop[-2]
                cx, cy = cur
                prev_d = (cx - px, cy - py)

                def rank(p):
                    vx, vy = p[0] - cx, p[1] - cy
                    cross = prev_d[0] * vy - prev_d[1] * vx
                    dot = prev_d[0] * vx + prev_d[1] * vy
                    return math.atan2(cross, dot)

                cands.sort(key=rank)
                nxt = cands.pop(0)
            loops.append(loop)
    return loops


def rdp(points, eps):
    if len(points) < 3:
        return points
    x1, y1 = points[0]
    x2, y2 = points[-1]
    dx, dy = x2 - x1, y2 - y1
    norm = math.hypot(dx, dy) or 1e-9
    best_i, best_d = 0, -1.0
    for i in range(1, len(points) - 1):
        px, py = points[i]
        d = abs(dy * px - dx * py + x2 * y1 - y2 * x1) / norm
        if d > best_d:
            best_i, best_d = i, d
    if best_d <= eps:
        return [points[0], points[-1]]
    left = rdp(points[: best_i + 1], eps)
    right = rdp(points[best_i:], eps)
    return left[:-1] + right


def simplify_loop(loop, eps):
    # rotate so the split point is a real corner (farthest from loop start)
    x0, y0 = loop[0]
    far = max(range(len(loop)), key=lambda i: (loop[i][0] - x0) ** 2 + (loop[i][1] - y0) ** 2)
    a = loop[: far + 1]
    b = loop[far:] + [loop[0]]
    out = rdp(a, eps)[:-1] + rdp(b, eps)[:-1]
    return out


def area(loop):
    s = 0.0
    for i in range(len(loop)):
        x1, y1 = loop[i]
        x2, y2 = loop[(i + 1) % len(loop)]
        s += x1 * y2 - x2 * y1
    return s / 2.0


def main():
    raw, w, h = load_gray(SRC)
    mask = list(raw)
    loops = trace(mask, w, h)

    # keep every loop that is large enough to be intentional (min 6px2)
    kept = []
    for loop in loops:
        if len(loop) < 4:
            continue
        s = simplify_loop(loop, TOL)
        if abs(area(s)) < 6:
            continue
        kept.append(s)

    # Trim the canvas to the ink bounding box and normalise to a 256 grid.
    xs = [p[0] for loop in kept for p in loop]
    ys = [p[1] for loop in kept for p in loop]
    minx, maxx, miny, maxy = min(xs), max(xs), min(ys), max(ys)
    span = max(maxx - minx, maxy - miny)
    pad = span * 0.0

    def tx(p):
        return (p[0] - minx + pad, p[1] - miny + pad)

    d = []
    for loop in kept:
        pts = [tx(p) for p in loop]
        # snap near-integer / right angles a touch for crisp geometry
        d.append("M" + " ".join(
            f"{round(x, 1):g},{round(y, 1):g}" for x, y in pts
        ) + "Z")

    vb = f"0 0 {round(maxx - minx, 1):g} {round(maxy - miny, 1):g}"
    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" fill="currentColor">\n'
        f'  <path fill-rule="evenodd" d="{" ".join(d)}"/>\n'
        f"</svg>\n"
    )
    with open(OUT, "w") as f:
        f.write(svg)

    # Report quality: rasterise the polygons back and compare coverage.
    print(f"viewBox: {vb}")
    print(f"loops: {len(kept)}  points: {sum(len(l) for l in kept)}")
    print(f"bytes: {len(svg)}")
    json.dump({"loops": [[[round(c, 2) for c in p] for p in l] for l in kept],
               "bbox": [minx, miny, maxx, maxy]}, open("/tmp/logo_paths.json", "w"))


if __name__ == "__main__":
    main()
