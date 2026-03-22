-- F-100: Lightweight plans (lead limits). Plan changes: SQL (pilot) or Stripe webhook (future).

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  plan text not null default 'free' check (plan in ('free', 'pilot', 'pro')),
  updated_at timestamptz not null default now()
);

comment on table public.profiles is 'One row per user; plan drives soft limits in the app.';
comment on column public.profiles.plan is 'free | pilot | pro — update via service role / SQL / billing webhook only.';

create index if not exists profiles_plan_idx on public.profiles (plan);

alter table public.profiles enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles
  for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles
  for insert
  with check (auth.uid() = id and plan = 'free');

-- No UPDATE policy for authenticated role: prevents self-upgrade. Use dashboard SQL or service role.
