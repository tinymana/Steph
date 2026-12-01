import { currentRank, RANKS } from '../../domain/ranks';
import { useGame, IS_NATIVE } from '../../game/store';
import { periodStats } from '../../domain/stats';
import { fmt } from '../format';

export function LeaguesScreen() {
  const { save, today } = useGame();
  if (!save) return null;
  const r = currentRank(save.steps, today);
  return (
    <div className="screen">
      <h1 className="display screen-title">{IS_NATIVE ? 'Ranks' : 'Leagues'}</h1>
      {IS_NATIVE
        ? <p className="screen-sub">Your rank comes from your daily average. Stephon respects exactly one of these.</p>
        : <p className="screen-sub">Private leagues with six-digit codes, opt-in global boards and Stephon’s commentary arrive in Phase 5.</p>}
      <section className="card">
        <h2 className="card-title">Competitive ranks</h2>
        <ul className="ranks">
          {RANKS.slice().reverse().map((x) => (
            <li key={x.name} className={r.rank === x.name ? 'me' : ''}>
              <span>{x.name}</span>
              <span className="num">{fmt(x.min)}+</span>
            </li>
          ))}
        </ul>
        <p className="fine">Daily average over the last 28 completed days. {r.rank ? `You: ${r.rank}.` : 'You need 7 recorded days to rank.'}</p>
      </section>
      {!IS_NATIVE && <section className="card soon">
        <div className="label">League preview · this week</div>
        <div className="mock-league">
          {[['dave', 61200], [save.account.username, periodStats(save.steps, 'week', today, today).total], ['marisol', 48800], ['tbone', 22100]]
            .sort((a, b) => (b[1] as number) - (a[1] as number))
            .map(([u, v], i) => (
              <div key={u as string} className={`row ${u === save.account.username ? 'me' : ''}`}>
                <span className="pos">{i + 1}</span><span className="who">{u as string}</span><span className="num">{fmt(v as number)}</span>
              </div>
            ))}
        </div>
        <p className="fine">Sample rivals for illustration. “Dave just passed you. Dave.”</p>
      </section>}
    </div>
  );
}
