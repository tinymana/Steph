import { addDays } from './dates';
import type { LocalDate, StepHistory } from './types';

/**
 * Stephon vs Stephon (A-28): your week travels inside a link, no server.
 * https://www.stephon.fit/duel#<code> opens the site (or the app via stephon://duel#<code>);
 * the code is base64url JSON, in the #fragment so it's never sent to any server.
 */
export interface DuelCard {
  v: 1;
  /** Sender's name (what Stephon calls them). */
  n: string;
  /** Monday of the week being compared. */
  w: LocalDate;
  /** Steps Mon…, one per day up to the day it was sent (max 7). */
  d: number[];
  /** Name of the person this replies to, if it's a reply. */
  r?: string;
}

export const DUEL_SITE = 'https://www.stephon.fit/duel';

const b64url = {
  enc(s: string) {
    const bytes = new TextEncoder().encode(s);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  },
  dec(s: string) {
    const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4));
    return new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0)));
  },
};

export function encodeDuel(c: DuelCard) {
  return b64url.enc(JSON.stringify(c));
}

/** Decode and sanity-check a code; anything odd → null (it's a joke app, but not a crash). */
export function decodeDuel(code: string): DuelCard | null {
  try {
    const c = JSON.parse(b64url.dec(code.trim())) as Partial<DuelCard>;
    if (c.v !== 1 || typeof c.n !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(c.w ?? '') || !Array.isArray(c.d)) return null;
    const d = c.d.slice(0, 7).map((x) => Math.max(0, Math.min(150_000, Math.round(Number(x) || 0))));
    const n = c.n.replace(/[^\p{L}\p{N}_ .'-]/gu, '').trim().slice(0, 20) || 'someone';
    const r = typeof c.r === 'string' ? c.r.replace(/[^\p{L}\p{N}_ .'-]/gu, '').trim().slice(0, 20) || undefined : undefined;
    return { v: 1, n, w: c.w!, d, ...(r ? { r } : {}) };
  } catch {
    return null;
  }
}

/** Pull a duel code out of whatever was pasted or opened: a full link, a stephon:// URL or a bare code. */
export function parseDuel(input: string): DuelCard | null {
  const s = input.trim();
  const m = s.match(/duel(?:\/?#|\?d=|#d=|=)([A-Za-z0-9_-]{8,})/) ?? s.match(/^([A-Za-z0-9_-]{16,})$/);
  return m ? decodeDuel(m[1]) : null;
}

/** Your card for the week containing `today`. */
export function myCard(steps: StepHistory, today: LocalDate, weekStartDay: LocalDate, name: string, replyTo?: string): DuelCard {
  const d: number[] = [];
  for (let i = 0; i < 7; i++) {
    const day = addDays(weekStartDay, i);
    if (day > today) break;
    d.push(steps[day] ?? 0);
  }
  return { v: 1, n: name, w: weekStartDay, d, ...(replyTo ? { r: replyTo } : {}) };
}

export const duelLink = (c: DuelCard) => `${DUEL_SITE}#${encodeDuel(c)}`;
export const duelAppLink = (c: DuelCard) => `stephon://duel#${encodeDuel(c)}`;

export interface DuelResult {
  days: { date: LocalDate; me: number | null; them: number }[];
  me: number;
  them: number;
  /** me − them over the same days. */
  lead: number;
  /** Same week as today? */
  current: boolean;
}

/** Compare day by day over the days their card covers (and that have happened for you). */
export function compareDuel(mine: StepHistory, c: DuelCard, today: LocalDate): DuelResult {
  const days = c.d.map((them, i) => {
    const date = addDays(c.w, i);
    return { date, me: date <= today ? mine[date] ?? 0 : null, them };
  });
  const counted = days.filter((x) => x.me !== null);
  const me = counted.reduce((a, x) => a + (x.me ?? 0), 0);
  const them = counted.reduce((a, x) => a + x.them, 0);
  return { days, me, them, lead: me - them, current: today >= c.w && today <= addDays(c.w, 6) };
}

export const duelTotal = (c: DuelCard) => c.d.reduce((a, v) => a + v, 0);
