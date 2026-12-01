import { useState } from 'react';
import { coinBalance } from '../../domain/coins';
import { addDays } from '../../domain/dates';
import { hatchProgress } from '../../domain/hatch';
import { MOOD_TIERS, moodForSteps, moodProgress } from '../../domain/mood';
import { speciesById } from '../../domain/species';
import { game, useGame } from '../../game/store';
import { GotchiSprite } from '../components/GotchiSprite';
import { Particles, PetBurst } from '../components/Particles';
import { PixelSprite } from '../components/PixelSprite';
import { fmt } from '../format';
import { MOOD_PRESENTATION } from '../moodPresentation';
import { EGG_PALETTE, eggGrid } from '../sprites/egg';
import { COIN, FX_PALETTE, PLANT, PLANT_PALETTE } from '../sprites/props';

const SIM_ENABLED = import.meta.env.DEV || import.meta.env.VITE_ENABLE_SIMULATED_STEPS === 'true';

export function HomeScreen() {
  const { save, today, petTick, walking } = useGame();
  if (!save) return null;
  const g = save.gotchi;
  const species = speciesById(g.speciesId)!;
  const stepsToday = save.steps[today] ?? 0;
  const isEgg = g.stage === 'egg';
  const mood = moodForSteps(stepsToday);
  const pres = MOOD_PRESENTATION[isEgg ? 'content' : mood.id];
  const coins = coinBalance(save.coinHighWater, save.coinsSpent);

  return (
    <div className="screen home">
      <header className="home-header">
        <div>
          <div className="pixel home-name">{isEgg ? 'Mysterious Egg' : g.name ?? species.name}</div>
          <div className="home-species">{isEgg ? 'Something is wiggling inside…' : `${species.name} · Baby`}</div>
        </div>
        <div className="home-header-right">
          <span className="coin-pill" title="Practice coins from simulated steps — not real Gotchi Coins">
            <PixelSprite grid={COIN} palette={FX_PALETTE} scale={3} />
            <span className="pixel">{fmt(coins)}</span>
            {save.stepSource === 'simulated' && <span className="coin-tag">practice</span>}
          </span>
          <button className="icon-btn" onClick={() => game.toggleMute()} aria-label={save.settings.muted ? 'Unmute' : 'Mute'}>
            {save.settings.muted ? '🔇' : '🔊'}
          </button>
        </div>
      </header>

      <section className={`room room-${isEgg ? 'egg' : mood.id}`} aria-label="Habitat">
        <div className="room-wall" />
        <div className="room-window" style={{ background: pres.sky }}>
          <span className={`celestial celestial-${pres.celestial}`} />
          <span className="window-cross" />
        </div>
        <div className="room-floor" />
        <div className="room-rug" />
        <div className="room-plant">
          <PixelSprite grid={PLANT} palette={PLANT_PALETTE} scale={4} />
        </div>
        <div className="room-wash" style={{ background: pres.wash }} />
        {!isEgg && <Particles kind={pres.particles} count={pres.particleCount} />}

        <div className="room-stage">
          {isEgg ? <EggView /> : (
            <button className={`gotchi-btn idle-${pres.idle} ${walking ? 'is-walking' : ''}`} onClick={() => game.pet()} aria-label={`Pet ${g.name}`}>
              {pres.aura !== 'none' && <span className={`aura aura-${pres.aura}`} aria-hidden />}
              <GotchiSprite speciesId={g.speciesId} hue={species.hue} mood={mood.id} scale={7} />
              <span className="gotchi-shadow" aria-hidden />
              <PetBurst tick={petTick} />
            </button>
          )}
        </div>
        <div className="placeholder-tag">placeholder art</div>
      </section>

      {isEgg ? <EggCard /> : <MoodCard />}
      {SIM_ENABLED && <DevPanel />}
    </div>
  );
}

function EggView() {
  const { save, today } = useGame();
  const p = hatchProgress(save!.steps, save!.gotchi.eggBaseline, today);
  return (
    <button className={`egg-btn wobble-${Math.min(p.crackStage, 3)} ${p.ready ? 'egg-ready' : ''}`} onClick={() => game.hatch()} aria-label={p.ready ? 'Hatch the egg' : 'Egg'}>
      {p.ready && <span className="egg-glow" aria-hidden />}
      <PixelSprite grid={eggGrid(p.crackStage)} palette={EGG_PALETTE} scale={7} />
      <span className="gotchi-shadow" aria-hidden />
    </button>
  );
}

function EggCard() {
  const { save, today } = useGame();
  const p = hatchProgress(save!.steps, save!.gotchi.eggBaseline, today);
  return (
    <section className="card mood-card">
      <div className="mood-row">
        <span className="mood-badge" aria-hidden>🥚</span>
        <div>
          <div className="pixel mood-name">{p.ready ? 'Ready to hatch!' : 'Warming up…'}</div>
          <div className="mood-blurb">{p.ready ? 'Tap the egg to meet your Gotchi.' : 'Every step you take helps it hatch.'}</div>
        </div>
      </div>
      <div className="hatch-bar" role="progressbar" aria-valuemin={0} aria-valuemax={500} aria-valuenow={p.walked}>
        <span style={{ width: `${p.fraction * 100}%` }} />
      </div>
      <div className="hatch-label">
        <span className="pixel">{fmt(p.walked)} / 500</span> steps
        {!p.ready && <> · {fmt(p.remaining)} to go</>}
      </div>
    </section>
  );
}

function MoodCard() {
  const { save, today } = useGame();
  const steps = save!.steps[today] ?? 0;
  const mp = moodProgress(steps);
  const pres = MOOD_PRESENTATION[mp.current.id];
  const yesterday = addDays(today, -1);
  const ySteps = save!.steps[yesterday];
  const showMemory = steps < 1000 && ySteps !== undefined && ySteps >= 1000;

  return (
    <section className="card mood-card">
      <div className="mood-row">
        <span className="mood-badge" aria-hidden>{pres.badge}</span>
        <div className="mood-text">
          <div className="pixel mood-name">{mp.current.name}</div>
          <div className="mood-blurb">{pres.blurb}</div>
        </div>
        <div className="steps-today">
          <div className="pixel steps-num">{fmt(steps)}</div>
          <div className="steps-cap">steps today</div>
        </div>
      </div>

      <div className="tier-track" aria-label={`Mood ${mp.current.level + 1} of 8`}>
        {MOOD_TIERS.map((t) => {
          const fill = t.level < mp.current.level ? 1 : t.level === mp.current.level ? (mp.next ? mp.fraction : 1) : 0;
          return (
            <span key={t.id} className={`tier tier-${t.id}`} title={`${t.name} · ${fmt(t.min)}+`}>
              <span style={{ width: `${fill * 100}%` }} />
            </span>
          );
        })}
      </div>
      <div className="tier-next">
        {mp.next ? (
          <><span className="pixel">{fmt(mp.stepsToNext)}</span> steps to <b>{mp.next.name}</b></>
        ) : (
          <>Maximum happiness reached! Extra steps still count toward your stats.</>
        )}
      </div>

      {showMemory && (
        <div className="memory">
          Yesterday’s memory: {save!.gotchi.name} was <b>{moodForSteps(ySteps).name}</b> {MOOD_PRESENTATION[moodForSteps(ySteps).id].badge}
        </div>
      )}
    </section>
  );
}

function DevPanel() {
  const { walking } = useGame();
  const [open, setOpen] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  return (
    <section className="dev-panel">
      <button className="dev-head" onClick={() => setOpen(!open)} aria-expanded={open}>
        <span className="sim-badge">SIMULATED STEPS</span>
        <span className="dev-title">Test controls</span>
        <span aria-hidden>{open ? '▾' : '▸'}</span>
      </button>
      {open && (
        <>
          <div className="dev-grid">
            <button className={`btn ${walking ? 'btn-walking' : 'btn-primary'}`} onClick={() => game.toggleWalk()}>
              {walking ? '⏸ Stop walking' : '🚶 Go for a walk'}
            </button>
            <button className="btn" onClick={() => game.addSteps(100)}>+100</button>
            <button className="btn" onClick={() => game.addSteps(1000)}>+1,000</button>
            <button className="btn" onClick={() => game.addSteps(5000)}>+5,000</button>
            <button className="btn" onClick={() => game.nextDay()}>🌙 Next day</button>
            <button className="btn" onClick={() => game.seedHistory()}>📅 Seed history</button>
          </div>
          <div className="dev-foot">
            <span>Never counts toward leaderboards or real coins.</span>
            {confirmReset ? (
              <span>
                <button className="link danger" onClick={() => { setConfirmReset(false); void game.resetSave(); }}>Erase save</button>{' '}
                <button className="link" onClick={() => setConfirmReset(false)}>Cancel</button>
              </span>
            ) : (
              <button className="link" onClick={() => setConfirmReset(true)}>Reset…</button>
            )}
          </div>
        </>
      )}
    </section>
  );
}
