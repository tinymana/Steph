import { MOOD_TIERS, type MoodId } from '../mood';
import { EVENT_POOLS, SILENT_EVENTS, TIER_POOLS, type DialogueEvent, type Intensity } from './pools';

export interface Line {
  id: string;
  text: string;
  event: DialogueEvent;
  tier: MoodId | null;
  intensity: Intensity | 'all';
  delivery: string;
  /** True when the line contains no live numbers, so it can be pre-recorded. */
  voiceable: boolean;
}

const pad = (n: number) => String(n + 1).padStart(2, '0');
const hasPlaceholder = (t: string) => /\{[a-zA-Z]+\}/.test(t);
const SHORT: Record<Intensity, string> = { mild: 'mild', standard: 'std', savage: 'sav' };

function build(): Line[] {
  const out: Line[] = [];
  for (const tier of MOOD_TIERS) {
    const p = TIER_POOLS[tier.id];
    (['mild', 'standard', 'savage'] as const).forEach((int) =>
      p.idle[int].forEach((text, i) =>
        out.push({ id: `${tier.id}.idle.${SHORT[int]}.${pad(i)}`, text, event: 'idle', tier: tier.id, intensity: int, delivery: p.delivery, voiceable: !hasPlaceholder(text) }),
      ),
    );
    p.tap.forEach((text, i) => out.push({ id: `${tier.id}.tap.${pad(i)}`, text, event: 'tap', tier: tier.id, intensity: 'all', delivery: p.delivery, voiceable: !hasPlaceholder(text) }));
    p.tierUp.forEach((text, i) => out.push({ id: `${tier.id}.tierup.${pad(i)}`, text, event: 'tierUp', tier: tier.id, intensity: 'all', delivery: p.delivery, voiceable: !hasPlaceholder(text) }));
  }
  for (const [event, pool] of Object.entries(EVENT_POOLS)) {
    pool.lines.forEach((text, i) =>
      out.push({ id: `any.${event.toLowerCase()}.${pad(i)}`, text, event: event as DialogueEvent, tier: null, intensity: 'all', delivery: pool.delivery, voiceable: !hasPlaceholder(text) && !SILENT_EVENTS.includes(event as DialogueEvent) }),
    );
  }
  return out;
}

export const ALL_LINES: readonly Line[] = build();

export interface Facts {
  steps?: number;
  toNext?: number;
  nextMood?: string;
  goal?: number;
  goalLeft?: number;
  syncAgo?: string;
}

const fmt = (v: number | string) => (typeof v === 'number' ? v.toLocaleString('en-US') : v);

/** Fill placeholders from real facts only. Returns null if any value is missing. */
export function render(text: string, facts: Facts): string | null {
  let missing = false;
  const out = text.replace(/\{([a-zA-Z]+)\}/g, (_, k: string) => {
    const v = (facts as Record<string, number | string | undefined>)[k];
    if (v === undefined || v === null || v === '') {
      missing = true;
      return '';
    }
    return String(fmt(v));
  });
  return missing ? null : out;
}

export interface PickOptions {
  tier: MoodId;
  event: DialogueEvent;
  intensity: Intensity;
  facts: Facts;
  recent?: readonly string[];
  rng?: () => number;
}

/**
 * Choose a line: matching event/tier/intensity, every placeholder backed by a
 * real fact, avoiding recently used ids where possible.
 */
export function pickLine({ tier, event, intensity, facts, recent = [], rng = Math.random }: PickOptions) {
  const usesTier = event === 'idle' || event === 'tap' || event === 'tierUp';
  const candidates = ALL_LINES.filter(
    (l) =>
      l.event === event &&
      (!usesTier || l.tier === tier) &&
      (l.intensity === 'all' || l.intensity === intensity),
  )
    .map((l) => ({ line: l, text: render(l.text, facts) }))
    .filter((c): c is { line: Line; text: string } => c.text !== null);
  if (candidates.length === 0) return null;
  const fresh = candidates.filter((c) => !recent.includes(c.line.id));
  const pool = fresh.length ? fresh : candidates;
  const c = pool[Math.floor(rng() * pool.length)];
  return { id: c.line.id, text: c.text, voiceable: c.line.voiceable };
}
