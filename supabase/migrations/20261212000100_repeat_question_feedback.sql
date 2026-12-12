-- Categorize learner reports that explicitly flag a question as erroneous.
alter table public.question_reports add column if not exists report_type text not null default 'problem';
alter table public.question_reports drop constraint if exists question_reports_report_type_check;
alter table public.question_reports add constraint question_reports_report_type_check check (report_type in ('problem','question_error'));

create or replace function public.submit_question_report(p_payload jsonb)
returns boolean language plpgsql security definer set search_path = public, auth as $$
declare v_user uuid := auth.uid(); v_details text := left(trim(coalesce(p_payload->>'issue_details','')),2000); v_type text := coalesce(p_payload->>'report_type','problem');
begin
 if v_user is null then raise exception 'Authentication required'; end if;
 if v_details = '' then raise exception 'A report description is required'; end if;
 if v_type not in ('problem','question_error') then raise exception 'Invalid report type'; end if;
 insert into public.question_reports (reporter_id,subject_id,question_key,question_prompt,question_choices,correct_answer,selected_answer,translation,language,question_number,session_id,issue_details,browser_info,report_type)
 values (v_user,left(coalesce(p_payload->>'subject_id','unknown'),80),left(coalesce(p_payload->>'question_key','unknown'),220),left(coalesce(p_payload->>'question_prompt',''),1200),case when jsonb_typeof(p_payload->'question_choices')='array' then p_payload->'question_choices' else '[]'::jsonb end,left(coalesce(p_payload->>'correct_answer',''),500),left(coalesce(p_payload->>'selected_answer',''),500),left(coalesce(p_payload->>'translation',''),1500),left(coalesce(p_payload->>'language','en'),12),case when coalesce(p_payload->>'question_number','') ~ '^[0-9]+$' then (p_payload->>'question_number')::integer else null end,left(coalesce(p_payload->>'session_id',''),120),v_details,left(coalesce(p_payload->>'browser_info',''),500),v_type);
 return true;
end; $$;

create or replace function public.get_admin_question_reports(p_admin_code text)
returns setof jsonb language plpgsql security definer set search_path = public as $$
begin
 if p_admin_code is distinct from '0705' then raise exception 'Not authorized'; end if;
 return query select jsonb_build_object('id',r.id,'report_type',r.report_type,'subject_id',r.subject_id,'question_key',r.question_key,'question_prompt',r.question_prompt,'question_choices',r.question_choices,'correct_answer',r.correct_answer,'selected_answer',r.selected_answer,'translation',r.translation,'language',r.language,'question_number',r.question_number,'session_id',r.session_id,'issue_details',r.issue_details,'browser_info',r.browser_info,'status',r.status,'created_at',r.created_at) from public.question_reports r order by r.created_at desc limit 250;
end; $$;

revoke all on function public.submit_question_report(jsonb) from public;
revoke all on function public.get_admin_question_reports(text) from public;
grant execute on function public.submit_question_report(jsonb) to anon, authenticated;
grant execute on function public.get_admin_question_reports(text) to anon, authenticated;
notify pgrst, 'reload schema';
