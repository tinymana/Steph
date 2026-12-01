import { game, type Tab, IS_NATIVE } from '../../game/store';

const I = {
  stephon: <><rect x="5" y="3" width="14" height="18" rx="4" /><rect x="8" y="6" width="8" height="7" rx="1" /><circle cx="9" cy="17" r="1" /><circle cx="15" cy="17" r="1" /></>,
  stats: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
  leagues: <><path d="M3 20h18M5 20v-6h4v6M10 20V9h4v11M15 20v-8h4v8" /></>,
  hall: <><path d="M4 18h16l1-10-5 4-4-7-4 7-5-4z" /></>,
  customize: <><circle cx="12" cy="12" r="8" /><circle cx="9" cy="9" r="1.2" /><circle cx="15" cy="9" r="1.2" /><circle cx="9" cy="15" r="1.2" /></>,
  texts: <><path d="M4 5h16v11H9l-5 4z" /></>,
  settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" /></>,
};

const TABS: { id: Tab; label: string }[] = [
  { id: 'stephon', label: 'Stephon' },
  { id: 'stats', label: 'Stats' },
  { id: 'leagues', label: IS_NATIVE ? 'Ranks' : 'Leagues' },
  { id: 'hall', label: 'Hall' },
  { id: 'customize', label: 'Style' },
  { id: 'texts', label: 'Texts' },
  { id: 'settings', label: 'Settings' },
];

export function TabBar({ active }: { active: Tab }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map((t) => (
        <button key={t.id} className={`tab ${active === t.id ? 'on' : ''}`} onClick={() => game.setTab(t.id)} aria-current={active === t.id ? 'page' : undefined}
          aria-label={t.id === 'hall' ? 'Hall of Chad' : t.id === 'customize' ? 'Customize' : t.label}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{I[t.id]}</svg>
          <span>{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
