import { useState } from 'react';
import { isCloudEnabled } from '../../data/supabaseClient';
import { game, useGame, PHONE_UI } from '../../game/store';
import { BirthdayPicker } from '../components/BirthdayPicker';
import { StephonLCD } from '../stephon/StephonLCD';

/** Phone v1 is guest-only (A-27): no accounts, so nothing to delete and nothing leaves the phone. */
const ACCOUNTS = isCloudEnabled && !PHONE_UI;

export function AuthScreen() {
  const { busy, authError } = useGame();
  const [mode, setMode] = useState<'guest' | 'signup' | 'signin'>(ACCOUNTS ? 'signup' : 'guest');
  const [birthday, setBirthday] = useState<string | undefined>();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adult, setAdult] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'guest') game.createGuest(username, birthday);
    else if (mode === 'signup') void game.signUp(email, password, username);
    else void game.signIn(email, password);
  };

  return (
    <div className="auth-screen">
      <div className="auth-lcd"><StephonLCD tier={0} scale={3} art /></div>
      <h1 className="display">Oh. It’s you.</h1>
      <p className="auth-sub">Stephon has agreed to supervise your walking. Reluctantly.</p>
      {ACCOUNTS && (
        <div className="segmented" role="tablist">
          {(['signup', 'signin', 'guest'] as const).map((m) => (
            <button key={m} role="tab" aria-selected={mode === m} className={mode === m ? 'on' : ''} onClick={() => setMode(m)}>
              {m === 'signup' ? 'Create account' : m === 'signin' ? 'Sign in' : 'Guest'}
            </button>
          ))}
        </div>
      )}
      <form className="card auth-form" onSubmit={submit}>
        {mode !== 'signin' && (
          <label>
            <span>What should he call you?</span>
            <input value={username} onChange={(e) => setUsername(e.target.value.replace(/[^A-Za-z0-9_]/g, '').slice(0, 20))}
              placeholder="civilian" autoComplete="nickname" required={mode === 'signup'} minLength={mode === 'signup' ? 3 : undefined} />
          </label>
        )}
        {mode !== 'guest' && (
          <>
            <label><span>Email</span><input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" /></label>
            <label><span>Password</span><input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8}
              autoComplete={mode === 'signup' ? 'new-password' : 'current-password'} /></label>
          </>
        )}
        {mode === 'guest' && (
          <label>
            <span>Birthday <em className="fine">(optional, so he can make it about himself)</em></span>
            <BirthdayPicker value={birthday} onChange={setBirthday} />
          </label>
        )}
        {mode !== 'signin' && (
          <label className="check">
            <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} required />
            <span>I’m 13 or older. Stephon has a mouth on him.</span>
          </label>
        )}
        {authError && <p className="form-error">{authError}</p>}
        <button className="btn btn-hot" disabled={busy}>{busy ? 'One moment…' : mode === 'signin' ? 'Sign in' : 'Meet Stephon'}</button>
        {!ACCOUNTS && <p className="fine">Everything stays on this phone. No account, no sign-up, no spam. He has standards.</p>}
      </form>
    </div>
  );
}
