/**
 * Optional recorded voice lines (e.g. from ElevenLabs). Put files at
 * public/voice/<line-id>.mp3 and list the ids in public/voice/manifest.json:
 *   { "lines": ["smug.idle.std.01", ...] }
 * A line plays only if its id is listed, so missing files never 404 at runtime.
 * Script to record: docs/VOICE_SCRIPT.csv.
 */
let available: Set<string> | null = null;
let current: HTMLAudioElement | null = null;

export async function loadVoiceManifest() {
  if (import.meta.env.VITE_VOICE === 'false') {
    available = new Set();
    return;
  }
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}voice/manifest.json`, { cache: 'no-cache' });
    if (!res.ok) throw new Error();
    const json = (await res.json()) as { lines?: string[] };
    available = new Set(json.lines ?? []);
  } catch {
    available = new Set();
  }
}

export function playVoice(lineId: string, muted: boolean): boolean {
  if (muted || !available?.has(lineId)) return false;
  try {
    current?.pause();
    current = new Audio(`${import.meta.env.BASE_URL}voice/${lineId}.mp3`);
    void current.play().catch(() => undefined);
    return true;
  } catch {
    return false;
  }
}
