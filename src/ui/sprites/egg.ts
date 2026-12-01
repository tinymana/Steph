import { blank, outline, stamp, type Grid, type Palette } from './pixel';

/* PLACEHOLDER ART — Mysterious Egg, 18×22. */

function eggBase(): Grid {
  const g = blank(18, 22);
  for (let y = 0; y < 22; y++)
    for (let x = 0; x < 18; x++) {
      const t = (y + 0.5 - 12.5) / 10; // -1 top … +1 bottom
      const rx = 8.2 * Math.sqrt(Math.max(0, 1 - t * t)) * (t < 0 ? 0.78 + 0.22 * (1 + t) : 1);
      if (Math.abs(x + 0.5 - 9) <= rx && t >= -1 && t <= 0.95) {
        g[y][x] = (x + 0.5 - 9) / Math.max(rx, 0.1) > 0.4 && t > -0.35 ? 's' : 'b';
      }
    }
  // spots
  stamp(g, ['pp', 'pp'], 5, 7);
  stamp(g, ['.m.', 'mmm', '.m.'], 11, 11);
  stamp(g, ['pp'], 6, 15);
  stamp(g, ['m'], 12, 5);
  stamp(g, ['hh', 'h.'], 5, 4);
  return outline(g);
}

const EGG = eggBase();

const CRACKS: string[][] = [
  [],
  ['.k.k', 'k.k.', '.k..', '..k.'],
  ['k...k.k', '.k.k.k.', '..k....'],
];

export function eggGrid(crackStage: number): Grid {
  const g = EGG.map((r) => [...r]);
  if (crackStage >= 1) stamp(g, CRACKS[1], 7, 3);
  if (crackStage >= 2) stamp(g, CRACKS[2], 4, 9);
  if (crackStage >= 3) stamp(g, ['.yy.', 'y..y'], 8, 6);
  return g;
}

export const EGG_PALETTE: Palette = {
  o: '#4a2f57',
  b: '#fff4dc',
  s: '#f3dcb4',
  h: '#ffffff',
  p: '#ffb3c7',
  m: '#9be3c3',
  k: '#4a2f57',
  y: '#fff27a',
};
