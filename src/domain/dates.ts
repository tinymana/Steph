import type { LocalDate } from './types';

// All arithmetic is done on UTC midnights so daylight-saving changes can never
// shift a calendar date. LocalDate strings carry no time zone by design.

const MS_PER_DAY = 86_400_000;

export function toLocalDate(d: Date): LocalDate {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function toUtc(date: LocalDate): number {
  const [y, m, d] = date.split('-').map(Number);
  return Date.UTC(y, m - 1, d);
}

function fromUtc(ms: number): LocalDate {
  const d = new Date(ms);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function addDays(date: LocalDate, n: number): LocalDate {
  return fromUtc(toUtc(date) + n * MS_PER_DAY);
}

/** Whole days from a to b (b − a). */
export function diffDays(a: LocalDate, b: LocalDate): number {
  return Math.round((toUtc(b) - toUtc(a)) / MS_PER_DAY);
}

/** 0 = Sunday … 6 = Saturday */
export function weekday(date: LocalDate): number {
  return new Date(toUtc(date)).getUTCDay();
}

/** Weeks run Monday–Sunday (DECISIONS.md D-08). */
export function startOfWeek(date: LocalDate): LocalDate {
  const offset = (weekday(date) + 6) % 7; // Monday → 0
  return addDays(date, -offset);
}

export function startOfMonth(date: LocalDate): LocalDate {
  return `${date.slice(0, 7)}-01`;
}

export function endOfMonth(date: LocalDate): LocalDate {
  const [y, m] = date.split('-').map(Number);
  return fromUtc(Date.UTC(y, m, 0)); // day 0 of next month
}

export function startOfYear(date: LocalDate): LocalDate {
  return `${date.slice(0, 4)}-01-01`;
}

export function endOfYear(date: LocalDate): LocalDate {
  return `${date.slice(0, 4)}-12-31`;
}

export function addMonths(date: LocalDate, n: number): LocalDate {
  const [y, m] = date.split('-').map(Number);
  return fromUtc(Date.UTC(y, m - 1 + n, 1));
}

export function addYears(date: LocalDate, n: number): LocalDate {
  const y = Number(date.slice(0, 4)) + n;
  return `${y}-01-01`;
}

/** Inclusive list of dates from start to end. */
export function eachDay(start: LocalDate, end: LocalDate): LocalDate[] {
  const out: LocalDate[] = [];
  const n = diffDays(start, end);
  for (let i = 0; i <= n; i++) out.push(addDays(start, i));
  return out;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function monthName(date: LocalDate): string {
  return MONTHS[Number(date.slice(5, 7)) - 1];
}

export function dayName(date: LocalDate): string {
  return DAYS[weekday(date)];
}

/** "Mon 3 Nov" */
export function shortLabel(date: LocalDate): string {
  return `${dayName(date)} ${Number(date.slice(8, 10))} ${monthName(date)}`;
}

/** "3 Nov" */
export function dayMonth(date: LocalDate): string {
  return `${Number(date.slice(8, 10))} ${monthName(date)}`;
}
