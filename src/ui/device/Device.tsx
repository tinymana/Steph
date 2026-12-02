import { useEffect, useState } from 'react';
import { moodForSteps, moodProgress } from '../../domain/mood';
import { game, useGame } from '../../game/store';
import { StephonLCD } from '../stephon/StephonLCD';
import { SevenSeg } from './SevenSeg';
import { shellUnlocked } from '../../domain/unlocks';
import { hasTexture, isBusy, shellStyle } from './shells';

function syncLabel(mins: number, offline: boolean) {
  if (offline || mins >= 180) return `SYNC ${Math.floor(mins / 60)}H AGO`;
  if (mins < 1) return 'SYNCED NOW';
  if (mins < 60) return `SYNC ${mins}M AGO`;
  return `SYNC ${Math.floor(mins / 60)}H AGO`;
}

/** The retro device: original rounded-square shell, LCD, segment digits and pill buttons. */
export function Device() {
  const { save, today, remark, tapTick, tierUpTick, talking, cue } = useGame();
  // Every time he talks (or you poke him) he leans right into the glass.
  const [inFace, setInFace] = useState(false);
  useEffect(() => {
    if (!remark?.key && !tapTick) return;
    setInFace(true);
    const h = setTimeout(() => setInFace(false), 1600);
    return () => clearTimeout(h);
  }, [remark?.key, tapTick]);
  if (!save) return null;
  const steps = save.steps[today] ?? 0;
  const tier = moodForSteps(steps);
  const mp = moodProgress(steps);
  const resting = save.restDays.includes(today);
  const stale = game.isStale();
  const mins = game.syncAgeMinutes();
  const cells = Math.round(mp.dailyFraction * 4);
  const shushLevel = game.shushLevel();
  const art = (save.settings.faceStyle ?? 'art') === 'art';
  const shellId = shellUnlocked(save.settings.shell, game.progress()) ? save.settings.shell : 'original_yellow';

  return (
    <div className={`device shell-${shellId} ${hasTexture(shellId) ? 'has-tex' : ''} ${isBusy(shellId) ? 'busy' : ''}`} style={shellStyle(shellId)}>
      <span className="device-eyelet" aria-hidden />
      <div className="device-brand">
        <span className="brand-word">STEPHON</span>
        <span className="brand-model">STEP-COMMANDER 2000</span>
      </div>
      <div className="bezel">
        {/* Stephon owns the whole screen; the readouts sit on top of him. */}
        <div className="lcd lcd-full">
          <button className={`lcd-face ${inFace ? 'in-face' : ''}`} onClick={() => game.poke()} aria-label="Poke Stephon">
            <StephonLCD tier={tier.level} resting={resting} tapTick={tapTick} tierUpTick={tierUpTick} fill
              art={art} stale={stale} shushLevel={shushLevel} cue={cue} talking={talking} onScene={(k) => game.sceneLine(k)} />
          </button>
          <div className="hud hud-tl">
            <span className="lcd-batt" aria-label={`Daily progress ${Math.round(mp.dailyFraction * 100)}%`}>
              {[0, 1, 2, 3].map((i) => <i key={i} className={i < cells ? 'on' : ''} />)}
            </span>
            <SevenSeg value={steps} digits={5} height={22} label={`${steps} steps today`} />
            <span className="lcd-foot" aria-hidden>STEPS</span>
          </div>
          <div className="hud hud-tr">
            <span className="lcd-tier">{tier.level + 1}/8</span>
            {resting && <span className="lcd-tag">REST</span>}
            {shushLevel > 0 && <span className="lcd-tag">SHHH {game.shushMinutesLeft()}M</span>}
            {talking && !shushLevel && <span className="lcd-talk" aria-hidden><i /><i /><i /></span>}
            <span className={`lcd-sync ${stale ? 'blink' : ''}`}>{stale ? '! ' : ''}{syncLabel(mins, save.sim.offline)}</span>
          </div>
          <div className="hud hud-bottom">
            <div className="lcd-mood">{shushLevel ? ['', 'OFFENDED', 'COMPLAINT FILED', 'STORMED OFF', 'DEVASTATED'][shushLevel] : tier.name.toUpperCase()}</div>
            <p className={`lcd-remark ${(remark?.text.length ?? 0) > 64 ? 'long' : ''}`} key={remark?.key} aria-live="polite">{remark?.text ?? '…'}</p>
          </div>
        </div>
      </div>
      <div className="device-buttons">
        <button className="pill" onClick={() => game.nextRemark()}><span>A</span><small>TALK</small></button>
        <button className="pill" onClick={() => game.poke()}><span>B</span><small>POKE</small></button>
        <button className={`pill pill-shush ${shushLevel ? 'pill-on' : ''}`} onClick={() => game.shush()} aria-label={shushLevel ? 'Let Stephon talk again' : 'Shush Stephon'}>
          <span>C</span><small>SHHH!</small>
        </button>
        <button className={`pill ${resting ? 'pill-on' : ''}`} onClick={() => game.toggleRest()}><span>D</span><small>REST</small></button>
      </div>
      <div className="device-grille" aria-hidden>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}
