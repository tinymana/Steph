-- STEPHON · migration 0003 · messaging: prefs, channels, consent, messages, schedules, budget, reviews
-- Approved launch channels: push + in-app chat, email for reviews (A-12).
-- SMS is modelled but stays disabled until approved.
-- Clients may read their own rows and edit preferences/rest; everything that
-- sends, logs or spends is written by Edge Functions with the service role.

create type public.msg_channel as enum ('in_app', 'push', 'email', 'sms');
create type public.msg_direction as enum ('in', 'out');
create type public.msg_frequency as enum ('quiet', 'normal', 'chatty');

-- ---------------------------------------------------------------- preferences
create table public.messaging_prefs (
  user_id          uuid primary key references public.profiles (id) on delete cascade,
  push_enabled     boolean not null default false,
  email_enabled    boolean not null default false,
  sms_enabled      boolean not null default false,
  ai_chat_enabled  boolean not null default false,
  frequency        public.msg_frequency not null default 'normal',
  quiet_start      time not null default '21:00',
  quiet_end        time not null default '08:00',
  paused_until     timestamptz,
  categories       jsonb not null default '{"milestones":true,"low_activity":true,"records":true,"reviews":true,"leaderboard":false,"morning":false}'::jsonb,
  updated_at       timestamptz not null default now()
);
alter table public.messaging_prefs enable row level security;
create policy prefs_select_own on public.messaging_prefs for select using (user_id = auth.uid());
create policy prefs_update_own on public.messaging_prefs
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Now that messaging_prefs exists, wire the new-user trigger (function in 0001).
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------- channels & consent
-- address: APNs device token, email address, or (later) E.164 phone number.
-- Phone numbers must be encrypted with Supabase Vault before SMS launches.
create table public.message_channels (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references public.profiles (id) on delete cascade,
  channel      public.msg_channel not null check (channel <> 'in_app'),
  address      text not null,
  verified_at  timestamptz,
  active       boolean not null default true,
  created_at   timestamptz not null default now(),
  unique (channel, address)
);
create index message_channels_user_idx on public.message_channels (user_id);
alter table public.message_channels enable row level security;
-- Owner may see that a channel exists, never other users' addresses.
create policy channels_select_own on public.message_channels for select using (user_id = auth.uid());

create table public.message_consents (
  id                  bigint generated always as identity primary key,
  user_id             uuid not null references public.profiles (id) on delete cascade,
  channel             public.msg_channel not null,
  disclosure_version  text not null,
  method              text not null,          -- 'in_app_checkbox', 'ios_permission', 'keyword_start'
  granted_at          timestamptz not null default now(),
  revoked_at          timestamptz,
  revoke_method       text                    -- 'settings', 'unsubscribe_link', 'STOP'
);
create index message_consents_user_idx on public.message_consents (user_id, channel);
alter table public.message_consents enable row level security;
create policy consents_select_own on public.message_consents for select using (user_id = auth.uid());

-- ---------------------------------------------------------------- messages (in + out, all channels)
create table public.messages (
  id           bigint generated always as identity primary key,
  user_id      uuid not null references public.profiles (id) on delete cascade,
  direction    public.msg_direction not null,
  channel      public.msg_channel not null,
  kind         text not null,                 -- 'milestone_10k', 'low_activity', 'chat', 'weekly_review', ...
  body         text not null check (char_length(body) <= 2000),
  line_id      text,                          -- pool line used (null if AI or player)
  ai_model     text,
  dedupe_key   text unique,                   -- e.g. 'u:<id>:milestone_10k:2026-12-01'
  provider_id  text unique,                   -- APNs id / email id / Twilio MessageSid
  status       text not null default 'queued' check (status in ('queued', 'sent', 'delivered', 'failed', 'suppressed', 'received')),
  cost_micros  integer not null default 0,    -- USD × 1e6, for budget accounting
  created_at   timestamptz not null default now()
);
create index messages_user_idx on public.messages (user_id, created_at desc);
alter table public.messages enable row level security;
create policy messages_select_own on public.messages for select using (user_id = auth.uid());

-- In-app chat: players post their own inbound chat messages; replies come from the server.
create policy messages_insert_own_chat on public.messages
  for insert with check (
    user_id = auth.uid() and direction = 'in' and channel = 'in_app' and kind = 'chat'
    and status = 'received' and ai_model is null and line_id is null and cost_micros = 0
  );

create table public.scheduled_messages (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  kind        text not null,
  run_at      timestamptz not null,
  dedupe_key  text not null unique,
  status      text not null default 'pending' check (status in ('pending', 'sent', 'skipped', 'failed')),
  skip_reason text,
  created_at  timestamptz not null default now()
);
create index scheduled_due_idx on public.scheduled_messages (status, run_at);
alter table public.scheduled_messages enable row level security;  -- server only

-- ---------------------------------------------------------------- performance reviews
create table public.performance_reviews (
  id            bigint generated always as identity primary key,
  user_id       uuid not null references public.profiles (id) on delete cascade,
  period        text not null check (period in ('week', 'month', 'year', 'wrapped')),
  period_start  date not null,
  stats         jsonb not null,               -- exact numbers shown; the only source for the assessment
  assessment    text not null,
  created_at    timestamptz not null default now(),
  unique (user_id, period, period_start)
);
alter table public.performance_reviews enable row level security;
create policy reviews_select_own on public.performance_reviews for select using (user_id = auth.uid());

-- ---------------------------------------------------------------- operating budget (global kill switch)
create table public.ops_budget (
  day              date primary key,
  ai_micros        bigint not null default 0,
  messaging_micros bigint not null default 0,
  cap_micros       bigint not null default 5000000,   -- $5/day during beta
  killed           boolean not null default false
);
alter table public.ops_budget enable row level security;  -- server only

-- Atomically reserve spend; returns false (and sends nothing) when over cap.
create or replace function public.reserve_budget(p_kind text, p_micros integer)
returns boolean language plpgsql security definer set search_path = public as $$
declare
  b public.ops_budget;
begin
  insert into ops_budget (day) values (current_date) on conflict do nothing;
  select * into b from ops_budget where day = current_date for update;
  if b.killed or b.ai_micros + b.messaging_micros + p_micros > b.cap_micros then
    return false;
  end if;
  if p_kind = 'ai' then
    update ops_budget set ai_micros = ai_micros + p_micros where day = current_date;
  else
    update ops_budget set messaging_micros = messaging_micros + p_micros where day = current_date;
  end if;
  return true;
end;
$$;
revoke all on function public.reserve_budget(text, integer) from public, anon, authenticated;

-- ---------------------------------------------------------------- proactive send eligibility
-- Single source of truth for "may Stephon message this player now?" (SMS_ARCHITECTURE §5).
create or replace function public.can_message(p_user uuid, p_channel public.msg_channel, p_kind text, p_judges_activity boolean)
returns text   -- null = allowed, otherwise the reason it is not
language plpgsql stable security definer set search_path = public as $$
declare
  pr      public.messaging_prefs;
  tz      text;
  local_t time;
  fresh   boolean;
  today_n integer;
begin
  select * into pr from messaging_prefs where user_id = p_user;
  if pr is null then return 'no_prefs'; end if;
  if p_channel = 'push'  and not pr.push_enabled  then return 'push_disabled'; end if;
  if p_channel = 'email' and not pr.email_enabled then return 'email_disabled'; end if;
  if p_channel = 'sms'   and not pr.sms_enabled   then return 'sms_disabled'; end if;
  if pr.paused_until is not null and pr.paused_until > now() then return 'paused'; end if;
  if p_channel <> 'in_app' and not exists (
       select 1 from message_consents
       where user_id = p_user and channel = p_channel and revoked_at is null) then
    return 'no_consent';
  end if;

  select timezone into tz from profiles where id = p_user;
  local_t := (now() at time zone coalesce(tz, 'UTC'))::time;
  if (pr.quiet_start > pr.quiet_end and (local_t >= pr.quiet_start or local_t < pr.quiet_end))
     or (pr.quiet_start < pr.quiet_end and local_t >= pr.quiet_start and local_t < pr.quiet_end) then
    return 'quiet_hours';
  end if;

  if p_judges_activity then
    if is_resting(p_user, (now() at time zone coalesce(tz, 'UTC'))::date) then return 'resting'; end if;
    select bool_or(last_synced_at > now() - interval '3 hours') into fresh
      from activity_sync_state where user_id = p_user and source <> 'simulated';
    if not coalesce(fresh, false) then return 'stale_data'; end if;   -- never judge stale data
  end if;

  select count(*) into today_n from messages
    where user_id = p_user and direction = 'out' and kind <> 'chat'
      and created_at > now() - interval '24 hours';
  if today_n >= (case pr.frequency when 'quiet' then 1 when 'normal' then 2 else 3 end) then
    return 'daily_cap';
  end if;

  return null;
end;
$$;
revoke all on function public.can_message(uuid, public.msg_channel, text, boolean) from public, anon, authenticated;
