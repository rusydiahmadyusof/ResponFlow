-- F-050: Mark optional pilot/demo leads

alter table public.leads
  add column if not exists is_demo boolean not null default false;

comment on column public.leads.is_demo is 'Sample data loaded for onboarding; safe to delete.';

create index if not exists leads_owner_demo_idx on public.leads (owner_id, is_demo)
  where is_demo = true;
