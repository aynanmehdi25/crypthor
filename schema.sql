-- PART 2: Supabase Database Tables

-- Portfolio holdings per user
create table if not exists portfolios (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  coin_id text not null,
  coin_name text not null,
  ticker text not null,
  quantity numeric not null,
  avg_buy_price numeric not null,
  created_at timestamp with time zone default now()
);

-- Watchlist per user
create table if not exists watchlist (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  coin_id text not null,
  ticker text not null,
  coin_name text not null,
  added_at timestamp with time zone default now()
);

-- RLS for portfolios
alter table portfolios enable row level security;

create policy "Users can view own portfolio"
  on portfolios for select
  using (auth.uid() = user_id);

create policy "Users can insert own portfolio"
  on portfolios for insert
  with check (auth.uid() = user_id);

create policy "Users can update own portfolio"
  on portfolios for update
  using (auth.uid() = user_id);

create policy "Users can delete own portfolio"
  on portfolios for delete
  using (auth.uid() = user_id);

-- RLS for watchlist
alter table watchlist enable row level security;

create policy "Users can view own watchlist"
  on watchlist for select
  using (auth.uid() = user_id);

create policy "Users can insert own watchlist"
  on watchlist for insert
  with check (auth.uid() = user_id);

create policy "Users can delete own watchlist"
  on watchlist for delete
  using (auth.uid() = user_id);
