/**
 * Shared by export-voice-script.ts and generate-voice.ts: every pre-recordable line
 * plus an ElevenLabs audio tag (v3/v4 models read [tags] as acting direction).
 */
import { ALL_LINES, type Line } from '../src/domain/dialogue/engine';
import { MOOD_TIERS } from '../src/domain/mood';
import { MOMENTS3 } from '../src/domain/dialogue/pack3';

const TIER_TAG: Record<string, string> = {
  disgusted: '[disgusted]',
  angry: '[frustrated]',
  unimpressed: '[deadpan]',
  skeptical: '[suspicious]',
  amused: '[amused]',
  smug: '[smug]',
  superior: '[condescending]',
  ascended: '[grandly]',
};
const EVENT_TAG: Record<string, string> = {
  goalHit: '[grudgingly]',
  record: '[proudly]',
  rest: '[warmly]',
  stale: '[annoyed]',
  morning: '[fake cheerful]',
  shush1: '[offended]',
  shush2: '[coldly]',
  shush3: '[furious]',
  shush4: '[dramatically]',
  unshush: '[sarcastically]',
  name: '[exasperated]',
};

export interface VoiceLine extends Line {
  mood: string;
  steps: string;
  tagged: string;
  /** 1 = original 164 lines, 2 = voice pack 2, 3 = voice pack 3, 4 = voice pack 4. */
  pack: 1 | 2 | 3 | 4;
}

const PACK2 = new Set(['scene', 'grunt', 'thousand', 'moment', 'notify']);
const PACK3_KEYS = new Set(Object.keys(MOMENTS3));
const isPack4 = (l: Line) => l.id.includes('.p4.') || l.id.startsWith('m4.');
const isPack3 = (l: Line) => l.id.startsWith('case.') || (l.event === 'moment' && PACK3_KEYS.has(l.key ?? ''));

const range = (tier: string | null) => {
  if (!tier) return 'any';
  const t = MOOD_TIERS.find((m) => m.id === tier)!;
  const next = MOOD_TIERS[t.level + 1];
  return next ? `${t.min}-${next.min - 1}` : `${t.min}+`;
};

export const VOICE_LINES: VoiceLine[] = ALL_LINES.filter((l) => l.voiceable).map((l) => {
  const tag = l.tag ?? (l.tier ? TIER_TAG[l.tier] : EVENT_TAG[l.event]) ?? '';
  const words = (l.voiceText ?? l.text).replace(/Stephon/g, 'Step-on'); // say it right: Step-on
  return {
    ...l,
    mood: l.tier ? MOOD_TIERS.find((m) => m.id === l.tier)!.name : 'Any',
    steps: range(l.tier),
    tagged: l.voiceText ? words : `${tag} ${words}`.trim(),
    pack: isPack4(l) ? 4 : isPack3(l) ? 3 : PACK2.has(l.event) || l.id.includes('.idle.x.') ? 2 : 1,
  };
});
