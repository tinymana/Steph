import { describe, expect, it } from 'vitest';
import { addDays } from './dates';
import { gradeFor, reportCard, roastCards } from './insights';

describe('report card & roast cards', () => {
  it('grades the weekly average against the goal', () => {
    expect(gradeFor(10000, 10000)).toBe('A');
    expect(gradeFor(8500, 10000)).toBe('B');
    expect(gradeFor(6100, 10000)).toBe('C');
    expect(gradeFor(4000, 10000)).toBe('D');
    expect(gradeFor(1000, 10000)).toBe('F');
    expect(gradeFor(null, 10000)).toBeNull();
  });
  it('grades last week (Mon–Sun), only counting recorded days', () => {
    const s: Record<string, number> = {};
    for (let i = 0; i < 7; i++) s[addDays('2026-11-23', i)] = 9000; // last week
    s['2026-11-25'] = 9000;
    delete s['2026-11-26']; // a missing day isn't zero
    const r = reportCard(s, 10000, '2026-12-01', false);
    expect(r.start).toBe('2026-11-23');
    expect(r.recordedDays).toBe(6);
    expect(r.average).toBe(9000);
    expect(r.grade).toBe('B');
  });
  it('needs a week of data before roasting, then never invents numbers', () => {
    expect(roastCards({ '2026-11-30': 5000 }, 10000, '2026-12-01')).toEqual([]);
    const s: Record<string, number> = {};
    for (let i = 1; i <= 56; i++) s[addDays('2026-12-01', -i)] = 4000 + (i % 7) * 1000;
    const cards = roastCards(s, 10000, '2026-12-01');
    expect(cards.length).toBeGreaterThanOrEqual(4);
    expect(cards.map((c) => c.id)).toContain('bestDow');
  });
});
