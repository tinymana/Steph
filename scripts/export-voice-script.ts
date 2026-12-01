/**
 * Export every pre-recordable Stephon line (no live numbers) for voice production.
 *   npx vite-node scripts/export-voice-script.ts
 * Writes docs/VOICE_SCRIPT.csv. Record each line as public/voice/<id>.mp3 and add the
 * id to public/voice/manifest.json — the app plays it when Stephon says that line.
 */
import { writeFileSync } from 'node:fs';
import { ALL_LINES } from '../src/domain/dialogue/engine';
import { MOOD_TIERS } from '../src/domain/mood';

const range = (tier: string | null) => {
  if (!tier) return 'any';
  const t = MOOD_TIERS.find((m) => m.id === tier)!;
  const next = MOOD_TIERS[t.level + 1];
  return next ? `${t.min}-${next.min - 1}` : `${t.min}+`;
};
const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
const rows = ALL_LINES.filter((l) => l.voiceable);
const csv = [
  'id,mood,steps_today,event,intensity,characters,text,delivery',
  ...rows.map((l) =>
    [l.id, l.tier ? MOOD_TIERS.find((m) => m.id === l.tier)!.name : 'Any', range(l.tier), l.event, l.intensity, l.text.length, q(l.text), q(l.delivery)].join(','),
  ),
].join('\n');
writeFileSync('docs/VOICE_SCRIPT.csv', csv + '\n');
const chars = rows.reduce((a, l) => a + l.text.length, 0);
console.log(`${rows.length} voiceable lines, ${chars} characters (of ${ALL_LINES.length} total lines)`);
