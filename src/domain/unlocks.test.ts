import { describe, expect, it } from 'vitest';
import { addDays } from './dates';
import { START_SCREENS } from './startScreens';
import { bestGoalStreak, shellUnlocked, type Progress } from './unlocks';

const p = (steps: Record<string, number>, extra: Partial<Progress> = {}): Progress => ({ steps, peakTier: {}, goal: 10000, ...extra });

describe('cosmetic unlocks', () => {
  it('finds the longest goal streak across gaps', () => {
    const s: Record<string, number> = {};
    for (let i = 0; i < 7; i++) s[addDays('2026-11-01', i)] = 11000;
    s['2026-11-10'] = 12000;
    expect(bestGoalStreak(p(s))).toBe(7);
  });
  it('cases unlock from real progress; free ones always open', () => {
    expect(shellUnlocked('original_yellow', p({}))).toBe(true);
    expect(shellUnlocked('gold_championship', p({ '2026-11-01': 999_999 }))).toBe(false);
    expect(shellUnlocked('gold_championship', p({ '2026-11-01': 600_000, '2026-11-02': 400_000 }))).toBe(true);
  });
  it('Virtual Pet needs him to have stormed off', () => {
    const vp = START_SCREENS.find((s) => s.id === 'virtual_pet')!;
    expect(vp.unlocked(p({}))).toBe(false);
    expect(vp.unlocked(p({}, { flags: { stormedOff: true } }))).toBe(true);
  });
});
