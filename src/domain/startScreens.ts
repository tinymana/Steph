import { daysLogged, bestGoalStreak, goalDays, lifetime, maxTier, tierDays, type Progress } from './unlocks';

/**
 * Start screens (cosmetic, A-21). Some are free to apply, some are earned from things
 * the player has actually done. Earning never needs anything beyond the approved
 * mood tiers; nothing is ever taken away once unlocked.
 */
export type StartScreenId = 'neon_gym' | 'lcd_portrait' | 'lcd_flex' | 'lcd_classic' | 'lcd_victory' | 'neon_sunset' | 'lime_crown' | 'gold_showdown' | 'virtual_pet' | 'golden_gym' | 'olympus_stairs' | 'penthouse';

export interface StartScreenDef {
  id: StartScreenId;
  name: string;
  /** How to unlock, in Stephon's words. */
  how: string;
  /** Where the START button sits in the art (fractions of width/height), for the pulse. */
  button: { x: number; y: number; w: number; h: number; glow: string };
  /** Backdrop around the art on screens taller than it. */
  bg: string;
  unlocked: (p: Progress) => boolean;
}


export const START_SCREENS: StartScreenDef[] = [
  { id: 'neon_gym', name: 'Neon Gym', how: 'Free. Obviously.', button: { x: 0.5, y: 0.912, w: 0.7, h: 0.08, glow: '255, 201, 60' }, bg: 'linear-gradient(180deg, #361b74 0%, #2a1650 40%, #1c1530 100%)', unlocked: () => true },
  { id: 'lcd_portrait', name: 'Night Shift', how: 'Free. Moody, like me.', button: { x: 0.5, y: 0.866, w: 0.68, h: 0.11, glow: '200, 255, 90' }, bg: '#06120a', unlocked: () => true },
  { id: 'lcd_flex', name: 'The Flex', how: 'Reach Smug (10,000 steps) once.', button: { x: 0.5, y: 0.872, w: 0.84, h: 0.07, glow: '200, 255, 90' }, bg: '#06120a', unlocked: (p) => maxTier(p) >= 5 },
  { id: 'lcd_classic', name: 'Original LCD', how: 'Log 7 days of steps.', button: { x: 0.5, y: 0.867, w: 0.86, h: 0.13, glow: '200, 255, 90' }, bg: '#06120a', unlocked: (p) => daysLogged(p) >= 7 },
  { id: 'lcd_victory', name: 'Victory Pose', how: 'Reach Ascended (20,000 steps) once.', button: { x: 0.5, y: 0.909, w: 0.86, h: 0.11, glow: '200, 255, 90' }, bg: '#06120a', unlocked: (p) => maxTier(p) >= 7 },
  { id: 'neon_sunset', name: 'Sunset Strip', how: 'Log 30 days of steps.', button: { x: 0.5, y: 0.908, w: 0.68, h: 0.075, glow: '255, 80, 200' }, bg: 'linear-gradient(180deg, #7a1fa2 0%, #3a0f5c 100%)', unlocked: (p) => daysLogged(p) >= 30 },
  { id: 'lime_crown', name: 'Crown Jewel', how: 'Walk 100,000 steps total.', button: { x: 0.5, y: 0.909, w: 0.78, h: 0.09, glow: '200, 255, 90' }, bg: 'linear-gradient(180deg, #2bc3c9 0%, #9be15d 100%)', unlocked: (p) => lifetime(p) >= 100_000 },
  { id: 'gold_showdown', name: 'Gold Showdown', how: 'Hit your goal 7 days in a row.', button: { x: 0.5, y: 0.912, w: 0.72, h: 0.09, glow: '255, 201, 60' }, bg: 'linear-gradient(180deg, #0c1840 0%, #3a0a14 100%)', unlocked: (p) => bestGoalStreak(p) >= 7 },
  { id: 'virtual_pet', name: 'Virtual Pet', how: 'Make him storm off (SHHH! him 3 times in a day).', button: { x: 0.5, y: 0.911, w: 0.68, h: 0.08, glow: '255, 80, 200' }, bg: 'linear-gradient(180deg, #1b2a8a 0%, #0f1650 100%)', unlocked: (p) => !!p.flags?.stormedOff },
  { id: 'golden_gym', name: 'Golden Gym', how: 'Reach Superior (15,000 steps) once.', button: { x: 0.5, y: 0.915, w: 0.71, h: 0.09, glow: '255, 201, 60' }, bg: 'linear-gradient(180deg, #2a1660 0%, #120a2a 100%)', unlocked: (p) => maxTier(p) >= 6 },
  { id: 'penthouse', name: 'Penthouse', how: 'Hit your goal on 30 different days.', button: { x: 0.5, y: 0.897, w: 0.69, h: 0.085, glow: '255, 201, 60' }, bg: 'linear-gradient(180deg, #1c2a7a 0%, #3a1250 100%)', unlocked: (p) => goalDays(p) >= 30 },
  { id: 'olympus_stairs', name: 'Stairway to Olympus', how: 'Reach Ascended (20,000 steps) on 5 different days.', button: { x: 0.5, y: 0.921, w: 0.67, h: 0.085, glow: '255, 120, 60' }, bg: 'linear-gradient(180deg, #2a6ad0 0%, #3a1a10 100%)', unlocked: (p) => tierDays(p, 7) >= 5 },
];

export function startScreenFor(id: string | undefined, p: Parameters<StartScreenDef['unlocked']>[0]) {
  const s = START_SCREENS.find((x) => x.id === id);
  return s && screenOpen(s, p) ? s : START_SCREENS[0];
}
export const screenOpen = (s: StartScreenDef, p: Parameters<StartScreenDef['unlocked']>[0]) => !!p.all || s.unlocked(p);
