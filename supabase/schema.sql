-- MY MONEY FLOW Supabase schema
-- Safe to re-run. Does not execute automatically.
-- This script replaces ALL policies on these two application tables
-- and grants authenticated users only SELECT, INSERT, UPDATE and
-- DELETE (DELETE exists so a user can erase their own data/account).
-- RLS policies restrict every operation to the signed-in user's own rows.
-- IMPORTANT: this file does not run by itself. The project owner must
-- run it in the Supabase dashboard SQL editor for production to match.
-- Until the updated script has been run there, account deletion in the
-- app cannot complete and the app says so instead of pretending.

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

-- Remove every existing policy on these tables. PostgreSQL combines
-- permissive policies with OR, so leaving an old broad policy in place
-- could weaken the user_id checks below.
do $$
declare
  policy_row record;
begin
  for policy_row in
    select schemaname, tablename, policyname
    from pg_policies
    where schemaname = 'public'
      and tablename in ('budgets', 'financial_toolkits')
  loop
    execute format(
      'drop policy if exists %I on %I.%I',
      policy_row.policyname,
      policy_row.schemaname,
      policy_row.tablename
    );
  end loop;
end
$$;

create policy "Users can read their own budgets"
  on public.budgets for select to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own budgets"
  on public.budgets for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own budgets"
  on public.budgets for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can view their own toolkit"
  on public.financial_toolkits for select to authenticated
  using (auth.uid() = user_id);

create policy "Users can insert their own toolkit"
  on public.financial_toolkits for insert to authenticated
  with check (auth.uid() = user_id);

create policy "Users can update their own toolkit"
  on public.financial_toolkits for update to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users can delete their own budgets"
  on public.budgets for delete to authenticated
  using (auth.uid() = user_id);

create policy "Users can delete their own toolkit"
  on public.financial_toolkits for delete to authenticated
  using (auth.uid() = user_id);

-- Remove any inherited or previously granted table privileges first.
-- Authenticated users get DELETE on their own rows only (enforced by
-- the policies above) so account/data deletion works from the app.
-- TRUNCATE and every anon/public privilege stay revoked.
revoke all privileges on table public.budgets from public, anon, authenticated;
revoke all privileges on table public.financial_toolkits from public, anon, authenticated;

grant select, insert, update, delete on table public.budgets to authenticated;
grant select, insert, update, delete on table public.financial_toolkits to authenticated;

-- Self-service account deletion without exposing a service-role key to
-- the browser. SECURITY DEFINER lets the function remove the caller's
-- auth.users row; the budgets/financial_toolkits rows follow through
-- their ON DELETE CASCADE foreign keys. The function can only ever
-- delete the signed-in caller: the id comes from auth.uid(), never
-- from a parameter.
create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  caller_id uuid := auth.uid();
begin
  if caller_id is null then
    raise exception 'Not authenticated';
  end if;

  delete from auth.users where id = caller_id;
end;
$$;

revoke all privileges on function public.delete_own_account() from public, anon;
grant execute on function public.delete_own_account() to authenticated;
