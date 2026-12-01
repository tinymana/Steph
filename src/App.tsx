import { useEffect, useRef } from 'react';
import { game, useGame } from './game/store';
import { TabBar } from './ui/components/TabBar';
import { ActivityScreen } from './ui/screens/ActivityScreen';
import { AuthScreen } from './ui/screens/AuthScreen';
import { CollectionScreen } from './ui/screens/CollectionScreen';
import { ComingSoonScreen } from './ui/screens/ComingSoonScreen';
import { HomeScreen } from './ui/screens/HomeScreen';
import { Celebration, NamingModal, Toast, WelcomeModal } from './ui/screens/Overlays';
import { TitleScreen } from './ui/screens/TitleScreen';

export function App() {
  const { screen, tab, save, syncError } = useGame();
  const mainRef = useRef<HTMLElement>(null);
  useEffect(() => {
    void game.init();
  }, []);
  useEffect(() => {
    mainRef.current?.scrollTo(0, 0);
  }, [tab]);

  if (screen === 'loading') return <div className="app loading pixel">STEPPAH</div>;
  if (screen === 'title') return <div className="app"><TitleScreen /></div>;
  if (screen === 'auth') return <div className="app app-scroll"><AuthScreen /></div>;

  return (
    <div className="app app-game">
      {save?.stepSource === 'simulated' && (
        <div className="demo-banner">Demo mode · steps are simulated{syncError ? ` · ⚠ ${syncError}` : ''}</div>
      )}
      <main className="app-main" ref={mainRef}>
        {tab === 'home' && <HomeScreen />}
        {tab === 'activity' && <ActivityScreen />}
        {tab === 'collection' && <CollectionScreen />}
        {(tab === 'explore' || tab === 'shop' || tab === 'friends') && <ComingSoonScreen tab={tab} />}
      </main>
      <TabBar active={tab} />
      <Toast />
      <WelcomeModal />
      <NamingModal />
      <Celebration />
    </div>
  );
}
