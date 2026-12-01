/**
 * Reminders & nag mode (GAME_DESIGN §9.2, A-16, A-20), planned on the phone as
 * local notifications. Pure planning here; scheduling lives in game/notifications.ts.
 *
 * Phone-only v1 can't see steps while the app is closed, so the plan is honest:
 *  - today's remaining nag slots are kept only if you're behind the pace that slot
 *    expects *right now* (steps only go up, so a skipped slot never becomes wrong);
 *  - the plan is rebuilt every time the app opens or steps sync;
 *  - for tomorrow there's one "you haven't checked in" note at 18:30, which is true
 *    whenever it fires (opening the app cancels and re-plans it).
 * Never in quiet hours (21:00–08:00), on rest days, while shushed or snoozed, or once
 * the goal is hit. Relentless is capped at 6 a day (A-16).
 */
export type NagMode = 'off' | 'normal' | 'relentless';

export interface ReminderInput {
  mode: NagMode;
  now: Date;
  stepsToday: number;
  goal: number;
  restingToday: boolean;
  restingTomorrow: boolean;
  /** ISO time; nothing before it (SHHH! or "Shut up, Stephon"). */
  quietUntil?: string | null;
}

export interface PlannedReminder {
  at: Date;
  kind: 'nag1' | 'nag2' | 'nag3' | 'absent';
}

export const QUIET_START = 21; // 9 pm
export const QUIET_END = 8; // 8 am
export const MAX_PER_DAY = 6;

/** [hour, minute] slots per mode. */
export const SLOTS: Record<Exclude<NagMode, 'off'>, [number, number][]> = {
  normal: [[12, 30], [18, 30]],
  relentless: [[9, 30], [11, 30], [13, 30], [15, 30], [17, 30], [19, 30]],
};

/** Share of the goal you "should" have by this time: linear across waking hours. */
export function expectedShare(d: Date) {
  const h = d.getHours() + d.getMinutes() / 60;
  return Math.max(0, Math.min(1, (h - QUIET_END) / (QUIET_START - QUIET_END)));
}

/** Behind pace = below 85% of what the slot time expects. */
export function behindPace(steps: number, goal: number, at: Date) {
  return steps < expectedShare(at) * goal * 0.85;
}

const at = (base: Date, dayOffset: number, h: number, m: number) => {
  const d = new Date(base);
  d.setDate(d.getDate() + dayOffset);
  d.setHours(h, m, 0, 0);
  return d;
};

export function planReminders(i: ReminderInput): PlannedReminder[] {
  if (i.mode === 'off') return [];
  const quiet = i.quietUntil ? Date.parse(i.quietUntil) : 0;
  const ok = (d: Date) => d.getTime() > i.now.getTime() + 60_000 && d.getTime() > quiet && d.getHours() >= QUIET_END && d.getHours() < QUIET_START;
  const out: PlannedReminder[] = [];
  if (!i.restingToday && i.stepsToday < i.goal) {
    const slots = SLOTS[i.mode];
    slots.forEach(([h, m], idx) => {
      const d = at(i.now, 0, h, m);
      if (!ok(d) || !behindPace(i.stepsToday, i.goal, d)) return;
      // Tone escalates through the day: first third gentle, then pushy, then relentless.
      const level = i.mode === 'normal' ? (idx === 0 ? 1 : 2) : idx < 2 ? 1 : idx < 4 ? 2 : 3;
      out.push({ at: d, kind: `nag${level}` as PlannedReminder['kind'] });
    });
  }
  if (!i.restingTomorrow) {
    const d = at(i.now, 1, 18, 30);
    if (ok(d)) out.push({ at: d, kind: 'absent' });
  }
  return out.slice(0, MAX_PER_DAY + 1);
}
