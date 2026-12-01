export const fmt = (n: number) => n.toLocaleString('en-US');

export function compact(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(n >= 10_000_000 ? 0 : 1)}M`;
  if (n >= 1_000) return `${parseFloat((n / 1000).toFixed(n >= 100_000 ? 0 : 1))}k`;
  return String(n);
}
