#!/usr/bin/env python3
"""Pack the 64x48 LCD art in art/lcd into src/ui/stephon/sprites.gen.json.

Each sprite becomes 384 bytes (1 bit per pixel, row-major, MSB first), base64.
Crop debris from the source atlases (edge bars, frame corners, dashes from the
neighbouring tile) is removed: any blob that touches the border and lives
entirely inside the outer 3-pixel band goes.

    python3 tools/pack_sprites.py [--sheet /tmp/sheet.png]
"""
import base64, glob, json, os, sys
from PIL import Image

W, H, BAND, EDGE = 64, 48, 4, 10
ROOT = os.path.join(os.path.dirname(__file__), '..')

def components(bits):
    seen = [False] * (W * H)
    for i in range(W * H):
        if not bits[i] or seen[i]: continue
        stack, comp = [i], []
        seen[i] = True
        while stack:
            j = stack.pop(); comp.append(j)
            x, y = j % W, j // W
            for dy in (-1, 0, 1):
                for dx in (-1, 0, 1):
                    nx, ny = x + dx, y + dy
                    if 0 <= nx < W and 0 <= ny < H:
                        k = ny * W + nx
                        if bits[k] and not seen[k]: seen[k] = True; stack.append(k)
        yield comp

def clean(bits):
    # 1) Near-solid columns/rows near the edges are tile frames or neighbour bars,
    #    even when glued to the art (bottom row exempt: shoulders fill it).
    for x in list(range(EDGE)) + list(range(W - EDGE, W)):
        if sum(bits[y * W + x] for y in range(H)) >= 0.8 * H:
            for y in range(H): bits[y * W + x] = 0
    for y in range(EDGE // 2):
        if sum(bits[y * W + x] for x in range(W)) >= 0.8 * W:
            for x in range(W): bits[y * W + x] = 0
    # 2) Blobs that are pure debris: everything inside the outer band, or a long thin
    #    frame side (with its rounded corners) hugging an edge.
    for comp in list(components(bits)):
        xs = [j % W for j in comp]; ys = [j // W for j in comp]
        w, h = max(xs) - min(xs) + 1, max(ys) - min(ys) + 1
        vbar = h >= 0.6 * H and w <= 7 and (max(xs) < EDGE or min(xs) >= W - EDGE)
        hbar = w >= 0.6 * W and h <= 5 and (max(ys) < EDGE // 2 or min(ys) >= H - EDGE // 2)
        speck = len(comp) <= 14 and all(ring(j, 6) for j in comp)
        if all(ring(j) for j in comp) or vbar or hbar or speck:
            for j in comp: bits[j] = 0
    return bits

def ring(j, band=BAND):
    x, y = j % W, j // W
    return x < band or x >= W - band or y < band or y >= H - band

def main():
    out, keys = {}, []
    for f in sorted(glob.glob(os.path.join(ROOT, 'art/lcd/**/*.png'), recursive=True)):
        rel = os.path.relpath(f, os.path.join(ROOT, 'art/lcd'))[:-4].replace(os.sep, '/')
        im = Image.open(f).convert('L')
        if im.size != (W, H): continue
        bits = clean([1 if v < 100 else 0 for v in im.get_flattened_data()])
        packed = bytearray(W * H // 8)
        for i, b in enumerate(bits):
            if b: packed[i >> 3] |= 0x80 >> (i & 7)
        out[rel] = base64.b64encode(bytes(packed)).decode()
        keys.append((rel, bits))
    dst = os.path.join(ROOT, 'src/ui/stephon/sprites.gen.json')
    with open(dst, 'w') as fh: json.dump(out, fh, separators=(',', ':'), sort_keys=True)
    print(f'{len(out)} sprites -> {os.path.relpath(dst, ROOT)} ({os.path.getsize(dst)//1024} KB)')
    if '--sheet' in sys.argv:
        S, cols = 2, 12
        sheet = Image.new('RGB', (cols * (W * S + 2), ((len(keys) + cols - 1) // cols) * (H * S + 2)), (40, 40, 40))
        for n, (_, bits) in enumerate(keys):
            t = Image.new('RGB', (W, H), (163, 185, 138))
            t.putdata([(29, 42, 23) if b else (163, 185, 138) for b in bits])
            sheet.paste(t.resize((W * S, H * S), Image.NEAREST), ((n % cols) * (W * S + 2), (n // cols) * (H * S + 2)))
        sheet.save(sys.argv[sys.argv.index('--sheet') + 1])

if __name__ == '__main__':
    main()
