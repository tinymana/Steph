import { SPECIES } from '../../domain/species';
import { useGame } from '../../game/store';
import { GotchiSprite } from '../components/GotchiSprite';
import { shortLabel } from '../../domain/dates';

export function CollectionScreen() {
  const { save } = useGame();
  if (!save) return null;
  const owned = save.gotchi.stage !== 'egg' ? save.gotchi.speciesId : null;
  return (
    <div className="screen">
      <h1 className="pixel screen-title">Collection</h1>
      <p className="screen-sub">
        {owned ? 1 : 0} of {SPECIES.length} species discovered · more evolutions arrive in Phase 4
      </p>
      <div className="collection-grid">
        {SPECIES.map((s) => {
          const found = s.id === owned;
          return (
            <div key={s.id} className={`card species ${found ? 'found' : 'unknown'}`}>
              <div className="species-art">
                <GotchiSprite speciesId={s.id} hue={s.hue} mood="content" scale={3} blinking={false} silhouette={!found} />
              </div>
              <div className="pixel species-name">{found ? s.name : '???'}</div>
              <div className={`rarity rarity-${s.rarity}`}>{s.rarity}</div>
              <div className="species-flavor">
                {found ? (
                  <>{s.flavor}<br /><span className="fine">Discovered {save.gotchi.hatchedOn ? shortLabel(save.gotchi.hatchedOn) : ''}</span></>
                ) : (
                  <span className="fine">Hint: {s.path}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <p className="fine center">All creatures shown are placeholder art and working names.</p>
    </div>
  );
}
