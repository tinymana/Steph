import type { StepHistory } from './types';

/**
 * What the player has actually done, for cosmetic unlocks (start screens, device
 * cases). Unlocks are permanent in practice: everything here only ever grows.
 */
export interface Progress {
  steps: StepHistory;
  peakTier: Record<string, number>;
  goal: number;
  flags?: { stormedOff?: boolean };
}

export const maxTier = (p: Progress) => Math.max(0, ...Object.values(p.peakTier));
export const daysLogged = (p: Progress) => Object.values(p.steps).filter((v) => v > 0).length;
export const lifetime = (p: Progress) => Object.values(p.steps).reduce((a, v) => a + v, 0);
export const goalDays = (p: Progress) => Object.values(p.steps).filter((v) => v >= p.goal).length;
export const tierDays = (p: Progress, tier: number) => Object.values(p.peakTier).filter((t) => t >= tier).length;
/** Longest run of consecutive days at or above the goal, ever. */
export function bestGoalStreak(p: Progress) {
  const days = Object.keys(p.steps).filter((d) => p.steps[d] >= p.goal).sort();
  let best = 0, run = 0, prev = '';
  for (const d of days) {
    const [y, m, dd] = prev ? prev.split('-').map(Number) : [0, 0, 0];
    const next = prev ? new Date(y, m - 1, dd + 1) : null;
    const nextStr = next ? `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}` : '';
    run = d === nextStr ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  return best;
}

/** Device cases (CUSTOMIZE): free ones plus ones earned from real progress (A-24). */
export const SHELL_UNLOCKS: Record<string, { how: string; unlocked: (p: Progress) => boolean }> = {
  original_yellow: { how: 'Standard issue.', unlocked: () => true },
  atomic_purple: { how: 'Free. Very 1998.', unlocked: () => true },
  neon_orange: { how: 'Walk 1,000 steps total.', unlocked: (p) => lifetime(p) >= 1_000 },
  transparent_green: { how: 'Walk 10,000 steps total.', unlocked: (p) => lifetime(p) >= 10_000 },
  retro_sports: { how: 'Hit your goal on 10 different days.', unlocked: (p) => goalDays(p) >= 10 },
  matte_black: { how: 'Walk 100,000 steps total.', unlocked: (p) => lifetime(p) >= 100_000 },
  chrome: { how: 'Hit your goal 7 days in a row.', unlocked: (p) => bestGoalStreak(p) >= 7 },
  gold_championship: { how: 'Walk 1,000,000 steps total.', unlocked: (p) => lifetime(p) >= 1_000_000 },
};

export function shellUnlocked(id: string, p: Progress) {
  return SHELL_UNLOCKS[id]?.unlocked(p) ?? true;
}
