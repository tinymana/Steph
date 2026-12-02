import type { CSSProperties } from 'react';
import type { ShellId } from '../../game/save';

const TEX = import.meta.glob('../../assets/cases/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>;
const texFor = (id: string) => TEX[`../../assets/cases/${id}.webp`];

export interface Shell {
  id: ShellId;
  name: string;
  /** Tile size for the case texture: px for seamless finishes, 'cover' for one-off art (spirals, gradients). */
  fit?: number | 'cover';
  /** Colours for finishes that have no hand-written CSS class: brand ink and pill buttons. */
  ink?: string;
  pill?: [string, string];
  /** Seasonal cases are listed after the main progression. */
  seasonal?: boolean;
  /** Loud pattern: the brand gets a dark plate so it stays readable. */
  busy?: boolean;
}

/** Device cases, roughly in the order you earn them (A-24, A-25). Unlock rules live in domain/unlocks.ts. */
export const SHELLS: readonly Shell[] = [
  { id: 'original_yellow', name: 'Original Yellow', fit: 300 },
  { id: 'atomic_purple', name: 'Atomic Purple', fit: 300 },
  { id: 'arcade_speckle', name: 'Arcade Speckle', fit: 280, ink: '#1e1b2e', pill: ['#ff2d95', '#b0005a'] },
  { id: 'neon_orange', name: 'Neon Orange', fit: 300 },
  { id: 'checkerboard', busy: true, name: 'Checkerboard', fit: 240, ink: '#0b1660', pill: ['#e2402a', '#a61f12'] },
  { id: 'transparent_green', name: 'Transparent Green', fit: 300 },
  { id: 'confetti_pop', busy: true, name: 'Confetti Pop', fit: 260, ink: '#ffffff', pill: ['#2b2b2b', '#000000'] },
  { id: 'bubblegum_marble', name: 'Bubblegum Marble', fit: 340, ink: '#4a0020', pill: ['#2b2b2b', '#000000'] },
  { id: 'candy_stripe', name: 'Candy Stripe', fit: 300, ink: '#ffffff', pill: ['#2b2b2b', '#000000'] },
  { id: 'retro_sports', name: 'Retro Sports Edition' },
  { id: 'matte_black', name: 'Matte Black', fit: 300 },
  { id: 'chrome', name: 'Chrome' },
  { id: 'sticker_bomb', busy: true, name: 'Sticker Bomb', fit: 260, ink: '#ffffff', pill: ['#ff2d95', '#b0005a'] },
  { id: 'cherry_glitter', name: 'Cherry Glitter', fit: 300, ink: '#fff0e0', pill: ['#ffcf3a', '#c78e00'] },
  { id: 'emerald_glitter', name: 'Emerald Glitter', fit: 300, ink: '#f0ffe8', pill: ['#e8b923', '#a87a00'] },
  { id: 'midnight_glitter', name: 'Midnight Glitter', fit: 300, ink: '#e8eeff', pill: ['#ffcf3a', '#c78e00'] },
  { id: 'neon_swirl', name: 'Neon Swirl', fit: 360, ink: '#1a1a1a', pill: ['#1c1c1c', '#000000'] },
  { id: 'holographic', name: 'Holographic', fit: 360, ink: '#2a0a4a', pill: ['#2b2b2b', '#000000'] },
  { id: 'rainbow_jelly', name: 'Rainbow Jelly', fit: 'cover', ink: '#ffffff', pill: ['#2b2b2b', '#000000'] },
  { id: 'aloha_shirt', busy: true, name: 'Aloha Shirt', fit: 320, ink: '#ffffff', pill: ['#e8452a', '#a32410'] },
  { id: 'tropic_tapes', busy: true, name: 'Tropic Tapes', fit: 300, ink: '#ffffff', pill: ['#ff2d95', '#b0005a'] },
  { id: 'synthwave_sunset', name: 'Synthwave Sunset', fit: 'cover', ink: '#ffffff', pill: ['#ff2d95', '#b0005a'] },
  { id: 'gold_championship', name: 'Gold Championship Edition' },
  { id: 'starry_stroll', busy: true, name: 'Starry Stroll', fit: 340, ink: '#ffffff', pill: ['#f2b705', '#a87a00'] },
  { id: 'self_portrait', busy: true, name: 'Self Portrait', fit: 300, ink: '#ffffff', pill: ['#ff2d95', '#b0005a'] },
  { id: 'egg_hunt', busy: true, name: 'Egg Hunt', fit: 300, ink: '#ffffff', pill: ['#ff5fa8', '#c2186b'], seasonal: true },
  { id: 'trick_or_treadmill', busy: true, name: 'Trick or Treadmill', fit: 300, ink: '#ffffff', pill: ['#7b2fd0', '#4a1490'], seasonal: true },
  { id: 'turkey_trot', busy: true, name: 'Turkey Trot', fit: 300, ink: '#ffffff', pill: ['#e8661a', '#a8400a'], seasonal: true },
  { id: 'frostbite', name: 'Frostbite', fit: 300, ink: '#0c2c4a', pill: ['#2e7bd6', '#164a8c'], seasonal: true },
  { id: 'shades_of_christmas', busy: true, name: 'Shades of Christmas', fit: 300, ink: '#ffffff', pill: ['#d81e2c', '#8c0f18'], seasonal: true },
  { id: 'peppermint', name: 'Peppermint', fit: 'cover', ink: '#ffffff', pill: ['#1d1d1d', '#000000'], seasonal: true },
];

const byId = new Map(SHELLS.map((s) => [s.id, s]));

/**
 * Inline style for a case: texture (when the finish has one) plus colours for
 * the finishes that have no CSS class. `small` is for the picker swatches.
 */
export function shellStyle(id: ShellId, small = false): CSSProperties | undefined {
  const s = byId.get(id);
  const url = texFor(id);
  if (!s) return undefined;
  const v: Record<string, string> = {};
  if (url) {
    v['--tex'] = `url("${url}")`;
    v['--tex-size'] = s.fit === 'cover' ? 'cover' : small ? `${Math.round((s.fit ?? 300) * 0.42)}px` : `${s.fit ?? 300}px`;
  }
  if (s.ink) v['--shell-ink'] = s.ink;
  if (s.pill) { v['--pill'] = s.pill[0]; v['--pill-2'] = s.pill[1]; }
  return v as CSSProperties;
}

/** The case texture's URL, if the finish has one. */
export const texUrl = (id: ShellId) => texFor(id);
export const isBusy = (id: ShellId) => Boolean(byId.get(id)?.busy);
export const hasTexture = (id: ShellId) => Boolean(texFor(id));

export const COSMETICS = [
  'Aviators', 'Wraparound Sport Shades', 'Mullet', 'Mustache', 'Beard', 'Gold Chain', 'Sweatband', 'Tracksuit', 'Retro Workout Accessories',
];
