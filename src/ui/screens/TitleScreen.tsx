import keyArt from '../../assets/title-key-art.webp';
import { game, useGame } from '../../game/store';

/**
 * Title screen: Tiny Mana key art, shown whole (never cropped), centred on a
 * backdrop that matches its sky and bench edges. A live glow pulses over the
 * baked-in PRESS START button. Final layered art: ASSET_REQUIREMENTS.md §7.
 */
export function TitleScreen() {
  const { save } = useGame();
  return (
    <button className="title-screen" onClick={() => game.pressStart()} aria-label="Press start">
      <span className="title-continue">
        {save ? `Welcome back · ${save.gotchi.name ?? 'your egg'} is waiting` : 'Tap anywhere to begin'}
      </span>
      <div className="title-frame">
        <img src={keyArt} alt="STEPPAH — Your steps. Their happiness. Press Start. Tiny Mana Studios." />
        <span className="title-start-glow" aria-hidden />
      </div>
    </button>
  );
}
