import { useEffect, useState } from 'react';
import { LCD_H, LCD_W } from './face';

/**
 * The supplied LCD art pack (art/lcd, packed by tools/pack_sprites.py): 64×48,
 * 1 bit per pixel. Loaded lazily the first time Stephon is drawn in art style.
 */
type Packed = Record<string, string>;
let packed: Packed | null = null;
let loading: Promise<void> | null = null;
const cache = new Map<string, Uint8Array>();
const listeners = new Set<() => void>();

export function loadSprites(): Promise<void> {
  if (packed) return Promise.resolve();
  loading ??= import('./sprites.gen.json')
    .then((m) => {
      packed = (m.default ?? m) as unknown as Packed;
      listeners.forEach((l) => l());
    })
    .catch(() => {
      loading = null; // retry next time; classic face meanwhile
    });
  return loading;
}

export function hasSprite(name: string) {
  return !!packed?.[name];
}

/** Decoded sprite as a 0/1 grid (same layout as faceGrid), or null if unknown/not loaded. */
export function sprite(name: string): Uint8Array | null {
  const hit = cache.get(name);
  if (hit) return hit;
  const b64 = packed?.[name];
  if (!b64) return null;
  const bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  const g = new Uint8Array(LCD_W * LCD_H);
  for (let i = 0; i < g.length; i++) g[i] = (bytes[i >> 3] >> (7 - (i & 7))) & 1;
  cache.set(name, g);
  return g;
}

/** The packed 1-bit sprite as base64 (for the widget). */
export function packedSprite(name: string): string | null {
  return packed?.[name] ?? null;
}

export function spriteNames(): string[] {
  return packed ? Object.keys(packed) : [];
}

/** React: true once the art pack is ready (kicks off loading when `want`). */
export function useSprites(want: boolean) {
  const [ready, setReady] = useState(!!packed);
  useEffect(() => {
    if (!want || packed) return;
    const on = () => setReady(true);
    listeners.add(on);
    void loadSprites();
    return () => { listeners.delete(on); };
  }, [want]);
  return ready || !!packed;
}

/** For tests/tools: inject the pack synchronously. */
export function setSpritePack(p: Packed) {
  packed = p;
  cache.clear();
}
