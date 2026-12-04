-- Keep anonymized telemetry aggregates behind the existing admin access gate.
-- Learners can submit events, but cannot query the monitoring dashboard directly.

drop policy if exists "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates;
revoke all on table public.client_error_aggregates from public, anon, authenticated;

create or replace function public.get_admin_client_errors(p_admin_code text)
returns table (
  fingerprint text,
  event_type text,
  error_name text,
  page text,
  resource text,
  http_status integer,
  browser text,
  device text,
  app_version text,
  bucket_start timestamptz,
  occurrences integer
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null or p_admin_code is distinct from '0705' then
    raise exception 'Not authorized';
  end if;

  return query
    select
      e.fingerprint, e.event_type, e.error_name, e.page, e.resource,
      e.http_status, e.browser, e.device, e.app_version,
      e.bucket_start, e.occurrences
    from public.client_error_aggregates as e
    where e.bucket_start >= now() - interval '7 days'
    order by e.bucket_start desc
    limit 5000;
end;
$$;

revoke all on function public.get_admin_client_errors(text) from public, anon;
grant execute on function public.get_admin_client_errors(text) to authenticated;
