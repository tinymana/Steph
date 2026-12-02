/**
 * Export every pre-recordable Stephon line (no live numbers) for voice production.
 *   npx vite-node scripts/export-voice-script.ts
 * Writes docs/VOICE_SCRIPT.csv (one row per line; `tagged_text` is for ElevenLabs v3/v4).
 * Record each line as public/voice/<id>.mp3 (or run scripts/generate-voice.ts).
 */
import { existsSync, writeFileSync } from 'node:fs';
import { VOICE_LINES } from './voice-lines';

const q = (s: string) => `"${s.replace(/"/g, '""')}"`;
const csv = [
  'id,file,pack,mood,steps_today,event,intensity,characters,text,tagged_text,delivery',
  ...VOICE_LINES.map((l) =>
    [l.id, `${l.id}.mp3`, l.pack, l.mood, l.steps, l.event, l.intensity, l.text.length, q(l.text), q(l.tagged), q(l.delivery)].join(','),
  ),
].join('\n');
writeFileSync('docs/VOICE_SCRIPT.csv', csv + '\n');
const chars = VOICE_LINES.reduce((a, l) => a + l.text.length, 0);
const tagged = VOICE_LINES.reduce((a, l) => a + l.tagged.length, 0);
console.log(`${VOICE_LINES.length} voiceable lines, ${chars} characters (${tagged} with audio tags)`);

// ---- docs/VOICE_SCRIPT.md: the readable version for the recording session ----
const groups = new Map<string, typeof VOICE_LINES>();
const NICE: Record<string, string> = { scene: 'Scene', moment: 'Moment' };
const P4: Record<string, string> = { idle: 'roasts', tap: 'pokes', tierUp: 'mood up' };
const label = (l: (typeof VOICE_LINES)[number]) =>
  l.pack === 4 ? `Pack 4 · ${l.tier ? `${l.mood} ${P4[l.event] ?? l.event}` : l.key ? `Moment: ${l.key}` : l.event}`
  : l.pack === 3 ? (l.id.startsWith('case.') ? 'Pack 3 · Device cases' : `Pack 3 · Moment: ${l.key}`)
  : l.event === 'scene' || l.event === 'moment' ? `Pack 2 · ${NICE[l.event]}: ${l.key}`
  : l.event === 'grunt' ? 'Pack 2 · Grunts & laughs'
  : l.event === 'thousand' ? 'Pack 2 · Every 1,000 steps'
  : l.event === 'notify' ? 'Pack 2 · Notification sounds'
  : l.id.includes('.idle.x.') ? `Pack 2 · More ${l.mood} roasts`
  : l.tier ? `${l.mood} (${l.steps} steps)` : ({ goalHit: 'Goal hit', record: 'Personal record', rest: 'Rest day', stale: 'Phone not syncing', morning: 'Morning', shush1: 'SHHH! #1: offended', shush2: 'SHHH! #2: formal complaint', shush3: 'SHHH! #3: storms off', shush4: 'SHHH! #4+: total collapse', unshush: 'Un-shushed: he’s back', name: 'Name corrections: it’s STEP-ON' } as Record<string, string>)[l.event] ?? l.event;
for (const l of VOICE_LINES) {
  const k = label(l);
  groups.set(k, [...(groups.get(k) ?? []), l]);
}
const md = [
  '# STEPHON: ElevenLabs voice script',
  '',
  `${VOICE_LINES.length} lines, ${chars} characters (${tagged} with audio tags). Generated from the dialogue pools by \`scripts/export-voice-script.ts\`; don't edit by hand.`,
  '',
  '## The voice',
  '',
  'Stephon is a condescending 1990s fitness bro trapped in an LCD keychain. Mid-30s American man, big chest voice, lazy confident drawl, infomercial polish, a smirk you can hear. Never actually mean-spirited: he roasts the numbers, never the person. Think late-night gym-equipment ad host who thinks he is a Greek god.',
  '',
  '**Voice Design prompt** (ElevenLabs → Voices → Voice Design, if you are not using a library voice):',
  '',
  '> A cocky American fitness bro in his mid-thirties with a deep, resonant chest voice and a lazy, self-satisfied drawl. Speaks like a 1990s infomercial host who thinks he is a Greek god: smooth, smug, theatrical, with a smirk you can hear. Clear studio recording, close mic, no background noise.',
  '',
  '**Settings:** model `eleven_v4` (or `eleven_v3`), stability 0.5 (Natural), similarity 0.8, style 0.45, speaker boost on, output MP3 44.1 kHz 128 kbps.',
  'The words in [brackets] are audio tags: v3/v4 read them as acting direction and do not say them. On older models, use the plain text instead.',
  '',
  '## Fastest way: generate everything automatically',
  '',
  '```',
  'cd ~/Desktop/steph',
  'DRY=1 npx vite-node scripts/generate-voice.ts            # shows lines + credit cost, spends nothing',
  'ELEVENLABS_API_KEY=your_key ELEVENLABS_VOICE_ID=voice_id ONLY=any.shush npx vite-node scripts/generate-voice.ts   # test batch',
  'ELEVENLABS_API_KEY=your_key ELEVENLABS_VOICE_ID=voice_id npx vite-node scripts/generate-voice.ts                  # the rest',
  'npm run build && npx cap sync ios                         # then ▶ in Xcode',
  '```',
  '',
  'Already-recorded lines are skipped, so re-running never double-spends credits. Delete an mp3 (or use FORCE=1 ONLY=<id>) to re-take a line.',
  '',
  '## By hand',
  '',
  'Paste the **tagged text** into ElevenLabs Text to Speech, download, and save it as `public/voice/<id>.mp3` (the id is the code before each line). When you have them, run `MANIFEST_ONLY=1 npx vite-node scripts/generate-voice.ts` so the app knows which lines exist.',
  '',
  ...[...groups.entries()].flatMap(([k, ls]) => [
    `## ${k}`,
    '',
    `*${ls[0].delivery}*`,
    '',
    ...ls.map((l) => `- \`${l.id}\` ${l.tagged}`),
    '',
  ]),
].join('\n');
writeFileSync('docs/VOICE_SCRIPT.md', md);

// ---- docs/ELEVENLABS_PASTE_PACK<n>.txt: copy-paste blocks, ~2,000 characters each ----
// Only lines not recorded yet, so the blocks are exactly what's left to paste.
for (const pack of [3, 4] as const) {
  const todo = VOICE_LINES.filter((l) => l.pack === pack && !existsSync(`public/voice/${l.id}.mp3`));
  const blocks: (typeof todo)[] = [[]];
  for (const l of todo) {
    const cur = blocks[blocks.length - 1];
    if (cur.reduce((a, x) => a + x.tagged.length + 1, 0) + l.tagged.length > 2000) blocks.push([l]);
    else cur.push(l);
  }
  writeFileSync(`docs/ELEVENLABS_PASTE_PACK${pack}.txt`, blocks.map((b, i) =>
    `===== PACK ${pack} (still to record) · BLOCK ${i + 1} of ${blocks.length} (${b.length} lines, ${b.reduce((a, x) => a + x.tagged.length, 0)} characters) =====\n\n${b.map((l) => l.tagged).join('\n')}\n`).join('\n'));
  writeFileSync(`docs/ELEVENLABS_PASTE_PACK${pack}.ids.txt`, blocks.map((b, i) => `# block ${i + 1}\n${b.map((l) => l.id).join('\n')}`).join('\n') + '\n');
  console.log(`pack ${pack} still to record: ${todo.length} lines in ${blocks.length} blocks, ${todo.reduce((a, l) => a + l.tagged.length, 0)} characters`);
}
console.log('wrote docs/VOICE_SCRIPT.md');
