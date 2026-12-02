import { describe, expect, it } from 'vitest';
import { compareDuel, decodeDuel, duelAppLink, duelLink, encodeDuel, myCard, parseDuel } from './duel';

describe('duel links', () => {
  const steps = { '2026-11-30': 8000, '2026-12-01': 12000, '2026-12-02': 3000 };
  it('round-trips a card, names with accents included', () => {
    const c = myCard(steps, '2026-12-02', '2026-11-30', 'Zoë');
    expect(c).toEqual({ v: 1, n: 'Zoë', w: '2026-11-30', d: [8000, 12000, 3000] });
    expect(decodeDuel(encodeDuel(c))).toEqual(c);
  });
  it('reads full links, app links and bare codes; rejects junk', () => {
    const c = myCard(steps, '2026-12-01', '2026-11-30', 'ian', 'dave');
    expect(parseDuel(duelLink(c))).toEqual(c);
    expect(parseDuel(duelAppLink(c))).toEqual(c);
    expect(parseDuel(`hey beat this ${duelLink(c)} lol`)).toEqual(c);
    expect(parseDuel(encodeDuel(c))).toEqual(c);
    expect(parseDuel('https://www.stephon.fit/duel#nope')).toBeNull();
    expect(decodeDuel('eyJ2IjoyfQ')).toBeNull(); // {"v":2}
  });
  it('clamps silly numbers and strips odd characters', () => {
    const code = encodeDuel({ v: 1, n: '<b>dave</b>!!', w: '2026-11-30', d: [9e9, -5, 'x' as unknown as number, 1, 2, 3, 4, 5, 6] });
    expect(decodeDuel(code)).toEqual({ v: 1, n: 'bdaveb', w: '2026-11-30', d: [150000, 0, 0, 1, 2, 3, 4] });
  });
  it('compares only days that have happened for you', () => {
    const theirs = { v: 1 as const, n: 'dave', w: '2026-11-30', d: [5000, 15000, 4000, 9000] };
    const r = compareDuel(steps, theirs, '2026-12-02');
    expect(r.me).toBe(23000);
    expect(r.them).toBe(24000);
    expect(r.lead).toBe(-1000);
    expect(r.current).toBe(true);
    expect(r.days[3].me).toBeNull();
    expect(compareDuel(steps, theirs, '2026-12-09').current).toBe(false);
  });
});

import { standings } from '../game/gameCenter';
describe('game center standings', () => {
  it('ranks you among friends', () => {
    const s = standings([{ name: 'dave', score: 50000, rank: 1, me: false }, { name: 'ian', score: 42000, rank: 2, me: true }, { name: 'zo', score: 61000, rank: 3, me: false }]);
    expect(s.myRank).toBe(3);
    expect(s.leader.name).toBe('zo');
    expect(s.friends).toBe(2);
  });
});
