import { useEffect, useState } from 'react';
import { speciesById } from '../../domain/species';
import { game, useGame } from '../../game/store';
import { fmt } from '../format';
import { MOOD_PRESENTATION } from '../moodPresentation';
import { GotchiSprite } from '../components/GotchiSprite';
import { Particles } from '../components/Particles';

export function Toast() {
  const { toast } = useGame();
  if (!toast) return null;
  return <div className="toast pixel" key={toast.id} role="status">{toast.text}</div>;
}

export function WelcomeModal() {
  const { welcome, save, celebration, naming } = useGame();
  if (!welcome || !save || celebration || naming) return null;
  const name = save.gotchi.stage === 'egg' ? 'Your egg' : save.gotchi.name ?? 'Your Gotchi';
  let headline: string;
  let body: string;
  if (welcome.steps === null) {
    headline = 'Welcome back!';
    body = `${name} missed you. Yesterday has no step data — that’s okay. Let’s get moving today!`;
  } else if (welcome.steps < 1000) {
    headline = 'Good morning!';
    body = `Rest days matter. ${name} napped with you yesterday (${fmt(welcome.steps)} steps) and feels refreshed.`;
  } else {
    headline = 'Good morning!';
    body = `Yesterday you walked ${fmt(welcome.steps)} steps and ${name} was ${welcome.mood!.name} ${MOOD_PRESENTATION[welcome.mood!.id].badge}`;
  }
  return (
    <div className="overlay" onClick={() => game.dismissWelcome()}>
      <div className="card modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label={headline}>
        {save.gotchi.stage !== 'egg' && (
          <div className="modal-art idle-breathe">
            <GotchiSprite speciesId={save.gotchi.speciesId} hue={speciesById(save.gotchi.speciesId)!.hue} mood="sleepy" scale={5} />
          </div>
        )}
        <h2 className="pixel">{headline}</h2>
        <p>{body}</p>
        <p className="fine">A new day has begun — {name === 'Your egg' ? 'the egg' : name} is sleepy until you start walking.</p>
        <button className="btn btn-primary" onClick={() => game.dismissWelcome()}>Let’s go</button>
      </div>
    </div>
  );
}

export function NamingModal() {
  const { naming, save } = useGame();
  const [name, setName] = useState('');
  if (!naming || !save) return null;
  const species = speciesById(save.gotchi.speciesId)!;
  return (
    <div className="overlay">
      <form className="card modal" onSubmit={(e) => { e.preventDefault(); game.nameGotchi(name); }} role="dialog" aria-label="Name your Gotchi">
        <div className="modal-art idle-hop">
          <GotchiSprite speciesId={species.id} hue={species.hue} mood="happy" scale={6} />
        </div>
        <h2 className="pixel">It’s a {species.name}!</h2>
        <p>{species.flavor} What will you call it?</p>
        <input className="name-input pixel" value={name} maxLength={12} autoFocus placeholder={species.name}
          onChange={(e) => setName(e.target.value)} aria-label="Gotchi name" />
        <button className="btn btn-primary" disabled={!name.trim()}>That’s the one!</button>
      </form>
    </div>
  );
}

export function Celebration() {
  const { celebration, save } = useGame();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!celebration) return;
    setVisible(true);
    if (celebration === 'bliss') {
      const t = setTimeout(() => game.endCelebration(), 3800);
      return () => clearTimeout(t);
    }
  }, [celebration]);
  if (!celebration || !save || !visible) return null;
  const species = speciesById(save.gotchi.speciesId)!;

  if (celebration === 'hatch') {
    return (
      <div className="overlay celebrate hatch-flash" aria-live="assertive">
        <div className="hatch-burst" />
        <div className="celebrate-art pop-in">
          <GotchiSprite speciesId={species.id} hue={species.hue} mood="excited" scale={9} />
        </div>
        <div className="pixel celebrate-title">It hatched!</div>
      </div>
    );
  }
  return (
    <div className="overlay celebrate bliss-bg" onClick={() => game.endCelebration()} aria-live="assertive">
      <Particles kind="confetti" count={28} />
      <div className="bliss-rays" />
      <div className="celebrate-art idle-float">
        <span className="aura aura-rainbow" />
        <GotchiSprite speciesId={species.id} hue={species.hue} mood="bliss" scale={9} />
      </div>
      <div className="pixel celebrate-title rainbow-text">GOTCHI BLISS!</div>
      <div className="celebrate-sub">20,000 steps today. Legendary.</div>
    </div>
  );
}
