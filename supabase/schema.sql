-- MY MONEY FLOW Supabase schema
-- Run in Supabase SQL Editor. Safe to re-run.
-- RLS is the primary user-data isolation boundary.

create table if not exists public.budgets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null default 'My monthly budget',
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique(user_id, name)
);

create table if not exists public.financial_toolkits (
  user_id uuid primary key references auth.users(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.budgets enable row level security;
alter table public.financial_toolkits enable row level security;

drop policy if exists "Users can read their own budgets" on public.budgets;
drop policy if exists "Users can insert their own budgets" on public.budgets;
drop policy if exists "Users can update their own budgets" on public.budgets;
drop policy if exists "Users can delete their own budgets" on public.budgets;

create policy "Users can read their own budgets" on public.budgets
  for select to authenticated using (auth.uid() = user_id);
create policy "Users can insert their own budgets" on public.budgets
  for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can update their own budgets" on public.budgets
  for update to authenticated using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create policy "Users can delete their own budgets" on public.budgets
  for delete to authenticated using (auth.uid() = user_id);

drop policy if exists "Users can view their own toolkit" on public.financial_toolkits;
drop policy if exists "Users can insert their own toolkit" on public.financial_toolkits;
drop policy if exists "Users can update their own toolkit" on public.financial_toolkits;
drop policy if exists "Users can delete their own toolkit" on public.financial_toolkits;

create policy "Users can view their own toolkit" on public.financial_toolkits
  for select to authenticated using (auth.uid() = user_id);
create policy "Users can insert their own toolkit" on public.financial_toolkits
  for insert to authenticated with check (auth.uid() = user_id);
create policy "Users can update their own toolkit" on public.financial_toolkits
  for update to authenticated using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
create policy "Users can delete their own toolkit" on public.financial_toolkits
  for delete to authenticated using (auth.uid() = user_id);

grant select, insert, update, delete on public.budgets to authenticated;
grant select, insert, update, delete on public.financial_toolkits to authenticated;
revoke all on public.budgets from anon;
revoke all on public.financial_toolkits from anon;
