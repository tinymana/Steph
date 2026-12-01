/** A sprite is rows of single-character palette keys; '.' is transparent. */
export type Grid = string[][];
export type Palette = Record<string, string>;

export function blank(w: number, h: number): Grid {
  return Array.from({ length: h }, () => Array<string>(w).fill('.'));
}

/** Stamp an ASCII pattern onto a grid at (x, y). '.' leaves pixels untouched. */
export function stamp(g: Grid, pattern: string[], x: number, y: number) {
  pattern.forEach((row, dy) => {
    [...row].forEach((c, dx) => {
      if (c !== '.' && g[y + dy] && g[y + dy][x + dx] !== undefined) g[y + dy][x + dx] = c;
    });
  });
}

export function mirror(pattern: string[]): string[] {
  return pattern.map((r) => [...r].reverse().join(''));
}

/** Darken/lighten a hex colour by a factor (-1..1). */
export function shade(hex: string, amt: number): string {
  const n = parseInt(hex.slice(1), 16);
  const f = (c: number) => Math.round(amt < 0 ? c * (1 + amt) : c + (255 - c) * amt);
  const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/** Outline every filled pixel that touches transparency. */
export function outline(g: Grid, key = 'o') {
  const h = g.length, w = g[0].length;
  const filled = (x: number, y: number) => y >= 0 && y < h && x >= 0 && x < w && g[y][x] !== '.';
  const out = g.map((r) => [...r]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (filled(x, y) && (!filled(x - 1, y) || !filled(x + 1, y) || !filled(x, y - 1) || !filled(x, y + 1)))
        out[y][x] = key;
  return out;
}
