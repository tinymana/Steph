import { game, type Tab } from '../../game/store';

const TABS: { id: Tab; label: string; icon: string; phase?: number }[] = [
  { id: 'home', label: 'Home', icon: '🏠' },
  { id: 'activity', label: 'Activity', icon: '📊' },
  { id: 'explore', label: 'Explore', icon: '🗺️', phase: 6 },
  { id: 'shop', label: 'Shop', icon: '🛍️', phase: 4 },
  { id: 'friends', label: 'Friends', icon: '👫', phase: 3 },
  { id: 'collection', label: 'Collection', icon: '📖' },
];

export function TabBar({ active }: { active: Tab }) {
  return (
    <nav className="tabbar" aria-label="Main">
      {TABS.map((t) => (
        <button
          key={t.id}
          className={`tab ${active === t.id ? 'tab-active' : ''} ${t.phase ? 'tab-soon' : ''}`}
          onClick={() => game.setTab(t.id)}
          aria-current={active === t.id ? 'page' : undefined}
        >
          <span className="tab-icon" aria-hidden>{t.icon}</span>
          <span className="tab-label">{t.label}</span>
        </button>
      ))}
    </nav>
  );
}
