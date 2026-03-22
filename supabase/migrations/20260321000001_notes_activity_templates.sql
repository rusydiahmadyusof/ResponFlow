-- F-030 / F-031 / F-032: Notes, activity log, message templates
-- lead_notes

create table if not exists public.lead_notes (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  owner_id uuid not null references auth.users (id) on delete cascade,
  author_id uuid not null references auth.users (id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  constraint lead_notes_body_not_blank check (char_length(trim(body)) > 0)
);

create index if not exists lead_notes_lead_id_idx on public.lead_notes (lead_id);
create index if not exists lead_notes_owner_id_idx on public.lead_notes (owner_id);

alter table public.lead_notes enable row level security;

drop policy if exists "Notes on own leads" on public.lead_notes;
create policy "Notes on own leads"
  on public.lead_notes
  for all
  using (
    auth.uid() = owner_id
    and exists (
      select 1 from public.leads l
      where l.id = lead_id and l.owner_id = auth.uid()
    )
  )
  with check (
    auth.uid() = owner_id
    and exists (
      select 1 from public.leads l
      where l.id = lead_id and l.owner_id = auth.uid()
    )
  );

-- activity_logs (F-031)

create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  lead_id uuid references public.leads (id) on delete set null,
  event_type text not null,
  payload jsonb null,
  created_at timestamptz not null default now()
);

create index if not exists activity_logs_owner_created_idx
  on public.activity_logs (owner_id, created_at desc);
create index if not exists activity_logs_lead_id_idx on public.activity_logs (lead_id);

alter table public.activity_logs enable row level security;

drop policy if exists "Activity own rows" on public.activity_logs;
create policy "Activity own rows"
  on public.activity_logs
  for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

-- message_templates (F-032)

create table if not exists public.message_templates (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  title text not null,
  body text not null,
  lang text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint message_templates_title_not_blank check (char_length(trim(title)) > 0),
  constraint message_templates_body_not_blank check (char_length(trim(body)) > 0),
  constraint message_templates_lang_check check (lang in ('bm', 'en'))
);

create index if not exists message_templates_owner_id_idx on public.message_templates (owner_id);

alter table public.message_templates enable row level security;

drop policy if exists "Templates own rows" on public.message_templates;
create policy "Templates own rows"
  on public.message_templates
  for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create or replace function public.set_message_templates_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists message_templates_set_updated_at on public.message_templates;
create trigger message_templates_set_updated_at
  before update on public.message_templates
  for each row
  execute function public.set_message_templates_updated_at();
