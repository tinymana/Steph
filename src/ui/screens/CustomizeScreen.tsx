import { game, useGame, PHONE_UI, CAN_PREVIEW_ALL } from '../../game/store';
import { COSMETICS, SHELLS, hasTexture, shellStyle } from '../device/shells';
import { START_SCREENS, screenOpen, startScreenFor } from '../../domain/startScreens';
import { START_ART } from '../startArt';
import { SHELL_UNLOCKS, shellUnlocked } from '../../domain/unlocks';

export function CustomizeScreen() {
  const { save } = useGame();
  if (!save) return null;
  return (
    <div className="screen">
      <h1 className="display screen-title">Customize</h1>
      <p className="screen-sub">Make the keychain yours. Some things are free, the rest you earn. Stephon stays the same. Perfect.</p>
      {CAN_PREVIEW_ALL && (
        <label className="preview-all">
          <input type="checkbox" checked={!!save.settings.previewAll} onChange={(e) => game.setPreviewAll(e.target.checked)} />
          <span><b>Preview everything</b> (testing only): unlock every case and start screen so you can try them on.</span>
        </label>
      )}
      <StartScreens />
      <h2 className="card-title section-gap">Device case</h2>
      <div className="shell-grid">
        {SHELLS.map((s) => {
          const open = shellUnlocked(s.id, game.progress());
          const on = save.settings.shell === s.id;
          return (
            <button key={s.id} className={`shell-card ${on ? 'on' : ''} ${open ? '' : 'locked'}`} disabled={!open} onClick={() => game.setShell(s.id)}
              aria-label={`${s.name}${open ? '' : `, locked: ${SHELL_UNLOCKS[s.id]?.how}`}`}>
              <span className={`shell-swatch shell-${s.id} ${hasTexture(s.id) ? 'has-tex' : ''}`} style={shellStyle(s.id, true)}><i />{!open && <em className="shell-lock" aria-hidden>🔒</em>}</span>
              <span className="shell-name">{s.name}{s.seasonal ? <em className="shell-season"> · seasonal</em> : null}</span>
              <span className="fine">{open ? (on ? 'In use' : SHELL_UNLOCKS[s.id]?.how ?? '') : `Locked · ${SHELL_UNLOCKS[s.id]?.how}`}</span>
            </button>
          );
        })}
      </div>
      {!PHONE_UI && <section className="card soon">
        <div className="label">Stephon cosmetics · Phase 6</div>
        <div className="chips">{COSMETICS.map((c) => <span key={c} className="chip">{c}</span>)}</div>
      </section>}
    </div>
  );
}

function StartScreens() {
  const { save } = useGame();
  if (!save) return null;
  const p = game.progress();
  const current = startScreenFor(save.settings.startScreen, p).id;
  return (
    <section className="start-picker">
      <h2 className="card-title">Start screen</h2>
      <div className="start-grid">
        {START_SCREENS.map((s) => {
          const open = screenOpen(s, p);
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
