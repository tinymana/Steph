import { MOOD_TIERS } from './mood';
import { TIER_POOLS, type Intensity } from './dialogue/pools';
import { TIER_EXTRA } from './dialogue/packs';

/** Lines for "Ask STEPHON how I'm doing" (ios/App/App/StephonIntents.swift): per mood, no live numbers. */
export function siriPack(intensity: Intensity, goal: number) {
  const clean = (t: string) => !/\{[a-zA-Z]+\}/.test(t);
  return {
    goal,
    tiers: MOOD_TIERS.map((t) => ({
      min: t.min,
      lines: [...TIER_POOLS[t.id].idle[intensity].filter(clean), ...(TIER_EXTRA[t.id] ?? [])],
    })),
  };
}
