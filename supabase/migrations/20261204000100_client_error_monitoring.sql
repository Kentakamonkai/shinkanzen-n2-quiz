-- Privacy-conscious client error monitoring.
-- Raw events are visible only to their submitting account; the dashboard reads
-- a separate aggregate table that contains no user identifiers or user content.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.client_error_events (
  id bigint generated always as identity primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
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

create table if not exists public.client_error_aggregates (
  fingerprint text not null,
  event_type text not null,
  error_name text not null,
  page text not null,
  resource text not null default '',
  http_status integer,
  browser text not null,
  device text not null,
  app_version text not null,
  bucket_start timestamptz not null,
  occurrences integer not null default 1 check (occurrences > 0),
  primary key (fingerprint, bucket_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Learners can submit their own technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

create index if not exists client_error_events_user_created_idx
  on public.client_error_events (user_id, created_at desc);
create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.enforce_client_error_rate_limit()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or new.user_id is distinct from auth.uid() then
    raise exception 'Authentication required';
  end if;
  if (
    select count(*)
    from public.client_error_events e
    where e.user_id = auth.uid()
      and e.created_at > now() - interval '15 minutes'
  ) >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;
  return new;
end;
$$;

create or replace function private.aggregate_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.client_error_aggregates (
    fingerprint, event_type, error_name, page, resource, http_status,
    browser, device, app_version, bucket_start, occurrences
  ) values (
    new.fingerprint, new.event_type, new.error_name, new.page, new.resource,
    new.http_status, new.browser, new.device, new.app_version,
    date_trunc('minute', new.created_at), 1
  )
  on conflict (fingerprint, bucket_start) do update
    set occurrences = public.client_error_aggregates.occurrences + 1;
  return new;
end;
$$;

revoke all on function private.enforce_client_error_rate_limit() from public, anon, authenticated;
revoke all on function private.aggregate_client_error() from public, anon, authenticated;

drop trigger if exists client_error_rate_limit on public.client_error_events;
create trigger client_error_rate_limit
  before insert on public.client_error_events
  for each row execute function private.enforce_client_error_rate_limit();

drop trigger if exists client_error_aggregate on public.client_error_events;
create trigger client_error_aggregate
  after insert on public.client_error_events
  for each row execute function private.aggregate_client_error();

comment on table public.client_error_events is
  'Raw technical telemetry. No raw messages, stack traces, query strings, IP addresses, nicknames or learner content.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates used by the technical monitoring dashboard.';
