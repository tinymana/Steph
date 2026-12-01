import { startScreenFor } from '../../domain/startScreens';
import { game, useGame } from '../../game/store';
import { START_ART } from '../startArt';

export function TitleScreen() {
  const { save } = useGame();
  const s = startScreenFor(save?.settings.startScreen, { steps: save?.steps ?? {}, peakTier: save?.peakTier ?? {}, goal: save?.settings.dailyGoal ?? 10_000, flags: save?.flags });
  const b = s.button;
  return (
    <button className="title-screen" style={{ background: s.bg }} onClick={() => game.pressStart()} aria-label="Press start">
      <div className="title-frame">
        <img src={START_ART[s.id]} alt={`STEPHON start screen: ${s.name}. Tap to start.`} />
        <span className="title-start-glow" aria-hidden
          style={{ left: `${b.x * 100}%`, top: `${b.y * 100}%`, width: `${b.w * 100}%`, height: `${b.h * 100}%`, boxShadow: `0 0 28px 10px rgba(${b.glow}, 0.6)` }} />
      </div>
      <span className="title-continue">{save ? `Welcome back, ${save.account.username}. He noticed you were gone.` : 'Tap anywhere'}</span>
    </button>
  );
}
