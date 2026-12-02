import type { EggBaseline } from './hatch';
import type { LocalDate, StepHistory } from './types';

/** Approved: every 100 verified steps earns one Gotchi Coin (A-02). */
export const STEPS_PER_COIN = 100;

/**
 * Per-day high-water mark of creditable steps. A provider may later revise a
 * day downward; coins already earned are never clawed back.
 */
export type CoinHighWater = Record<LocalDate, number>;

/**
 * Update the high-water marks from the latest history. Only steps from the
 * baseline onward are creditable (DECISIONS.md D-06).
 */
export function updateHighWater(
  prev: CoinHighWater,
  history: StepHistory,
  baseline: EggBaseline,
): CoinHighWater {
  const next: CoinHighWater = { ...prev };
  for (const [date, steps] of Object.entries(history)) {
    if (date < baseline.date) continue;
    const creditable = date === baseline.date ? Math.max(0, steps - baseline.steps) : steps;
    if (creditable > (next[date] ?? 0)) next[date] = creditable;
  }
  return next;
}

export function creditedSteps(highWater: CoinHighWater): number {
  return Object.values(highWater).reduce((a, b) => a + b, 0);
}

/** Remainders carry across days: 99 today + 1 tomorrow = 1 coin. */
export function coinsEarned(highWater: CoinHighWater): number {
  return Math.floor(creditedSteps(highWater) / STEPS_PER_COIN);
}

export function coinBalance(highWater: CoinHighWater, spent: number): number {
  return Math.max(0, coinsEarned(highWater) - spent);
}
