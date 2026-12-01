-- STEPPAH · migration 0001 · core: profiles, species, gotchis, activity, coins
-- Every table has RLS enabled. Default is deny; policies below open only what
-- each role needs. Verified steps and coins are written only by
-- SECURITY DEFINER functions, never directly by clients.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------- enums
create type public.age_band as enum ('under_13', 'teen', 'adult');
create type public.profile_visibility as enum ('public', 'friends', 'private');
create type public.step_source as enum ('simulated', 'healthkit', 'health_connect');
create type public.gotchi_stage as enum ('egg', 'baby', 'teen', 'adult');
create type public.rarity as enum ('common', 'uncommon', 'rare', 'legendary');

-- ---------------------------------------------------------------- profiles
create table public.profiles (
  id                  uuid primary key references auth.users (id) on delete cascade,
  username            text not null unique
                        check (username ~ '^[a-z0-9_]{3,20}$'),
  age_band            public.age_band not null default 'adult',
  timezone            text not null default 'UTC',
  week_starts_on      smallint not null default 1 check (week_starts_on in (0, 1)),
  daily_goal          integer not null default 7500 check (daily_goal between 1000 and 50000),
  visibility          public.profile_visibility not null default 'friends',
  leaderboard_opt_in  boolean not null default false,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now(),
  -- Child accounts can never join global leaderboards or be public.
  constraint child_privacy check (
    age_band <> 'under_13' or (leaderboard_opt_in = false and visibility <> 'public')
  )
);

alter table public.profiles enable row level security;

create policy profiles_select_own on public.profiles
  for select using (id = auth.uid());
create policy profiles_update_own on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());
-- Inserts happen through the handle_new_user trigger.

-- ---------------------------------------------------------------- species (static content)
create table public.species (
  id               text primary key check (id ~ '^[a-z0-9_]{2,40}$'),
  name             text not null,
  stage            public.gotchi_stage not null,
  rarity           public.rarity not null default 'common',
  evolves_from     text references public.species (id),
  sprite_key       text not null,
  flavor_text      text not null default '',
  evolution_rules  jsonb not null default '{}'::jsonb,
  sort_order       integer not null default 0,
  is_released      boolean not null default true
);

alter table public.species enable row level security;
create policy species_read_all on public.species for select using (true);

-- ---------------------------------------------------------------- gotchis
create table public.gotchis (
  id                  uuid primary key default gen_random_uuid(),
  owner_id            uuid not null references public.profiles (id) on delete cascade,
  species_id          text references public.species (id),     -- null while an egg
  name                text check (name is null or char_length(name) between 1 and 12),
  stage               public.gotchi_stage not null default 'egg',
  genetics            jsonb not null default '{}'::jsonb,
  egg_received_at     timestamptz not null default now(),
  egg_baseline_date   date not null,
  egg_baseline_steps  integer not null default 0 check (egg_baseline_steps >= 0),
  hatched_at          timestamptz,
  is_active           boolean not null default true,
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create unique index gotchis_one_active_per_owner
  on public.gotchis (owner_id) where is_active;

alter table public.gotchis enable row level security;
create policy gotchis_owner_all on public.gotchis
  for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- ---------------------------------------------------------------- simulated steps (dev only)
-- Physically separate from verified data. Nothing competitive reads this table.
create table public.simulated_step_days (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  local_date  date not null,
  steps       integer not null check (steps between 0 and 200000),
  updated_at  timestamptz not null default now(),
  primary key (user_id, local_date)
);

alter table public.simulated_step_days enable row level security;
create policy sim_steps_owner_all on public.simulated_step_days
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------------------------------------------------------------- verified steps
-- Written ONLY by public.sync_verified_steps(). Clients may read their own rows.
create table public.verified_step_days (
  user_id          uuid not null references public.profiles (id) on delete cascade,
  local_date       date not null,
  source           public.step_source not null check (source <> 'simulated'),
  steps            integer not null check (steps between 0 and 100000),
  max_steps_seen   integer not null check (max_steps_seen >= steps),
  revision         integer not null default 1,
  first_synced_at  timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  primary key (user_id, local_date, source)
);

alter table public.verified_step_days enable row level security;
create policy verified_steps_select_own on public.verified_step_days
  for select using (user_id = auth.uid());

-- One number per user per day, taking the larger source if a player has
-- both HealthKit and Health Connect (prevents double counting across devices).
create view public.verified_daily
  with (security_invoker = true) as
  select user_id, local_date, max(steps) as steps
  from public.verified_step_days
  group by user_id, local_date;

-- Audit trail of every change to a verified day (reconciliation + anti-cheat).
create table public.step_sync_events (
  id              bigint generated always as identity primary key,
  user_id         uuid not null references public.profiles (id) on delete cascade,
  local_date      date not null,
  source          public.step_source not null,
  previous_steps  integer,
  new_steps       integer not null,
  created_at      timestamptz not null default now()
);

create index step_sync_events_user_idx on public.step_sync_events (user_id, created_at desc);
alter table public.step_sync_events enable row level security;
create policy sync_events_select_own on public.step_sync_events
  for select using (user_id = auth.uid());

-- ---------------------------------------------------------------- coins
create table public.wallets (
  user_id          uuid primary key references public.profiles (id) on delete cascade,
  balance          integer not null default 0 check (balance >= 0),
  lifetime_earned  integer not null default 0 check (lifetime_earned >= 0),
  credited_steps   bigint  not null default 0 check (credited_steps >= 0),
  updated_at       timestamptz not null default now()
);

alter table public.wallets enable row level security;
create policy wallets_select_own on public.wallets
  for select using (user_id = auth.uid());

create table public.coin_ledger (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  delta       integer not null,
  reason      text not null check (reason in ('steps', 'purchase', 'reward', 'adjustment')),
  ref         text,
  created_at  timestamptz not null default now()
);

create index coin_ledger_user_idx on public.coin_ledger (user_id, created_at desc);
alter table public.coin_ledger enable row level security;
create policy coin_ledger_select_own on public.coin_ledger
  for select using (user_id = auth.uid());

-- ---------------------------------------------------------------- achievements
create table public.user_achievements (
  user_id         uuid not null references public.profiles (id) on delete cascade,
  achievement_id  text not null,
  earned_at       timestamptz not null default now(),
  primary key (user_id, achievement_id)
);

alter table public.user_achievements enable row level security;
create policy achievements_select_own on public.user_achievements
  for select using (user_id = auth.uid());
create policy achievements_insert_own on public.user_achievements
  for insert with check (user_id = auth.uid());

-- ---------------------------------------------------------------- new-user trigger
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  wanted text := lower(coalesce(new.raw_user_meta_data ->> 'username', ''));
begin
  if wanted !~ '^[a-z0-9_]{3,20}$'
     or exists (select 1 from public.profiles where username = wanted) then
    wanted := 'walker_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;

  insert into public.profiles (id, username) values (new.id, wanted);
  insert into public.wallets (user_id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------- verified sync RPC
-- Called by the native app with daily totals from HealthKit / Health Connect.
-- p_days: [{"date":"2026-12-01","steps":8123}, ...]
-- Idempotent: re-sending the same totals changes nothing and earns nothing.
create or replace function public.sync_verified_steps(
  p_source public.step_source,
  p_days   jsonb
)
returns table (coins_awarded integer, balance integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  uid          uuid := auth.uid();
  d            jsonb;
  v_date       date;
  v_steps      integer;
  v_prev       integer;
  old_credited bigint;
  new_credited bigint;
  v_award      integer;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;
  if p_source = 'simulated' then
    raise exception 'simulated steps cannot be verified';
  end if;
  if jsonb_typeof(p_days) <> 'array' or jsonb_array_length(p_days) > 400 then
    raise exception 'p_days must be an array of at most 400 days';
  end if;

  for d in select * from jsonb_array_elements(p_days) loop
    v_date  := (d ->> 'date')::date;
    v_steps := (d ->> 'steps')::integer;

    -- Plausibility checks. +1 day of slack for time zones ahead of UTC.
    if v_date > current_date + 1 or v_date < current_date - 400 then
      raise exception 'date out of range: %', v_date;
    end if;
    if v_steps < 0 or v_steps > 100000 then
      raise exception 'implausible step total % on %', v_steps, v_date;
    end if;

    select steps into v_prev
      from verified_step_days
      where user_id = uid and local_date = v_date and source = p_source;

    if v_prev is null then
      insert into verified_step_days (user_id, local_date, source, steps, max_steps_seen)
        values (uid, v_date, p_source, v_steps, v_steps);
      insert into step_sync_events (user_id, local_date, source, previous_steps, new_steps)
        values (uid, v_date, p_source, null, v_steps);
    elsif v_prev <> v_steps then
      update verified_step_days
        set steps = v_steps,
            max_steps_seen = greatest(max_steps_seen, v_steps),
            revision = revision + 1,
            updated_at = now()
        where user_id = uid and local_date = v_date and source = p_source;
      insert into step_sync_events (user_id, local_date, source, previous_steps, new_steps)
        values (uid, v_date, p_source, v_prev, v_steps);
    end if;
  end loop;

  -- Coins: high-water mark per day, max across sources, never clawed back.
  select coalesce(sum(day_max), 0) into new_credited
    from (
      select max(max_steps_seen) as day_max
      from verified_step_days
      where user_id = uid
      group by local_date
    ) per_day;

  select credited_steps into old_credited from wallets where user_id = uid for update;
  v_award := greatest(0, (new_credited / 100)::integer - (coalesce(old_credited, 0) / 100)::integer);

  update wallets
    set credited_steps  = greatest(credited_steps, new_credited),
        balance         = wallets.balance + v_award,
        lifetime_earned = lifetime_earned + v_award,
        updated_at      = now()
    where user_id = uid;

  if v_award > 0 then
    insert into coin_ledger (user_id, delta, reason, ref)
      values (uid, v_award, 'steps', p_source::text);
  end if;

  return query select v_award, w.balance from wallets w where w.user_id = uid;
end;
$$;

revoke all on function public.sync_verified_steps(public.step_source, jsonb) from public, anon;
grant execute on function public.sync_verified_steps(public.step_source, jsonb) to authenticated;

-- ---------------------------------------------------------------- mood helper
create or replace function public.mood_for_steps(p_steps integer)
returns text
language sql
immutable
as $$
  select case
    when p_steps >= 20000 then 'bliss'
    when p_steps >= 15000 then 'supercharged'
    when p_steps >= 10000 then 'ecstatic'
    when p_steps >= 7500  then 'excited'
    when p_steps >= 5000  then 'happy'
    when p_steps >= 2500  then 'content'
    when p_steps >= 1000  then 'bored'
    else 'sleepy'
  end;
$$;

-- ---------------------------------------------------------------- species seed (PLACEHOLDER names)
insert into public.species (id, name, stage, rarity, evolves_from, sprite_key, flavor_text, evolution_rules, sort_order) values
  ('nubbin',     'Nubbin',     'baby', 'common',   null,     'nubbin',     'A round little sprout who loves a good stroll.', '{}', 1),
  ('strollby',   'Strollby',   'teen', 'common',   'nubbin', 'strollby',   'Shows up every day, rain or shine.',             '{"consistency_days_14": 10}', 2),
  ('dashling',   'Dashling',   'teen', 'uncommon', 'nubbin', 'dashling',   'Zooms everywhere. Has never walked slowly.',      '{"avg_steps_14": 10000}', 3),
  ('dozebud',    'Dozebud',    'teen', 'uncommon', 'nubbin', 'dozebud',    'Knows the secret: rest makes you stronger.',      '{"rest_days_14": [2, 5], "consistency_days_14": 7}', 4),
  ('sunnub',     'Sunnub',     'teen', 'rare',     'nubbin', 'sunnub',     'Wakes before the birds to greet the sun.',        '{"morning_share": 0.5}', 5),
  ('moonub',     'Moonub',     'teen', 'rare',     'nubbin', 'moonub',     'Glows softly on evening walks.',                  '{"evening_share": 0.5}', 6),
  ('wanderleaf', 'Wanderleaf', 'teen', 'rare',     'nubbin', 'wanderleaf', 'Its leaf points toward places nobody has been.',  '{"destinations": 3, "gene": "curious"}', 7);
