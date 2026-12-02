import { useEffect, useState } from 'react';
import { MOOD_TIERS, moodProgress } from '../../domain/mood';
import { game, IS_NATIVE, useGame } from '../../game/store';
import { Device } from '../device/Device';
import { fmt } from '../format';
import { dareLabel } from '../../domain/dare';
import { roastImage, shareImage } from '../share';
import { texUrl } from '../device/shells';
import { shellUnlocked } from '../../domain/unlocks';
import { moodForSteps } from '../../domain/mood';


export function DeviceScreen() {
  const { save, today, remark } = useGame();
  // Keep him talking: a fresh remark every ~14 s if nothing else happened.
  useEffect(() => {
    const h = setTimeout(() => game.nextRemark(true), 14_000);
    return () => clearTimeout(h);
  }, [remark?.key]);
  if (!save) return null;
  const steps = save.steps[today] ?? 0;
  const mp = moodProgress(steps);
  const goal = save.settings.dailyGoal;
  const simulated = save.stepSource === 'simulated';
  const needsHealth = save.stepSource === 'healthkit' && !save.health?.asked;
  const askNag = save.settings.nag === undefined && !needsHealth && (IS_NATIVE || simulated);
  const noHealthData = save.stepSource === 'healthkit' && save.health?.imported && Object.keys(save.steps).length === 0;
  // iOS never says if Health access was refused, so zero steps by late morning gets a gentle check.
  const zeroByNoon = !noHealthData && game.healthLooksOff();

  return (
    <div className="screen device-screen">
      {needsHealth && (
        <section className="card health-card">
          <h2 className="card-title">Connect Apple Health</h2>
          <p className="fine">Stephon reads your daily step count from Apple Health. Only steps. Nothing else, ever.</p>
          <button className="btn btn-hot" onClick={() => void game.connectHealth()}>Connect Apple Health</button>
        </section>
      )}
      {(noHealthData || zeroByNoon) && (
        <section className="card health-card">
          <h2 className="card-title">{noHealthData ? 'No steps found' : 'Zero steps so far?'}</h2>
          {zeroByNoon && <p className="fine">Either you haven’t moved at all (bold), or STEPHON can’t read your steps.</p>}
          <p className="fine">If you said no to steps, turn them on in Settings → Health → Data Access & Devices → STEPHON. Then come back.</p>
          <button className="btn" onClick={() => void game.syncSteps()}>Check again</button>
        </section>
      )}
      <Device />
      <ShareRoast />
      <DareCard />

      {askNag && (
        <section className="card health-card">
          <h2 className="card-title">Let Stephon nag you?</h2>
          <p className="fine">He’ll remind you when you’re behind: up to 2 a day, or 6 on Relentless. Never at night, never on rest days, and “Shut up, Stephon” works every time.</p>
          <div className="seg-row">
            <button className="btn btn-hot" onClick={() => void game.enableReminders(true)}>Yes, nag me</button>
            <button className="btn" onClick={() => void game.enableReminders(false)}>No thanks</button>
          </div>
        </section>
      )}

      <section className="card progress-card">
        <div className="tier-track" aria-label={`Tier ${mp.current.level + 1} of 8`}>
          {MOOD_TIERS.map((t) => {
            const fill = t.level < mp.current.level ? 1 : t.level === mp.current.level ? (mp.next ? mp.fraction : 1) : 0;
            return (
              <span key={t.id} className={`tier ${t.level === mp.current.level ? 'tier-now' : ''}`} title={`${t.name} · ${fmt(t.min)}+`}>
                <span style={{ width: `${fill * 100}%` }} />
              </span>
            );
          })}
        </div>
        <div className="progress-row">
          <div>
            <div className="label">Next mood</div>
            <div className="value">{mp.next ? <><b className="num">{fmt(mp.stepsToNext)}</b> to {mp.next.name}</> : <>Maxed. Extra steps still count.</>}</div>
          </div>
          <div className="right">
            <div className="label">Daily goal</div>
            <div className="value"><b className="num">{fmt(Math.min(steps, goal))}</b> / {fmt(goal)}</div>
          </div>
        </div>
        <div className="goal-bar"><span style={{ width: `${Math.min(1, steps / goal) * 100}%` }} /></div>
      </section>

      {simulated && <SimPanel />}
      {simulated && <WalkFab />}
    </div>
  );
}

/** Turn his current line into an image and open the share sheet. */
function ShareRoast() {
  const { save, today, remark } = useGame();
  const [busy, setBusy] = useState(false);
  if (!save || !remark?.text) return null;
  const go = async () => {
    setBusy(true);
    try {
      const steps = save.steps[today] ?? 0;
      const shell = shellUnlocked(save.settings.shell, game.progress()) ? save.settings.shell : 'original_yellow';
      const img = await roastImage({ text: remark.text, tier: moodForSteps(steps).level, art: (save.settings.faceStyle ?? 'art') === 'art', steps, tex: texUrl(shell), shell });
      const how = await shareImage(img, `stephon-roast-${today}.png`, `Stephon on my ${fmt(steps)} steps today. stephon.fit`);
      if (how === 'shared') game.shared();
    } finally { setBusy(false); }
  };
  return (
    <button className="btn share-roast" onClick={() => void go()} disabled={busy}>
      {busy ? 'Making it…' : '↗ Share this roast'}
    </button>
  );
}

/** Today's dare: target, deadline, progress and how it went. */
function DareCard() {
  const { save, today } = useGame();
  const d = save?.dare;
  if (!save || !d || d.day !== today) return null;
  const steps = save.steps[today] ?? 0;
  const left = Math.max(0, d.target - steps);
  return (
    <section className={`card dare-card dare-${d.status}`}>
      <div className="dare-head"><span className="label">Daily dare</span>{save.dareStats ? <span className="fine">{save.dareStats.won} won · {save.dareStats.lost} lost</span> : null}</div>
      <div className="dare-goal">{dareLabel(d)}</div>
      <div className="goal-bar"><span style={{ width: `${Math.min(1, steps / d.target) * 100}%` }} /></div>
      <p className="fine">{d.status === 'won' ? 'Done. He’s pretending not to be impressed.' : d.status === 'lost' ? 'Missed. New dare tomorrow morning.' : `${fmt(left)} to go.`}</p>
    </section>
  );
}

/** Floating walk toggle so you can watch the face transform without scrolling. */
function WalkFab() {
  const { walking } = useGame();
  return (
    <button className={`walk-fab ${walking ? 'on' : ''}`} onClick={() => game.toggleWalk()} aria-label={walking ? 'Stop simulated walk' : 'Start simulated walk'}>
      <span>{walking ? '■' : '▶'}</span>
      <small>{walking ? 'STOP' : 'WALK'}</small>
    </button>
  );
}

function SimPanel() {
  const { walking, save } = useGame();
  const [open, setOpen] = useState(true);
  if (!save) return null;
  return (
    <section className="sim-panel">
      <button className="sim-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="sim-badge">SIMULATED STEPS</span>
        <span className="sim-title">Test controls</span>
        <span aria-hidden>{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <>
          <div className="sim-grid">
            <button className={`btn wide ${walking ? 'btn-live' : 'btn-hot'}`} onClick={() => game.toggleWalk()}>
              {walking ? '■ Stop walking' : '▶ Go for a walk'}
            </button>
            <button className="btn" onClick={() => game.addSteps(500)}>+500</button>
            <button className="btn" onClick={() => game.addSteps(2500)}>+2,500</button>
            <button className="btn" onClick={() => game.addSteps(5000)}>+5,000</button>
            <button className="btn half" onClick={() => game.nextDay()}>Next day</button>
            <button className="btn half" onClick={() => game.seedHistory()}>Seed a year</button>
            <button className={`btn wide ${save.sim.offline ? 'btn-live' : ''}`} onClick={() => game.toggleOffline()}>
              {save.sim.offline ? 'Phone back online' : 'Phone stops syncing (stale data)'}
            </button>
          </div>
          <p className="fine">Simulated steps never reach leaderboards or messages.</p>
        </>
      )}
    </section>
  );
}
