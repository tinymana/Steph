import type { MoodId } from '../domain/mood';

export type ParticleKind = 'zzz' | 'dust' | 'sparkle' | 'heart' | 'note' | 'star' | 'spark' | 'confetti';
export type IdleAnim = 'breathe' | 'sway' | 'bob' | 'hop' | 'doublehop' | 'spinhop' | 'pulse' | 'float';

export interface MoodPresentation {
  /** Sky seen through the habitat window. */
  sky: string;
  /** Room light wash over the scene. */
  wash: string;
  celestial: 'moon' | 'cloud' | 'sun' | 'sunset' | 'rainbow';
  particles: ParticleKind;
  particleCount: number;
  idle: IdleAnim;
  aura: 'none' | 'gold' | 'rainbow';
  badge: string;
  blurb: string;
}

/** One table drives every mood's look and feel (GAME_DESIGN.md §4). */
export const MOOD_PRESENTATION: Record<MoodId, MoodPresentation> = {
  sleepy: {
    sky: 'linear-gradient(#1d2350, #3a3f7a)', wash: 'rgba(20, 24, 70, 0.35)', celestial: 'moon',
    particles: 'zzz', particleCount: 3, idle: 'breathe', aura: 'none', badge: '💤',
    blurb: 'Snoozing. A little walk would wake them up!',
  },
  bored: {
    sky: 'linear-gradient(#8e9bb0, #b9c2cf)', wash: 'rgba(90, 100, 120, 0.18)', celestial: 'cloud',
    particles: 'dust', particleCount: 6, idle: 'sway', aura: 'none', badge: '😐',
    blurb: 'Awake, but a bit bored. Adventure, please?',
  },
  content: {
    sky: 'linear-gradient(#7cc6f2, #c6ecff)', wash: 'rgba(255, 255, 255, 0)', celestial: 'cloud',
    particles: 'sparkle', particleCount: 4, idle: 'bob', aura: 'none', badge: '🙂',
    blurb: 'Feeling cozy and content.',
  },
  happy: {
    sky: 'linear-gradient(#5ab8f5, #aee2ff)', wash: 'rgba(255, 240, 200, 0.08)', celestial: 'sun',
    particles: 'heart', particleCount: 5, idle: 'hop', aura: 'none', badge: '😊',
    blurb: 'Happy! Hopping around the room.',
  },
  excited: {
    sky: 'linear-gradient(#ffb36b, #ffe0a8)', wash: 'rgba(255, 200, 120, 0.1)', celestial: 'sun',
    particles: 'note', particleCount: 6, idle: 'doublehop', aura: 'none', badge: '🤩',
    blurb: 'So excited it can’t sit still!',
  },
  ecstatic: {
    sky: 'linear-gradient(#ff7b54, #ffc46b)', wash: 'rgba(255, 150, 90, 0.12)', celestial: 'sunset',
    particles: 'star', particleCount: 7, idle: 'spinhop', aura: 'none', badge: '🥳',
    blurb: 'Ecstatic! Stars in its eyes.',
  },
  supercharged: {
    sky: 'linear-gradient(#ffcf3f, #fff2a8)', wash: 'rgba(255, 210, 63, 0.16)', celestial: 'sun',
    particles: 'spark', particleCount: 10, idle: 'pulse', aura: 'gold', badge: '⚡',
    blurb: 'SUPERCHARGED! Glowing with golden power.',
  },
  bliss: {
    sky: 'linear-gradient(#ff9ecb, #ffd59e, #b8f5c8, #9ed6ff, #c9b2ff)', wash: 'rgba(255, 255, 255, 0.06)', celestial: 'rainbow',
    particles: 'confetti', particleCount: 14, idle: 'float', aura: 'rainbow', badge: '🌈',
    blurb: 'GOTCHI BLISS. The happiest a Gotchi can be.',
  },
};
