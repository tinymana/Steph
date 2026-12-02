-- STEPHON · migration 0002 · social: friends, private leagues, invite codes, leaderboards
-- Phase 5. Leaderboards read ONLY verified activity (public.daily_steps, never
-- simulated data) and return aggregates — never per-day rows, phone numbers or location.

create type public.friendship_status as enum ('pending', 'accepted', 'blocked');
create type public.league_role as enum ('owner', 'member');

-- ---------------------------------------------------------------- friendships
create table public.friendships (
  requester_id  uuid not null references public.profiles (id) on delete cascade,
  addressee_id  uuid not null references public.profiles (id) on delete cascade,
  status        public.friendship_status not null default 'pending',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now(),
  primary key (requester_id, addressee_id),
  check (requester_id <> addressee_id)
);

alter table public.friendships enable row level security;
create policy friendships_select_party on public.friendships
  for select using (auth.uid() in (requester_id, addressee_id));
create policy friendships_insert_requester on public.friendships
  for insert with check (requester_id = auth.uid() and status = 'pending');
create policy friendships_update_addressee on public.friendships
  for update using (addressee_id = auth.uid()) with check (addressee_id = auth.uid());
create policy friendships_delete_party on public.friendships
  for delete using (auth.uid() in (requester_id, addressee_id));

-- ---------------------------------------------------------------- leagues
create table public.leagues (
  id               uuid primary key default gen_random_uuid(),
  name             text not null check (char_length(name) between 1 and 30),
  invite_code      char(6) not null unique check (invite_code ~ '^[0-9]{6}$'),
  owner_id         uuid not null references public.profiles (id) on delete cascade,
  max_members      smallint not null default 50 check (max_members between 2 and 200),
  code_rotated_at  timestamptz not null default now(),
  created_at       timestamptz not null default now()
);

create table public.league_members (
  league_id  uuid not null references public.leagues (id) on delete cascade,
  user_id    uuid not null references public.profiles (id) on delete cascade,
  role       public.league_role not null default 'member',
  joined_at  timestamptz not null default now(),
  primary key (league_id, user_id)
);

create table public.league_join_attempts (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references public.profiles (id) on delete cascade,
  succeeded     boolean not null,
  attempted_at  timestamptz not null default now()
);
create index league_join_attempts_user_idx on public.league_join_attempts (user_id, attempted_at desc);

-- Membership check that bypasses RLS (avoids recursive policies).
create or replace function public.is_league_member(p_league uuid)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from league_members where league_id = p_league and user_id = auth.uid()
  );
$$;

alter table public.leagues enable row level security;
alter table public.league_members enable row level security;
alter table public.league_join_attempts enable row level security;  -- no policies: server only

create policy leagues_select_member on public.leagues
  for select using (public.is_league_member(id));
create policy leagues_update_owner on public.leagues
  for update using (owner_id = auth.uid()) with check (owner_id = auth.uid());
create policy leagues_delete_owner on public.leagues
  for delete using (owner_id = auth.uid());
-- Creation goes through create_league() so the invite code is server-generated.

create policy league_members_select_member on public.league_members
  for select using (public.is_league_member(league_id));
create policy league_members_leave on public.league_members
  for delete using (
    user_id = auth.uid()
    or exists (select 1 from public.leagues l where l.id = league_id and l.owner_id = auth.uid())
  );

-- ---------------------------------------------------------------- invite codes
create or replace function public.generate_invite_code()
returns char(6)
language plpgsql
volatile
set search_path = public
as $$
declare
  code char(6);
begin
  loop
    code := lpad((floor(random() * 1000000))::int::text, 6, '0');
    exit when not exists (select 1 from leagues where invite_code = code);
  end loop;
  return code;
end;
$$;

create or replace function public.create_league(p_name text)
returns public.leagues
language plpgsql
security definer
set search_path = public
as $$
declare
  l public.leagues;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  insert into leagues (name, invite_code, owner_id)
    values (p_name, generate_invite_code(), auth.uid())
    returning * into l;
  insert into league_members (league_id, user_id, role) values (l.id, auth.uid(), 'owner');
  return l;
end;
$$;

create or replace function public.rotate_invite_code(p_league uuid)
returns char(6)
language plpgsql
security definer
set search_path = public
as $$
declare
  code char(6);
begin
  if not exists (select 1 from leagues where id = p_league and owner_id = auth.uid()) then
    raise exception 'only the league owner can rotate the code';
  end if;
  code := generate_invite_code();
  update leagues set invite_code = code, code_rotated_at = now() where id = p_league;
  return code;
end;
$$;

-- Six digits = 1,000,000 codes, so joins are rate-limited per user.
create or replace function public.join_league(p_code text)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  uid       uuid := auth.uid();
  v_league  public.leagues;
  failures  integer;
  members   integer;
begin
  if uid is null then raise exception 'not authenticated'; end if;

  select count(*) into failures from league_join_attempts
    where user_id = uid and not succeeded and attempted_at > now() - interval '1 hour';
  if failures >= 5 then
    raise exception 'too many attempts, try again later';
  end if;

  select * into v_league from leagues where invite_code = p_code;
  if v_league.id is null then
    insert into league_join_attempts (user_id, succeeded) values (uid, false);
    raise exception 'invalid code';
  end if;

  select count(*) into members from league_members where league_id = v_league.id;
  if members >= v_league.max_members then
    raise exception 'league is full';
  end if;

  insert into league_members (league_id, user_id) values (v_league.id, uid)
    on conflict do nothing;
  insert into league_join_attempts (user_id, succeeded) values (uid, true);
  return v_league.id;
end;
$$;

revoke all on function public.create_league(text) from public, anon;
revoke all on function public.rotate_invite_code(uuid) from public, anon;
revoke all on function public.join_league(text) from public, anon;
grant execute on function public.create_league(text) to authenticated;
grant execute on function public.rotate_invite_code(uuid) to authenticated;
grant execute on function public.join_league(text) to authenticated;

-- ---------------------------------------------------------------- leaderboards
-- p_scope:  'global' | 'league'
-- p_period: 'week' | 'month' | 'year' | 'lifetime' | 'daily_avg' | 'improvement' | 'consistency'
--   daily_avg   = average of the last 28 completed days with data
--   improvement = this week's average vs the previous 4 weeks' average (%)
--   consistency = days with >= 7,500 steps in the last 28 completed days
-- Global boards: opted-in, public profiles only. League boards: members (joining = consent).
create or replace function public.get_leaderboard(
  p_scope   text,
  p_period  text,
  p_league  uuid default null,
  p_anchor  date default current_date,
  p_limit   integer default 100
)
returns table (
  rank         bigint,
  user_id      uuid,
  username     text,
  avatar_mood  text,      -- Stephon tier face for today's steps
  walker_rank  text,      -- competitive rank from 28-day average
  value        numeric
)
language plpgsql stable security definer set search_path = public as $$
declare
  v_from date;
  v_to   date;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if p_scope = 'league' and not is_league_member(p_league) then
    raise exception 'not a member of this league';
  end if;
  if p_period not in ('week', 'month', 'year', 'lifetime', 'daily_avg', 'improvement', 'consistency') then
    raise exception 'unknown period %', p_period;
  end if;

  v_from := case p_period
    when 'week'  then date_trunc('week',  p_anchor)::date
    when 'month' then date_trunc('month', p_anchor)::date
    when 'year'  then date_trunc('year',  p_anchor)::date
    when 'lifetime' then date '2000-01-01'
    else p_anchor - 28 end;
  v_to := case p_period
    when 'week'  then date_trunc('week', p_anchor)::date + 6
    when 'month' then (date_trunc('month', p_anchor) + interval '1 month - 1 day')::date
    when 'year'  then (date_trunc('year', p_anchor) + interval '1 year - 1 day')::date
    when 'lifetime' then p_anchor
    else p_anchor - 1 end;

  return query
  with eligible as (
    select p.id, p.username from profiles p
    where (p_scope = 'global' and p.leaderboard_opt_in and p.visibility = 'public')
       or (p_scope = 'league' and exists (
             select 1 from league_members m where m.league_id = p_league and m.user_id = p.id))
  ),
  stats as (
    select e.id, e.username,
      coalesce(sum(ds.steps) filter (where ds.local_date between v_from and v_to), 0)::numeric as period_total,
      round(avg(ds.steps) filter (where ds.local_date between p_anchor - 28 and p_anchor - 1))::integer as avg28,
      count(*) filter (where ds.local_date between p_anchor - 28 and p_anchor - 1 and ds.steps >= 7500) as consistent_days,
      avg(ds.steps) filter (where ds.local_date between date_trunc('week', p_anchor)::date and p_anchor - 1) as this_week_avg,
      avg(ds.steps) filter (where ds.local_date between date_trunc('week', p_anchor)::date - 28
                                               and date_trunc('week', p_anchor)::date - 1) as prev4_avg,
      max(ds.steps) filter (where ds.local_date = p_anchor) as today_steps
    from eligible e
    left join daily_steps ds on ds.user_id = e.id
    group by e.id, e.username
  ),
  valued as (
    select s.*, case p_period
      when 'daily_avg'   then coalesce(s.avg28, 0)::numeric
      when 'consistency' then s.consistent_days::numeric
      when 'improvement' then case when coalesce(s.prev4_avg, 0) > 0
                                   then round(100 * (s.this_week_avg - s.prev4_avg) / s.prev4_avg, 1) end
      else s.period_total end as v
    from stats s
  )
  select rank() over (order by v.v desc nulls last), v.id, v.username,
         mood_for_steps(coalesce(v.today_steps, 0)),
         rank_for_average(coalesce(v.avg28, 0)),
         v.v
  from valued v
  where v.v is not null
  order by v.v desc
  limit least(p_limit, 500);
end;
$$;

revoke all on function public.get_leaderboard(text, text, uuid, date, integer) from public, anon;
grant execute on function public.get_leaderboard(text, text, uuid, date, integer) to authenticated;
