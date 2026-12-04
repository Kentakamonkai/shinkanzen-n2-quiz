-- Privacy-conscious client error monitoring.
-- The ingest trigger validates and aggregates events but returns NULL, so raw
-- browser events are never persisted. The dashboard reads only anonymized counts.

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists public.client_error_events (
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  event_type text not null check (event_type in (
    'javascript_error', 'unhandled_rejection', 'resource_load_failure',
    'http_failure', 'supabase_sync_error', 'player_profile_error',
    'pwa_update_error', 'service_worker_error'
  )),
  error_name text not null check (error_name ~ '^[A-Za-z][A-Za-z0-9]{0,39}
  page text not null check (page ~ '^[A-Za-z0-9/_-]{1,80}
  resource text not null default '' check (resource ~ '^[A-Za-z0-9._:-]{0,120}
  http_status integer check (http_status between 100 and 599),
  browser text not null check (browser ~ '^(Chrome|Edge|Firefox|Safari|Samsung Internet|Other)( [0-9]{1,3})?
  device text not null check (device in ('mobile', 'tablet', 'desktop')),
  app_version text not null check (app_version ~ '^[A-Za-z0-9._-]{1,50}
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
),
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

create table if not exists private.client_error_rate_limits (
  user_id uuid not null,
  window_start timestamptz not null,
  events integer not null default 0,
  primary key (user_id, window_start)
);

alter table public.client_error_events enable row level security;
alter table public.client_error_aggregates enable row level security;

revoke all on table public.client_error_events from anon, authenticated;
grant insert (
  event_type, error_name, page, resource, http_status,
  browser, device, app_version, fingerprint
) on public.client_error_events to authenticated;

create policy "Authenticated learners can submit technical events"
  on public.client_error_events
  for insert to authenticated
  with check (user_id = (select auth.uid()));

revoke all on table public.client_error_aggregates from anon, authenticated;
grant select on public.client_error_aggregates to authenticated;

create policy "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates
  for select to authenticated
  using (true);

revoke all on table private.client_error_rate_limits from public, anon, authenticated;

create index if not exists client_error_aggregates_bucket_idx
  on public.client_error_aggregates (bucket_start desc);

create or replace function private.ingest_client_error()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_window timestamptz := date_trunc('minute', now());
  v_recent integer;
begin
  if v_user_id is null or new.user_id is distinct from v_user_id then
    raise exception 'Authentication required';
  end if;

  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(v_user_id::text, 0));

  delete from private.client_error_rate_limits
  where window_start < now() - interval '30 minutes';

  select coalesce(sum(l.events), 0)::integer
    into v_recent
  from private.client_error_rate_limits l
  where l.user_id = v_user_id
    and l.window_start >= now() - interval '15 minutes';

  if v_recent >= 30 then
    raise exception 'Client error reporting rate limit exceeded';
  end if;

  insert into private.client_error_rate_limits (user_id, window_start, events)
  values (v_user_id, v_window, 1)
  on conflict (user_id, window_start) do update
    set events = private.client_error_rate_limits.events + 1;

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

  -- Do not persist the raw event row; only the anonymized aggregate survives.
  return null;
end;
$$;

revoke all on function private.ingest_client_error() from public, anon, authenticated;

drop trigger if exists client_error_ingest on public.client_error_events;
create trigger client_error_ingest
  before insert on public.client_error_events
  for each row execute function private.ingest_client_error();

comment on table public.client_error_events is
  'Transient ingestion surface. A private trigger aggregates and discards each raw event; no raw browser event is stored.';
comment on table public.client_error_aggregates is
  'Anonymized minute-bucket aggregates only; no user identifiers or learner content.';
