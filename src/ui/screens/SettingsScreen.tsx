import { useState } from 'react';
import type { Intensity } from '../../domain/dialogue/pools';
import { game, useGame } from '../../game/store';
import { fmt } from '../format';
import { BirthdayPicker } from '../components/BirthdayPicker';

const INTENSITY: { id: Intensity; label: string; hint: string }[] = [
  { id: 'mild', label: 'Mild', hint: 'Dry teasing. PG.' },
  { id: 'standard', label: 'Standard', hint: 'Full condescension. No swearing.' },
  { id: 'savage', label: 'Savage', hint: 'Sharper, with the occasional swear.' },
];

export function SettingsScreen() {
  const { save, today } = useGame();
  const [confirm, setConfirm] = useState(false);
  if (!save) return null;
  const resting = save.restDays.includes(today);
  return (
    <div className="screen">
      <h1 className="display screen-title">Settings</h1>
      <section className="card">
        <h2 className="card-title">Roast intensity</h2>
        <div className="segmented">
          {INTENSITY.map((i) => (
            <button key={i.id} className={save.settings.intensity === i.id ? 'on' : ''} onClick={() => game.setIntensity(i.id)}>{i.label}</button>
          ))}
        </div>
        <p className="fine">{INTENSITY.find((i) => i.id === save.settings.intensity)!.hint} He never jokes about bodies, looks or health.</p>
      </section>
      <section className="card">
        <h2 className="card-title">Daily goal</h2>
        <div className="goal-row">
          <button className="icon-btn" onClick={() => game.setGoal(save.settings.dailyGoal - 500)} aria-label="Lower goal">−</button>
          <div className="goal-value"><b className="num">{fmt(save.settings.dailyGoal)}</b><div className="fine">steps a day</div></div>
          <button className="icon-btn" onClick={() => game.setGoal(save.settings.dailyGoal + 500)} aria-label="Raise goal">+</button>
        </div>
      </section>
      <section className="card">
        <h2 className="card-title">Birthday</h2>
        <BirthdayPicker value={save.settings.birthday} onChange={(v) => game.setBirthday(v)} />
        <p className="fine">Month and day only. On the day, he’ll say something. It will be about him.</p>
      </section>
      <section className="card">
        <h2 className="card-title">Recovery</h2>
        <label className="toggle-row">
          <span>Rest day today<small>No roasting about activity. Nothing permanent is lost.</small></span>
          <input type="checkbox" checked={resting} onChange={() => game.toggleRest()} />
        </label>
      </section>
      <RemindersCard />
      <section className="card">
        <h2 className="card-title">Stephon’s look</h2>
        <div className="seg-row" role="radiogroup" aria-label="Stephon’s look">
          {([['art', 'Art pack'], ['classic', 'Classic pixel']] as const).map(([id, label]) => (
            <button key={id} role="radio" aria-checked={(save.settings.faceStyle ?? 'art') === id}
              className={`btn ${(save.settings.faceStyle ?? 'art') === id ? 'btn-hot' : ''}`} onClick={() => game.setFaceStyle(id)}>{label}</button>
          ))}
        </div>
        <p className="fine">Art pack: the full illustrated Stephon with scenes. Classic: the original procedural face (its 20K Giga form is fully squared).</p>
      </section>
      <section className="card">
        <h2 className="card-title">Sound</h2>
        <label className="toggle-row">
          <span>Stephon’s voice<small>Or press C (SHHH!) on the device to shut him up for a while. He’ll take it personally.</small></span>
          <input type="checkbox" checked={!save.settings.muted && !save.settings.voiceOff} onChange={(e) => game.setAudio('voice', e.target.checked)} />
        </label>
        <label className="toggle-row">
          <span>Sound effects<small>Beeps, boops and fanfares.</small></span>
          <input type="checkbox" checked={!save.settings.muted && !save.settings.sfxOff} onChange={(e) => game.setAudio('sfx', e.target.checked)} />
        </label>
        <label className="toggle-row">
          <span>Vibration<small>A buzz when you poke him, shush him or level up.</small></span>
          <input type="checkbox" checked={save.settings.haptics !== false} onChange={(e) => game.setAudio('haptics', e.target.checked)} />
        </label>
      </section>
      <section className="card">
        <h2 className="card-title">Account & privacy</h2>
        <p className="fine">Signed in as <b>{save.account.username}</b> ({save.account.kind === 'guest' ? 'guest, saved on this device' : save.account.email}).</p>
        <p className="fine">STEPHON only ever uses daily step totals. No location, routes or other health data.</p>
        {save.account.kind === 'cloud' && <button className="btn" onClick={() => void game.signOut()}>Sign out</button>}
        <div className="danger-row">
          {confirm ? (
            <>
              <button className="btn btn-danger" onClick={() => { setConfirm(false); void game.resetSave(); }}>Erase everything</button>
              <button className="btn" onClick={() => setConfirm(false)}>Cancel</button>
            </>
          ) : (
            <button className="btn" onClick={() => setConfirm(true)}>Reset prototype save…</button>
          )}
        </div>
      </section>
      <p className="fine center">STEPHON prototype · Tiny Mana Studios · placeholder art and sound</p>
    </div>
  );
}

function RemindersCard() {
  const { save, nextReminder, notifPermission } = useGame();
  if (!save) return null;
  const mode = save.settings.nag ?? 'off';
  const snoozed = save.nagSnoozeUntil && Date.parse(save.nagSnoozeUntil) > Date.now();
  const next = nextReminder ? new Date(nextReminder).toLocaleString('en-US', { weekday: 'short', hour: 'numeric', minute: '2-digit' }) : null;
  return (
    <section className="card">
      <h2 className="card-title">Reminders</h2>
      <div className="seg-row" role="radiogroup" aria-label="Reminders">
        {([['off', 'Off'], ['normal', 'Normal'], ['relentless', 'Relentless']] as const).map(([id, label]) => (
          <button key={id} role="radio" aria-checked={mode === id} className={`btn ${mode === id ? 'btn-hot' : ''}`} onClick={() => void game.setNagMode(id)}>{label}</button>
        ))}
      </div>
      <p className="fine">
        {mode === 'off' && 'No nudges. He’ll still roast you in the app.'}
        {mode === 'normal' && 'Up to 2 nudges a day when you’re behind pace.'}
        {mode === 'relentless' && 'A nudge about every 2 hours when you’re behind (max 6 a day), getting ruder as the day goes on.'}
        {' '}Never 9 pm–8 am, never on rest days or while he’s shushed.
      </p>
      {notifPermission === 'denied' && mode !== 'off' && <p className="fine">Notifications are off for STEPHON in iOS Settings → Notifications. Turn them on there so he can reach you.</p>}
      {mode !== 'off' && (
        <p className="fine">{snoozed ? 'Shut up until tomorrow.' : next ? `Next one: ${next} (only if you’re still behind).` : 'Nothing planned right now.'}</p>
      )}
      {mode !== 'off' && !snoozed && <button className="btn" onClick={() => game.shutUpNags()}>Shut up, Stephon (until tomorrow)</button>}
    </section>
  );
}
