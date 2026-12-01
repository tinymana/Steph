import { useState } from 'react';
import { addDays, eachDay, endOfMonth, shortLabel, startOfMonth, startOfWeek } from '../../domain/dates';
import { dayState } from '../../domain/stats';
import type { LocalDate, StepHistory } from '../../domain/types';
import { fmt } from '../format';

/** Month calendar. Intensity = steps (single-hue sequential); missing days hatched. */
export function CalendarGrid({ history, anchor, today, goal }: { history: StepHistory; anchor: LocalDate; today: LocalDate; goal: number }) {
  const [sel, setSel] = useState<LocalDate | null>(null);
  const first = startOfMonth(anchor);
  const last = endOfMonth(anchor);
  const gridStart = startOfWeek(first);
  const gridEnd = addDays(startOfWeek(last), 6);
  const days = eachDay(gridStart, gridEnd);
  const level = (s: number) => (s >= goal ? 4 : s >= goal * 0.66 ? 3 : s >= goal * 0.33 ? 2 : s > 0 ? 1 : 0);

  const selState = sel ? dayState(history, sel, today) : null;
  return (
    <div className="calendar">
      <div className="cal-readout" aria-live="polite">
        {sel ? (
          <><span>{shortLabel(sel)}</span><b className="pixel">{selState === 'recorded' ? `${fmt(history[sel] ?? 0)} steps` : selState === 'missing' ? 'No data recorded' : 'Upcoming'}</b></>
        ) : <span className="muted">Tap a day</span>}
      </div>
      <div className="cal-grid">
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="cal-dow">{d}</span>)}
        {days.map((d) => {
          const inMonth = d >= first && d <= last;
          if (!inMonth) return <span key={d} className="cal-cell cal-out" />;
          const st = dayState(history, d, today);
          const cls = st === 'recorded' ? `lv-${level(history[d] ?? 0)}` : st;
          return (
            <button
              key={d}
              className={`cal-cell ${cls} ${d === today ? 'cal-today' : ''} ${sel === d ? 'cal-sel' : ''}`}
              onClick={() => setSel(d)}
              aria-label={`${shortLabel(d)}: ${st === 'recorded' ? `${history[d] ?? 0} steps` : st}`}
            >
              {Number(d.slice(8))}
            </button>
          );
        })}
      </div>
      <div className="cal-legend">
        <span><i className="cal-key lv-0" /> 0</span>
        <span><i className="cal-key lv-2" /> some</span>
        <span><i className="cal-key lv-4" /> goal met</span>
        <span><i className="cal-key missing" /> no data</span>
      </div>
    </div>
  );
}
