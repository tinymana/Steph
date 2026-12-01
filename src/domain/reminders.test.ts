import { describe, expect, it } from 'vitest';
import { MAX_PER_DAY, planReminders, QUIET_END, QUIET_START } from './reminders';

const base = { goal: 10_000, restingToday: false, restingTomorrow: false };
const day = (h: number, m = 0) => new Date(2026, 11, 2, h, m);

describe('reminder planning', () => {
  it('off means nothing', () => {
    expect(planReminders({ ...base, mode: 'off', now: day(7), stepsToday: 0 })).toEqual([]);
  });
  it('relentless: at most 6 nags today, escalating, never in quiet hours', () => {
    const p = planReminders({ ...base, mode: 'relentless', now: day(7), stepsToday: 0 });
    const today = p.filter((r) => r.kind !== 'absent');
    expect(today.length).toBeLessThanOrEqual(MAX_PER_DAY);
    expect(today.length).toBe(6);
    expect(today.map((r) => r.kind)).toEqual(['nag1', 'nag1', 'nag2', 'nag2', 'nag3', 'nag3']);
    p.forEach((r) => { expect(r.at.getHours()).toBeGreaterThanOrEqual(QUIET_END); expect(r.at.getHours()).toBeLessThan(QUIET_START); });
  });
  it('skips slots you are already ahead of, and everything once the goal is hit', () => {
    const p = planReminders({ ...base, mode: 'normal', now: day(10), stepsToday: 7000 });
    expect(p.filter((r) => r.kind !== 'absent')).toEqual([]); // 7k beats both 12:30 and 18:30 pace
    const done = planReminders({ ...base, mode: 'relentless', now: day(10), stepsToday: 10_000 });
    expect(done.every((r) => r.kind === 'absent')).toBe(true);
  });
  it('never nags on a rest day, during a shush/snooze, or for past slots', () => {
    expect(planReminders({ ...base, mode: 'relentless', now: day(7), stepsToday: 0, restingToday: true }).every((r) => r.kind === 'absent')).toBe(true);
    const snoozed = planReminders({ ...base, mode: 'relentless', now: day(7), stepsToday: 0, quietUntil: day(23, 59).toISOString() });
    expect(snoozed.every((r) => r.kind === 'absent')).toBe(true);
    const late = planReminders({ ...base, mode: 'relentless', now: day(16), stepsToday: 0 });
    expect(late.filter((r) => r.kind !== 'absent').length).toBe(2);
  });
  it('tomorrow gets one honest check-in, skipped if tomorrow is a rest day', () => {
    expect(planReminders({ ...base, mode: 'normal', now: day(22), stepsToday: 0 }).map((r) => r.kind)).toEqual(['absent']);
    expect(planReminders({ ...base, mode: 'normal', now: day(22), stepsToday: 0, restingTomorrow: true })).toEqual([]);
  });
});
