import type { MoodId } from '../domain/mood';

/**
 * PLACEHOLDER chiptune sound effects synthesized with WebAudio, so the slice
 * needs no audio files. Final audio replaces these keys (ASSET_REQUIREMENTS §8).
 */
export type SfxKey = `mood_${MoodId}` | 'tap' | 'pet' | 'wobble' | 'crack' | 'hatch' | 'tierUp' | 'bliss' | 'step' | 'coin';

type Note = [freq: number, dur: number, type?: OscillatorType];

const N = { C4: 262, D4: 294, E4: 330, F4: 349, G4: 392, A4: 440, B4: 494, C5: 523, D5: 587, E5: 659, F5: 698, G5: 784, A5: 880, C6: 1047, E6: 1319, G6: 1568 };

const SONGS: Record<SfxKey, Note[]> = {
  mood_sleepy: [[N.E4, 0.25, 'sine'], [N.C4, 0.4, 'sine']],
  mood_bored: [[N.D4, 0.18, 'triangle'], [N.D4, 0.25, 'triangle']],
  mood_content: [[N.E5, 0.08], [N.G5, 0.12]],
  mood_happy: [[N.C5, 0.08], [N.E5, 0.08], [N.G5, 0.14]],
  mood_excited: [[N.C5, 0.06], [N.E5, 0.06], [N.G5, 0.06], [N.C6, 0.12]],
  mood_ecstatic: [[N.G5, 0.07], [N.G5, 0.07], [N.C6, 0.07], [N.E6, 0.2]],
  mood_supercharged: [[N.C5, 0.05], [N.G5, 0.05], [N.C6, 0.05], [N.G5, 0.05], [N.C6, 0.05], [N.G6, 0.22]],
  mood_bliss: [[N.C5, 0.1], [N.E5, 0.1], [N.G5, 0.1], [N.C6, 0.1], [N.E6, 0.1], [N.G6, 0.35]],
  tap: [[N.A5, 0.04]],
  pet: [[N.E5, 0.06], [N.A5, 0.1]],
  wobble: [[N.C4, 0.05, 'triangle'], [N.D4, 0.05, 'triangle']],
  crack: [[N.G4, 0.04, 'sawtooth'], [N.C5, 0.06, 'sawtooth']],
  hatch: [[N.C5, 0.08], [N.E5, 0.08], [N.G5, 0.08], [N.C6, 0.08], [N.G5, 0.08], [N.C6, 0.3]],
  tierUp: [[N.G5, 0.06], [N.C6, 0.12]],
  bliss: [[N.C5, 0.12], [N.G5, 0.12], [N.E5, 0.12], [N.C6, 0.12], [N.A5, 0.12], [N.F5, 0.12], [N.G5, 0.12], [N.C6, 0.12], [N.E6, 0.12], [N.G6, 0.12], [N.C6, 0.5]],
  step: [[N.C6, 0.02, 'triangle']],
  coin: [[N.B4, 0.05], [N.E5, 0.12]],
};

class Sfx {
  private ctx: AudioContext | null = null;
  muted = false;

  /** Must be called from a user gesture (Press Start) on iOS. */
  unlock() {
    if (this.ctx) {
      void this.ctx.resume();
      return;
    }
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
      gain.gain.exponentialRampToValueAtTime(0.08, t + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + dur + 0.02);
      t += dur * 0.9;
    }
  }
}

export const sfx = new Sfx();
