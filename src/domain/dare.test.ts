import { describe, expect, it } from 'vitest';
import { addDays } from './dates';
import { judgeDare, makeDare, dareLabel } from './dare';

const hist = (v: number) => Object.fromEntries(Array.from({ length: 7 }, (_, i) => [addDays('2026-12-02', -(i + 1)), v]));

describe('daily dare', () => {
  it('sizes from a typical day and the time of day', () => {
    expect(makeDare(hist(8000), '2026-12-02', 9, 10000)).toEqual({ day: '2026-12-02', target: 4500, byHour: 15, status: 'open' });
    expect(makeDare(hist(8000), '2026-12-02', 12, 10000)?.byHour).toBe(18);
    expect(makeDare(hist(8000), '2026-12-02', 12, 10000)?.target).toBe(6000);
    expect(makeDare(hist(8000), '2026-12-02', 15, 10000)).toBeNull();
    expect(makeDare({}, '2026-12-02', 9, 10000)?.target).toBe(4000); // no history: 70% of goal × 55%, min 2,000
    expect(makeDare(hist(30000), '2026-12-02', 9, 10000)?.target).toBe(10000); // never above the goal
  });
  it('always leaves something to do', () => {
    expect(makeDare({ ...hist(8000), '2026-12-02': 4400 }, '2026-12-02', 10, 10000)?.target).toBe(6000);
  });
  it('judges win, loss and still open', () => {
    const d = makeDare(hist(8000), '2026-12-02', 9, 10000)!;
    expect(judgeDare(d, 4000, '2026-12-02', 14)).toBe('open');
    expect(judgeDare(d, 4600, '2026-12-02', 14)).toBe('won');
    expect(judgeDare(d, 4000, '2026-12-02', 15)).toBe('lost');
    expect(judgeDare(d, 3000, '2026-12-03', 9)).toBe('lost'); // yesterday's unchecked dare, not cleared
    expect(judgeDare(d, 9000, '2026-12-03', 9)).toBe('won'); // cleared that day: benefit of the doubt
    expect(dareLabel(d)).toBe('4,500 steps by 3 PM');
  });
});
