import { game, useGame } from '../../game/store';
import { fmt } from '../format';
import { moodForSteps } from '../../domain/mood';
import { useEffect, useState } from 'react';
import { closeImagePreview, onImagePreview } from '../share';

/** Full-screen image when the share sheet isn't available: long-press (phone) or right-click to save. */
export function ImagePreview() {
  const [p, setP] = useState<{ src: string; name: string } | null>(null);
  useEffect(() => { onImagePreview(setP); return () => onImagePreview(null); }, []);
  if (!p) return null;
  return (
    <div className="overlay img-preview" onClick={closeImagePreview} role="dialog" aria-label="Save image">
      <img src={p.src} alt="Shareable image" onClick={(e) => e.stopPropagation()} />
      <p className="fine">Long-press (phone) or right-click (computer) to save or share it.</p>
      <button className="btn" onClick={closeImagePreview}>Done</button>
    </div>
  );
}

export function Toast() {
  const { toast } = useGame();
  if (!toast) return null;
  return <div className="toast" key={toast.id} role="status">{toast.text}</div>;
}

export function WelcomeModal() {
  const { welcome } = useGame();
  if (!welcome) return null;
  const y = welcome.steps;
  return (
    <div className="overlay" onClick={() => game.dismissWelcome()}>
      <div className="card modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="New day">
        <div className="label">New day</div>
        <h2 className="display">{welcome.morning}</h2>
        <p>
          {y === null
            ? 'No step data for yesterday. He’s blaming the phone, not you. This time.'
            : `Yesterday: ${fmt(y)} steps. He was ${moodForSteps(y).name}.`}
        </p>
        <p className="fine">Today starts at Disgusted. It always does. Permanent stuff stays permanent.</p>
        <button className="btn btn-hot" onClick={() => game.dismissWelcome()}>Ugh. Fine.</button>
      </div>
    </div>
  );
}
