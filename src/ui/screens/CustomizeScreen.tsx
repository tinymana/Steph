import { game, useGame, IS_NATIVE } from '../../game/store';
import { COSMETICS, SHELLS } from '../device/shells';
import { START_SCREENS, startScreenFor } from '../../domain/startScreens';
import { START_ART } from '../startArt';

export function CustomizeScreen() {
  const { save } = useGame();
  if (!save) return null;
  return (
    <div className="screen">
      <h1 className="display screen-title">Customize</h1>
      <p className="screen-sub">{IS_NATIVE ? 'Make the keychain yours. Stephon stays the same. Perfect.' : 'Prototype: every shell is unlocked for review. Cosmetics never affect competition.'}</p>
      <StartScreens />
      <h2 className="card-title section-gap">Device shell</h2>
      <div className="shell-grid">
        {SHELLS.map((s) => (
          <button key={s.id} className={`shell-card ${save.settings.shell === s.id ? 'on' : ''}`} onClick={() => game.setShell(s.id)}>
            <span className={`shell-swatch shell-${s.id}`}><i /></span>
            <span className="shell-name">{s.name}</span>
            {!IS_NATIVE && <span className="fine">{s.unlock}</span>}
          </button>
        ))}
      </div>
      {!IS_NATIVE && <section className="card soon">
        <div className="label">Stephon cosmetics · Phase 6</div>
        <div className="chips">{COSMETICS.map((c) => <span key={c} className="chip">{c}</span>)}</div>
      </section>}
    </div>
  );
}

function StartScreens() {
  const { save } = useGame();
  if (!save) return null;
  const p = { steps: save.steps, peakTier: save.peakTier };
  const current = startScreenFor(save.settings.startScreen, p).id;
  return (
    <section className="start-picker">
      <h2 className="card-title">Start screen</h2>
      <div className="start-grid">
        {START_SCREENS.map((s) => {
          const open = s.unlocked(p);
          return (
            <button key={s.id} className={`start-card ${current === s.id ? 'on' : ''} ${open ? '' : 'locked'}`} disabled={!open}
              onClick={() => game.setStartScreen(s.id)} aria-label={`${s.name}${open ? '' : `, locked: ${s.how}`}`}>
              <img src={START_ART[s.id]} alt="" loading="lazy" />
              <b>{s.name}</b>
              <span className="fine">{open ? (current === s.id ? 'In use' : 'Tap to use') : `Locked · ${s.how}`}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
