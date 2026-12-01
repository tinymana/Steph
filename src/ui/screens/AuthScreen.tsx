import { useState } from 'react';
import { isCloudEnabled } from '../../data/supabaseClient';
import { game, useGame } from '../../game/store';
import { EGG_PALETTE, eggGrid } from '../sprites/egg';
import { PixelSprite } from '../components/PixelSprite';

export function AuthScreen() {
  const { busy, authError } = useGame();
  const [mode, setMode] = useState<'guest' | 'signup' | 'signin'>(isCloudEnabled ? 'signup' : 'guest');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'guest') game.createGuest(username);
    else if (mode === 'signup') void game.signUp(email, password, username);
    else void game.signIn(email, password);
  };

  return (
    <div className="auth-screen">
      <div className="auth-egg wobble-1">
        <PixelSprite grid={eggGrid(0)} palette={EGG_PALETTE} scale={6} title="A mysterious egg" />
      </div>
      <h1 className="pixel auth-title">A mysterious egg appeared!</h1>
      <p className="auth-sub">Walk 500 steps to find out who’s inside.</p>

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
            <span>Your name</span>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value.replace(/[^A-Za-z0-9_]/g, '').slice(0, 20))}
              placeholder="walker"
              autoComplete="nickname"
              required={mode === 'signup'}
              minLength={mode === 'signup' ? 3 : undefined}
            />
          </label>
        )}
        {mode !== 'guest' && (
          <>
            <label>
              <span>Email</span>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
            </label>
            <label>
              <span>Password</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                autoComplete={mode === 'signup' ? 'new-password' : 'current-password'}
              />
            </label>
          </>
        )}
        {authError && <p className="form-error">{authError}</p>}
        <button className="btn btn-primary" disabled={busy}>
          {busy ? 'One moment…' : mode === 'signin' ? 'Sign in' : 'Take the egg'}
        </button>
        {!isCloudEnabled && (
          <p className="fine">
            Progress saves on this device. Online accounts switch on once the Supabase project is connected.
          </p>
        )}
      </form>
    </div>
  );
}
