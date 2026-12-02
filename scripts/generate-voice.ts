/**
 * Generate every Stephon voice line with ElevenLabs, straight into the app.
 *
 *   ELEVENLABS_API_KEY=xxx ELEVENLABS_VOICE_ID=yyy npx vite-node scripts/generate-voice.ts
 *
 * Options (env):
 *   ELEVEN_MODEL   eleven_v4 (default) | eleven_v3 | eleven_multilingual_v2 | eleven_flash_v2_5
 *   ONLY           only ids starting with this, e.g. ONLY=any.shush   (great for a test run)
 *   PACK           1, 2, 3 or 4: only that voice pack (PACK=4 = the newest lines)
 *   LIMIT          stop after N new files, e.g. LIMIT=3
 *   FORCE=1        re-record files that already exist (costs credits again)
 *   DRY=1          print what would be generated and the character cost, call nothing
 *   MANIFEST_ONLY=1  just rebuild public/voice/manifest.json from the mp3s on disk (for hand-made files)
 *
 * Files land in public/voice/<id>.mp3 and public/voice/manifest.json is rewritten from
 * what's on disk, so the app only ever plays files that exist. Existing files are
 * skipped, so re-running after a hiccup never double-spends credits.
 * Your API key is read from the environment only; it is never written anywhere.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { VOICE_LINES } from './voice-lines';

const KEY = process.env.ELEVENLABS_API_KEY ?? '';
const VOICE = process.env.ELEVENLABS_VOICE_ID ?? '';
const MODEL = process.env.ELEVEN_MODEL ?? 'eleven_v4';
const ONLY = process.env.ONLY ?? '';
const PACK = process.env.PACK ? Number(process.env.PACK) : 0;
const LIMIT = Number(process.env.LIMIT ?? Infinity);
const FORCE = process.env.FORCE === '1';
const DRY = process.env.DRY === '1';
const OUT = 'public/voice';
const tags = /eleven_v[34]/.test(MODEL); // v3/v4 read [audio tags]; older models would say them out loud

mkdirSync(OUT, { recursive: true });
const MANIFEST_ONLY = process.env.MANIFEST_ONLY === '1';
const todo = MANIFEST_ONLY ? [] : VOICE_LINES.filter((l) => l.id.startsWith(ONLY) && (!PACK || l.pack === PACK) && (FORCE || !existsSync(`${OUT}/${l.id}.mp3`))).slice(0, LIMIT);
const cost = todo.reduce((a, l) => a + (tags ? l.tagged : l.text).length, 0);
console.log(`${todo.length} lines to generate with ${MODEL}, ~${cost} characters (≈ credits on most plans).`);

if (DRY) {
  todo.forEach((l) => console.log(`${l.id}\t${tags ? l.tagged : l.text}`));
  process.exit(0);
}
if (todo.length && (!KEY || !VOICE)) {
  console.error('Set ELEVENLABS_API_KEY and ELEVENLABS_VOICE_ID (see docs/VOICE_SCRIPT.md).');
  process.exit(1);
}

let done = 0;
for (const l of todo) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': KEY, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({
      text: tags ? l.tagged : l.text,
      model_id: MODEL,
      voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.45, use_speaker_boost: true },
    }),
  });
  if (!res.ok) {
    console.error(`✗ ${l.id}: ${res.status} ${await res.text()}`);
    if (res.status === 401 || res.status === 402 || res.status === 429) break; // bad key, out of credits, rate limited
    continue;
  }
  writeFileSync(`${OUT}/${l.id}.mp3`, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${++done}/${todo.length} ${l.id}`);
}

// Notification sounds must be WAV/CAF on iOS: convert notify.* if ffmpeg is installed.
for (const f of readdirSync(OUT).filter((f) => f.startsWith('notify.') && f.endsWith('.mp3'))) {
  const wav = `${OUT}/${f.replace(/\.mp3$/, '.wav')}`;
  if (existsSync(wav)) continue;
  try {
    execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', `${OUT}/${f}`, '-ac', '1', '-ar', '44100', '-c:a', 'pcm_s16le', wav]);
  } catch {
    console.log(`(Couldn't convert ${f} to WAV: install ffmpeg with "brew install ffmpeg", or send me the mp3.)`);
    break;
  }
}

const lines = readdirSync(OUT).filter((f) => f.endsWith('.mp3')).map((f) => f.slice(0, -4)).sort();
writeFileSync(`${OUT}/manifest.json`, JSON.stringify({ lines }, null, 2) + '\n');
console.log(`manifest: ${lines.length} recorded lines. Rebuild (npm run build && npx cap sync ios) to put them on the phone.`);
