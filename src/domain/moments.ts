import { easter, isThanksgiving } from './unlocks';
import { addDays } from './dates';
import type { LocalDate, StepHistory } from './types';

/**
 * Voice pack 2 moments, computed only from recorded days (never invented numbers).
 * Streaks, week-over-week, comebacks and greetings.
 */

/** Consecutive days ending today with steps ≥ goal (today must count). */
export function goalStreak(steps: StepHistory, goal: number, today: LocalDate) {
  let n = 0;
  for (let d = today; (steps[d] ?? 0) >= goal; d = addDays(d, -1)) n++;
  return n;
}

/** Monday of the week containing `d` (local date strings). */
export function weekStart(d: LocalDate) {
  const [y, m, day] = d.split('-').map(Number);
  const dow = (new Date(y, m - 1, day).getDay() + 6) % 7; // Mon = 0
  return addDays(d, -dow);
}

export function sumRange(steps: StepHistory, from: LocalDate, to: LocalDate) {
  let total = 0;
  for (let d = from; d <= to; d = addDays(d, 1)) total += steps[d] ?? 0;
  return total;
}

/** This week so far vs all of last week. */
export function weekVsLast(steps: StepHistory, today: LocalDate) {
  const start = weekStart(today);
  return { thisWeek: sumRange(steps, start, today), lastWeek: sumRange(steps, addDays(start, -7), addDays(start, -1)), weekId: start };
}

/** Back after two quiet days: today crossed 5,000 after two days under 2,500 (or missing). */
export function isComeback(steps: StepHistory, today: LocalDate) {
  return (steps[today] ?? 0) >= 5000 && [1, 2].every((i) => (steps[addDays(today, -i)] ?? 0) < 2500);
}

export type GreetPart = 'holiday' | 'weekday' | 'morning' | 'lunch' | 'evening' | 'night' | 'early' | 'season' | 'birthday' | 'health';
export interface Greeting { part: GreetPart; event: 'moment' | 'morning'; key?: string }

/** What to greet with on this open, skipping parts already greeted today. Local calendar only. */
export function greetingFor(now: Date, done: readonly GreetPart[], birthday?: string): Greeting | null {
  const m = now.getMonth() + 1, day = now.getDate(), dow = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
  const iso = `${now.getFullYear()}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  const holiday = m === 12 && (day === 24 || day === 25) ? 'xmas' : m === 12 && day === 31 ? 'nye' : m === 1 && day === 1 ? 'newyear'
    : m === 10 && day === 31 ? 'halloween' : m === 2 && day === 14 ? 'valentine' : isThanksgiving(iso) ? 'thanksgiving'
    : iso.slice(5) === easter(now.getFullYear()) ? 'easter' : null;
  if (birthday === iso.slice(5) && !done.includes('birthday')) return { part: 'birthday', event: 'moment', key: 'birthday' };
  if (holiday && !done.includes('holiday')) return { part: 'holiday', event: 'moment', key: holiday };
  if ((h >= 23 || h < 4) && !done.includes('night')) return { part: 'night', event: 'moment', key: 'lateNight' };
  if (h >= 4 && h < 6 && !done.includes('early')) return { part: 'early', event: 'moment', key: 'earlyBird' };
  const weekday = dow === 1 ? 'monday' : dow === 5 ? 'friday' : dow === 0 ? 'sunday' : null;
  if (weekday && !done.includes('weekday') && h >= 5 && h < 21) return { part: 'weekday', event: 'moment', key: weekday };
  if (h >= 5 && h < 11 && !done.includes('morning')) return { part: 'morning', event: 'morning' };
  if (h >= 11.5 && h < 14 && !done.includes('lunch')) return { part: 'lunch', event: 'moment', key: 'lunch' };
  if (h >= 17 && h < 21 && !done.includes('evening')) return { part: 'evening', event: 'moment', key: 'evening' };
  if (m === 12 && h >= 6 && h < 23 && !done.includes('season')) return { part: 'season', event: 'moment', key: 'december' };
  return null;
}

/** The thousand-step mark to announce when going from `before` to `after` (largest one with a line). */
export function thousandCrossed(before: number, after: number, available: readonly number[]) {
  const hits = available.filter((k) => before < k * 1000 && after >= k * 1000);
  return hits.length ? Math.max(...hits) : null;
}
