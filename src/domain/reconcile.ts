import type { DailyStepTotal, LocalDate, StepHistory } from './types';

/**
 * Merge provider totals into stored history. The provider's latest total for a
 * day replaces the stored one (totals are idempotent, so re-importing the same
 * window can never double count). Returns the new history and changed dates.
 */
export function reconcileTotals(existing: StepHistory, incoming: DailyStepTotal[]) {
  const next: StepHistory = { ...existing };
  const changed: LocalDate[] = [];
  for (const { date, steps } of incoming) {
    const clean = Math.max(0, Math.round(steps));
    if (next[date] !== clean) {
      next[date] = clean;
      changed.push(date);
    }
  }
  return { history: next, changed };
}
