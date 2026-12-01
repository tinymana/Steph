import { useEffect, useMemo, useRef, useState } from 'react';
import { baseSpec, faceGrid, LCD_H, LCD_W, type FaceSpec } from './face';

type Patch = Partial<FaceSpec>;
type Frame = [Patch, number];
type IdleName = 'eyeRoll' | 'browRaise' | 'headShake' | 'jawFlex' | 'sunglasses' | 'peek' | 'lookAway' | 'smirk' | 'laugh' | 'reflection';

/** Idle animations (GAME_DESIGN.md §3.1). Each is a list of face patches with durations. */
const IDLES: Record<IdleName, Frame[]> = {
  eyeRoll: [[{ eyes: 'upLeft', brows: 'raiseBoth' }, 140], [{ eyes: 'up', brows: 'raiseBoth' }, 180], [{ eyes: 'upRight', brows: 'raiseBoth' }, 180], [{ eyes: 'up', brows: 'raiseBoth' }, 380]],
  browRaise: [[{ brows: 'raiseR' }, 1200]],
  headShake: [[{ headX: -1 }, 110], [{ headX: 1 }, 110], [{ headX: -1 }, 110], [{ headX: 1 }, 110], [{ headX: -1 }, 110], [{ headX: 0 }, 60]],
  jawFlex: [[{ jawFlex: 1, mouth: 'grit' }, 170], [{ jawFlex: 0, mouth: 'grit' }, 120], [{ jawFlex: 1, mouth: 'grit' }, 170], [{ jawFlex: 0, mouth: 'grit' }, 200]],
  sunglasses: [
    [{ shades: -7 }, 90], [{ shades: -5 }, 90], [{ shades: -3 }, 90], [{ shades: -1 }, 90],
    [{ shades: 0, mouth: 'bigSmirk', brows: 'smug', sparkle: true }, 1500],
    [{ shades: -3 }, 90], [{ shades: -7 }, 90],
  ],
  peek: [[{ shades: 2, eyes: 'normal', brows: 'raiseR' }, 120], [{ shades: 3, eyes: 'normal', brows: 'raiseR' }, 1100], [{ shades: 1 }, 100]],
  lookAway: [[{ eyes: 'left', headX: -1, mouth: 'curl' }, 1600]],
  smirk: [[{ mouth: 'bigSmirk', brows: 'smug' }, 1400]],
  laugh: Array.from({ length: 4 }, (): Frame[] => [[{ mouth: 'laugh', eyes: 'closed', headY: -1 }, 150], [{ mouth: 'grin', eyes: 'closed', headY: 0 }, 150]]).flat(),
  reflection: [[{ mirror: true, eyes: 'right', brows: 'raiseR' }, 700], [{ mirror: true, eyes: 'right', brows: 'smug', mouth: 'bigSmirk', sparkle: true }, 1300]],
};

const TIER_IDLES: IdleName[][] = [
  ['lookAway', 'headShake', 'eyeRoll'],
  ['headShake', 'jawFlex', 'eyeRoll'],
  ['eyeRoll', 'browRaise', 'lookAway'],
  ['browRaise', 'eyeRoll', 'smirk'],
  ['smirk', 'laugh', 'browRaise'],
  ['smirk', 'jawFlex', 'reflection', 'sunglasses'],
  ['reflection', 'jawFlex', 'peek', 'laugh'],
  ['reflection', 'laugh', 'jawFlex', 'peek'],
];

const TAP_REACTION: IdleName[] = ['headShake', 'headShake', 'eyeRoll', 'eyeRoll', 'laugh', 'laugh', 'peek', 'peek'];

function milestone(tier: number): Frame[] {
  const flash: Frame[] = [[{ invert: true }, 110], [{ invert: false }, 110], [{ invert: true }, 110], [{ invert: false }, 110], [{ invert: true }, 110], [{ invert: false }, 160]];
  if (tier === 6) return [...flash, ...IDLES.sunglasses.slice(0, 5)];
  if (tier === 7) return [...flash, ...IDLES.laugh];
  return [...flash, ...IDLES.jawFlex];
}

export interface StephonLCDProps {
  tier: number;
  resting?: boolean;
  tapTick?: number;
  tierUpTick?: number;
  /** Pixel size on screen (CSS px per LCD pixel). */
  scale?: number;
  idle?: boolean;
  /** Freeze on the base face (reduced motion, thumbnails). */
  still?: boolean;
  /** Stretch to fill the parent's width (the device screen). */
  fill?: boolean;
}

const LCD_BG = '#a3b98a';
const LCD_GHOST = 'rgba(29, 42, 23, 0.07)';
const LCD_ON = '#1d2a17';

export function StephonLCD({ tier, resting = false, tapTick = 0, tierUpTick = 0, scale = 4, idle = true, still = false, fill = false }: StephonLCDProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [patch, setPatch] = useState<Patch>({});
  const [blink, setBlink] = useState(false);
  const [aura, setAura] = useState(0);
  const playing = useRef(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const reduced = still || (typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);

  const play = (frames: Frame[]) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    playing.current = true;
    let t = 0;
    frames.forEach(([p, ms]) => {
      timers.current.push(setTimeout(() => setPatch(p), t));
      t += ms;
    });
    timers.current.push(setTimeout(() => { setPatch({}); playing.current = false; }, t));
  };

  // idle loop
  useEffect(() => {
    if (!idle || reduced) return;
    let h: ReturnType<typeof setTimeout>;
    const loop = () => {
      h = setTimeout(() => {
        if (!playing.current && !resting) {
          const set = TIER_IDLES[tier];
          play(IDLES[set[Math.floor(Math.random() * set.length)]]);
        }
        loop();
      }, 2800 + Math.random() * 4200);
    };
    loop();
    return () => clearTimeout(h);
  }, [tier, idle, reduced, resting]);

  // blink
  useEffect(() => {
    if (reduced) return;
    let h: ReturnType<typeof setTimeout>;
    const loop = () => {
      h = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 130);
        loop();
      }, 2500 + Math.random() * 3000);
    };
    loop();
    return () => clearTimeout(h);
  }, [reduced]);

  // aura animation (Ascended)
  useEffect(() => {
    if (tier !== 7 || reduced) return;
    const h = setInterval(() => setAura((a) => (a + 0.125) % 1), 140);
    return () => clearInterval(h);
  }, [tier, reduced]);

  useEffect(() => {
    if (tapTick && !reduced) play(IDLES[TAP_REACTION[tier]]);
  }, [tapTick]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (tierUpTick && !reduced) play(milestone(tier));
  }, [tierUpTick]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const spec = useMemo<FaceSpec>(() => {
    const base = baseSpec(tier);
    const restFace: Patch = resting && !playing.current ? { eyes: 'closed', brows: 'relaxed', mouth: 'smirk' } : {};
    const s: FaceSpec = { ...base, ...restFace, ...patch };
    if (blink && (s.shades === null || s.shades < -4) && s.eyes !== 'closed') s.eyes = 'closed';
    if (s.aura !== null) s.aura = aura;
    return s;
  }, [tier, patch, blink, aura, resting]);

  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    const dpr = Math.min(3, window.devicePixelRatio || 1);
    const px = (fill ? 8 : scale) * dpr;
    c.width = LCD_W * px;
    c.height = LCD_H * px;
    const ctx = c.getContext('2d')!;
    const g = faceGrid(spec);
    ctx.fillStyle = spec.invert ? LCD_ON : LCD_BG;
    ctx.fillRect(0, 0, c.width, c.height);
    const gap = Math.max(1, Math.round(px * 0.12));
    for (let y = 0; y < LCD_H; y++)
      for (let x = 0; x < LCD_W; x++) {
        const on = g[y * LCD_W + x] === 1;
        ctx.fillStyle = on ? (spec.invert ? LCD_BG : LCD_ON) : LCD_GHOST;
        ctx.fillRect(x * px, y * px, px - gap, px - gap);
      }
  }, [spec, scale, fill]);

  return (
    <canvas
      ref={canvas}
      className="lcd-canvas"
      style={fill ? { width: '100%', height: 'auto' } : { width: LCD_W * scale, height: LCD_H * scale }}
      role="img"
      aria-label={`Stephon, tier ${tier + 1} of 8`}
    />
  );
}
