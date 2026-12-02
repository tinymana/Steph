import { useMemo } from 'react';
import type { ParticleKind } from '../moodPresentation';
import { FX_PALETTE, HEART, STAR } from '../sprites/props';
import { PixelSprite } from './PixelSprite';

const CONFETTI = ['#ff6b8a', '#ffd23f', '#7bd389', '#6bb7ff', '#c49bff', '#ff9e5e'];

function Glyph({ kind, i }: { kind: ParticleKind; i: number }) {
  switch (kind) {
    case 'zzz':
      return <span className="p-text p-zzz">{i % 2 ? 'z' : 'Z'}</span>;
    case 'note':
      return <span className="p-text p-note">{i % 2 ? '♪' : '♫'}</span>;
    case 'heart':
      return <PixelSprite grid={HEART} palette={FX_PALETTE} scale={3} />;
    case 'star':
      return <PixelSprite grid={STAR} palette={FX_PALETTE} scale={3} />;
    case 'sparkle':
      return <span className="p-dot" style={{ background: '#fffbe0', width: 4, height: 4 }} />;
    case 'dust':
      return <span className="p-dot" style={{ background: 'rgba(255,255,255,0.55)', width: 3, height: 3 }} />;
    case 'spark':
      return <span className="p-dot" style={{ background: i % 2 ? '#ffd23f' : '#fff6b0', width: 5, height: 5 }} />;
    case 'confetti':
      return <span className="p-dot" style={{ background: CONFETTI[i % CONFETTI.length], width: 6, height: 4 }} />;
  }
}

/** Ambient mood particles drifting up through the habitat. */
export function Particles({ kind, count }: { kind: ParticleKind; count: number }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: kind === 'zzz' ? 55 + i * 8 : 8 + ((i * 37) % 84),
        delay: (i * 0.73) % 4,
        dur: kind === 'zzz' ? 3.2 : 3 + ((i * 1.3) % 2.5),
        drift: ((i % 3) - 1) * 18,
      })),
    [kind, count],
  );
  return (
    <div className={`particles particles-${kind}`} aria-hidden>
      {items.map((p, i) => (
        <span
          key={`${kind}-${i}`}
          className="particle"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.dur}s`,
            ['--drift' as string]: `${p.drift}px`,
          }}
        >
          <Glyph kind={kind} i={i} />
        </span>
      ))}
    </div>
  );
}

/** One-shot burst of hearts when the Gotchi is petted. */
export function PetBurst({ tick }: { tick: number }) {
  if (tick === 0) return null;
  return (
    <div className="pet-burst" key={tick} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="pet-heart" style={{ ['--dx' as string]: `${(i - 2) * 22}px`, animationDelay: `${i * 0.05}s` }}>
          <PixelSprite grid={HEART} palette={FX_PALETTE} scale={3} />
        </span>
      ))}
    </div>
  );
}
