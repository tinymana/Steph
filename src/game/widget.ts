import { Capacitor, registerPlugin } from '@capacitor/core';
import { baseSpec, faceGrid } from '../ui/stephon/face';
import { moodPortrait } from '../ui/stephon/scenes';
import { loadSprites, packedSprite, spriteNames } from '../ui/stephon/sprites';

/** The 8 mood faces as base64 1-bit 64×48 bitmaps (art pack, or the classic face). */
export function moodFaces(art: boolean): string[] {
  return Array.from({ length: 8 }, (_, t) => {
    const p = art ? packedSprite(moodPortrait(t)) : null;
    if (p) return p;
    const g = faceGrid(baseSpec(t));
    const bytes = new Uint8Array(384);
    g.forEach((v, i) => { if (v) bytes[i >> 3] |= 0x80 >> (i & 7); });
    return btoa(String.fromCharCode(...bytes));
  });
}

/**
 * Home Screen widget bridge (docs/WIDGET.md). Until the widget target is added in
 * Xcode the native plugin doesn't exist; every call quietly does nothing.
 */
interface WidgetPlugin {
  update(data: { steps: number; goal: number; tier: number; mood: string; toNext?: number; line?: string; faces?: string[] }): Promise<void>;
}
const Widget = registerPlugin<WidgetPlugin>('StephonWidget');
let facesSent: 'art' | 'classic' | null = null;

/**
 * Push today's numbers; the faces go along once per style. In art style we wait
 * for the art pack to load before sending faces, so a cold launch never
 * overwrites the widget with the classic face (bug 2026-12-01); `again` is
 * called when the pack arrives so the faces follow right after.
 */
export async function updateWidget(data: Parameters<WidgetPlugin['update']>[0], art: boolean, again: () => void) {
  if (!Capacitor.isNativePlatform() || !Capacitor.isPluginAvailable('StephonWidget')) return;
  const style = art ? 'art' : 'classic';
  const ready = !art || spriteNames().length > 0;
  if (art && !ready) void loadSprites().then(() => { if (spriteNames().length) again(); });
  const withFaces = ready && facesSent !== style;
  try {
    await Widget.update(withFaces ? { ...data, faces: moodFaces(art) } : data);
    if (withFaces) facesSent = style;
  } catch { /* widget not installed yet */ }
}
