import { game, useGame } from '../../game/store';
import { COSMETICS, SHELLS } from '../device/shells';

export function CustomizeScreen() {
  const { save } = useGame();
  if (!save) return null;
  return (
    <div className="screen">
      <h1 className="display screen-title">Customize</h1>
      <p className="screen-sub">Prototype: every shell is unlocked for review. Cosmetics never affect competition.</p>
      <div className="shell-grid">
        {SHELLS.map((s) => (
          <button key={s.id} className={`shell-card ${save.settings.shell === s.id ? 'on' : ''}`} onClick={() => game.setShell(s.id)}>
            <span className={`shell-swatch shell-${s.id}`}><i /></span>
            <span className="shell-name">{s.name}</span>
            <span className="fine">{s.unlock}</span>
          </button>
        ))}
      </div>
      <section className="card soon">
        <div className="label">Stephon cosmetics · Phase 6</div>
        <div className="chips">{COSMETICS.map((c) => <span key={c} className="chip">{c}</span>)}</div>
      </section>
    </div>
  );
}
