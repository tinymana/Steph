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
import { evaluateMilestones } from '../../domain/milestones';
import {
  bestDay,
  bestWeek,
  dailySeries,
  goalDaysInPeriod,
  goalStreak,
  lifetimeTotal,
  monthlyTotals,
  periodStats,
  stepsOn,
  type PeriodKind,
} from '../../domain/stats';
import type { LocalDate } from '../../domain/types';
import { game, useGame } from '../../game/store';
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

export function ActivityScreen() {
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
  const streak = goalStreak(h, goal, today);
  const weekGoal = goalDaysInPeriod(h, goal, 'week', today, today);
  const milestones = evaluateMilestones(h, goal, today);
  const earned = milestones.filter((m) => m.achievedOn);
  const nextUp = milestones.filter((m) => !m.achievedOn).sort((a, b) => b.progress - a.progress).slice(0, 3);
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
      <h1 className="pixel screen-title">Activity</h1>

      <div className="stat-grid">
        <Stat label="Today" value={fmt(todaySteps)} sub={todaySteps >= goal ? 'Goal met! 🎉' : `${fmt(goal - todaySteps)} to goal`} accent />
        <Stat label="Yesterday" value={yesterday === null ? '—' : fmt(yesterday)} sub={yesterday === null ? 'No data' : undefined} />
        <Stat label="Lifetime" value={compact(life)} sub={`${fmt(life)} steps`} />
        <Stat label="Goal streak" value={`${streak}`} sub={streak === 1 ? 'day' : 'days'} />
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
            <div className="ps-label">Days recorded</div>
            <div className="pixel ps-value">{p.recordedCompletedDays}/{p.completedDays || 0}</div>
          </div>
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
        <h2 className="pixel card-title">Milestones <span className="count">{earned.length}/{milestones.length}</span></h2>
        <ul className="milestones">
          {nextUp.map((m) => (
            <li key={m.id}>
              <span className="ms-icon" aria-hidden>🎯</span>
              <div className="ms-body">
                <div>{m.label}</div>
                <div className="ms-bar"><span style={{ width: `${m.progress * 100}%` }} /></div>
              </div>
              <span className="ms-pct">{Math.floor(m.progress * 100)}%</span>
            </li>
          ))}
          {earned.slice().reverse().map((m) => (
            <li key={m.id} className="ms-earned">
              <span className="ms-icon" aria-hidden>🏅</span>
              <div className="ms-body">{m.label}</div>
              <span className="ms-date">{dayMonth(m.achievedOn!)}</span>
            </li>
          ))}
        </ul>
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
