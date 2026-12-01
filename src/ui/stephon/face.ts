/*
 * Stephon's LCD face — PLACEHOLDER programmer art, drawn procedurally on a
 * 64×48 1-bit grid. One skeleton for every tier so all expressions read as the
 * same (original, fictional) character; tiers widen the jaw, chin and neck and
 * add cheekbones, stubble, sunglasses and finally the Ascended laurel + aura.
 * Final art can replace this behind the same <StephonLCD/> API.
 */

export const LCD_W = 64;
export const LCD_H = 48;

export type Brows = 'flat' | 'angry' | 'knot' | 'raiseR' | 'raiseBoth' | 'relaxed' | 'smug';
export type Eyes = 'normal' | 'narrow' | 'half' | 'left' | 'right' | 'up' | 'upLeft' | 'upRight' | 'closed' | 'wide';
export type Mouth = 'flat' | 'frown' | 'curl' | 'grit' | 'smirk' | 'bigSmirk' | 'grin' | 'laugh' | 'open';

export interface FaceSpec {
  tier: number; // 0..7
  brows: Brows;
  eyes: Eyes;
  mouth: Mouth;
  /** Sunglasses: null = none; number = vertical offset from the eyes (0 = on, −7 = on forehead, +2 = peeking). */
  shades: number | null;
  laurel: boolean;
  /** Aura animation phase (0..1) or null for no aura. */
  aura: number | null;
  headX: number;
  headY: number;
  jawFlex: number; // extra jaw width in px
  mirror: boolean; // admiring-his-reflection prop
  sparkle: boolean; // tooth/lens glint
  invert: boolean; // milestone flash
}

type Grid = Uint8Array;

function makeGrid(): Grid {
  return new Uint8Array(LCD_W * LCD_H);
}

export function faceGrid(spec: FaceSpec): Grid {
  const g = makeGrid();
  const set = (x: number, y: number, v = 1) => {
    x = Math.round(x);
    y = Math.round(y);
    if (x >= 0 && x < LCD_W && y >= 0 && y < LCD_H) g[y * LCD_W + x] = v;
  };
  const line = (x0: number, y0: number, x1: number, y1: number, v = 1) => {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0);
    const sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    for (;;) {
      set(x0, y0, v);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) { err += dy; x0 += sx; }
      if (e2 <= dx) { err += dx; y0 += sy; }
    }
  };
  const stamp = (rows: string[], x: number, y: number) =>
    rows.forEach((r, dy) => [...r].forEach((c, dx) => {
      if (c === '#') set(x + dx, y + dy, 1);
      else if (c === 'o') set(x + dx, y + dy, 0);
    }));
  const mirrorRows = (rows: string[]) => rows.map((r) => [...r].reverse().join(''));

  const t = Math.max(0, Math.min(7, spec.tier));
  const ox = spec.headX;
  const oy = spec.headY;
  const cx = 32 + ox;

  // ---- geometry by tier --------------------------------------------------
  // Jaw, chin and neck grow tier by tier; Ascended's jaw is wider than his temples.
  const JAW = [9, 9, 10, 11, 12, 13, 14, 16];
  const JAW_Y = [28, 28, 29, 30, 31, 32, 33, 33];
  const CHIN = [4, 4, 5, 6, 7, 8, 9, 11];
  const CHIN_Y = [34, 34, 35, 36, 37, 37, 38, 38];
  const NECK = [7, 7, 8, 9, 10, 12, 13, 15];
  const templeHalf = 13;
  const cheekHalf = 13 + (t >= 3 ? 1 : 0) + (t >= 6 ? 1 : 0);
  const jawHalf = JAW[t] + spec.jawFlex;
  const jawY = JAW_Y[t] + oy;
  const chinHalf = CHIN[t] + spec.jawFlex;
  const chinY = CHIN_Y[t] + oy;
  const neckHalf = NECK[t];
  const eyeY = 17 + oy;
  const mouthY = jawY - 1;

  // ---- shoulders, traps, neck (body does not shake with the head) --------
  const bodyCx = 32;
  const trapY = 41 - Math.floor(t / 2);
  for (const s of [-1, 1]) {
    const nx = bodyCx + s * neckHalf;
    // neck side: starts where it meets the jaw contour
    let startY: number;
    if (neckHalf >= jawHalf) startY = jawY - oy + 1;
    else if (neckHalf <= chinHalf) startY = chinY - oy;
    else startY = Math.round(jawY - oy + ((jawHalf - neckHalf) / (jawHalf - chinHalf)) * (chinY - jawY));
    line(nx, startY + 1, nx + s, trapY);
    // trapezius slope to the edge of the screen
    line(nx + s, trapY, nx + s * (12 + t), 47);
    // tank-top strap
    line(bodyCx + s * (neckHalf - 2), 47, bodyCx + s * (neckHalf - 1), 45 - Math.floor(t / 3));
  }
  // collarbone notch + pec hint
  set(bodyCx, 46); set(bodyCx - 1, 45); set(bodyCx + 1, 45);
  if (t >= 4) { line(bodyCx - 7, 47, bodyCx - 3, 46); line(bodyCx + 7, 47, bodyCx + 3, 46); }
  // Adam's apple / neck shadow
  if (t >= 2) set(bodyCx, chinY - oy + 3);

  // ---- face contour --------------------------------------------------------
  const L = (h: number) => cx - h;
  const R = (h: number) => cx + h;
  // clear inside of head first (so neck lines don't show through)
  for (let y = 9 + oy; y <= chinY; y++) {
    const half =
      y <= 19 + oy ? templeHalf + ((cheekHalf - templeHalf) * (y - 11 - oy)) / 8
      : y <= jawY ? cheekHalf + ((jawHalf - cheekHalf) * (y - 19 - oy)) / (jawY - 19 - oy)
      : jawHalf + ((chinHalf - jawHalf) * (y - jawY)) / Math.max(1, chinY - jawY);
    for (let x = Math.ceil(cx - half); x <= Math.floor(cx + half); x++) set(x, y, 0);
  }
  line(L(templeHalf), 11 + oy, L(cheekHalf), 19 + oy);
  line(L(cheekHalf), 19 + oy, L(jawHalf), jawY);
  line(L(jawHalf), jawY, L(chinHalf), chinY);
  line(R(templeHalf), 11 + oy, R(cheekHalf), 19 + oy);
  line(R(cheekHalf), 19 + oy, R(jawHalf), jawY);
  line(R(jawHalf), jawY, R(chinHalf), chinY);
  line(L(chinHalf), chinY, R(chinHalf), chinY);
  // jaw corner emphasis (doubled line) from Amused up
  if (t >= 4) { set(L(jawHalf) - 1, jawY); set(R(jawHalf) + 1, jawY); }
  if (t >= 6) { set(L(jawHalf) - 1, jawY - 1); set(R(jawHalf) + 1, jawY - 1); }

  // ears
  const ear = ['.##', '#..', '#.#', '#.#', '#..', '.##'];
  stamp(ear, L(templeHalf) - 3, 14 + oy);
  stamp(mirrorRows(ear), R(templeHalf) + 1, 14 + oy);

  // ---- hair: pompadour (Greek curls at Ascended) --------------------------
  for (let x = cx - 14; x <= cx + 14; x++) {
    const u = (x - cx) / 14;
    const dome = 3 + u * u * 6;
    const quiff = 2.6 * Math.exp(-(((x - (cx + 3)) / 5) ** 2));
    const top = Math.round(dome - quiff) + oy;
    const side = Math.abs(x - cx);
    const hairline = (side >= 11 ? 14 : side >= 9 ? 11 : 9) + oy;
    for (let y = Math.max(0, top); y <= hairline; y++) {
      const shine = (x - y) % 6 === 0 && y < hairline - 1 && x < cx + 6;
      set(x, y, shine ? 0 : 1);
    }
  }
  // quiff curl detail
  set(cx + 6, 1 + oy, 1); set(cx + 7, 2 + oy, 1);

  // laurel wreath (Ascended)
  if (spec.laurel) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 5; i++) {
        const lx = cx + s * (13 + Math.round(i * 0.6));
        const ly = 3 + i * 2 + oy;
        set(lx, ly); set(lx + s, ly - 1); set(lx + s * 2, ly);
      }
    }
  }

  // ---- brows ----------------------------------------------------------------
  // [innerY, midY, outerY] offsets relative to 13
  const BROW: Record<Brows, [[number, number, number], [number, number, number]]> = {
    flat: [[0, 0, 0], [0, 0, 0]],
    angry: [[2, 0, -2], [2, 0, -2]],
    knot: [[2, 1, 0], [2, 1, 0]],
    raiseR: [[0, 0, 0], [-1, -3, -2]],
    raiseBoth: [[-1, -3, -2], [-1, -3, -2]],
    relaxed: [[0, -1, 0], [0, -1, 0]],
    smug: [[1, 1, 1], [-1, -2, -1]],
  };
  const [bl, br] = BROW[spec.brows];
  const by = 13 + oy;
  const thick = t >= 5 ? 3 : 2;
  for (let k = 0; k < thick; k++) {
    line(cx - 4, by + bl[0] + k, cx - 7, by + bl[1] + k);
    line(cx - 7, by + bl[1] + k, cx - 11, by + bl[2] + k);
    line(cx + 4, by + br[0] + k, cx + 7, by + br[1] + k);
    line(cx + 7, by + br[1] + k, cx + 11, by + br[2] + k);
  }
  if (spec.brows === 'knot' || spec.brows === 'angry') { set(cx, by + 1); set(cx, by + 2); }

  // ---- eyes -------------------------------------------------------------
  const drawEye = (ex: number) => {
    const x = ex - 2;
    const y = eyeY - 1;
    switch (spec.eyes) {
      case 'closed': stamp(['.....', '.....', '#...#', '.###.'], x, y); break;
      case 'narrow': stamp(['.....', '#####', '.###.', '.....'], x, y); break;
      case 'half': stamp(['.....', '#####', '#.###', '.###.'], x, y); break;
      case 'wide': stamp(['.###.', '#...#', '#.#.#', '#...#', '.###.'], x, y - 1); break;
      case 'up': stamp(['.###.', '#.#.#', '#...#', '.###.'], x, y); break;
      case 'upLeft': stamp(['.###.', '##..#', '#...#', '.###.'], x, y); break;
      case 'upRight': stamp(['.###.', '#..##', '#...#', '.###.'], x, y); break;
      case 'left': stamp(['.###.', '##..#', '##..#', '.###.'], x, y); break;
      case 'right': stamp(['.###.', '#..##', '#..##', '.###.'], x, y); break;
      default: stamp(['.###.', '#.##.', '#.###', '.###.'], x, y);
    }
  };
  drawEye(cx - 7);
  drawEye(cx + 7);

  // ---- nose ---------------------------------------------------------------
  line(cx + 1, eyeY + 1, cx + 1, eyeY + 6);
  stamp(['#..', '.##'], cx - 1, eyeY + 6);
  if (t >= 5) set(cx + 2, eyeY + 5); // stronger nose shadow

  // cheekbones
  if (t >= 3) {
    const len = t >= 6 ? 4 : t >= 5 ? 3 : 2;
    line(L(cheekHalf) + 2, eyeY + 4, L(cheekHalf) + 2 + len, eyeY + 4 + len);
    line(R(cheekHalf) - 2, eyeY + 4, R(cheekHalf) - 2 - len, eyeY + 4 + len);
  }

  // ---- mouth ----------------------------------------------------------------
  const my = mouthY;
  switch (spec.mouth) {
    case 'flat': line(cx - 3, my, cx + 3, my); break;
    case 'frown': line(cx - 3, my, cx + 3, my); set(cx - 4, my + 1); set(cx + 4, my + 1); break;
    case 'curl': // sneer: lip pulled up on one side, nose wrinkles
      line(cx - 4, my - 1, cx - 1, my);
      line(cx - 1, my, cx + 4, my + 1);
      set(cx - 5, my - 2);
      set(cx - 3, eyeY + 3); set(cx - 2, eyeY + 4); set(cx + 3, eyeY + 3);
      break;
    case 'grit':
      stamp(['#########', '#.#.#.#.#', '#########'], cx - 4, my - 1);
      break;
    case 'smirk':
      line(cx - 3, my, cx + 2, my); set(cx + 3, my - 1); set(cx + 4, my - 2);
      break;
    case 'bigSmirk':
      line(cx - 4, my, cx + 3, my); set(cx + 4, my - 1); set(cx + 5, my - 2); set(cx + 6, my - 2);
      break;
    case 'grin':
      stamp(['.###########.', '#...#...#...#', '.#.........#.', '..#########..'], cx - 6, my - 1);
      break;
    case 'laugh':
      stamp(['.#######.', '#########', '###ooo###', '.#######.'], cx - 4, my - 1);
      set(cx - 2, my + 1, 0); set(cx + 2, my + 1, 0);
      break;
    case 'open':
      stamp(['.###.', '#...#', '.###.'], cx - 2, my - 1);
      break;
  }

  // stubble (Amused+), as sparse LCD dots
  if (t >= 6) {
    for (let y = my + 3; y < chinY - 1; y += 2)
      for (let x = cx - chinHalf; x <= cx + chinHalf; x++)
        if ((x + y) % 4 === 0 && Math.abs(x - cx) > 2) set(x, y);
  }
  // cleft chin
  if (t >= 4) { set(cx, chinY - 1); set(cx, chinY - 2); }
  // jaw muscle
  if (t >= 5) {
    line(L(jawHalf) + 2, jawY - 4, L(jawHalf) + 3, jawY - 2);
    line(R(jawHalf) - 2, jawY - 4, R(jawHalf) - 3, jawY - 2);
  }

  // ---- sunglasses ---------------------------------------------------------
  if (spec.shades !== null) {
    const sy = eyeY - 2 + spec.shades;
    for (const s of [-1, 1]) {
      const x0 = s < 0 ? cx - 12 : cx + 3;
      for (let y = sy; y < sy + 5; y++)
        for (let x = x0; x < x0 + 10; x++) {
          const corner = (y === sy + 4 && (x === x0 || x === x0 + 9));
          set(x, y, corner ? 0 : 1);
        }
      // glint
      set(x0 + 2, sy + 1, 0); set(x0 + 3, sy + 1, 0); set(x0 + 2, sy + 2, 0);
      // arm to the ear
      line(s < 0 ? x0 - 1 : x0 + 10, sy + 1, s < 0 ? cx - templeHalf - 1 : cx + templeHalf + 1, sy + 1);
    }
    line(cx - 2, sy + 1, cx + 2, sy + 1); // bridge
  }

  // ---- props & effects --------------------------------------------------------
  if (spec.mirror) {
    // hand mirror at right edge with his tiny reflection
    const mx = 56, myy = 26;
    stamp(['.###.', '#...#', '#.#.#', '#...#', '.###.'], mx - 2, myy - 2);
    line(mx - 2, myy + 3, mx - 5, myy + 9);
    line(mx - 1, myy + 3, mx - 4, myy + 9);
  }
  if (spec.sparkle) {
    const sx = spec.shades !== null ? cx + 6 : cx + 3;
    const sy = spec.shades !== null ? eyeY - 3 : mouthY - 3;
    set(sx, sy - 1); set(sx, sy + 1); set(sx - 1, sy); set(sx + 1, sy); set(sx, sy, 0);
  }
  if (spec.aura !== null) {
    const ccx = 32 + ox, ccy = 20 + oy;
    const rays = 18;
    for (let i = 0; i < rays; i++) {
      const a = (i / rays + spec.aura / rays) * Math.PI * 2;
      const pulse = (i + Math.floor(spec.aura * 6)) % 3;
      const r0 = 23 + pulse;
      for (let r = r0; r < r0 + 6; r++) {
        const x = Math.round(ccx + Math.cos(a) * r * 1.3);
        const y = Math.round(ccy + Math.sin(a) * r);
        if (y < 40 && (x < ccx - 16 || x > ccx + 16 || y < ccy - 18)) set(x, y);
      }
    }
    // twinkles
    const tw = Math.floor(spec.aura * 8) % 4;
    const stars = [[5, 5], [58, 6], [4, 30], [59, 28]];
    const [sx, sy] = stars[tw];
    set(sx, sy - 1); set(sx, sy + 1); set(sx - 1, sy); set(sx + 1, sy);
  }

  if (spec.invert) for (let i = 0; i < g.length; i++) g[i] = g[i] ? 0 : 1;
  return g;
}

/** Each tier's resting expression (GAME_DESIGN.md §3). */
export const BASE_FACE: Record<number, Pick<FaceSpec, 'brows' | 'eyes' | 'mouth' | 'shades' | 'laurel'> & { aura: boolean }> = {
  0: { brows: 'knot', eyes: 'left', mouth: 'curl', shades: null, laurel: false, aura: false },
  1: { brows: 'angry', eyes: 'narrow', mouth: 'grit', shades: null, laurel: false, aura: false },
  2: { brows: 'flat', eyes: 'half', mouth: 'flat', shades: null, laurel: false, aura: false },
  3: { brows: 'raiseR', eyes: 'right', mouth: 'frown', shades: null, laurel: false, aura: false },
  4: { brows: 'relaxed', eyes: 'normal', mouth: 'smirk', shades: null, laurel: false, aura: false },
  5: { brows: 'smug', eyes: 'half', mouth: 'bigSmirk', shades: null, laurel: false, aura: false },
  6: { brows: 'smug', eyes: 'half', mouth: 'bigSmirk', shades: 0, laurel: false, aura: false },
  7: { brows: 'relaxed', eyes: 'half', mouth: 'grin', shades: 0, laurel: true, aura: true },
};

export function baseSpec(tier: number): FaceSpec {
  const b = BASE_FACE[tier];
  return {
    tier,
    brows: b.brows,
    eyes: b.eyes,
    mouth: b.mouth,
    shades: b.shades,
    laurel: b.laurel,
    aura: b.aura ? 0 : null,
    headX: 0,
    headY: tier >= 6 ? -1 : 0, // chin up when superior
    jawFlex: 0,
    mirror: false,
    sparkle: false,
    invert: false,
  };
}
