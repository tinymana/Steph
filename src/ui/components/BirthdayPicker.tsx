const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const DAYS_IN = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

/** Month + day only ("MM-DD"). No year: he doesn't need to know your age. */
export function BirthdayPicker({ value, onChange }: { value?: string; onChange: (v: string | undefined) => void }) {
  const [m, d] = value ? value.split('-').map(Number) : [0, 0];
  const set = (mm: number, dd: number) => onChange(mm && dd ? `${String(mm).padStart(2, '0')}-${String(Math.min(dd, DAYS_IN[mm - 1])).padStart(2, '0')}` : undefined);
  return (
    <span className="bday">
      <select aria-label="Birthday month" value={m || ''} onChange={(e) => set(Number(e.target.value), d || 1)}>
        <option value="">Month</option>
        {MONTHS.map((n, i) => <option key={n} value={i + 1}>{n}</option>)}
      </select>
      <select aria-label="Birthday day" value={d || ''} onChange={(e) => set(m || 1, Number(e.target.value))} disabled={!m}>
        <option value="">Day</option>
        {Array.from({ length: m ? DAYS_IN[m - 1] : 31 }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
      </select>
      {value && <button type="button" className="link" onClick={() => onChange(undefined)}>Clear</button>}
    </span>
  );
}
