import { useState } from 'react';
import { isCloudEnabled } from '../../data/supabaseClient';
import { game, useGame } from '../../game/store';
import { StephonLCD } from '../stephon/StephonLCD';

export function AuthScreen() {
  const { busy, authError } = useGame();
  const [mode, setMode] = useState<'guest' | 'signup' | 'signin'>(isCloudEnabled ? 'signup' : 'guest');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adult, setAdult] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'guest') game.createGuest(username);
    else if (mode === 'signup') void game.signUp(email, password, username);
    else void game.signIn(email, password);
  };

  return (
    <div className="auth-screen">
      <div className="auth-lcd"><StephonLCD tier={0} scale={3} /></div>
      <h1 className="display">Oh. It’s you.</h1>
      <p className="auth-sub">Stephon has agreed to supervise your walking. Reluctantly.</p>
      {isCloudEnabled && (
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
        {mode !== 'signin' && (
          <label className="check">
            <input type="checkbox" checked={adult} onChange={(e) => setAdult(e.target.checked)} required />
            <span>I’m 17 or older. Stephon has a mouth on him.</span>
          </label>
        )}
        {authError && <p className="form-error">{authError}</p>}
        <button className="btn btn-hot" disabled={busy}>{busy ? 'One moment…' : mode === 'signin' ? 'Sign in' : 'Meet Stephon'}</button>
        {!isCloudEnabled && <p className="fine">Progress saves on this device. Online accounts arrive when the Supabase project is connected.</p>}
      </form>
    </div>
  );
}
