/**
 * PLACEHOLDER chiptune effects synthesized with WebAudio (no audio files).
 * Final sounds: ASSET_REQUIREMENTS.md §7.
 */
export type SfxKey = `tier_${0 | 1 | 2 | 3 | 4 | 5 | 6 | 7}` | 'button' | 'poke' | 'tierUp' | 'ascended' | 'step' | 'rest' | 'error' | 'shush' | 'huff';

type Note = [freq: number, dur: number, type?: OscillatorType];
const n = (s: number) => 440 * 2 ** (s / 12); // semitones from A4

const SONGS: Record<SfxKey, Note[]> = {
  tier_0: [[n(-14), 0.18, 'sawtooth'], [n(-17), 0.35, 'sawtooth']], // "ugh"
  tier_1: [[n(-10), 0.08, 'square'], [n(-10), 0.08, 'square'], [n(-13), 0.25, 'square']],
  tier_2: [[n(-5), 0.15, 'triangle'], [n(-5), 0.3, 'triangle']], // flat "meh"
  tier_3: [[n(0), 0.1], [n(3), 0.22]], // questioning
  tier_4: [[n(3), 0.08], [n(7), 0.08], [n(5), 0.18]], // chuckle
  tier_5: [[n(3), 0.07], [n(7), 0.07], [n(10), 0.07], [n(15), 0.22]],
  tier_6: [[n(7), 0.06], [n(12), 0.06], [n(19), 0.3]], // "cha-ching"
  tier_7: [[n(0), 0.1], [n(4), 0.1], [n(7), 0.1], [n(12), 0.1], [n(16), 0.1], [n(19), 0.45]],
  button: [[n(14), 0.03, 'square']],
  poke: [[n(10), 0.04], [n(5), 0.08]],
  tierUp: [[n(7), 0.06], [n(12), 0.12]],
  ascended: [[n(0), 0.12], [n(7), 0.12], [n(4), 0.12], [n(12), 0.12], [n(9), 0.12], [n(5), 0.12], [n(7), 0.12], [n(12), 0.12], [n(16), 0.12], [n(19), 0.12], [n(24), 0.5]],
  step: [[n(24), 0.02, 'triangle']],
  rest: [[n(-2), 0.2, 'sine'], [n(-7), 0.4, 'sine']],
  error: [[n(-20), 0.15, 'sawtooth']],
  shush: [[n(-12), 0.05, 'triangle'], [n(-24), 0.25, 'sawtooth']],
  huff: [[n(3), 0.06, 'square'], [n(-4), 0.06, 'square'], [n(-11), 0.18, 'square']],
};

class Sfx {
  private ctx: AudioContext | null = null;
  muted = false;

  unlock() {
    if (this.ctx) return void this.ctx.resume();
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctor) this.ctx = new Ctor();
  }

  play(key: SfxKey) {
    if (this.muted || !this.ctx) return;
    const ctx = this.ctx;
    let t = ctx.currentTime + 0.01;
    for (const [freq, dur, type = 'square'] of SONGS[key]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.07, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
      t += dur * 0.9;
    }
  }
}

export const sfx = new Sfx();
