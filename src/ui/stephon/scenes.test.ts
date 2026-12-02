import { describe, expect, it } from 'vitest';
import pack from './sprites.gen.json';
import { catalogSprites, cueScene, moodPortrait, pickIdle, sulkPortrait } from './scenes';

const names = new Set(Object.keys(pack));

describe('art scene catalog', () => {
  it('references only sprites that exist in the pack', () => {
    const missing = catalogSprites().filter((n) => !names.has(n));
    expect(missing).toEqual([]);
  });
  it('has a portrait for all 8 moods', () => {
    for (let t = 0; t < 8; t++) expect(names.has(moodPortrait(t))).toBe(true);
  });
  it('sulks instead of roasting while shushed, and leaves the screen at level 3', () => {
    const ctx = { tier: 5, resting: false, stale: false, date: new Date(2026, 5, 1, 12) };
    expect(pickIdle({ ...ctx, shushLevel: 3 })).toEqual([]);
    expect(sulkPortrait(3)).toBeNull();
    for (let i = 0; i < 20; i++) expect(pickIdle({ ...ctx, shushLevel: 1 }).length).toBeGreaterThan(0);
    const s3 = cueScene('shush3'); expect(s3[s3.length - 1][0]).toBeNull();
  });
  it('never plays inactivity gags on rest days or with stale data', () => {
    const base = { tier: 0, shushLevel: 0, date: new Date(2026, 5, 1, 12) };
    for (let i = 0; i < 50; i++) {
      const r = () => (i / 50);
      const rest = pickIdle({ ...base, resting: true, stale: false }, r).map(([n]) => n ?? '');
      expect(rest.some((n) => n.includes('play_dead'))).toBe(false);
      const stale = pickIdle({ ...base, resting: false, stale: true }, r).map(([n]) => n ?? '');
      expect(stale.some((n) => n.includes('play_dead'))).toBe(false);
    }
  });
});
