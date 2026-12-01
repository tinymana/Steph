import { useState } from 'react';
import { fmt, compact } from '../format';

/*
 * Single-series step charts (dataviz rules: thin marks, 4px rounded data-ends
 * on the baseline, 2px gaps, recessive grid, one axis, no legend for one
 * series, per-mark tap/hover readout). Missing days are a hatched outline,
 * never a zero bar; recorded zeros sit on the baseline as a short tick.
 */

export interface BarDatum {
  key: string;
  label: string;      // x tick label
  detail: string;     // readout label, e.g. "Mon 3 Nov"
  value: number | null;
  state: 'recorded' | 'missing' | 'future';
  highlight?: boolean; // today / current month
}

function niceMax(v: number) {
  if (v <= 0) return 1000;
  const p = 10 ** Math.floor(Math.log10(v));
  const n = v / p;
  const step = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].find((s) => n <= s)!;
  return step * p;
}

const H = 150;
const PAD_L = 34;
const PAD_B = 20;
const PAD_T = 8;

export function BarChart({ data, goal, title }: { data: BarDatum[]; goal?: number; title: string }) {
  const [sel, setSel] = useState<number | null>(null);
  const max = niceMax(Math.max(goal ?? 0, ...data.map((d) => d.value ?? 0)));
  const W = 320;
  const plotW = W - PAD_L - 4;
  const slot = plotW / data.length;
  const barW = Math.max(3, Math.min(26, slot - 2));
  const y = (v: number) => PAD_T + (H - PAD_T - PAD_B) * (1 - v / max);
  const ticks = [0, max / 2, max];
  const labelEvery = data.length > 14 ? 5 : 1;
  const s = sel !== null ? data[sel] : null;

  return (
    <figure className="chart">
      <figcaption className="chart-readout" aria-live="polite">
        {s ? (
          <>
            <span>{s.detail}</span>
            <b className="pixel">{s.state === 'recorded' ? `${fmt(s.value!)} steps` : s.state === 'missing' ? 'No data' : '—'}</b>
          </>
        ) : (
          <span className="muted">{title} · tap a bar</span>
        )}
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" role="img" aria-label={title}>
        <defs>
          <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="4" stroke="var(--missing)" strokeWidth="1.5" />
          </pattern>
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={PAD_L} x2={W - 2} y1={y(t)} y2={y(t)} className="grid" />
            <text x={PAD_L - 5} y={y(t) + 3} className="axis" textAnchor="end">{compact(t)}</text>
          </g>
        ))}
        {goal !== undefined && goal <= max && (
          <g>
            <line x1={PAD_L} x2={W - 2} y1={y(goal)} y2={y(goal)} className="goal-line" />
            <text x={W - 4} y={y(goal) - 3} className="axis goal-text" textAnchor="end">goal</text>
          </g>
        )}
        {data.map((d, i) => {
          const x = PAD_L + i * slot + (slot - barW) / 2;
          const base = y(0);
          const active = sel === i;
          let mark: JSX.Element | null = null;
          if (d.state === 'recorded' && d.value! > 0) {
            const top = y(d.value!);
            const h = Math.max(2, base - top);
            const r = Math.min(4, barW / 2, h);
            mark = (
              <path
                d={`M${x},${base} V${base - h + r} Q${x},${base - h} ${x + r},${base - h} H${x + barW - r} Q${x + barW},${base - h} ${x + barW},${base - h + r} V${base} Z`}
                className={`bar ${d.highlight ? 'bar-today' : ''} ${goal !== undefined && d.value! >= goal ? 'bar-goal' : ''} ${active ? 'bar-active' : ''}`}
              />
            );
          } else if (d.state === 'recorded') {
            mark = <rect x={x} y={base - 2} width={barW} height={2} className="bar-zero" />;
          } else if (d.state === 'missing') {
            mark = <rect x={x + 0.5} y={base - 18} width={barW - 1} height={17.5} fill="url(#hatch)" className="bar-missing" />;
          }
          return (
            <g key={d.key}>
              {mark}
              {i % labelEvery === 0 && (
                <text x={x + barW / 2} y={H - 6} className={`axis ${d.highlight ? 'axis-today' : ''}`} textAnchor="middle">{d.label}</text>
              )}
              {/* hit target wider than the mark */}
              <rect
                x={PAD_L + i * slot}
                y={0}
                width={slot}
                height={H}
                fill="transparent"
                onPointerEnter={() => setSel(i)}
                onClick={() => setSel(i)}
              />
            </g>
          );
        })}
        <line x1={PAD_L} x2={W - 2} y1={y(0)} y2={y(0)} className="baseline" />
      </svg>
    </figure>
  );
}

export interface LineDatum {
  key: string;
  label: string;
  detail: string;
  value: number | null; // null = no data / future (gap in the line)
}

export function LineChart({ data, title }: { data: LineDatum[]; title: string }) {
  const [sel, setSel] = useState<number | null>(null);
  const W = 320;
  const max = niceMax(Math.max(...data.map((d) => d.value ?? 0)));
  const plotW = W - PAD_L - 10;
  const x = (i: number) => PAD_L + 6 + (plotW * i) / (data.length - 1);
  const y = (v: number) => PAD_T + (H - PAD_T - PAD_B) * (1 - v / max);
  const segments: string[] = [];
  let cur = '';
  data.forEach((d, i) => {
    if (d.value === null) {
      if (cur) segments.push(cur);
      cur = '';
    } else cur += `${cur ? 'L' : 'M'}${x(i)},${y(d.value)} `;
  });
  if (cur) segments.push(cur);
  const s = sel !== null ? data[sel] : null;

  return (
    <figure className="chart">
      <figcaption className="chart-readout" aria-live="polite">
        {s ? (
          <>
            <span>{s.detail}</span>
            <b className="pixel">{s.value === null ? 'No data' : `${fmt(s.value)} steps`}</b>
          </>
        ) : (
          <span className="muted">{title} · tap a point</span>
        )}
      </figcaption>
      <svg viewBox={`0 0 ${W} ${H}`} className="chart-svg" role="img" aria-label={title}>
        {[0, max / 2, max].map((t) => (
          <g key={t}>
            <line x1={PAD_L} x2={W - 2} y1={y(t)} y2={y(t)} className="grid" />
            <text x={PAD_L - 5} y={y(t) + 3} className="axis" textAnchor="end">{compact(t)}</text>
          </g>
        ))}
        {sel !== null && <line x1={x(sel)} x2={x(sel)} y1={PAD_T} y2={y(0)} className="crosshair" />}
        {segments.map((d, i) => <path key={i} d={d} className="line" />)}
        {data.map((d, i) => (
          <g key={d.key}>
            {d.value !== null && <circle cx={x(i)} cy={y(d.value)} r={sel === i ? 5 : 4} className="dot" />}
            <text x={x(i)} y={H - 6} className="axis" textAnchor="middle">{d.label}</text>
            <rect x={x(i) - plotW / data.length / 2} y={0} width={plotW / data.length} height={H} fill="transparent"
              onPointerEnter={() => setSel(i)} onClick={() => setSel(i)} />
          </g>
        ))}
        <line x1={PAD_L} x2={W - 2} y1={y(0)} y2={y(0)} className="baseline" />
      </svg>
    </figure>
  );
}
