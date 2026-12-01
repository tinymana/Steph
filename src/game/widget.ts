import { Capacitor, registerPlugin } from '@capacitor/core';
import { baseSpec, faceGrid } from '../ui/stephon/face';
import { moodPortrait } from '../ui/stephon/scenes';
import { packedSprite } from '../ui/stephon/sprites';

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
let facesSent = false;

export async function updateWidget(data: Parameters<WidgetPlugin['update']>[0], faces: () => string[]) {
  if (!Capacitor.isNativePlatform() || !Capacitor.isPluginAvailable('StephonWidget')) return;
  try {
    await Widget.update(facesSent ? data : { ...data, faces: faces() });
    facesSent = true;
  } catch { /* widget not installed yet */ }
}
