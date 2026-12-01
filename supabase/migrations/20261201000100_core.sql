-- STEPHON · migration 0001 · core: profiles, activity, rest, trophies, cosmetics, entitlements
-- RLS on every table, default deny. Verified activity, trophies and
-- entitlements are written only by SECURITY DEFINER functions or the service role.

create extension if not exists pgcrypto;

create type public.profile_visibility as enum ('public', 'leagues', 'private');
create type public.roast_intensity as enum ('mild', 'standard', 'savage');
create type public.step_source as enum ('simulated', 'healthkit', 'health_connect');
create type public.rest_kind as enum ('rest', 'vacation', 'pause');

-- ---------------------------------------------------------------- profiles
create table public.profiles (
  id                  uuid primary key references auth.users (id) on delete cascade,
  username            text not null unique check (username ~ '^[a-z0-9_]{3,20}$'),
  is_adult_confirmed  boolean not null default false,          -- 17+ age gate (D-15)
  timezone            text not null default 'UTC',
  daily_goal          integer not null default 10000 check (daily_goal between 1000 and 50000),
  roast_intensity     public.roast_intensity not null default 'standard',
  visibility          public.profile_visibility not null default 'leagues',
  leaderboard_opt_in  boolean not null default false,          -- global boards are opt-in
  shell_id            text not null default 'original_yellow',
  equipped            text[] not null default '{}',            -- cosmetic ids
  created_at          timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

alter table public.profiles enable row level security;
create policy profiles_select_own on public.profiles for select using (id = auth.uid());
create policy profiles_update_own on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  wanted text := lower(coalesce(new.raw_user_meta_data ->> 'username', ''));
begin
  if wanted !~ '^[a-z0-9_]{3,20}$' or exists (select 1 from profiles where username = wanted) then
    wanted := 'walker_' || substr(replace(new.id::text, '-', ''), 1, 8);
  end if;
  insert into profiles (id, username) values (new.id, wanted);
  insert into messaging_prefs (user_id) values (new.id);
  return new;
end;
$$;

-- ---------------------------------------------------------------- activity
-- Simulated activity: dev/prototype only. NOTHING competitive or outbound reads it.
create table public.simulated_activity_days (
  user_id     uuid not null references public.profiles (id) on delete cascade,
  local_date  date not null,
  steps       integer not null check (steps between 0 and 200000),
  updated_at  timestamptz not null default now(),
  primary key (user_id, local_date)
);
alter table public.simulated_activity_days enable row level security;
create policy sim_owner_all on public.simulated_activity_days
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Verified activity: written only by sync_verified_steps().
create table public.activity_days (
  user_id          uuid not null references public.profiles (id) on delete cascade,
  local_date       date not null,
  source           public.step_source not null check (source <> 'simulated'),
  steps            integer not null check (steps between 0 and 100000),
  flagged          boolean not null default false,   -- integrity policy; excluded from boards
  revision         integer not null default 1,
  first_synced_at  timestamptz not null default now(),
  updated_at       timestamptz not null default now(),
  primary key (user_id, local_date, source)
);
alter table public.activity_days enable row level security;
create policy activity_select_own on public.activity_days for select using (user_id = auth.uid());

create table public.activity_sync_state (
  user_id          uuid not null references public.profiles (id) on delete cascade,
  source           public.step_source not null,
  last_synced_at   timestamptz not null,
  covered_through  date not null,
  primary key (user_id, source)
);
alter table public.activity_sync_state enable row level security;
create policy sync_state_select_own on public.activity_sync_state for select using (user_id = auth.uid());

create table public.activity_revisions (
  id              bigint generated always as identity primary key,
  user_id         uuid not null references public.profiles (id) on delete cascade,
  local_date      date not null,
  source          public.step_source not null,
  previous_steps  integer,
  new_steps       integer not null,
  created_at      timestamptz not null default now()
);
create index activity_revisions_user_idx on public.activity_revisions (user_id, created_at desc);
alter table public.activity_revisions enable row level security;
create policy revisions_select_own on public.activity_revisions for select using (user_id = auth.uid());

-- One number per user per day (max across sources; flagged days excluded).
-- Owner-privileged: used by security definer functions only.
create view public.daily_steps as
  select user_id, local_date, max(steps) as steps
  from public.activity_days
  where not flagged
  group by user_id, local_date;
revoke all on public.daily_steps from public, anon, authenticated;

-- Players can read their own combined history through this invoker view.
create view public.my_daily_steps with (security_invoker = true) as
  select local_date, max(steps) as steps
  from public.activity_days
  where user_id = auth.uid()
  group by local_date;

-- ---------------------------------------------------------------- rest / vacation / pause
create table public.rest_periods (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles (id) on delete cascade,
  kind        public.rest_kind not null,
  starts_on   date not null,
  ends_on     date not null,
  created_at  timestamptz not null default now(),
  check (ends_on >= starts_on and ends_on - starts_on <= 60)
);
create index rest_periods_user_idx on public.rest_periods (user_id, starts_on);
alter table public.rest_periods enable row level security;
create policy rest_owner_all on public.rest_periods
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create or replace function public.is_resting(p_user uuid, p_date date)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from rest_periods where user_id = p_user and p_date between starts_on and ends_on);
$$;

-- ---------------------------------------------------------------- Hall of Chad (trophies)
create table public.trophies (
  id           text primary key check (id ~ '^[a-z0-9_]{2,60}$'),
  name         text not null,
  description  text not null,
  kind         text not null check (kind in ('lifetime', 'record', 'consistency', 'competitive', 'improvement', 'league', 'annual', 'recovery')),
  threshold    bigint,
  sort_order   integer not null default 0
);
alter table public.trophies enable row level security;
create policy trophies_read_all on public.trophies for select using (true);

create table public.user_trophies (
  user_id    uuid not null references public.profiles (id) on delete cascade,
  trophy_id  text not null references public.trophies (id),
  earned_at  timestamptz not null default now(),
  primary key (user_id, trophy_id)          -- permanent; no delete policy
);
alter table public.user_trophies enable row level security;
create policy user_trophies_select_own on public.user_trophies for select using (user_id = auth.uid());

insert into public.trophies (id, name, description, kind, threshold, sort_order) values
  ('baby_steps',          'Baby Steps',          '1,000 lifetime steps',       'lifetime', 1000, 1),
  ('neighborhood_menace', 'Neighborhood Menace', '10,000 lifetime steps',      'lifetime', 10000, 2),
  ('sidewalk_specialist', 'Sidewalk Specialist', '100,000 lifetime steps',     'lifetime', 100000, 3),
  ('million_step_chad',   'Million Step Chad',   '1 million lifetime steps',   'lifetime', 1000000, 4),
  ('certified_menace',    'Certified Menace',    '5 million lifetime steps',   'lifetime', 5000000, 5),
  ('walking_machine',     'Walking Machine',     '10 million lifetime steps',  'lifetime', 10000000, 6),
  ('immortal_chad',       'Immortal Chad',       '25 million lifetime steps',  'lifetime', 25000000, 7),
  ('recovery_is_anabolic','Recovery Is Anabolic','Took a rest day after a 20K day', 'recovery', null, 20);

-- ---------------------------------------------------------------- cosmetics
create table public.cosmetics (
  id          text primary key check (id ~ '^[a-z0-9_]{2,60}$'),
  kind        text not null check (kind in ('shell', 'face')),
  name        text not null,
  unlock      text not null check (unlock in ('default', 'trophy', 'purchase', 'pro')),
  trophy_id   text references public.trophies (id),
  sort_order  integer not null default 0
);
alter table public.cosmetics enable row level security;
create policy cosmetics_read_all on public.cosmetics for select using (true);

create table public.user_cosmetics (
  user_id      uuid not null references public.profiles (id) on delete cascade,
  cosmetic_id  text not null references public.cosmetics (id),
  acquired_at  timestamptz not null default now(),
  primary key (user_id, cosmetic_id)
);
alter table public.user_cosmetics enable row level security;
create policy user_cosmetics_select_own on public.user_cosmetics for select using (user_id = auth.uid());

insert into public.cosmetics (id, kind, name, unlock, trophy_id, sort_order) values
  ('original_yellow',  'shell', 'Original Yellow',           'default',  null, 1),
  ('atomic_purple',    'shell', 'Atomic Purple',             'default',  null, 2),
  ('transparent_green','shell', 'Transparent Green',         'trophy',   'neighborhood_menace', 3),
  ('matte_black',      'shell', 'Matte Black',               'trophy',   'sidewalk_specialist', 4),
  ('chrome',           'shell', 'Chrome',                    'pro',      null, 5),
  ('neon_orange',      'shell', 'Neon Orange',               'trophy',   'baby_steps', 6),
  ('retro_sports',     'shell', 'Retro Sports Edition',      'pro',      null, 7),
  ('gold_championship','shell', 'Gold Championship Edition', 'trophy',   'million_step_chad', 8),
  ('aviators',         'face',  'Aviators',                  'default',  null, 10),
  ('sport_shades',     'face',  'Wraparound Sport Shades',   'pro',      null, 11),
  ('mullet',           'face',  'Mullet',                    'trophy',   'neighborhood_menace', 12),
  ('mustache',         'face',  'Mustache',                  'default',  null, 13),
  ('beard',            'face',  'Beard',                     'trophy',   'sidewalk_specialist', 14),
  ('gold_chain',       'face',  'Gold Chain',                'trophy',   'million_step_chad', 15),
  ('sweatband',        'face',  'Sweatband',                 'default',  null, 16),
  ('tracksuit',        'face',  'Tracksuit',                 'pro',      null, 17);

-- ---------------------------------------------------------------- entitlements (Phase 7)
create table public.entitlements (
  user_id                  uuid not null references public.profiles (id) on delete cascade,
  product                  text not null check (product in ('pro')),
  status                   text not null check (status in ('active', 'grace', 'expired', 'revoked')),
  expires_at               timestamptz,
  source                   text not null default 'app_store',
  original_transaction_id  text unique,
  updated_at               timestamptz not null default now(),
  primary key (user_id, product)
);
alter table public.entitlements enable row level security;
create policy entitlements_select_own on public.entitlements for select using (user_id = auth.uid());

create or replace function public.has_pro(p_user uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from entitlements
    where user_id = p_user and product = 'pro' and status in ('active', 'grace')
      and (expires_at is null or expires_at > now())
  );
$$;

-- ---------------------------------------------------------------- verified sync RPC
-- Idempotent: re-sending the same totals changes nothing.
-- p_days: [{"date":"2026-12-01","steps":8123}, ...]
create or replace function public.sync_verified_steps(p_source public.step_source, p_days jsonb)
returns table (days_changed integer, last_synced_at timestamptz)
language plpgsql security definer set search_path = public as $$
declare
  uid      uuid := auth.uid();
  d        jsonb;
  v_date   date;
  v_steps  integer;
  v_prev   integer;
  changed  integer := 0;
  max_date date;
begin
  if uid is null then raise exception 'not authenticated'; end if;
  if p_source = 'simulated' then raise exception 'simulated steps cannot be verified'; end if;
  if jsonb_typeof(p_days) <> 'array' or jsonb_array_length(p_days) > 400 then
    raise exception 'p_days must be an array of at most 400 days';
  end if;

  for d in select * from jsonb_array_elements(p_days) loop
    v_date := (d ->> 'date')::date;
    v_steps := (d ->> 'steps')::integer;
    if v_date > current_date + 1 or v_date < current_date - 400 then
      raise exception 'date out of range: %', v_date;
    end if;
    if v_steps < 0 or v_steps > 100000 then
      raise exception 'implausible step total % on %', v_steps, v_date;
    end if;
    max_date := greatest(coalesce(max_date, v_date), v_date);

    select steps into v_prev from activity_days
      where user_id = uid and local_date = v_date and source = p_source;

    if v_prev is null then
      insert into activity_days (user_id, local_date, source, steps, flagged)
        values (uid, v_date, p_source, v_steps, v_steps > 60000);
      insert into activity_revisions (user_id, local_date, source, previous_steps, new_steps)
        values (uid, v_date, p_source, null, v_steps);
      changed := changed + 1;
    elsif v_prev <> v_steps then
      update activity_days
        set steps = v_steps, flagged = v_steps > 60000, revision = revision + 1, updated_at = now()
        where user_id = uid and local_date = v_date and source = p_source;
      insert into activity_revisions (user_id, local_date, source, previous_steps, new_steps)
        values (uid, v_date, p_source, v_prev, v_steps);
      changed := changed + 1;
    end if;
  end loop;

  insert into activity_sync_state (user_id, source, last_synced_at, covered_through)
    values (uid, p_source, now(), coalesce(max_date, current_date))
    on conflict (user_id, source) do update
      set last_synced_at = now(),
          covered_through = greatest(activity_sync_state.covered_through, excluded.covered_through);

  -- Permanent lifetime trophies (idempotent).
  insert into user_trophies (user_id, trophy_id)
    select uid, t.id from trophies t
    where t.kind = 'lifetime'
      and t.threshold <= (select coalesce(sum(steps), 0) from daily_steps where user_id = uid)
    on conflict do nothing;

  return query select changed, now();
end;
$$;

revoke all on function public.sync_verified_steps(public.step_source, jsonb) from public, anon;
grant execute on function public.sync_verified_steps(public.step_source, jsonb) to authenticated;

-- ---------------------------------------------------------------- tiers & ranks (mirror src/domain)
create or replace function public.mood_for_steps(p_steps integer)
returns text language sql immutable as $$
  select case
    when p_steps >= 20000 then 'ascended_chad'
    when p_steps >= 15000 then 'superior'
    when p_steps >= 10000 then 'smug'
    when p_steps >= 7500  then 'amused'
    when p_steps >= 5000  then 'skeptical'
    when p_steps >= 2500  then 'unimpressed'
    when p_steps >= 1000  then 'angry'
    else 'disgusted'
  end;
$$;

create or replace function public.rank_for_average(p_avg integer)
returns text language sql immutable as $$
  select case
    when p_avg >= 20000 then 'Supreme Chad'
    when p_avg >= 15000 then 'Sigma Walker'
    when p_avg >= 10000 then 'Alpha Walker'
    when p_avg >= 7500  then 'Certified Walker'
    when p_avg >= 5000  then 'Sidewalk Apprentice'
    when p_avg >= 2500  then 'Casual Civilian'
    else 'Couch Commander'
  end;
$$;
