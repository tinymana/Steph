import { dayMonth } from '../../domain/dates';
import { currentRank } from '../../domain/ranks';
import { evaluateTrophies } from '../../domain/trophies';
import { useGame, IS_NATIVE } from '../../game/store';
import { compact, fmt } from '../format';

const MORE = ['Personal records', 'Consistency', 'Competitive victories', 'Personal improvement', 'League championships', 'Annual accomplishments', 'Healthy recovery habits'];

export function HallScreen() {
  const { save, today } = useGame();
  if (!save) return null;
  const trophies = evaluateTrophies(save.steps, today);
  const earned = trophies.filter((t) => t.earnedOn).length;
  const rank = currentRank(save.steps, today);
  return (
    <div className="screen">
      <h1 className="display screen-title">Hall of Chad</h1>
      <p className="screen-sub">{earned} of {trophies.length} lifetime trophies · permanent. Inactivity can’t take them.</p>
      <section className="card rank-card">
        <div className="label">Competitive rank · last 28 days</div>
        <div className="rank-name">{rank.rank ?? 'Unranked'}</div>
        <div className="fine">{rank.rank ? `${fmt(rank.average!)} daily average over ${rank.days} recorded days` : `Needs 7 recorded days (you have ${rank.days}).`}</div>
      </section>
      <ul className="trophies">
        {trophies.map((t) => (
          <li key={t.id} className={`card trophy ${t.earnedOn ? 'earned' : ''}`}>
            <span className="trophy-icon" aria-hidden>{t.earnedOn ? '♛' : '♔'}</span>
            <div className="trophy-body">
              <div className="trophy-name">{t.name}</div>
              <div className="fine">{t.description}</div>
              {!t.earnedOn && <div className="bar"><span style={{ width: `${t.progress * 100}%` }} /></div>}
            </div>
            <span className="trophy-meta">{t.earnedOn ? dayMonth(t.earnedOn) : `${compact(Math.round(t.progress * t.threshold))}/${compact(t.threshold)}`}</span>
          </li>
        ))}
      </ul>
      {!IS_NATIVE && <section className="card soon">
        <div className="label">Coming in Phase 6</div>
        <div className="chips">{MORE.map((m) => <span key={m} className="chip">{m}</span>)}</div>
      </section>}
    </div>
  );
}
