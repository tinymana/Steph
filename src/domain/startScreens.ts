import type { StepHistory } from './types';

/**
 * Start screens (cosmetic, A-21). Some are free to apply, some are earned from things
 * the player has actually done. Earning never needs anything beyond the approved
 * mood tiers; nothing is ever taken away once unlocked.
 */
export type StartScreenId = 'neon_gym' | 'lcd_portrait' | 'lcd_flex' | 'lcd_classic' | 'lcd_victory';

export interface StartScreenDef {
  id: StartScreenId;
  name: string;
  /** How to unlock, in Stephon's words. */
  how: string;
  /** Where the START button sits in the art (fractions of width/height), for the pulse. */
  button: { x: number; y: number; w: number; h: number; glow: string };
  /** Backdrop around the art on screens taller than it. */
  bg: string;
  unlocked: (p: { steps: StepHistory; peakTier: Record<string, number> }) => boolean;
}

const maxTier = (peak: Record<string, number>) => Math.max(0, ...Object.values(peak));
const days = (steps: StepHistory) => Object.values(steps).filter((v) => v > 0).length;

export const START_SCREENS: StartScreenDef[] = [
  { id: 'neon_gym', name: 'Neon Gym', how: 'Free. Obviously.', button: { x: 0.5, y: 0.912, w: 0.7, h: 0.08, glow: '255, 201, 60' }, bg: 'linear-gradient(180deg, #361b74 0%, #2a1650 40%, #1c1530 100%)', unlocked: () => true },
  { id: 'lcd_portrait', name: 'Night Shift', how: 'Free. Moody, like me.', button: { x: 0.5, y: 0.866, w: 0.68, h: 0.11, glow: '200, 255, 90' }, bg: '#06120a', unlocked: () => true },
  { id: 'lcd_flex', name: 'The Flex', how: 'Reach Smug (10,000 steps) once.', button: { x: 0.5, y: 0.872, w: 0.84, h: 0.07, glow: '200, 255, 90' }, bg: '#06120a', unlocked: (p) => maxTier(p.peakTier) >= 5 },
  { id: 'lcd_classic', name: 'Original LCD', how: 'Log 7 days of steps.', button: { x: 0.5, y: 0.867, w: 0.86, h: 0.13, glow: '200, 255, 90' }, bg: '#06120a', unlocked: (p) => days(p.steps) >= 7 },
  { id: 'lcd_victory', name: 'Victory Pose', how: 'Reach Ascended (20,000 steps) once.', button: { x: 0.5, y: 0.909, w: 0.86, h: 0.11, glow: '200, 255, 90' }, bg: '#06120a', unlocked: (p) => maxTier(p.peakTier) >= 7 },
];

export function startScreenFor(id: string | undefined, p: Parameters<StartScreenDef['unlocked']>[0]) {
  const s = START_SCREENS.find((x) => x.id === id);
  return s && s.unlocked(p) ? s : START_SCREENS[0];
}
