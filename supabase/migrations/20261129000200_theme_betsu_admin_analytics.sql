-- Extend collective analytics for Theme Betsu and the admin dashboard.
-- Only aggregate metrics and anonymized answer events are exposed; no names, emails or user IDs.
alter table public.group_answer_events drop constraint if exists group_answer_events_subject_id_check;
alter table public.group_question_stats drop constraint if exists group_question_stats_subject_id_check;
alter table public.group_session_completions drop constraint if exists group_session_completions_subject_id_check;
alter table public.group_answer_events add constraint group_answer_events_subject_id_check check (subject_id in ('grammar-n2','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji'));
alter table public.group_question_stats add constraint group_question_stats_subject_id_check check (subject_id in ('grammar-n2','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji'));
alter table public.group_session_completions add constraint group_session_completions_subject_id_check check (subject_id in ('grammar-n2','vocabulary','boss-mix','kanji','smart-review','theme-betsu-vocab','theme-betsu-grammar','theme-betsu-kanji'));
create or replace function public.get_group_subject_stats()
returns table(subject_id text,attempts bigint,correct_answers bigint,wrong_answers bigint,error_rate numeric,participants bigint)
language sql stable security definer set search_path=''
as $$
 select stats.subject_id,sum(stats.attempts)::bigint,(sum(stats.attempts)-sum(stats.wrong_answers))::bigint,sum(stats.wrong_answers)::bigint,
 round((sum(stats.wrong_answers)::numeric/nullif(sum(stats.attempts),0))*100,1),count(distinct events.user_id)::bigint
 from public.group_question_stats stats left join public.group_answer_events events
 on events.subject_id=stats.subject_id and events.question_key=stats.question_key
 group by stats.subject_id order by stats.subject_id;
$$;
create or replace function public.get_group_daily_stats(p_days integer default 30)
returns table(day date,answers bigint,correct_answers bigint,wrong_answers bigint,completed_sessions bigint,participants bigint)
language sql stable security definer set search_path=''
as $$
 with days as (select generate_series(current_date-greatest(1,least(coalesce(p_days,30),90))+1,current_date,interval '1 day')::date as day),
 a as (select created_at::date as day,count(*)::bigint as answers,count(*) filter(where is_correct)::bigint as correct_answers,
 count(*) filter(where not is_correct)::bigint as wrong_answers,count(distinct user_id)::bigint as participants
 from public.group_answer_events where created_at>=current_date-greatest(1,least(coalesce(p_days,30),90))+1 group by created_at::date),
 s as (select completed_at::date as day,count(*)::bigint as completed_sessions from public.group_session_completions
 where completed_at>=current_date-greatest(1,least(coalesce(p_days,30),90))+1 group by completed_at::date)
 select days.day,coalesce(a.answers,0),coalesce(a.correct_answers,0),coalesce(a.wrong_answers,0),coalesce(s.completed_sessions,0),coalesce(a.participants,0)
 from days left join a using(day) left join s using(day) order by days.day;
$$;
create or replace function public.get_group_recent_activity(p_limit integer default 25)
returns table(created_at timestamptz,subject_id text,is_correct boolean,question_key text)
language sql stable security definer set search_path=''
as $$
 select events.created_at,events.subject_id,events.is_correct,events.question_key from public.group_answer_events as events order by events.created_at desc limit greatest(1,least(coalesce(p_limit,25),100));
$$;
revoke all on function public.get_group_subject_stats() from public,anon;
revoke all on function public.get_group_daily_stats(integer) from public,anon;
revoke all on function public.get_group_recent_activity(integer) from public,anon;
grant execute on function public.get_group_subject_stats() to authenticated;
grant execute on function public.get_group_daily_stats(integer) to authenticated;
grant execute on function public.get_group_recent_activity(integer) to authenticated;
