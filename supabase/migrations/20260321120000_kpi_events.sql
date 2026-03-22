-- F-041: KPI tracking — structured follow-up completion timing for analysis

create table if not exists public.kpi_events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  lead_id uuid references public.leads (id) on delete set null,
  event_type text not null default 'follow_up_completed',
  due_at timestamptz null,
  completed_at timestamptz not null,
  on_time boolean null,
  payload jsonb null,
  created_at timestamptz not null default now()
);

comment on table public.kpi_events is 'Pilot KPI events; follow_up_completed uses due_at = prior follow_up_at before completion.';
comment on column public.kpi_events.due_at is 'Scheduled follow-up instant before user action (null if none).';
comment on column public.kpi_events.on_time is 'True if completed_at <= due_at when due_at is set; null if no due_at.';

create index if not exists kpi_events_owner_completed_idx
  on public.kpi_events (owner_id, completed_at desc);
create index if not exists kpi_events_owner_type_idx
  on public.kpi_events (owner_id, event_type);

alter table public.kpi_events enable row level security;

drop policy if exists "KPI events own rows" on public.kpi_events;
create policy "KPI events own rows"
  on public.kpi_events
  for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);
