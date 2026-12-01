import { useState } from 'react';
import {
  addDays,
  addMonths,
  addYears,
  dayMonth,
  dayName,
  monthName,
  shortLabel,
} from '../../domain/dates';
import { bigDayCounts } from '../../domain/trophies';
import {
  bestDay,
  bestWeek,
  dailySeries,
  goalDaysInPeriod,
  lifetimeTotal,
  monthlyTotals,
  periodStats,
  stepsOn,
  type PeriodKind,
} from '../../domain/stats';
import type { LocalDate } from '../../domain/types';
import { game, useGame } from '../../game/store';
import { moodForSteps } from '../../domain/mood';
import { BarChart, LineChart, type BarDatum } from '../components/Charts';
import { CalendarGrid } from '../components/CalendarGrid';
import { compact, fmt } from '../format';

function shift(kind: PeriodKind, anchor: LocalDate, dir: -1 | 1): LocalDate {
  return kind === 'week' ? addDays(anchor, 7 * dir) : kind === 'month' ? addMonths(anchor, dir) : addYears(anchor, dir);
}

function periodTitle(kind: PeriodKind, start: LocalDate, end: LocalDate, isCurrent: boolean): string {
  if (kind === 'week') return isCurrent ? 'This week' : `${dayMonth(start)} – ${dayMonth(end)}`;
  if (kind === 'month') return isCurrent ? 'This month' : `${monthName(start)} ${start.slice(0, 4)}`;
  return isCurrent ? 'This year' : start.slice(0, 4);
}

export function StatsScreen() {
  const { save, today } = useGame();
  const [kind, setKind] = useState<PeriodKind>('week');
  const [anchor, setAnchor] = useState<LocalDate>(today);
  if (!save) return null;
  const h = save.steps;
  const goal = save.settings.dailyGoal;

  const p = periodStats(h, kind, anchor, today);
  const yesterday = stepsOn(h, addDays(today, -1));
  const todaySteps = stepsOn(h, today) ?? 0;
  const bd = bestDay(h, today);
  const bw = bestWeek(h, today);
  const life = lifetimeTotal(h, today);
  const weekGoal = goalDaysInPeriod(h, goal, 'week', today, today);
  const big = bigDayCounts(h, today);
  const prev = periodStats(h, kind, shift(kind, p.start, -1), today);
  const change = p.average !== null && prev.average ? ((p.average - prev.average) / prev.average) * 100 : null;
  const completed = Object.entries(h).filter(([d]) => d < today);
  const lifeAvg = completed.length ? Math.round(completed.reduce((a, [, v]) => a + v, 0) / completed.length) : null;
  const bestMonth = kind === 'year' ? monthlyTotals(h, anchor, today).reduce<{ m: string; t: number } | null>((b, x) => (x.total > (b?.t ?? 0) ? { m: x.monthStart, t: x.total } : b), null) : null;
  const canNext = shift(kind, p.start, 1) <= today;

  let chart: JSX.Element;
  if (kind === 'year') {
    const months = monthlyTotals(h, anchor, today);
    chart = (
      <LineChart
        title="Monthly totals"
        data={months.map((m) => ({
          key: m.monthStart,
          label: monthName(m.monthStart)[0],
          detail: `${monthName(m.monthStart)} ${m.monthStart.slice(0, 4)}${m.state === 'recorded' ? ` · ${m.recordedDays} days` : ''}`,
          value: m.state === 'recorded' ? m.total : null,
        }))}
      />
    );
  } else {
    const series = dailySeries(h, p.start, p.end, today);
    const data: BarDatum[] = series.map((d) => ({
      key: d.date,
      label: kind === 'week' ? dayName(d.date)[0] : String(Number(d.date.slice(8))),
      detail: shortLabel(d.date) + (d.date === today ? ' (today)' : ''),
      value: d.steps,
      state: d.state,
      highlight: d.date === today,
    }));
    chart = <BarChart title="Daily steps" data={data} goal={goal} />;
  }

  return (
    <div className="screen activity">
      <h1 className="display screen-title">Stats</h1>

      <div className="stat-grid">
        <Stat label="Today" value={fmt(todaySteps)} sub={`${moodForSteps(todaySteps).name} · ${todaySteps >= goal ? 'goal met' : `${fmt(goal - todaySteps)} to goal`}`} accent />
        <Stat label="Yesterday" value={yesterday === null ? '—' : fmt(yesterday)} sub={yesterday === null ? 'No data' : undefined} />
        <Stat label="Lifetime" value={compact(life)} sub={`${fmt(life)} steps`} />
        <Stat label="Lifetime avg" value={lifeAvg === null ? '—' : fmt(lifeAvg)} sub="per recorded day" />
        <Stat label="Best day" value={bd ? fmt(bd.steps) : '—'} sub={bd ? shortLabel(bd.date) : 'Walk to set one'} />
        <Stat label="Best week" value={bw ? fmt(bw.total) : '—'} sub={bw ? `Week of ${dayMonth(bw.start)}` : 'Walk to set one'} />
      </div>

      <section className="card">
        <div className="segmented" role="tablist" aria-label="Period">
          {(['week', 'month', 'year'] as const).map((k) => (
            <button key={k} role="tab" aria-selected={kind === k} className={kind === k ? 'on' : ''}
              onClick={() => { setKind(k); setAnchor(today); }}>
              {k[0].toUpperCase() + k.slice(1)}
            </button>
          ))}
        </div>

        <div className="period-nav">
          <button className="icon-btn" onClick={() => setAnchor(shift(kind, anchor, -1))} aria-label="Previous period">‹</button>
          <div className="period-title">
            <div className="pixel">{periodTitle(kind, p.start, p.end, p.isCurrent)}</div>
            {p.partialLabel && <div className="partial">{p.partialLabel}</div>}
          </div>
          <button className="icon-btn" disabled={!canNext} onClick={() => setAnchor(shift(kind, anchor, 1))} aria-label="Next period">›</button>
        </div>

        <div className="period-stats">
          <div>
            <div className="ps-label">Total</div>
            <div className="pixel ps-value">{fmt(p.total)}</div>
          </div>
          <div>
            <div className="ps-label">Daily average</div>
            <div className="pixel ps-value">{p.average === null ? '—' : fmt(p.average)}</div>
          </div>
          <div>
            <div className="ps-label">vs previous</div>
            <div className={`pixel ps-value ${change === null ? '' : change >= 0 ? 'up' : 'down'}`}>
              {change === null ? '—' : `${change >= 0 ? '+' : ''}${change.toFixed(1)}%`}
            </div>
          </div>
        </div>
        <div className="period-sub">
          <span>{p.recordedCompletedDays}/{p.completedDays || 0} days recorded</span>
          <span>Prev avg {prev.average === null ? '—' : fmt(prev.average)}</span>
          {bestMonth && <span>Best month {monthName(bestMonth.m)} · {fmt(bestMonth.t)}</span>}
        </div>

        {chart}
        <p className="fine">
          Average = completed days with data ÷ number of those days. Today is still in progress, so it counts in the total but not
          the average. Hatched bars mean no data, not zero.
        </p>
      </section>

      <section className="card">
        <h2 className="pixel card-title">Calendar</h2>
        <CalendarGrid history={h} anchor={kind === 'year' ? today : anchor} today={today} goal={goal} />
      </section>

      <section className="card">
        <h2 className="pixel card-title">Personal goal</h2>
        <div className="goal-row">
          <button className="icon-btn" onClick={() => game.setGoal(goal - 500)} aria-label="Lower goal">−</button>
          <div className="goal-value">
            <div className="pixel">{fmt(goal)}</div>
            <div className="fine">steps a day</div>
          </div>
          <button className="icon-btn" onClick={() => game.setGoal(goal + 500)} aria-label="Raise goal">+</button>
        </div>
        <div className="goal-week">
          Goal met on <b>{weekGoal.met}</b> of {weekGoal.elapsed} days this week
        </div>
      </section>

      <section className="card">
        <h2 className="pixel card-title">Lifetime</h2>
        <div className="big-days">
          <div><b className="num">{fmt(big.k10)}</b><span>10K days</span></div>
          <div><b className="num">{fmt(big.k15)}</b><span>15K days</span></div>
          <div><b className="num">{fmt(big.k20)}</b><span>20K days</span></div>
        </div>
        <p className="fine">Trophies live in the Hall of Chad.</p>
      </section>
    </div>
  );
}

function Stat({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className={`stat ${accent ? 'stat-accent' : ''}`}>
      <div className="stat-label">{label}</div>
      <div className="pixel stat-value">{value}</div>
      {sub && <div className="stat-sub">{sub}</div>}
    </div>
  );
}
