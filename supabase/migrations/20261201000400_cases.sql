-- Earned device cases (A-24, A-25). Unlocks are computed from step history on
-- the client (src/domain/unlocks.ts); this table is the catalogue.
alter table public.cosmetics drop constraint if exists cosmetics_unlock_check;
alter table public.cosmetics add constraint cosmetics_unlock_check
  check (unlock in ('default', 'trophy', 'purchase', 'pro', 'earned', 'seasonal'));

update public.cosmetics set unlock = 'earned', trophy_id = null
  where id in ('transparent_green', 'matte_black', 'chrome', 'neon_orange', 'retro_sports', 'gold_championship');

insert into public.cosmetics (id, kind, name, unlock, trophy_id, sort_order) values
  ('arcade_speckle',   'shell', 'Arcade Speckle',   'earned',   null, 20),
  ('checkerboard',     'shell', 'Checkerboard',     'earned',   null, 21),
  ('confetti_pop',     'shell', 'Confetti Pop',     'earned',   null, 22),
  ('bubblegum_marble', 'shell', 'Bubblegum Marble', 'earned',   null, 23),
  ('candy_stripe',     'shell', 'Candy Stripe',     'earned',   null, 24),
  ('sticker_bomb',     'shell', 'Sticker Bomb',     'earned',   null, 25),
  ('cherry_glitter',   'shell', 'Cherry Glitter',   'earned',   null, 26),
  ('emerald_glitter',  'shell', 'Emerald Glitter',  'earned',   null, 27),
  ('midnight_glitter', 'shell', 'Midnight Glitter', 'earned',   null, 28),
  ('neon_swirl',       'shell', 'Neon Swirl',       'earned',   null, 29),
  ('holographic',      'shell', 'Holographic',      'earned',   null, 30),
  ('rainbow_jelly',    'shell', 'Rainbow Jelly',    'earned',   null, 31),
  ('aloha_shirt',      'shell', 'Aloha Shirt',      'earned',   null, 32),
  ('tropic_tapes',     'shell', 'Tropic Tapes',     'earned',   null, 33),
  ('synthwave_sunset', 'shell', 'Synthwave Sunset', 'earned',   null, 34),
  ('starry_stroll',    'shell', 'Starry Stroll',    'earned',   null, 35),
  ('self_portrait',    'shell', 'Self Portrait',    'earned',   null, 36),
  ('frostbite',        'shell', 'Frostbite',        'seasonal', null, 43),
  ('egg_hunt',         'shell', 'Egg Hunt',         'seasonal', null, 38),
  ('trick_or_treadmill','shell','Trick or Treadmill','seasonal', null, 39),
  ('turkey_trot',      'shell', 'Turkey Trot',      'seasonal', null, 40),
  ('shades_of_christmas','shell','Shades of Christmas','seasonal', null, 41),
  ('peppermint',       'shell', 'Peppermint',       'seasonal', null, 42)
on conflict (id) do nothing;
