const COPY = {
  explore: { title: 'Explore', icon: '🗺️', phase: 6, text: 'Your steps will carry your Gotchi through forests, beaches, mountains, snowy villages, deserts and magical islands — finding treasure, rare eggs and souvenirs. No GPS needed.' },
  shop: { title: 'Shop', icon: '🛍️', phase: 4, text: 'Spend Gotchi Coins on furniture, wallpaper, flooring, hats, clothing, toys, decorations and whole new habitats.' },
  friends: { title: 'Friends', icon: '👫', phase: 3, text: 'Friend and family leagues with six-digit invite codes, weekly to lifetime rankings, and cooperative walking challenges. Private by default.' },
} as const;

export function ComingSoonScreen({ tab }: { tab: keyof typeof COPY }) {
  const c = COPY[tab];
  return (
    <div className="screen">
      <h1 className="pixel screen-title">{c.title}</h1>
      <section className="card soon">
        <div className="soon-icon" aria-hidden>{c.icon}</div>
        <div className="pixel soon-phase">Coming in Phase {c.phase}</div>
        <p>{c.text}</p>
      </section>
    </div>
  );
}
