import {
  addDays,
  diffDays,
  eachDay,
  endOfMonth,
  endOfYear,
  startOfMonth,
  startOfWeek,
  startOfYear,
} from './dates';
import type { DayState, LocalDate, StepHistory } from './types';

/*
 * Definitions (GAME_DESIGN.md §7.2, DECISIONS.md D-09) — used everywhere:
 *
 *  Recorded day   provider returned a total for the date (may be 0)
 *  Missing day    no data for a past date — never shown as 0
 *  Future day     after today
 *  Total          sum of recorded days in the period, INCLUDING today
 *  Daily average  sum of recorded COMPLETED days ÷ count of recorded completed
 *                 days. Today is excluded (in progress). Missing excluded,
 *                 recorded zeros included. null when there are no such days.
 *  Coverage       recorded completed days / completed days in the period
 */

export type PeriodKind = 'week' | 'month' | 'year';

export interface PeriodRange {
  kind: PeriodKind;
  start: LocalDate;
  end: LocalDate;
}

export function periodRange(kind: PeriodKind, anchor: LocalDate): PeriodRange {
  switch (kind) {
    case 'week': {
      const start = startOfWeek(anchor);
      return { kind, start, end: addDays(start, 6) };
    }
    case 'month':
      return { kind, start: startOfMonth(anchor), end: endOfMonth(anchor) };
    case 'year':
      return { kind, start: startOfYear(anchor), end: endOfYear(anchor) };
  }
}

export interface PeriodStats extends PeriodRange {
  lengthDays: number;
  /** Days in the period that are today or earlier. */
  elapsedDays: number;
  /** Days in the period strictly before today. */
  completedDays: number;
  recordedCompletedDays: number;
  missingDays: number;
  total: number;
  average: number | null;
  isCurrent: boolean;
  isFuture: boolean;
  /** True if the period is in progress or has missing days. */
  isPartial: boolean;
  /** Human label, e.g. "In progress · 3 of 7 days" or "5 of 7 days recorded". */
  partialLabel: string | null;
}

export function dayState(history: StepHistory, date: LocalDate, today: LocalDate): DayState {
  if (date > today) return 'future';
  // Today is in progress: no record yet means "0 so far", not missing data.
  if (date === today) return 'recorded';
  return date in history ? 'recorded' : 'missing';
}

export function periodStats(
  history: StepHistory,
  kind: PeriodKind,
  anchor: LocalDate,
  today: LocalDate,
): PeriodStats {
  const range = periodRange(kind, anchor);
  const lengthDays = diffDays(range.start, range.end) + 1;
  let total = 0;
  let completedSum = 0;
  let recordedCompletedDays = 0;
  let completedDays = 0;
  let elapsedDays = 0;

  for (const date of eachDay(range.start, range.end)) {
    if (date > today) break;
    elapsedDays++;
    const recorded = date in history;
    if (recorded) total += history[date];
    if (date < today) {
      completedDays++;
      if (recorded) {
        recordedCompletedDays++;
        completedSum += history[date];
      }
    }
  }

  const missingDays = completedDays - recordedCompletedDays;
  const isCurrent = range.start <= today && today <= range.end;
  const isFuture = range.start > today;
  const isPartial = isCurrent || missingDays > 0;

  let partialLabel: string | null = null;
  if (isCurrent) {
    partialLabel = `In progress · day ${elapsedDays} of ${lengthDays}`;
    if (missingDays > 0) partialLabel += ` · ${missingDays} missing`;
  } else if (!isFuture && missingDays > 0) {
    partialLabel = `${recordedCompletedDays} of ${completedDays} days recorded`;
  }

  return {
    ...range,
    lengthDays,
    elapsedDays,
    completedDays,
    recordedCompletedDays,
    missingDays,
    total,
    average: recordedCompletedDays > 0 ? Math.round(completedSum / recordedCompletedDays) : null,
    isCurrent,
    isFuture,
    isPartial,
    partialLabel,
  };
}

export function stepsOn(history: StepHistory, date: LocalDate): number | null {
  return date in history ? history[date] : null;
}

export function lifetimeTotal(history: StepHistory, today: LocalDate): number {
  let t = 0;
  for (const [d, s] of Object.entries(history)) if (d <= today) t += s;
  return t;
}

export function bestDay(history: StepHistory, today: LocalDate): { date: LocalDate; steps: number } | null {
  let best: { date: LocalDate; steps: number } | null = null;
  for (const [date, steps] of Object.entries(history)) {
    if (date > today) continue;
    if (!best || steps > best.steps || (steps === best.steps && date < best.date)) {
      best = { date, steps };
    }
  }
  return best && best.steps > 0 ? best : null;
}

/** Best Monday–Sunday calendar-week total, current week included. */
export function bestWeek(history: StepHistory, today: LocalDate): { start: LocalDate; total: number } | null {
  const weeks = new Map<LocalDate, number>();
  for (const [date, steps] of Object.entries(history)) {
    if (date > today) continue;
    const w = startOfWeek(date);
    weeks.set(w, (weeks.get(w) ?? 0) + steps);
  }
  let best: { start: LocalDate; total: number } | null = null;
  for (const [start, total] of weeks) {
    if (!best || total > best.total) best = { start, total };
  }
  return best && best.total > 0 ? best : null;
}

export interface SeriesPoint {
  date: LocalDate;
  steps: number | null;
  state: DayState;
}

export function dailySeries(history: StepHistory, start: LocalDate, end: LocalDate, today: LocalDate): SeriesPoint[] {
  return eachDay(start, end).map((date) => {
    const state = dayState(history, date, today);
    return { date, state, steps: state === 'recorded' ? history[date] ?? 0 : null };
  });
}

export interface MonthPoint {
  monthStart: LocalDate;
  total: number;
  recordedDays: number;
  state: 'recorded' | 'missing' | 'future';
}

/** Twelve monthly totals for the year containing `anchor`. */
export function monthlyTotals(history: StepHistory, anchor: LocalDate, today: LocalDate): MonthPoint[] {
  const year = anchor.slice(0, 4);
  const out: MonthPoint[] = [];
  for (let m = 1; m <= 12; m++) {
    const monthStart = `${year}-${String(m).padStart(2, '0')}-01`;
    const end = endOfMonth(monthStart);
    let total = 0;
    let recordedDays = 0;
    for (const d of eachDay(monthStart, end)) {
      if (d > today) break;
      if (d in history) {
        total += history[d];
        recordedDays++;
      }
    }
    const state = monthStart > today ? 'future' : recordedDays > 0 ? 'recorded' : 'missing';
    out.push({ monthStart, total, recordedDays, state });
  }
  return out;
}

/**
 * Consecutive days meeting the goal, ending today (if already met) or
 * yesterday. A missing day breaks a streak; it is never assumed.
 */
export function goalStreak(history: StepHistory, goal: number, today: LocalDate): number {
  let streak = 0;
  let d = (history[today] ?? 0) >= goal ? today : addDays(today, -1);
  while (d in history && history[d] >= goal) {
    streak++;
    d = addDays(d, -1);
  }
  return streak;
}

export function goalDaysInPeriod(history: StepHistory, goal: number, kind: PeriodKind, anchor: LocalDate, today: LocalDate) {
  const r = periodRange(kind, anchor);
  let met = 0;
  let elapsed = 0;
  for (const d of eachDay(r.start, r.end)) {
    if (d > today) break;
    elapsed++;
    if ((history[d] ?? 0) >= goal) met++;
  }
  return { met, elapsed };
}
