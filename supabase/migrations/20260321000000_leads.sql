-- F-010: Lead data model (Supabase / Postgres)
-- Apply via Supabase SQL editor or: supabase db push

create extension if not exists "pgcrypto";

do $$ begin
  create type public.lead_stage as enum (
    'new',
    'contacted',
    'follow_up',
    'won',
    'lost'
  );
exception
  when duplicate_object then null;
end $$;

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  workspace_id uuid null,
  name text not null,
  phone text not null,
  source text null,
  stage public.lead_stage not null default 'new',
  follow_up_at timestamptz null,
  value_estimate numeric(12, 2) null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint leads_name_not_blank check (char_length(trim(name)) > 0),
  constraint leads_phone_not_blank check (char_length(trim(phone)) > 0)
);

create index if not exists leads_owner_id_idx on public.leads (owner_id);
create index if not exists leads_owner_stage_idx on public.leads (owner_id, stage);
create index if not exists leads_owner_follow_up_idx on public.leads (owner_id, follow_up_at);

alter table public.leads enable row level security;

drop policy if exists "Users manage own leads" on public.leads;
create policy "Users manage own leads"
  on public.leads
  for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create or replace function public.set_leads_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at
  before update on public.leads
  for each row
  execute function public.set_leads_updated_at();
