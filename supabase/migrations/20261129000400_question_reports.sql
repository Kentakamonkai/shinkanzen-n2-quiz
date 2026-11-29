-- Question reports: learner-submitted, context-rich issue reports.
create table if not exists public.question_reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null default auth.uid(),
  subject_id text not null,
  question_key text not null,
  question_prompt text not null default '',
  question_choices jsonb not null default '[]'::jsonb,
  correct_answer text not null default '',
  selected_answer text not null default '',
  translation text not null default '',
  language text not null default 'en',
  question_number integer,
  session_id text not null default '',
  issue_details text not null,
  browser_info text not null default '',
  status text not null default 'new' check (status in ('new','reviewing','resolved','dismissed')),
  created_at timestamptz not null default now()
);

alter table public.question_reports enable row level security;
revoke all on public.question_reports from anon, authenticated;
grant usage, select on sequence public.question_reports_id_seq to service_role;

create or replace function public.submit_question_report(p_payload jsonb)
returns boolean
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  v_user uuid := auth.uid();
  v_details text := left(trim(coalesce(p_payload->>'issue_details','')),2000);
begin
  if v_user is null then raise exception 'Authentication required'; end if;
  if v_details = '' then raise exception 'A report description is required'; end if;
  insert into public.question_reports (
    reporter_id, subject_id, question_key, question_prompt, question_choices,
    correct_answer, selected_answer, translation, language, question_number,
    session_id, issue_details, browser_info
  ) values (
    v_user,
    left(coalesce(p_payload->>'subject_id','unknown'),80),
    left(coalesce(p_payload->>'question_key','unknown'),220),
    left(coalesce(p_payload->>'question_prompt',''),1200),
    case when jsonb_typeof(p_payload->'question_choices')='array' then p_payload->'question_choices' else '[]'::jsonb end,
    left(coalesce(p_payload->>'correct_answer',''),500),
    left(coalesce(p_payload->>'selected_answer',''),500),
    left(coalesce(p_payload->>'translation',''),1500),
    left(coalesce(p_payload->>'language','en'),12),
    case when coalesce(p_payload->>'question_number','') ~ '^[0-9]+$' then (p_payload->>'question_number')::integer else null end,
    left(coalesce(p_payload->>'session_id',''),120),
    v_details,
    left(coalesce(p_payload->>'browser_info',''),500)
  );
  return true;
end;
$$;

create or replace function public.get_admin_question_reports(p_admin_code text)
returns setof jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if p_admin_code is distinct from '0705' then
    raise exception 'Not authorized';
  end if;
  return query
    select jsonb_build_object(
      'id',r.id,'subject_id',r.subject_id,'question_key',r.question_key,
      'question_prompt',r.question_prompt,'question_choices',r.question_choices,
      'correct_answer',r.correct_answer,'selected_answer',r.selected_answer,
      'translation',r.translation,'language',r.language,'question_number',r.question_number,
      'session_id',r.session_id,'issue_details',r.issue_details,'browser_info',r.browser_info,
      'status',r.status,'created_at',r.created_at
    )
    from public.question_reports r
    order by r.created_at desc
    limit 250;
end;
$$;

revoke all on function public.submit_question_report(jsonb) from public;
revoke all on function public.get_admin_question_reports(text) from public;
grant execute on function public.submit_question_report(jsonb) to anon, authenticated;
grant execute on function public.get_admin_question_reports(text) to anon, authenticated;
