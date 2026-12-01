import { diffDays } from './dates';
import type { LocalDate, StepHistory } from './types';

/** Approved: walking 500 steps hatches the first Gotchi (A-01). */
export const HATCH_STEPS = 500;

/**
 * Steps reported for the egg's day at the moment the egg was received.
 * Providers give daily totals, so this baseline lets us count only *new* steps.
 */
export interface EggBaseline {
  date: LocalDate;
  steps: number;
}

/** Steps walked since the baseline (inclusive of later days, up to `today`). */
export function stepsSinceBaseline(
  history: StepHistory,
  baseline: EggBaseline,
  today: LocalDate,
): number {
  let total = 0;
  for (const [date, steps] of Object.entries(history)) {
    if (date < baseline.date || date > today) continue;
    total += date === baseline.date ? Math.max(0, steps - baseline.steps) : steps;
  }
  return total;
}

export function hatchProgress(history: StepHistory, baseline: EggBaseline, today: LocalDate) {
  const walked = stepsSinceBaseline(history, baseline, today);
  const fraction = Math.min(1, walked / HATCH_STEPS);
  return {
    walked: Math.min(walked, HATCH_STEPS),
    remaining: Math.max(0, HATCH_STEPS - walked),
    fraction,
    ready: walked >= HATCH_STEPS,
    /** 0 = calm, 1 = small crack, 2 = big crack, 3 = ready */
    crackStage: fraction >= 1 ? 3 : fraction >= 0.8 ? 2 : fraction >= 0.5 ? 1 : 0,
  } as const;
}

/** Whole days the Gotchi has been hatched (0 on hatch day). */
export function ageInDays(hatchedOn: LocalDate, today: LocalDate): number {
  return Math.max(0, diffDays(hatchedOn, today));
}
