import { memo } from 'react';
import type { Grid, Palette } from '../sprites/pixel';

interface Props {
  grid: Grid | string[];
  palette: Palette;
  scale?: number;
  className?: string;
  title?: string;
}

/**
 * Renders a pixel grid as crisp SVG. Horizontal runs of the same colour are
 * merged into one <rect> to keep the DOM small.
 */
export const PixelSprite = memo(function PixelSprite({ grid, palette, scale = 4, className, title }: Props) {
  const rows = grid.map((r) => (typeof r === 'string' ? r : r.join('')));
  const h = rows.length;
  const w = rows[0]?.length ?? 0;
  const rects: JSX.Element[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < w) {
      const c = row[x];
      let run = 1;
      while (x + run < w && row[x + run] === c) run++;
      if (c !== '.' && palette[c]) {
        rects.push(<rect key={`${x}-${y}`} x={x} y={y} width={run} height={1} fill={palette[c]} />);
      }
      x += run;
    }
  });
  return (
    <svg
      className={className}
      width={w * scale}
      height={h * scale}
      viewBox={`0 0 ${w} ${h}`}
      shapeRendering="crispEdges"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      {rects}
    </svg>
  );
});
