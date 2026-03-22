-- F-101: Workspaces, members (owner | member), invite links; leads shared by workspace.

-- --- Tables ---
create table if not exists public.workspaces (
  id uuid primary key default gen_random_uuid(),
  name text not null default 'Workspace',
  created_at timestamptz not null default now()
);

create table if not exists public.workspace_members (
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  user_id uuid not null references auth.users (id) on delete cascade,
  role text not null check (role in ('owner', 'member')),
  created_at timestamptz not null default now(),
  primary key (workspace_id, user_id)
);

create index if not exists workspace_members_user_idx
  on public.workspace_members (user_id);

create table if not exists public.workspace_invites (
  id uuid primary key default gen_random_uuid(),
  workspace_id uuid not null references public.workspaces (id) on delete cascade,
  token uuid not null default gen_random_uuid() unique,
  created_by uuid not null references auth.users (id) on delete cascade,
  expires_at timestamptz not null,
  accepted_at timestamptz null,
  accepted_by uuid null references auth.users (id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists workspace_invites_token_idx
  on public.workspace_invites (token);

-- --- Profiles: active workspace context ---
alter table public.profiles
  add column if not exists active_workspace_id uuid references public.workspaces (id);

-- --- Denormalized workspace on activity / KPI (for RLS + queries) ---
alter table public.activity_logs
  add column if not exists workspace_id uuid references public.workspaces (id);

alter table public.kpi_events
  add column if not exists workspace_id uuid references public.workspaces (id);

-- --- Backfill workspaces for existing lead owners ---
do $$
declare
  r record;
  ws uuid;
begin
  for r in select distinct owner_id as uid from public.leads
  loop
    select wm.workspace_id into ws
    from public.workspace_members wm
    where wm.user_id = r.uid and wm.role = 'owner'
    limit 1;

    if ws is null then
      ws := gen_random_uuid();
      insert into public.workspaces (id, name) values (ws, 'Workspace');
      insert into public.workspace_members (workspace_id, user_id, role)
        values (ws, r.uid, 'owner');
    end if;

    update public.leads
    set workspace_id = ws
    where owner_id = r.uid and workspace_id is null;
  end loop;
end $$;

-- Profiles that never had leads: create a personal workspace
do $$
declare
  r record;
  ws uuid;
begin
  for r in
    select p.id as uid
    from public.profiles p
    where not exists (
      select 1 from public.workspace_members wm where wm.user_id = p.id
    )
  loop
    ws := gen_random_uuid();
    insert into public.workspaces (id, name) values (ws, 'Workspace');
    insert into public.workspace_members (workspace_id, user_id, role)
      values (ws, r.uid, 'owner');
  end loop;
end $$;

-- Point profiles at an owned workspace
update public.profiles p
set active_workspace_id = (
  select wm.workspace_id
  from public.workspace_members wm
  where wm.user_id = p.id and wm.role = 'owner'
  order by wm.created_at asc
  limit 1
)
where p.active_workspace_id is null;

-- Fail fast if any lead still lacks workspace
alter table public.leads
  alter column workspace_id set not null;

-- Backfill activity / KPI workspace_id from leads
update public.activity_logs a
set workspace_id = l.workspace_id
from public.leads l
where a.lead_id = l.id and a.workspace_id is null;

update public.kpi_events k
set workspace_id = l.workspace_id
from public.leads l
where k.lead_id = l.id and k.workspace_id is null;

-- --- New profile → workspace (SECURITY DEFINER) ---
create or replace function public.handle_new_profile_workspace()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  ws uuid := gen_random_uuid();
begin
  insert into public.workspaces (id, name) values (ws, 'Workspace');
  insert into public.workspace_members (workspace_id, user_id, role)
    values (ws, new.id, 'owner');
  update public.profiles
  set active_workspace_id = ws
  where id = new.id;
  return new;
end;
$$;

drop trigger if exists trg_profile_workspace on public.profiles;
create trigger trg_profile_workspace
  after insert on public.profiles
  for each row
  execute procedure public.handle_new_profile_workspace();

-- --- Switch active workspace (client-safe) ---
create or replace function public.set_active_workspace(p_workspace_id uuid)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;
  if not exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = p_workspace_id and wm.user_id = uid
  ) then
    raise exception 'not a member of workspace';
  end if;
  update public.profiles
  set active_workspace_id = p_workspace_id
  where id = uid;
end;
$$;

grant execute on function public.set_active_workspace(uuid) to authenticated;

-- --- Accept invite (add member) ---
create or replace function public.accept_workspace_invite(p_token uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  inv public.workspace_invites%rowtype;
  uid uuid := auth.uid();
begin
  if uid is null then
    return jsonb_build_object('ok', false, 'error', 'not_authenticated');
  end if;

  select * into inv
  from public.workspace_invites
  where token = p_token
  for update;

  if not found then
    return jsonb_build_object('ok', false, 'error', 'invalid_token');
  end if;

  if inv.accepted_at is not null then
    return jsonb_build_object('ok', false, 'error', 'already_used');
  end if;

  if inv.expires_at < now() then
    return jsonb_build_object('ok', false, 'error', 'expired');
  end if;

  if exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = inv.workspace_id and wm.user_id = uid
  ) then
    update public.workspace_invites
    set accepted_at = now(), accepted_by = uid
    where id = inv.id;
    return jsonb_build_object('ok', true, 'workspace_id', inv.workspace_id);
  end if;

  insert into public.workspace_members (workspace_id, user_id, role)
  values (inv.workspace_id, uid, 'member');

  update public.workspace_invites
  set accepted_at = now(), accepted_by = uid
  where id = inv.id;

  return jsonb_build_object('ok', true, 'workspace_id', inv.workspace_id);
end;
$$;

grant execute on function public.accept_workspace_invite(uuid) to authenticated;

-- Lead quota for active workspace (owner's plan; keep limits in sync with lib/billing/plan.ts)
create or replace function public.workspace_lead_quota(p_workspace_id uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
  owner_plan text;
  owner_user uuid;
  used_count int;
  lim int;
begin
  if uid is null then
    raise exception 'not authenticated';
  end if;

  if not exists (
    select 1 from public.workspace_members wm
    where wm.workspace_id = p_workspace_id and wm.user_id = uid
  ) then
    raise exception 'forbidden';
  end if;

  select wm.user_id, p.plan
  into owner_user, owner_plan
  from public.workspace_members wm
  join public.profiles p on p.id = wm.user_id
  where wm.workspace_id = p_workspace_id and wm.role = 'owner'
  limit 1;

  select count(*)::int into used_count
  from public.leads
  where workspace_id = p_workspace_id;

  lim := case coalesce(owner_plan, 'free')
    when 'pilot' then 2000
    when 'pro' then 50000
    else 75
  end;

  return jsonb_build_object(
    'plan', coalesce(owner_plan, 'free'),
    'limit', lim,
    'used', used_count,
    'owner_id', owner_user
  );
end;
$$;

grant execute on function public.workspace_lead_quota(uuid) to authenticated;

-- --- RLS: workspaces ---
alter table public.workspaces enable row level security;

drop policy if exists "workspaces_select_member" on public.workspaces;
create policy "workspaces_select_member"
  on public.workspaces
  for select
  using (
    exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = workspaces.id and wm.user_id = auth.uid()
    )
  );

-- --- RLS: workspace_members ---
alter table public.workspace_members enable row level security;

drop policy if exists "wm_select" on public.workspace_members;
create policy "wm_select"
  on public.workspace_members
  for select
  using (
    exists (
      select 1 from public.workspace_members me
      where me.workspace_id = workspace_members.workspace_id
        and me.user_id = auth.uid()
    )
  );

drop policy if exists "wm_delete" on public.workspace_members;
create policy "wm_delete"
  on public.workspace_members
  for delete
  using (
    (
      workspace_members.user_id = auth.uid()
      and workspace_members.role = 'member'
    )
    or (
      exists (
        select 1 from public.workspace_members me
        where me.workspace_id = workspace_members.workspace_id
          and me.user_id = auth.uid()
          and me.role = 'owner'
      )
      and workspace_members.role = 'member'
    )
  );

-- --- RLS: workspace_invites ---
alter table public.workspace_invites enable row level security;

drop policy if exists "wi_select_owner" on public.workspace_invites;
create policy "wi_select_owner"
  on public.workspace_invites
  for select
  using (
    exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = workspace_invites.workspace_id
        and wm.user_id = auth.uid()
        and wm.role = 'owner'
    )
  );

drop policy if exists "wi_insert_owner" on public.workspace_invites;
create policy "wi_insert_owner"
  on public.workspace_invites
  for insert
  with check (
    created_by = auth.uid()
    and exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = workspace_invites.workspace_id
        and wm.user_id = auth.uid()
        and wm.role = 'owner'
    )
  );

-- --- Leads: workspace membership ---
drop policy if exists "Users manage own leads" on public.leads;
create policy "Workspace members manage leads"
  on public.leads
  for all
  using (
    exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = leads.workspace_id and wm.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.workspace_members wm
      where wm.workspace_id = leads.workspace_id and wm.user_id = auth.uid()
    )
    and workspace_id is not null
  );

-- --- lead_notes ---
drop policy if exists "Notes on own leads" on public.lead_notes;
create policy "Notes on workspace leads"
  on public.lead_notes
  for all
  using (
    exists (
      select 1 from public.leads l
      join public.workspace_members wm on wm.workspace_id = l.workspace_id
      where l.id = lead_notes.lead_id and wm.user_id = auth.uid()
    )
  )
  with check (
    author_id = auth.uid()
    and exists (
      select 1 from public.leads l
      join public.workspace_members wm on wm.workspace_id = l.workspace_id
      where l.id = lead_notes.lead_id and wm.user_id = auth.uid()
    )
  );

-- --- activity_logs ---
drop policy if exists "Activity own rows" on public.activity_logs;
create policy "Activity workspace select"
  on public.activity_logs
  for select
  using (
    (
      workspace_id is not null
      and exists (
        select 1 from public.workspace_members wm
        where wm.workspace_id = activity_logs.workspace_id
          and wm.user_id = auth.uid()
      )
    )
    or (workspace_id is null and auth.uid() = owner_id)
  );

create policy "Activity workspace insert"
  on public.activity_logs
  for insert
  with check (
    auth.uid() = owner_id
    and (
      (
        workspace_id is not null
        and exists (
          select 1 from public.workspace_members wm
          where wm.workspace_id = activity_logs.workspace_id
            and wm.user_id = auth.uid()
        )
      )
      or workspace_id is null
    )
  );

create policy "Activity workspace delete"
  on public.activity_logs
  for delete
  using (
    (
      workspace_id is not null
      and exists (
        select 1 from public.workspace_members wm
        where wm.workspace_id = activity_logs.workspace_id
          and wm.user_id = auth.uid()
      )
    )
    or (workspace_id is null and auth.uid() = owner_id)
  );

-- --- kpi_events ---
drop policy if exists "KPI events own rows" on public.kpi_events;
create policy "KPI workspace select"
  on public.kpi_events
  for select
  using (
    (
      workspace_id is not null
      and exists (
        select 1 from public.workspace_members wm
        where wm.workspace_id = kpi_events.workspace_id
          and wm.user_id = auth.uid()
      )
    )
    or (workspace_id is null and auth.uid() = owner_id)
  );

create policy "KPI workspace insert"
  on public.kpi_events
  for insert
  with check (
    auth.uid() = owner_id
    and (
      (
        workspace_id is not null
        and exists (
          select 1 from public.workspace_members wm
          where wm.workspace_id = kpi_events.workspace_id
            and wm.user_id = auth.uid()
        )
      )
      or workspace_id is null
    )
  );

create policy "KPI workspace delete"
  on public.kpi_events
  for delete
  using (
    (
      workspace_id is not null
      and exists (
        select 1 from public.workspace_members wm
        where wm.workspace_id = kpi_events.workspace_id
          and wm.user_id = auth.uid()
      )
    )
    or (workspace_id is null and auth.uid() = owner_id)
  );

grant select on public.workspaces to authenticated;
grant select, delete on public.workspace_members to authenticated;
grant select, insert on public.workspace_invites to authenticated;
