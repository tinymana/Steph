import { addDays } from './dates';
import type { LocalDate, StepHistory } from './types';

/** The daily dare (A-27): "N steps by H o'clock", sized from your recent days. */
export interface Dare { day: LocalDate; target: number; byHour: number; status: 'open' | 'won' | 'lost' }

const round500 = (n: number) => Math.round(n / 500) * 500;

/** Average of the last 7 days that have steps (before today), or null. */
export function typicalDay(steps: StepHistory, today: LocalDate) {
  const days = Array.from({ length: 14 }, (_, i) => steps[addDays(today, -(i + 1))] ?? 0).filter((v) => v > 0).slice(0, 7);
  return days.length ? days.reduce((a, v) => a + v, 0) / days.length : null;
}

/**
 * A new dare for today, or null if it's too late to set a fair one.
 * Before 11:00 → by 3 PM at ~55% of a typical day; before 14:00 → by 6 PM at ~75%.
 */
export function makeDare(steps: StepHistory, today: LocalDate, hour: number, goal: number): Dare | null {
  if (hour >= 14) return null;
  const typical = typicalDay(steps, today) ?? goal * 0.7;
  const [byHour, share] = hour < 11 ? [15, 0.55] : [18, 0.75];
  const now = steps[today] ?? 0;
  const target = Math.max(round500(Math.min(Math.max(typical * share, 2000), goal)), round500(now + 1500));
  return { day: today, target, byHour, status: 'open' };
}

/**
 * What happened to an open dare: still open, won (target hit in time) or lost (deadline passed).
 * `stepsOnDay` = steps on the dare's own day. A dare from an earlier day that was never checked
 * (app closed) gets the benefit of the doubt if that day's total cleared it.
 */
export function judgeDare(d: Dare, stepsOnDay: number, today: LocalDate, hour: number): Dare['status'] {
  if (d.status !== 'open') return d.status;
  if (stepsOnDay >= d.target) return 'won';
  if (d.day !== today) return 'lost';
  return hour >= d.byHour ? 'lost' : 'open';
}

export const dareLabel = (d: Dare) => `${d.target.toLocaleString('en-US')} steps by ${d.byHour > 12 ? d.byHour - 12 : d.byHour} ${d.byHour >= 12 ? 'PM' : 'AM'}`;
