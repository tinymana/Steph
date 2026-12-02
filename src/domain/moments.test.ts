import { describe, expect, it } from 'vitest';
import { goalStreak, greetingFor, isComeback, thousandCrossed, weekVsLast } from './moments';

describe('voice pack 2 moments', () => {
  it('counts goal streaks ending today', () => {
    const s = { '2026-12-01': 11000, '2026-11-30': 10000, '2026-11-29': 12000, '2026-11-28': 3000 };
    expect(goalStreak(s, 10000, '2026-12-01')).toBe(3);
    expect(goalStreak(s, 10000, '2026-11-28')).toBe(0);
  });
  it('compares this week (Mon–today) with all of last week', () => {
    const s = { '2026-11-23': 5000, '2026-11-29': 5000, '2026-11-30': 7000, '2026-12-01': 4000 };
    expect(weekVsLast(s, '2026-12-01')).toEqual({ thisWeek: 11000, lastWeek: 10000, weekId: '2026-11-30' });
  });
  it('spots a comeback after two quiet days', () => {
    expect(isComeback({ '2026-12-01': 5200, '2026-11-30': 800 }, '2026-12-01')).toBe(true);
    expect(isComeback({ '2026-12-01': 5200, '2026-11-30': 8000 }, '2026-12-01')).toBe(false);
  });
  it('announces the biggest thousand crossed that has a line', () => {
    const ks = [1, 2, 3, 10, 20, 25];
    expect(thousandCrossed(900, 3100, ks)).toBe(3);
    expect(thousandCrossed(3100, 3900, ks)).toBeNull();
    expect(thousandCrossed(19000, 26000, ks)).toBe(25);
  });
  it('greets holiday > weekday > time of day, once each', () => {
    expect(greetingFor(new Date(2026, 11, 25, 9), [])?.key).toBe('xmas');
    expect(greetingFor(new Date(2026, 11, 25, 9), ['holiday'])?.key).toBe('friday'); // Dec 25 2026 is a Friday
    expect(greetingFor(new Date(2026, 11, 25, 9), ['holiday', 'weekday'])?.part).toBe('morning');
    expect(greetingFor(new Date(2026, 10, 30, 12), [])?.key).toBe('monday');
    expect(greetingFor(new Date(2026, 10, 26, 10), [])?.key).toBe('thanksgiving');
    expect(greetingFor(new Date(2027, 2, 28, 10), [])?.key).toBe('easter');
    expect(greetingFor(new Date(2026, 11, 31, 10), [])?.key).toBe('nye');
    expect(greetingFor(new Date(2026, 5, 3, 23, 30), [])?.key).toBe('lateNight');
    expect(greetingFor(new Date(2026, 5, 3, 4, 30), [])?.key).toBe('earlyBird');
    expect(greetingFor(new Date(2026, 11, 2, 15), ['weekday'])?.key).toBe('december');
    expect(greetingFor(new Date(2026, 10, 30, 12), ['weekday'])?.key).toBe('lunch');
    expect(greetingFor(new Date(2026, 11, 25, 9), [], '12-25')?.key).toBe('birthday'); // birthday beats Christmas
    expect(greetingFor(new Date(2026, 11, 25, 9), ['birthday'], '12-25')?.key).toBe('xmas');
    expect(greetingFor(new Date(2026, 5, 2, 22), [])).toBeNull();
  });
});
