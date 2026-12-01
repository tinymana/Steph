import { useEffect, useState } from 'react';
import { moodForSteps, moodProgress } from '../../domain/mood';
import { game, useGame } from '../../game/store';
import { StephonLCD } from '../stephon/StephonLCD';
import { SevenSeg } from './SevenSeg';

function lcdScale() {
  const w = Math.min(window.innerWidth, 520);
  return Math.max(3, Math.min(5, Math.floor((w - 100) / 64)));
}

function syncLabel(mins: number, offline: boolean) {
  if (offline || mins >= 180) return `SYNC ${Math.floor(mins / 60)}H AGO`;
  if (mins < 1) return 'SYNCED NOW';
  if (mins < 60) return `SYNC ${mins}M AGO`;
  return `SYNC ${Math.floor(mins / 60)}H AGO`;
}

/** The retro device: original rounded-square shell, LCD, segment digits and pill buttons. */
export function Device() {
  const { save, today, remark, tapTick, tierUpTick } = useGame();
  const [scale, setScale] = useState(lcdScale);
  useEffect(() => {
    const on = () => setScale(lcdScale());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  if (!save) return null;
  const steps = save.steps[today] ?? 0;
  const tier = moodForSteps(steps);
  const mp = moodProgress(steps);
  const resting = save.restDays.includes(today);
  const stale = game.isStale();
  const mins = game.syncAgeMinutes();
  const cells = Math.round(mp.dailyFraction * 4);

  return (
    <div className={`device shell-${save.settings.shell}`} style={{ ['--lcd-w' as string]: `${64 * scale}px` }}>
      <span className="device-eyelet" aria-hidden />
      <div className="device-brand">
        <span className="brand-word">STEPHON</span>
        <span className="brand-model">STEP-COMMANDER 2000</span>
      </div>
      <div className="bezel">
        <div className="lcd">
          <div className="lcd-status">
            <span className="lcd-batt" aria-label={`Daily progress ${Math.round(mp.dailyFraction * 100)}%`}>
              {[0, 1, 2, 3].map((i) => <i key={i} className={i < cells ? 'on' : ''} />)}
            </span>
            <span className={`lcd-sync ${stale ? 'blink' : ''}`}>{stale ? '! ' : ''}{syncLabel(mins, save.sim.offline)}</span>
            {resting && <span className="lcd-tag">REST</span>}
            <span className="lcd-tier">{tier.level + 1}/8</span>
          </div>
          <button className="lcd-face" onClick={() => game.poke()} aria-label="Poke Stephon">
            <StephonLCD tier={tier.level} resting={resting} tapTick={tapTick} tierUpTick={tierUpTick} scale={scale} />
          </button>
          <div className="lcd-readout">
            <span className="lcd-foot" aria-hidden>STEPS</span>
            <SevenSeg value={steps} digits={5} height={Math.round(scale * 9)} label={`${steps} steps today`} />
          </div>
          <div className="lcd-mood">{tier.name.toUpperCase()}</div>
          <p className="lcd-remark" key={remark?.key} aria-live="polite">{remark?.text ?? '…'}</p>
        </div>
      </div>
      <div className="device-buttons">
        <button className="pill" onClick={() => game.nextRemark()}><span>A</span><small>TALK</small></button>
        <button className="pill" onClick={() => game.poke()}><span>B</span><small>POKE</small></button>
        <button className={`pill ${resting ? 'pill-on' : ''}`} onClick={() => game.toggleRest()}><span>C</span><small>REST</small></button>
      </div>
      <div className="device-grille" aria-hidden>{Array.from({ length: 6 }, (_, i) => <i key={i} />)}</div>
    </div>
  );
}
