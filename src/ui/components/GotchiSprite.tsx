import { useEffect, useState } from 'react';
import type { MoodId } from '../../domain/mood';
import { nubbinGrid, nubbinPalette } from '../sprites/nubbin';
import { PixelSprite } from './PixelSprite';

interface Props {
  speciesId: string;
  hue: string;
  mood: MoodId;
  scale?: number;
  blinking?: boolean;
  silhouette?: boolean;
}

/**
 * Stable API for creature rendering. Every species currently shares the
 * placeholder Nubbin body tinted by hue; final art swaps in per-species
 * sprite sheets here without touching callers.
 */
export function GotchiSprite({ hue, mood, scale = 6, blinking = true, silhouette = false }: Props) {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    if (!blinking || mood === 'sleepy') return;
    let t: ReturnType<typeof setTimeout>;
    const loop = () => {
      t = setTimeout(() => {
        setBlink(true);
        setTimeout(() => setBlink(false), 140);
        loop();
      }, 2200 + Math.random() * 2600);
    };
    loop();
    return () => clearTimeout(t);
  }, [blinking, mood]);

  const palette = silhouette
    ? Object.fromEntries(Object.keys(nubbinPalette(hue)).map((k) => [k, '#4a3b5c']))
    : nubbinPalette(hue);
  return <PixelSprite grid={nubbinGrid(silhouette ? 'content' : mood, blink)} palette={palette} scale={scale} />;
}
