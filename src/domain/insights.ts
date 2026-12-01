import { addDays } from './dates';
import { weekStart } from './moments';
import type { LocalDate, StepHistory } from './types';
import { MOMENTS } from './dialogue/packs';

/**
 * Stats with an opinion (voice pack 2): the weekly report card and roast cards.
 * Only recorded days count; a missing day is never treated as zero steps.
 */
export type Grade = 'A' | 'B' | 'C' | 'D' | 'F';

export interface ReportCard {
  start: LocalDate;
  end: LocalDate;
  /** True when it's the current week (shown on Sundays). */
  live: boolean;
  total: number;
  recordedDays: number;
  average: number | null;
  goalDays: number;
  prevAverage: number | null;
  change: number | null;
  grade: Grade | null;
  verdict: string;
  /** Voice line id for the verdict (moment.gradeX.NN). */
  verdictId: string | null;
}

const VERDICT = (g: Grade) => MOMENTS[`grade${g}`].lines;

export function gradeFor(average: number | null, goal: number): Grade | null {
  if (average === null) return null;
  const r = average / goal;
  return r >= 1 ? 'A' : r >= 0.8 ? 'B' : r >= 0.6 ? 'C' : r >= 0.4 ? 'D' : 'F';
}

function weekStats(steps: StepHistory, start: LocalDate, end: LocalDate, goal: number) {
  let total = 0, n = 0, goalDays = 0;
  for (let d = start; d <= end; d = addDays(d, 1)) {
    if (!(d in steps)) continue;
    total += steps[d]; n++;
    if (steps[d] >= goal) goalDays++;
  }
  return { total, n, goalDays, average: n ? Math.round(total / n) : null };
}

/** Last completed week, or the current one on Sundays (its final day). */
export function reportCard(steps: StepHistory, goal: number, today: LocalDate, isSunday: boolean): ReportCard {
  const thisStart = weekStart(today);
  const start = isSunday ? thisStart : addDays(thisStart, -7);
  const end = addDays(start, 6);
  const w = weekStats(steps, start, end > today ? today : end, goal);
  const prev = weekStats(steps, addDays(start, -7), addDays(start, -1), goal);
  const grade = gradeFor(w.average, goal);
  const idx = grade ? (start.charCodeAt(start.length - 1) + w.total) % VERDICT(grade).length : 0;
  return {
    start, end, live: isSunday, total: w.total, recordedDays: w.n, average: w.average, goalDays: w.goalDays,
    prevAverage: prev.average,
    change: w.average !== null && prev.average ? Math.round(((w.average - prev.average) / prev.average) * 100) : null,
    grade,
    verdict: grade ? VERDICT(grade)[idx] : 'No steps recorded that week. I can’t grade a ghost.',
    verdictId: grade ? `moment.grade${grade}.${String(idx + 1).padStart(2, '0')}` : null,
  };
}

export interface RoastCard { id: string; stat: string; label: string; roast: string }

const DOW = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];
const fmt = (n: number) => n.toLocaleString('en-US');

/** Up to six facts with Stephon's take, from the last 8 weeks of recorded days. */
export function roastCards(steps: StepHistory, goal: number, today: LocalDate): RoastCard[] {
  const out: RoastCard[] = [];
  const days = Object.keys(steps).filter((d) => d < today && d >= addDays(today, -56)).sort();
  if (days.length < 7) return out;
  const avg = (ds: string[]) => (ds.length ? Math.round(ds.reduce((a, d) => a + steps[d], 0) / ds.length) : null);
  const dow = (d: string) => { const [y, m, dd] = d.split('-').map(Number); return new Date(y, m - 1, dd).getDay(); };

  // Best and worst weekday (need two of each weekday)
  const byDow = Array.from({ length: 7 }, (_, i) => days.filter((d) => dow(d) === i));
  const ok = byDow.map((ds, i) => ({ i, a: ds.length >= 2 ? avg(ds)! : null })).filter((x) => x.a !== null) as { i: number; a: number }[];
  if (ok.length >= 4) {
    const best = ok.reduce((b, x) => (x.a > b.a ? x : b));
    const worst = ok.reduce((b, x) => (x.a < b.a ? x : b));
    out.push({ id: 'bestDow', stat: DOW[best.i], label: `Best day of the week · ${fmt(best.a)} avg`, roast: `${DOW[best.i]} are your thing. Shocking. Do the other six.` });
    if (worst.i !== best.i) out.push({ id: 'worstDow', stat: DOW[worst.i], label: `Worst day of the week · ${fmt(worst.a)} avg`, roast: `Your ${DOW[worst.i]} are a crime scene. I’m opening an investigation.` });
  }
  // Last 28 days vs the 28 before
  const last = days.filter((d) => d >= addDays(today, -28));
  const before = days.filter((d) => d < addDays(today, -28));
  const la = avg(last), ba = avg(before);
  if (la !== null && ba && last.length >= 7 && before.length >= 7) {
    const ch = Math.round(((la - ba) / ba) * 100);
    out.push({
      id: 'trend', stat: `${ch > 0 ? '+' : ''}${ch}%`, label: 'Last 4 weeks vs the 4 before',
      roast: ch >= 10 ? 'Trending up. I’m taking full credit.' : ch <= -10 ? `You’re ${Math.abs(ch)}% lazier than last month. I did the math. It hurt.` : 'Flat as a treadmill on zero. Pick a direction.',
    });
  }
  // Goal hit rate
  const hit = last.filter((d) => steps[d] >= goal).length;
  if (last.length >= 7) {
    const pct = Math.round((hit / last.length) * 100);
    out.push({ id: 'hitRate', stat: `${pct}%`, label: `Days you hit ${fmt(goal)} · last 4 weeks`, roast: pct >= 70 ? 'Most days. I’d brag about you if I bragged about anyone but me.' : pct >= 40 ? 'Some days. A coin flip with legs.' : 'Rarely. Your goal has abandonment issues.' });
  }
  // Weekend vs weekday
  const we = days.filter((d) => [0, 6].includes(dow(d))), wd = days.filter((d) => ![0, 6].includes(dow(d)));
  const wea = avg(we), wda = avg(wd);
  if (wea !== null && wda !== null && we.length >= 3 && wd.length >= 5) {
    const diff = wea - wda;
    out.push({ id: 'weekend', stat: diff >= 0 ? 'Weekend warrior' : 'Weekday walker', label: `Weekends ${fmt(wea)} · weekdays ${fmt(wda)} avg`, roast: diff >= 0 ? 'You come alive on weekends. Your weekdays are on airplane mode.' : 'You walk more at work than on weekends. Your couch has a weekend pass.' });
  }
  // Best day in the window
  const top = days.reduce((b, d) => (steps[d] > steps[b] ? d : b), days[0]);
  out.push({ id: 'top', stat: fmt(steps[top]), label: 'Biggest day · last 8 weeks', roast: 'Proof you can do it. Which makes every other day worse.' });
  return out.slice(0, 6);
}

/** Which mood portrait goes with a grade on the share card. */
export const GRADE_MOOD: Record<Grade, number> = { A: 7, B: 5, C: 4, D: 2, F: 0 };
