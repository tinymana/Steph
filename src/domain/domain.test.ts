import { describe, expect, it } from 'vitest';
import { addDays, diffDays, endOfMonth, startOfWeek, eachDay } from './dates';
import { moodForSteps, moodProgress, MOOD_TIERS } from './mood';
import { hatchProgress, stepsSinceBaseline } from './hatch';
import { coinBalance, coinsEarned, updateHighWater } from './coins';
import { bestDay, bestWeek, goalStreak, lifetimeTotal, monthlyTotals, periodStats } from './stats';
import { evaluateMilestones } from './milestones';

describe('dates', () => {
  it('handles month/leap boundaries', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01');
    expect(endOfMonth('2028-02-10')).toBe('2028-02-29');
    expect(diffDays('2026-03-01', '2026-03-31')).toBe(30);
  });
  it('weeks start on Monday', () => {
    expect(startOfWeek('2026-11-30')).toBe('2026-11-30'); // Monday
    expect(startOfWeek('2026-12-06')).toBe('2026-11-30'); // Sunday
    expect(startOfWeek('2026-12-07')).toBe('2026-12-07');
  });
  it('is immune to DST changes', () => {
    expect(eachDay('2026-03-07', '2026-03-10')).toEqual(['2026-03-07', '2026-03-08', '2026-03-09', '2026-03-10']);
  });
});

describe('mood tiers (approved)', () => {
  const cases: [number, string][] = [
    [0, 'sleepy'], [999, 'sleepy'], [1000, 'bored'], [2499, 'bored'], [2500, 'content'],
    [4999, 'content'], [5000, 'happy'], [7499, 'happy'], [7500, 'excited'], [9999, 'excited'],
    [10000, 'ecstatic'], [14999, 'ecstatic'], [15000, 'supercharged'], [19999, 'supercharged'],
    [20000, 'bliss'], [55000, 'bliss'],
  ];
  it.each(cases)('%i steps → %s', (steps, id) => expect(moodForSteps(steps).id).toBe(id));
  it('has eight tiers', () => expect(MOOD_TIERS).toHaveLength(8));
  it('caps daily happiness at 20,000', () => {
    expect(moodProgress(30000).dailyFraction).toBe(1);
    expect(moodProgress(4000).next?.id).toBe('happy');
    expect(moodProgress(4000).stepsToNext).toBe(1000);
  });
});

describe('hatching', () => {
  const baseline = { date: '2026-11-30', steps: 8000 };
  it('counts only steps after the egg arrived', () => {
    expect(stepsSinceBaseline({ '2026-11-30': 8200 }, baseline, '2026-11-30')).toBe(200);
    expect(hatchProgress({ '2026-11-30': 8200 }, baseline, '2026-11-30').ready).toBe(false);
  });
  it('carries across days and ignores earlier days', () => {
    const h = { '2026-11-29': 20000, '2026-11-30': 8300, '2026-12-01': 250 };
    const p = hatchProgress(h, baseline, '2026-12-01');
    expect(p.walked).toBe(500);
    expect(p.ready).toBe(true);
    expect(p.crackStage).toBe(3);
  });
  it('never goes negative if a provider revises the egg day down', () => {
    expect(stepsSinceBaseline({ '2026-11-30': 7000 }, baseline, '2026-11-30')).toBe(0);
  });
});

describe('coins', () => {
  const baseline = { date: '2026-12-01', steps: 0 };
  it('earns one coin per 100 steps with remainders carried', () => {
    let hw = updateHighWater({}, { '2026-12-01': 99 }, baseline);
    expect(coinsEarned(hw)).toBe(0);
    hw = updateHighWater(hw, { '2026-12-01': 99, '2026-12-02': 1 }, baseline);
    expect(coinsEarned(hw)).toBe(1);
  });
  it('never claws back after a downward revision', () => {
    let hw = updateHighWater({}, { '2026-12-01': 5000 }, baseline);
    hw = updateHighWater(hw, { '2026-12-01': 4000 }, baseline);
    expect(coinsEarned(hw)).toBe(50);
  });
  it('is idempotent (no double import)', () => {
    const h = { '2026-12-01': 1234 };
    const hw = updateHighWater(updateHighWater({}, h, baseline), h, baseline);
    expect(coinsEarned(hw)).toBe(12);
  });
  it('does not credit steps before the account baseline', () => {
    const hw = updateHighWater({}, { '2026-11-20': 50000 }, baseline);
    expect(coinsEarned(hw)).toBe(0);
  });
  it('subtracts spending', () => {
    expect(coinBalance({ a: 1000 }, 3)).toBe(7);
  });
});

describe('stats', () => {
  // Week of Mon 2026-11-30. Today = Thu 2026-12-03.
  const today = '2026-12-03';
  const history = {
    '2026-11-30': 4000, // Mon
    // Tue missing
    '2026-12-02': 0, // Wed recorded zero
    '2026-12-03': 2500, // Thu (today, in progress)
  };

  it('distinguishes missing from recorded zero and excludes today from averages', () => {
    const w = periodStats(history, 'week', today, today);
    expect(w.total).toBe(6500); // today included in total
    expect(w.completedDays).toBe(3);
    expect(w.recordedCompletedDays).toBe(2); // Mon + Wed(zero)
    expect(w.missingDays).toBe(1);
    expect(w.average).toBe(2000); // (4000 + 0) / 2
    expect(w.isCurrent).toBe(true);
    expect(w.partialLabel).toBe('In progress · day 4 of 7 · 1 missing');
  });

  it('labels past periods with missing days', () => {
    const h = { '2026-11-02': 1000, '2026-11-03': 3000 };
    const w = periodStats(h, 'week', '2026-11-02', today);
    expect(w.isCurrent).toBe(false);
    expect(w.partialLabel).toBe('2 of 7 days recorded');
    expect(w.average).toBe(2000);
  });

  it('returns null average when nothing is recorded', () => {
    expect(periodStats({}, 'month', today, today).average).toBeNull();
  });

  it('computes lifetime, bests and monthly totals', () => {
    const h = { ...history, '2026-11-10': 12000, '2026-11-11': 9000 };
    expect(lifetimeTotal(h, today)).toBe(27500);
    expect(bestDay(h, today)).toEqual({ date: '2026-11-10', steps: 12000 });
    expect(bestWeek(h, today)).toEqual({ start: '2026-11-09', total: 21000 });
    const months = monthlyTotals(h, today, today);
    expect(months[10]).toMatchObject({ total: 25000, recordedDays: 3, state: 'recorded' });
    expect(months[11]).toMatchObject({ total: 2500, state: 'recorded' });
    expect(months[0].state).toBe('missing');
  });

  it('goal streak breaks on missing days', () => {
    const h = { '2026-11-29': 8000, '2026-11-30': 8000, '2026-12-02': 8000, '2026-12-03': 8000 };
    expect(goalStreak(h, 7500, today)).toBe(2);
    expect(goalStreak({ '2026-12-02': 8000 }, 7500, today)).toBe(1); // today not yet met
  });
});

describe('milestones', () => {
  it('records the date each milestone was first reached', () => {
    const h = { '2026-12-01': 6000, '2026-12-02': 6000 };
    const m = evaluateMilestones(h, 5000, '2026-12-02');
    expect(m.find((x) => x.id === 'life_10000')?.achievedOn).toBe('2026-12-02');
    expect(m.find((x) => x.id === 'day_5000')?.achievedOn).toBe('2026-12-01');
    expect(m.find((x) => x.id === 'streak_3')?.achievedOn).toBeNull();
    expect(m.find((x) => x.id === 'streak_3')?.current).toBe(2);
  });
});

import { reconcileTotals } from './reconcile';
describe('reconcile', () => {
  it('replaces revised days and ignores duplicates', () => {
    const a = reconcileTotals({ '2026-12-01': 100 }, [{ date: '2026-12-01', steps: 100 }]);
    expect(a.changed).toEqual([]);
    const b = reconcileTotals(a.history, [{ date: '2026-12-01', steps: 250 }, { date: '2026-12-02', steps: 0 }]);
    expect(b.history).toEqual({ '2026-12-01': 250, '2026-12-02': 0 });
    expect(b.changed).toEqual(['2026-12-01', '2026-12-02']);
  });
});

import { dayState } from './stats';
describe('day state', () => {
  it('treats today without a record as in-progress zero, past gaps as missing', () => {
    expect(dayState({}, '2026-12-03', '2026-12-03')).toBe('recorded');
    expect(dayState({}, '2026-12-02', '2026-12-03')).toBe('missing');
    expect(dayState({}, '2026-12-04', '2026-12-03')).toBe('future');
  });
});
