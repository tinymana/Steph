/** Segmented LCD digits with faint "ghost" segments, like a real 1990s display. */

// segment order: a b c d e f g
const MAP: Record<string, number[]> = {
  '0': [1, 1, 1, 1, 1, 1, 0], '1': [0, 1, 1, 0, 0, 0, 0], '2': [1, 1, 0, 1, 1, 0, 1], '3': [1, 1, 1, 1, 0, 0, 1],
  '4': [0, 1, 1, 0, 0, 1, 1], '5': [1, 0, 1, 1, 0, 1, 1], '6': [1, 0, 1, 1, 1, 1, 1], '7': [1, 1, 1, 0, 0, 0, 0],
  '8': [1, 1, 1, 1, 1, 1, 1], '9': [1, 1, 1, 1, 0, 1, 1], ' ': [0, 0, 0, 0, 0, 0, 0], '-': [0, 0, 0, 0, 0, 0, 1],
};

// segment polygons in a 10×18 cell
const SEG = [
  'M2,1 L8,1 L7,2.6 L3,2.6 Z', // a
  'M8.4,1.6 L8.4,8.4 L7.1,7.6 L7.1,2.9 Z', // b
  'M8.4,9.6 L8.4,16.4 L7.1,15.1 L7.1,10.4 Z', // c
  'M2,17 L8,17 L7,15.4 L3,15.4 Z', // d
  'M1.6,9.6 L1.6,16.4 L2.9,15.1 L2.9,10.4 Z', // e
  'M1.6,1.6 L1.6,8.4 L2.9,7.6 L2.9,2.9 Z', // f
  'M2.2,9 L3.2,8.2 L6.8,8.2 L7.8,9 L6.8,9.8 L3.2,9.8 Z', // g
];

export function SevenSeg({ value, digits = 5, height = 44, label }: { value: number; digits?: number; height?: number; label?: string }) {
  const text = String(Math.max(0, Math.floor(value))).slice(-digits).padStart(digits, ' ');
  const w = digits * 10 + 2;
  return (
    <svg className="sevenseg" viewBox={`0 0 ${w} 18`} height={height} width={(height / 18) * w} role="img" aria-label={label ?? `${value}`}>
      {[...text].map((ch, i) => (
        <g key={i} transform={`translate(${i * 10 + 1} 0) skewX(-6)`}>
          {SEG.map((d, s) => (
            <path key={s} d={d} className={MAP[ch]?.[s] ? 'seg-on' : 'seg-off'} />
          ))}
        </g>
      ))}
    </svg>
  );
}
