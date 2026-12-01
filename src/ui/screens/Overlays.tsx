import { game, useGame } from '../../game/store';
import { fmt } from '../format';
import { moodForSteps } from '../../domain/mood';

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
