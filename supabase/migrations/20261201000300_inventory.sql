-- STEPPAH · migration 0003 · shop, inventory, habitats, furniture placement (Phase 4)

create type public.item_category as enum (
  'furniture', 'wallpaper', 'flooring', 'hat', 'clothing', 'toy', 'decoration', 'habitat'
);

create table public.items (
  id           text primary key check (id ~ '^[a-z0-9_]{2,60}$'),
  name         text not null,
  category     public.item_category not null,
  price        integer not null check (price >= 0),
  sprite_key   text not null,
  footprint_w  smallint not null default 1 check (footprint_w between 1 and 8),
  footprint_h  smallint not null default 1 check (footprint_h between 1 and 8),
  is_seasonal  boolean not null default false,
  available_from  date,
  available_to    date,
  is_released  boolean not null default true
);

alter table public.items enable row level security;
create policy items_read_all on public.items for select using (is_released);

create table public.inventory (
  user_id      uuid not null references public.profiles (id) on delete cascade,
  item_id      text not null references public.items (id),
  quantity     integer not null default 1 check (quantity >= 0),
  acquired_at  timestamptz not null default now(),
  primary key (user_id, item_id)
);

alter table public.inventory enable row level security;
create policy inventory_select_own on public.inventory
  for select using (user_id = auth.uid());
-- Inventory changes only through purchase_item() / reward functions.

create table public.habitats (
  id                 uuid primary key default gen_random_uuid(),
  owner_id           uuid not null references public.profiles (id) on delete cascade,
  habitat_item_id    text references public.items (id),   -- null = starter room
  wallpaper_item_id  text references public.items (id),
  flooring_item_id   text references public.items (id),
  is_primary         boolean not null default false,
  created_at         timestamptz not null default now()
);

create unique index habitats_one_primary on public.habitats (owner_id) where is_primary;
alter table public.habitats enable row level security;
create policy habitats_owner_all on public.habitats
  for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

create table public.placements (
  id          uuid primary key default gen_random_uuid(),
  habitat_id  uuid not null references public.habitats (id) on delete cascade,
  item_id     text not null references public.items (id),
  x           smallint not null check (x between 0 and 31),
  y           smallint not null check (y between 0 and 31),
  rotation    smallint not null default 0 check (rotation in (0, 90, 180, 270)),
  layer       smallint not null default 0
);

alter table public.placements enable row level security;
create policy placements_owner_all on public.placements
  for all
  using (exists (select 1 from public.habitats h where h.id = habitat_id and h.owner_id = auth.uid()))
  with check (exists (select 1 from public.habitats h where h.id = habitat_id and h.owner_id = auth.uid()));

create or replace function public.purchase_item(p_item text)
returns integer   -- new balance
language plpgsql
security definer
set search_path = public
as $$
declare
  uid      uuid := auth.uid();
  v_price  integer;
  v_bal    integer;
begin
  if uid is null then raise exception 'not authenticated'; end if;

  select price into v_price from items
    where id = p_item and is_released
      and (available_from is null or current_date >= available_from)
      and (available_to   is null or current_date <= available_to);
  if v_price is null then raise exception 'item not available'; end if;

  select balance into v_bal from wallets where user_id = uid for update;
  if v_bal < v_price then raise exception 'not enough Gotchi Coins'; end if;

  update wallets set balance = balance - v_price, updated_at = now() where user_id = uid;
  insert into coin_ledger (user_id, delta, reason, ref) values (uid, -v_price, 'purchase', p_item);
  insert into inventory (user_id, item_id, quantity) values (uid, p_item, 1)
    on conflict (user_id, item_id) do update set quantity = inventory.quantity + 1;

  return v_bal - v_price;
end;
$$;

revoke all on function public.purchase_item(text) from public, anon;
grant execute on function public.purchase_item(text) to authenticated;
