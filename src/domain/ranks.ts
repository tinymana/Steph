import { addDays } from './dates';
import type { LocalDate, StepHistory } from './types';

/** Approved competitive ranks by daily average (brief §9). */
export const RANKS = [
  { name: 'Couch Commander', min: 0 },
  { name: 'Casual Civilian', min: 2_500 },
  { name: 'Sidewalk Apprentice', min: 5_000 },
  { name: 'Certified Walker', min: 7_500 },
  { name: 'Alpha Walker', min: 10_000 },
  { name: 'Sigma Walker', min: 15_000 },
  { name: 'Supreme Chad', min: 20_000 },
] as const;

export type RankName = (typeof RANKS)[number]['name'];

export function rankForAverage(avg: number): RankName {
  let r: RankName = RANKS[0].name;
  for (const x of RANKS) if (avg >= x.min) r = x.name;
  return r;
}

/** Rank window: last 28 completed days; needs ≥ 7 recorded days (DECISIONS.md D-10). */
export function currentRank(history: StepHistory, today: LocalDate) {
  let sum = 0;
  let n = 0;
  for (let i = 1; i <= 28; i++) {
    const d = addDays(today, -i);
    if (d in history) {
      sum += history[d];
      n++;
    }
  }
  if (n < 7) return { rank: null, average: n ? Math.round(sum / n) : null, days: n };
  const average = Math.round(sum / n);
  return { rank: rankForAverage(average), average, days: n };
}
