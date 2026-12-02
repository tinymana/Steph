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
  /** Testing builds only: preview every cosmetic (never used to announce unlocks). */
  all?: boolean;
}

export const maxTier = (p: Progress) => Math.max(0, ...Object.values(p.peakTier));
export const daysLogged = (p: Progress) => Object.values(p.steps).filter((v) => v > 0).length;
export const lifetime = (p: Progress) => Object.values(p.steps).reduce((a, v) => a + v, 0);
export const goalDays = (p: Progress) => Object.values(p.steps).filter((v) => v >= p.goal).length;
export const tierDays = (p: Progress, tier: number) => Object.values(p.peakTier).filter((t) => t >= tier).length;
export const bestDay = (p: Progress) => Math.max(0, ...Object.values(p.steps));
/** Any day whose date matches `mmdd` ("12-25") with at least `min` steps. */
const onDate = (p: Progress, test: (mmdd: string) => boolean, min: number) =>
  Object.entries(p.steps).some(([d, v]) => v >= min && test(d.slice(5)));
/** Western Easter Sunday as "MM-DD" (anonymous Gregorian computus). */
export function easter(year: number) {
  const a = year % 19, b = Math.floor(year / 100), c = year % 100, d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3), h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
  return `${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}
/** US Thanksgiving: the fourth Thursday of November. */
export const isThanksgiving = (date: string) => {
  const [y, m, d] = date.split('-').map(Number);
  return m === 11 && d >= 22 && d <= 28 && new Date(y, 10, d).getDay() === 4;
};
const onDay = (p: Progress, test: (date: string) => boolean, min: number) =>
  Object.entries(p.steps).some(([d, v]) => v >= min && test(d));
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
  arcade_speckle: { how: 'Log steps on 3 different days.', unlocked: (p) => daysLogged(p) >= 3 },
  neon_orange: { how: 'Walk 1,000 steps total.', unlocked: (p) => lifetime(p) >= 1_000 },
  checkerboard: { how: 'Hit your goal on 3 different days.', unlocked: (p) => goalDays(p) >= 3 },
  transparent_green: { how: 'Walk 10,000 steps total.', unlocked: (p) => lifetime(p) >= 10_000 },
  confetti_pop: { how: 'Hit your goal 3 days in a row.', unlocked: (p) => bestGoalStreak(p) >= 3 },
  bubblegum_marble: { how: 'Walk 10,000 steps in one day.', unlocked: (p) => bestDay(p) >= 10_000 },
  candy_stripe: { how: 'Log steps on 14 different days.', unlocked: (p) => daysLogged(p) >= 14 },
  retro_sports: { how: 'Hit your goal on 10 different days.', unlocked: (p) => goalDays(p) >= 10 },
  matte_black: { how: 'Walk 100,000 steps total.', unlocked: (p) => lifetime(p) >= 100_000 },
  chrome: { how: 'Hit your goal 7 days in a row.', unlocked: (p) => bestGoalStreak(p) >= 7 },
  sticker_bomb: { how: 'Log steps on 30 different days.', unlocked: (p) => daysLogged(p) >= 30 },
  cherry_glitter: { how: 'Walk 250,000 steps total.', unlocked: (p) => lifetime(p) >= 250_000 },
  emerald_glitter: { how: 'Hit your goal on 25 different days.', unlocked: (p) => goalDays(p) >= 25 },
  midnight_glitter: { how: 'Log steps on 50 different days.', unlocked: (p) => daysLogged(p) >= 50 },
  neon_swirl: { how: 'Hit your goal 14 days in a row.', unlocked: (p) => bestGoalStreak(p) >= 14 },
  holographic: { how: 'Walk 500,000 steps total.', unlocked: (p) => lifetime(p) >= 500_000 },
  rainbow_jelly: { how: 'Walk 20,000 steps in one day.', unlocked: (p) => bestDay(p) >= 20_000 },
  aloha_shirt: { how: 'Hit your goal on 10 weekend days.', unlocked: (p) => Object.entries(p.steps).filter(([d, v]) => v >= p.goal && [0, 6].includes(new Date(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10)).getDay())).length >= 10 },
  tropic_tapes: { how: 'Hit your goal on 50 different days.', unlocked: (p) => goalDays(p) >= 50 },
  synthwave_sunset: { how: 'Walk 20,000 steps in a day, on 10 different days.', unlocked: (p) => Object.values(p.steps).filter((v) => v >= 20_000).length >= 10 },
  gold_championship: { how: 'Walk 1,000,000 steps total.', unlocked: (p) => lifetime(p) >= 1_000_000 },
  starry_stroll: { how: 'Hit your goal 30 days in a row.', unlocked: (p) => bestGoalStreak(p) >= 30 },
  // The final boss: his own face, everywhere. Earn every other year-round case first.
  self_portrait: { how: 'Earn every other year-round case.', unlocked: (p) => YEAR_ROUND.every((id) => SHELL_UNLOCKS[id].unlocked(p)) },
  frostbite: { how: 'Seasonal: hit your goal on a day in December or January.', unlocked: (p) => onDate(p, (md) => md.startsWith('12-') || md.startsWith('01-'), p.goal) },
  egg_hunt: { how: 'Seasonal: walk 1,000 steps on Easter Sunday.', unlocked: (p) => onDay(p, (d) => d.slice(5) === easter(Number(d.slice(0, 4))), 1_000) },
  trick_or_treadmill: { how: 'Seasonal: walk 1,000 steps on Halloween.', unlocked: (p) => onDate(p, (md) => md === '10-31', 1_000) },
  turkey_trot: { how: 'Seasonal: walk 5,000 steps on Thanksgiving Day.', unlocked: (p) => onDay(p, isThanksgiving, 5_000) },
  shades_of_christmas: { how: 'Seasonal: log steps on 7 different days in December.', unlocked: (p) => Object.entries(p.steps).filter(([d, v]) => v > 0 && d.slice(5, 7) === '12').length >= 7 },
  peppermint: { how: 'Seasonal: walk 1,000 steps on Christmas Day.', unlocked: (p) => onDate(p, (md) => md === '12-25', 1_000) },
};

const SEASONAL = new Set(['egg_hunt', 'trick_or_treadmill', 'turkey_trot', 'frostbite', 'shades_of_christmas', 'peppermint', 'self_portrait']);
const YEAR_ROUND = Object.keys(SHELL_UNLOCKS).filter((id) => !SEASONAL.has(id));

export function shellUnlocked(id: string, p: Progress) {
  return !!p.all || (SHELL_UNLOCKS[id]?.unlocked(p) ?? true);
}
