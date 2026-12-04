drop policy if exists "Authenticated users can read anonymized technical aggregates"
  on public.client_error_aggregates;
revoke all on table public.client_error_aggregates from public, anon, authenticated;
