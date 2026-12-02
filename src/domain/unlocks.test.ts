import { describe, expect, it } from 'vitest';
import { addDays } from './dates';
import { START_SCREENS } from './startScreens';
import { SHELL_UNLOCKS, bestGoalStreak, easter, isThanksgiving, shellUnlocked, type Progress } from './unlocks';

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
  it('every listed case has an unlock rule', async () => {
    const { SHELLS } = await import('../ui/device/shells');
    for (const s of SHELLS) expect(SHELL_UNLOCKS[s.id], s.id).toBeTruthy();
  });
  it('seasonal and best-day cases', () => {
    expect(shellUnlocked('peppermint', p({ '2026-12-24': 9000 }))).toBe(false);
    expect(shellUnlocked('peppermint', p({ '2026-12-25': 1200 }))).toBe(true);
    expect(shellUnlocked('frostbite', p({ '2026-11-30': 12000 }))).toBe(false);
    expect(shellUnlocked('frostbite', p({ '2027-01-03': 10000 }))).toBe(true);
    expect(shellUnlocked('rainbow_jelly', p({ '2026-11-01': 19999 }))).toBe(false);
    expect(shellUnlocked('rainbow_jelly', p({ '2026-11-01': 20000 }))).toBe(true);
  });
  it('holiday dates', () => {
    expect(easter(2026)).toBe('04-05');
    expect(easter(2027)).toBe('03-28');
    expect(isThanksgiving('2026-11-26')).toBe(true);
    expect(isThanksgiving('2026-11-19')).toBe(false);
    expect(shellUnlocked('turkey_trot', p({ '2026-11-26': 5200 }))).toBe(true);
    expect(shellUnlocked('egg_hunt', p({ '2027-03-28': 1500 }))).toBe(true);
    expect(shellUnlocked('trick_or_treadmill', p({ '2026-10-31': 999 }))).toBe(false);
  });
  it('Self Portrait needs every year-round case', () => {
    const s: Record<string, number> = {};
    for (let i = 0; i < 100; i++) s[addDays('2026-01-01', i)] = 25_000;
    expect(shellUnlocked('self_portrait', p(s))).toBe(true); // 2.5M lifetime, 100-day streak, 25K days
    delete s['2026-01-15'];
    expect(shellUnlocked('self_portrait', p({ '2026-11-01': 25_000 }))).toBe(false);
  });
  it('Virtual Pet needs him to have stormed off', () => {
    const vp = START_SCREENS.find((s) => s.id === 'virtual_pet')!;
    expect(vp.unlocked(p({}))).toBe(false);
    expect(vp.unlocked(p({}, { flags: { stormedOff: true } }))).toBe(true);
  });
});
