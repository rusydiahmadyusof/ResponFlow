-- F-102: Daily email digest preference (opt-in). Sending runs via /api/cron/digest + Resend.

alter table public.profiles
  add column if not exists digest_enabled boolean not null default false;

alter table public.profiles
  add column if not exists digest_last_sent_at timestamptz null;

comment on column public.profiles.digest_enabled is 'Opt-in daily follow-up summary email (Asia/Kuala_Lumpur counts).';
comment on column public.profiles.digest_last_sent_at is 'Last successful digest send (cron updates; service role).';

create or replace function public.set_digest_enabled(p_enabled boolean)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'not authenticated';
  end if;
  update public.profiles
  set digest_enabled = p_enabled,
      updated_at = now()
  where id = auth.uid();
end;
$$;

grant execute on function public.set_digest_enabled(boolean) to authenticated;
