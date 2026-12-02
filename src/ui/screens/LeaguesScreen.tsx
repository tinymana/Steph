import { currentRank, RANKS } from '../../domain/ranks';
import { game, useGame, PHONE_UI, IS_NATIVE } from '../../game/store';
import { standings } from '../../game/gameCenter';
import { periodStats } from '../../domain/stats';
import { fmt } from '../format';

export function LeaguesScreen() {
  const { save, today } = useGame();
  if (!save) return null;
  const r = currentRank(save.steps, today);
  return (
    <div className="screen">
      <h1 className="display screen-title">{PHONE_UI ? 'Ranks' : 'Leagues'}</h1>
      {PHONE_UI
        ? <p className="screen-sub">Your rank comes from your daily average. Stephon respects exactly one of these.</p>
        : <p className="screen-sub">Private leagues with six-digit codes, opt-in global boards and Stephon’s commentary arrive in Phase 5.</p>}
      <FriendsBoard />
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
      {!PHONE_UI && <section className="card soon">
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

/** Game Center: this week's steps among your Game Center friends (resets Monday). */
function FriendsBoard() {
  const { gc, save } = useGame();
  if (!save) return null;
  const head = <h2 className="card-title">Friends this week</h2>;
  if (!IS_NATIVE) {
    return (
      <section className="card">
        {head}
        <p className="fine">Your Game Center friends’ weekly steps show up here in the iPhone app. Meanwhile: send someone a duel from the Stephon tab.</p>
      </section>
    );
  }
  if (!gc?.ok) {
    return (
      <section className="card">
        {head}
        <p className="fine">Sign in to Game Center to see how your friends’ weeks compare. He’s been dying to roast someone else.</p>
        <button className="btn btn-hot" onClick={() => void game.gcSignIn()}>Sign in to Game Center</button>
      </section>
    );
  }
  const entries = gc.entries ?? [];
  const st = standings(entries);
  const quip = st.friends < 1 ? null
    : st.myRank === 1 ? `You’re #1 of ${st.friends + 1}. Low bar. Still. #1.`
    : `${st.leader.name} is beating you. ${st.leader.name}.`;
  return (
    <section className="card">
      {head}
      {gc.error && <p className="fine">Couldn’t load the board just now. Pull down later; he’ll wait. Impatiently.</p>}
      {!gc.error && st.friends < 1 && <p className="fine">No Game Center friends on the board yet. Add friends in Game Center, or duel them by link from the Stephon tab.</p>}
      {quip && <p className="gc-quip">“{quip}”</p>}
      {st.sorted.length > 0 && (
        <div className="mock-league">
          {st.sorted.map((e, i) => (
            <div key={`${e.name}-${i}`} className={`row ${e.me ? 'me' : ''}`}>
              <span className="pos">{i + 1}</span><span className="who">{e.me ? `${e.name} (you)` : e.name}</span><span className="num">{fmt(e.score)}</span>
            </div>
          ))}
        </div>
      )}
      <div className="seg-row">
        <button className="btn" onClick={() => void game.gcRefresh(true)}>Refresh</button>
        <button className="btn" onClick={() => game.gcOpen()}>Open Game Center</button>
      </div>
    </section>
  );
}
