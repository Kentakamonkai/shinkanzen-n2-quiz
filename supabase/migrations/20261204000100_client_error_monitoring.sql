-- Privacy-conscious client error monitoring.
-- Never store raw messages, stack traces, query strings, nicknames, IP addresses or user content.

create table if not exists public.client_error_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  event_type text not null check (event_type in (
    'javascript_error', 'unhandled_rejection', 'resource_load_failure',
    'http_failure', 'supabase_sync_error', 'player_profile_error',
    'pwa_update_error', 'service_worker_error'
  )),
  error_name text not null check (char_length(error_name) between 1 and 60),
  page text not null check (char_length(page) between 1 and 80),
  resource text not null default '' check (char_length(resource) <= 120),
  http_status integer check (http_status between 100 and 599),
  browser text not null check (char_length(browser) between 1 and 50),
  device text not null check (device in ('mobile', 'tablet', 'desktop')),
  app_version text not null check (char_length(app_version) between 1 and 50),
  fingerprint text not null check (fingerprint ~ '^[a-f0-9]{8}$'),
  created_at timestamptz not null default now()
);

alter table public.client_error_events enable row level security;
revoke all on table public.client_error_events from anon, authenticated;
create index if not exists client_error_events_user_created_idx
  on public.client_error_events (user_id, created_at desc);
create index if not exists client_error_events_created_idx
  on public.client_error_events (created_at desc);

create or replace function public.record_client_error(p_event jsonb)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_type text := coalesce(p_event->>'event_type', '');
  v_name text := left(coalesce(p_event->>'error_name', 'Error'), 60);
  v_page text := left(coalesce(p_event->>'page', '/'), 80);
  v_resource text := left(coalesce(p_event->>'resource', ''), 120);
  v_browser text := left(coalesce(p_event->>'browser', 'Other'), 50);
  v_device text := coalesce(p_event->>'device', '');
  v_version text := left(coalesce(p_event->>'app_version', 'unknown'), 50);
  v_fingerprint text := coalesce(p_event->>'fingerprint', '');
  v_status integer;
begin
  if v_user_id is null then raise exception 'Authentication required'; end if;
  if v_type not in (
    'javascript_error', 'unhandled_rejection', 'resource_load_failure',
    'http_failure', 'supabase_sync_error', 'player_profile_error',
    'pwa_update_error', 'service_worker_error'
  ) then raise exception 'Invalid error event type'; end if;
  if v_device not in ('mobile', 'tablet', 'desktop') then raise exception 'Invalid device'; end if;
  if v_fingerprint !~ '^[a-f0-9]{8}$' then raise exception 'Invalid fingerprint'; end if;
  if v_name = '' or v_page = '' or v_browser = '' or v_version = '' then
    raise exception 'Required monitoring fields are missing';
  end if;
  if coalesce(p_event->>'http_status', '') ~ '^[0-9]{3}$' then
    v_status := (p_event->>'http_status')::integer;
    if v_status not between 100 and 599 then v_status := null; end if;
  end if;

  if (select count(*) from public.client_error_events
      where user_id = v_user_id and created_at > now() - interval '15 minutes') >= 30 then
    return false;
  end if;

  insert into public.client_error_events (
    user_id, event_type, error_name, page, resource, http_status,
    browser, device, app_version, fingerprint
  ) values (
    v_user_id, v_type, v_name, v_page, v_resource, v_status,
    v_browser, v_device, v_version, v_fingerprint
  );
  return true;
end;
$$;

create or replace function public.get_admin_client_errors(p_admin_code text)
returns table (
  event_type text,
  error_name text,
  page text,
  resource text,
  http_status integer,
  browser text,
  device text,
  app_version text,
  fingerprint text,
  occurrences bigint,
  recent_15m bigint,
  first_seen timestamptz,
  last_seen timestamptz,
  severity text
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if p_admin_code is distinct from '0705' then
    raise exception 'Not authorized';
  end if;

  return query
    select e.event_type, e.error_name, e.page, e.resource, e.http_status,
           e.browser, e.device, e.app_version, e.fingerprint,
           count(*)::bigint,
           count(*) filter (where e.created_at >= now() - interval '15 minutes')::bigint,
           min(e.created_at), max(e.created_at),
           case
             when count(*) filter (where e.created_at >= now() - interval '15 minutes') >= 5 then 'critical'
             when count(*) filter (where e.created_at >= now() - interval '15 minutes') >= 2 then 'warning'
             else 'info'
           end
    from public.client_error_events e
    where e.created_at >= now() - interval '7 days'
    group by e.event_type, e.error_name, e.page, e.resource, e.http_status,
             e.browser, e.device, e.app_version, e.fingerprint
    order by count(*) filter (where e.created_at >= now() - interval '15 minutes') desc,
             max(e.created_at) desc
    limit 100;
end;
$$;

revoke all on function public.record_client_error(jsonb) from public, anon;
revoke all on function public.get_admin_client_errors(text) from public, anon;
grant execute on function public.record_client_error(jsonb) to authenticated;
grant execute on function public.get_admin_client_errors(text) to authenticated;
