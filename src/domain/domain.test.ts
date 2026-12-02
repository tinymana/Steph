import { describe, expect, it } from 'vitest';
import { addDays, diffDays, endOfMonth, startOfWeek, eachDay } from './dates';
import { moodForSteps, moodProgress, MOOD_TIERS } from './mood';
import { bestDay, bestWeek, goalStreak, lifetimeTotal, monthlyTotals, periodStats } from './stats';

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

describe('Stephon mood tiers (approved)', () => {
  const cases: [number, string][] = [
    [0, 'disgusted'], [999, 'disgusted'], [1000, 'angry'], [2499, 'angry'], [2500, 'unimpressed'],
    [4999, 'unimpressed'], [5000, 'skeptical'], [7499, 'skeptical'], [7500, 'amused'], [9999, 'amused'],
    [10000, 'smug'], [14999, 'smug'], [15000, 'superior'], [19999, 'superior'],
    [20000, 'ascended'], [55000, 'ascended'],
  ];
  it.each(cases)('%i steps → %s', (steps, id) => expect(moodForSteps(steps).id).toBe(id));
  it('has eight tiers', () => expect(MOOD_TIERS).toHaveLength(8));
  it('caps daily mood at 20,000', () => {
    expect(moodProgress(30000).dailyFraction).toBe(1);
    expect(moodProgress(4000).next?.id).toBe('skeptical');
    expect(moodProgress(4000).stepsToNext).toBe(1000);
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

import { currentRank, rankForAverage } from './ranks';
import { bigDayCounts, evaluateTrophies } from './trophies';
describe('ranks and trophies', () => {
  it('maps daily averages to approved ranks', () => {
    expect(rankForAverage(0)).toBe('Couch Commander');
    expect(rankForAverage(2500)).toBe('Casual Civilian');
    expect(rankForAverage(7499)).toBe('Sidewalk Apprentice');
    expect(rankForAverage(10000)).toBe('Alpha Walker');
    expect(rankForAverage(19999)).toBe('Sigma Walker');
    expect(rankForAverage(20000)).toBe('Supreme Chad');
  });
  it('needs 7 recorded days in the last 28 to rank', () => {
    const h: Record<string, number> = {};
    for (let i = 1; i <= 6; i++) h[addDays('2026-12-10', -i)] = 12000;
    expect(currentRank(h, '2026-12-10').rank).toBeNull();
    h[addDays('2026-12-10', -7)] = 12000;
    expect(currentRank(h, '2026-12-10')).toMatchObject({ rank: 'Alpha Walker', average: 12000, days: 7 });
  });
  it('awards permanent lifetime trophies with dates', () => {
    const t = evaluateTrophies({ '2026-12-01': 600, '2026-12-02': 9500 }, '2026-12-02');
    expect(t.find((x) => x.id === 'baby_steps')?.earnedOn).toBe('2026-12-02');
    expect(t.find((x) => x.id === 'neighborhood_menace')?.earnedOn).toBe('2026-12-02');
    expect(t.find((x) => x.id === 'sidewalk_specialist')?.earnedOn).toBeNull();
  });
  it('counts big days', () => {
    expect(bigDayCounts({ a: 10000, b: 15000, c: 21000, d: 9999 }, 'z')).toEqual({ k10: 3, k15: 2, k20: 1 });
  });
});

import { ALL_LINES, pickLine, render } from './dialogue/engine';
describe('dialogue engine', () => {
  it('has unique line ids', () => {
    expect(new Set(ALL_LINES.map((l) => l.id)).size).toBe(ALL_LINES.length);
  });
  it('never renders a line with a missing fact', () => {
    expect(render('{steps} steps', {})).toBeNull();
    expect(render('{steps} steps', { steps: 8421 })).toBe('8,421 steps');
    for (let i = 0; i < 200; i++) {
      const l = pickLine({ tier: 'disgusted', event: 'idle', intensity: 'savage', facts: {} });
      expect(l?.text).not.toMatch(/\{|\}/);
    }
  });
  it('keeps profanity out of mild and standard', () => {
    const swear = /\b(hell|damn|ass|christ|shit|fuck)\b/i;
    const clean = ALL_LINES.filter((l) => l.intensity !== 'savage');
    expect(clean.filter((l) => swear.test(l.text)).map((l) => l.id)).toEqual([]);
  });
  it('never targets bodies or health', () => {
    const banned = /\b(fat|weight|ugly|skinny|lazy body|calorie|diet|disabled|sick)\b/i;
    expect(ALL_LINES.filter((l) => banned.test(l.text)).map((l) => l.id)).toEqual([]);
  });
  it('has idle lines for every tier and intensity, and avoids repeats', () => {
    for (const t of MOOD_TIERS)
      for (const int of ['mild', 'standard', 'savage'] as const)
        expect(pickLine({ tier: t.id, event: 'idle', intensity: int, facts: { steps: 1, toNext: 1 } })).not.toBeNull();
    const first = pickLine({ tier: 'smug', event: 'tap', intensity: 'standard', facts: {}, rng: () => 0 })!;
    const second = pickLine({ tier: 'smug', event: 'tap', intensity: 'standard', facts: {}, recent: [first.id], rng: () => 0 })!;
    expect(second.id).not.toBe(first.id);
  });
  it('includes the approved example lines', () => {
    const texts = ALL_LINES.map((l) => l.text);
    for (const t of ['Are your legs decorative?', 'I’ve seen Roombas with more ambition.', 'Big day at the mailbox?', 'Was that a warm-up?',
      'Look at you. Almost ambulatory.', 'Congratulations on discovering legs.', 'Not terrible. For a civilian.', 'Finally. A worthy acquaintance.',
      'Even Greek gods take Sundays off.', 'Recovery is anabolic. I’ll allow it.', 'Good morning. Allegedly.'])
      expect(texts).toContain(t);
  });
});

describe('name gag', () => {
  it('has lines for every multiplayer moment the store says', async () => {
    const { ALL_LINES } = await import('./dialogue/engine');
    for (const k of ['duelNew', 'duelAhead', 'duelBehind', 'duelTie', 'duelReply', 'duelSent', 'lbFirst', 'lbClimb', 'lbPassed', 'lbBehind', 'lbLostFirst'])
      expect(ALL_LINES.filter((l) => l.event === 'moment' && l.key === k).length, k).toBeGreaterThanOrEqual(5);
  });
  it('has voiceable STEP-ON corrections', async () => {
    const { ALL_LINES } = await import('./dialogue/engine');
    const name = ALL_LINES.filter((l) => l.event === 'name');
    expect(name.length).toBeGreaterThanOrEqual(10);
    expect(name.every((l) => l.voiceable && /STEP|Steff-awn/.test(l.text))).toBe(true);
  });
});

import { siriPack } from './siri';
describe('siri pack', () => {
  it('has clean lines for every mood', () => {
    const p = siriPack('standard', 10000);
    expect(p.tiers).toHaveLength(8);
    for (const t of p.tiers) { expect(t.lines.length).toBeGreaterThan(3); for (const l of t.lines) expect(l).not.toMatch(/\{/); }
  });
});
