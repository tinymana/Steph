import { useEffect, useRef } from 'react';
import { game, useGame } from './game/store';
import { TabBar } from './ui/components/TabBar';
import { AuthScreen } from './ui/screens/AuthScreen';
import { CustomizeScreen } from './ui/screens/CustomizeScreen';
import { DeviceScreen } from './ui/screens/DeviceScreen';
import { HallScreen } from './ui/screens/HallScreen';
import { LeaguesScreen } from './ui/screens/LeaguesScreen';
import { ImagePreview, Toast, WelcomeModal } from './ui/screens/Overlays';
import { SettingsScreen } from './ui/screens/SettingsScreen';
import { StatsScreen } from './ui/screens/StatsScreen';
import { TextsScreen } from './ui/screens/TextsScreen';
import { TitleScreen } from './ui/screens/TitleScreen';

export function App() {
  const { screen, tab, save, syncError } = useGame();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    void game.init();
  }, []);
  useEffect(() => {
    main.current?.scrollTo(0, 0); // newer browsers return a Promise here; never return it from an effect
  }, [tab]);

  if (screen === 'loading') return <div className="app loading">STEPHON</div>;
  if (screen === 'title') return <div className="app"><TitleScreen /></div>;
  if (screen === 'auth') return <div className="app app-scroll"><AuthScreen /></div>;

  return (
    <div className="app app-game">
      {save?.stepSource === 'simulated' && (
        <div className="demo-banner">Prototype · simulated steps{syncError ? ` · ⚠ ${syncError}` : ''}</div>
      )}
      <main className="app-main" ref={main}>
        {tab === 'stephon' && <DeviceScreen />}
        {tab === 'stats' && <StatsScreen />}
        {tab === 'leagues' && <LeaguesScreen />}
        {tab === 'hall' && <HallScreen />}
        {tab === 'customize' && <CustomizeScreen />}
        {tab === 'texts' && <TextsScreen />}
        {tab === 'settings' && <SettingsScreen />}
      </main>
      <TabBar active={tab} />
      <Toast />
      <ImagePreview />
      <WelcomeModal />
    </div>
  );
}
