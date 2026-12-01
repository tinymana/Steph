import type { MoodId } from '../../domain/mood';
import { blank, mirror, outline, shade, stamp, type Grid, type Palette } from './pixel';

/*
 * PLACEHOLDER ART — "Nubbin", the proposed starter Gotchi, drawn in code.
 * 24×24 grid: a round blob with a leaf sprout and oversized eyes.
 * Final art will be sprite sheets behind the same <GotchiSprite/> API.
 */

export const NUBBIN_SIZE = 24;

function body(): Grid {
  const g = blank(24, 24);
  const inEllipse = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) =>
    ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1;
  for (let y = 0; y < 24; y++)
    for (let x = 0; x < 24; x++) {
      const main = inEllipse(x, y, 12, 14.6, 10.4, 8.4);
      const feet = inEllipse(x, y, 7.5, 22.4, 2.6, 1.6) || inEllipse(x, y, 16.5, 22.4, 2.6, 1.6);
      if (main || feet) {
        const d = ((x + 0.5 - 12) / 10.4) ** 2 + ((y + 0.5 - 14.6) / 8.4) ** 2;
        const lowerRight = x + 0.5 > 11 && y + 0.5 > 13.5;
        g[y][x] = feet && !main ? 's' : d > 0.7 && lowerRight ? 's' : 'b';
      }
    }
  // soft highlight, top-left
  stamp(g, ['.hh.', 'hhhh', '.hh.'], 5, 7);
  // leaf sprout
  stamp(g, ['....ll', '..lllL', '.llLLl', 'llLll.', 'lll...', 'd.....'], 12, 0);
  stamp(g, ['lll..', 'lLll.', '.llll', '...ld'], 7, 2);
  stamp(g, ['d', 'd'], 12, 5);
  return outline(g);
}

const BODY = body();

// Eyes are 5×5, placed at x=5 (left) and x=14 (right), y=11.
// k = ink, w = shine, y = star gold, r = heart pink.
const EYES: Record<MoodId, { left: string[]; mirrorRight?: boolean }> = {
  sleepy: { left: ['.....', '.....', '.....', 'k...k', '.kkk.'] },
  bored: { left: ['.....', 'kkkkk', 'kkkwk', 'kkkkk', '.kkk.'] },
  content: { left: ['.kkk.', 'kkkwk', 'kkkkk', 'kkkkk', '.kkk.'] },
  happy: { left: ['.kkk.', 'kkwwk', 'kkkwk', 'kkkkk', '.kkk.'] },
  excited: { left: ['.kkk.', 'kwwkk', 'kwkkk', 'kkkkw', '.kkk.'] },
  ecstatic: { left: ['..y..', '.yyy.', 'yyyyy', '.yyy.', '.y.y.'] },
  supercharged: { left: ['kk...', '.kkkk', 'kkkwk', 'kkkkk', '.kkk.'], mirrorRight: true },
  bliss: { left: ['.r.r.', 'rrrrr', 'rrrrr', '.rrr.', '..r..'] },
};

// Mouths are 4×3 at x=10, y=17.
const MOUTHS: Record<MoodId, string[]> = {
  sleepy: ['....', '.kk.', '.kk.'],
  bored: ['....', 'kkkk', '....'],
  content: ['k..k', '.kk.', '....'],
  happy: ['kkkk', 'krrk', '.kk.'],
  excited: ['kkkk', 'krrk', 'krrk'],
  ecstatic: ['kkkk', 'kRRk', 'krrk'],
  supercharged: ['kkkk', 'kwwk', '.kk.'],
  bliss: ['kkkk', 'krrk', '.kk.'],
};

const CHEEKS: Partial<Record<MoodId, boolean>> = {
  content: true, happy: true, excited: true, ecstatic: true, supercharged: true, bliss: true,
};

export type Blink = boolean;

export function nubbinGrid(mood: MoodId, blink: Blink = false): Grid {
  const g = BODY.map((r) => [...r]);
  const eye = EYES[mood];
  const closed = ['.....', '.....', '.....', 'kkkkk', '.....'];
  const left = blink && mood !== 'sleepy' ? closed : eye.left;
  stamp(g, left, 5, 11);
  stamp(g, eye.mirrorRight && !blink ? mirror(left) : left, 14, 11);
  stamp(g, MOUTHS[mood], 10, 17);
  if (CHEEKS[mood]) {
    stamp(g, ['cc'], 3, 17);
    stamp(g, ['cc'], 19, 17);
  }
  return g;
}

export function nubbinPalette(hue: string): Palette {
  return {
    o: '#4a2f57',
    b: hue,
    s: shade(hue, -0.16),
    h: shade(hue, 0.6),
    l: '#7bd389',
    L: '#a8eab0',
    d: '#3f9e5a',
    k: '#3a2440',
    w: '#ffffff',
    y: '#ffd23f',
    r: '#ff6b8a',
    R: '#ff9eb0',
    c: '#ff9eb5',
  };
}
