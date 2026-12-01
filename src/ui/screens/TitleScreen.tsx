import keyArt from '../../assets/title-key-art.webp';
import { game, useGame } from '../../game/store';

export function TitleScreen() {
  const { save } = useGame();
  return (
    <button className="title-screen" onClick={() => game.pressStart()} aria-label="Press start">
      <div className="title-frame">
        <img src={keyArt} alt="STEPHON — 10,000 steps? Cute. Press Start. Tiny Mana Studios." />
        <span className="title-start-glow" aria-hidden />
      </div>
      <span className="title-continue">{save ? `Welcome back, ${save.account.username}. He noticed you were gone.` : 'Tap anywhere'}</span>
    </button>
  );
}
