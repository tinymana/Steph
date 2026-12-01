import { useGame, PHONE_UI } from '../../game/store';

function when(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' });
}

export function TextsScreen() {
  const { save } = useGame();
  if (!save) return null;
  return (
    <div className="screen">
      <h1 className="display screen-title">Texts</h1>
      {PHONE_UI
        ? <p className="screen-sub">Everything Stephon has sent you: nags, milestones, records. Reply privileges not granted.</p>
        : <p className="screen-sub">Stephon will reach you by push notification, chat with you here, and email your performance reviews. Arrives in Phase 4.</p>}
      <section className="card chat">
        <div className="chat-head"><span className="avatar" aria-hidden>S</span><div><b>Stephon</b><div className="fine">{PHONE_UI ? 'Your personal hype man. Allegedly.' : 'Preview: what he’d have sent you'}</div></div></div>
        <div className="chat-body">
          {save.inbox.length === 0 && <p className="fine center">Nothing yet. Hit 10,000 steps, or fall behind, and he’ll have something to say.</p>}
          {save.inbox.slice(0, 20).map((m) => (
            <div key={m.id} className="bubble">
              <p>{m.body}</p>
              <span className="fine">{when(m.at)}</span>
            </div>
          ))}
        </div>
        {!PHONE_UI && <div className="chat-input" aria-disabled>
          <input disabled placeholder="Reply to Stephon (Pro, Phase 4)" />
          <button disabled className="btn">Send</button>
        </div>}
      </section>
      {!PHONE_UI && <section className="card">
        <h2 className="card-title">Channels</h2>
        <ul className="channels">
          <li><b>Push</b><span>Milestones, records, low-activity nudges. Never on stale data or rest days.</span></li>
          <li><b>In-app chat</b><span>Ask about your stats. He only uses real numbers.</span></li>
          <li><b>Email</b><span>Weekly, monthly and annual performance reviews, plus Stephon Wrapped.</span></li>
        </ul>
      </section>}
    </div>
  );
}
